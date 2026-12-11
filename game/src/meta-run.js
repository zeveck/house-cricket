// The meta layer's per-step glue (runs right after game.update in main.js's fixed step, so it
// is frame-exact in replays): reads the sim's events (game.fx) and the meta entities
// (game.metaEnts) and turns them into cards, dialog, crumbs, secrets, recruits and story beats.
//
// What zone builders use (all documented in design/ENGINE_NOTES.md, "UI and meta"):
//   entities: {type:'npc', who, x, y, talk:'npcs.rolo.meet' | lines:[...], recruit:'rolo'}
//             {type:'lair', boss:'duchess', x, y, w:2, h:3, to?:'room-id', at?:[x,y]}
//             {type:'crumbs', x, y, n:5}   {type:'secret', id:'heart:bed-1', x, y}
//             {type:'trigger', x, y, w, h, emit:'story'|'dialog'|..., ...data}  (fires once)
//             {type:'carrier', x, y}  (where the Carrier sits on the map)
//   events:   game.emit('dialog', {key:'geckos.duchess.post'} | {lines:[[who, text], ...]}, id?)
//             game.emit('ready', {boss, to, at})      the lair card, from code
//             game.emit('recruit', {id:'rolo'})       recruits and Not-Crickets join
//             game.emit('story', {name:'tankEscaped' | 'ending' | 'damper'})
//             game.emit('heard', {sound:'alarm'})     Sound Book entries
//             game.emit('crumbs', {n}), game.emit('secret', {id})
//             game.emit('rescue', ...) is the engine's own (cages): the zone-complete card follows.
import { TILE, SCREEN_W, SCREEN_H } from '../data/movement.js';
import { CRICKETS, PERK_TIPS } from '../data/crickets.js';
import { ensure, RECRUITS, NOT_CRICKETS, canChirp, secretKind, lairCrack, rescueCount } from './meta.js';
import { SECRETS } from '../data/house.js';
const secretCrumbs = (id) => SECRETS.find((x) => x.id === id)?.crumbs || 0; // [fixer] house.js crumbs: n
import { line } from './lines.js';
import { beaconSpec, holeSpot, info as zoneInfo } from './chirp-path.js';
import { individualPitch } from './chirps.js';

const CARD_DELAY = 75;   // frames from a rescue to the "is safe!" card (the cricket hops off first)
// [issue 33] the first crumb a save slot picks up says what crumbs are for (once per slot: meta.flags is saved with it).
// n: the crumbs just gained. A slot that had crumbs before this gain (a save from before the tip) or has met Rolo
// already knows: it is marked told, silently.
export function firstCrumb(g, m, n) {
  if (m.flags.crumbTold) return false;
  m.flags.crumbTold = true;
  if (m.crumbs - n > 0 || g.recruits?.has('rolo')) return false;
  g.toast(line('ui.crumbFirst'), 300);
  return true;
}
// [issue 39] the first chirp a save slot makes drops the chirp meter (the notes under the hearts): a tip says
// what they are (once per slot: meta.flags.meterTold is saved with it). Returns true when it told. A slot that has
// rescued anyone has chirped plenty (a save from before the tip): it is marked told, silently. (holeTold and
// crumbTold don't tell an old save apart: a new one can set either before its first chirp.)
export function firstMeter(g, m) {
  if (m.flags.meterTold || g.inCarrier) return false;
  m.flags.meterTold = true;
  if (rescueCount(g) > 0) return false;
  g.toast(line('ui.meterFirst'), 330);
  return true;
}
// [issue 28] the first time a save slot has a sound hole (a beacon marker) on screen, a tip says what it is
// (once per slot: meta.flags.holeTold is saved with it). Returns true when it told.
// [issue 42] In the zone where it fires, the tip comes after the trapped cricket's bubble (holeTalk): it waits while the
// bubble is up, and while the live hole on screen hasn't spoken yet (a player who takes the item first passes the moment:
// holeTalk marks it, and the tip follows).
export function firstHole(g, m, talking = false) {
  if (m.flags.holeTold || g.inCarrier || !g.beacons?.length || !g.camera || talking) return false;
  const C = g.camera, k = 24, vw = C.vw || SCREEN_W * TILE, vh = C.vh || SCREEN_H * TILE;
  const onScreen = (b) => b.x > C.x + k && b.x < C.x + vw - k && b.y > C.y + k && b.y < C.y + vh - k;
  if (!g.beacons.some(onScreen)) return false;
  const pend = holePending(g, m);
  if (pend && pend.room === g.room?.id && g.beacons.some((b) => onScreen(b) && Math.abs(b.x - pend.x) < 1 && Math.abs(b.y - pend.y) < 1)) return false;
  m.flags.holeTold = true;
  g.toast(line('ui.holeFirst'), 360);
  return true;
}
// [issue 42] Sound holes talk back. The first time a save slot's cricket comes within HOLE_TALK_R of the zone's
// call target while it's in its hole phase (the zone's item not held, its cricket not freed), the trapped cricket
// speaks through it: a speech bubble with their portrait and two lines (data/text.js crickets.<id>.hole).
// [issue 54] It stays up for a time set by its length (holeTalkFrames: 6-14 s, Stripe's about 12 s) and for as long as
// you stay near (within HOLE_NEAR of where it spoke); it fades out early only once you're HOLE_FAR away or leave the
// room. Near the hole, until its cricket is freed, a prompt ("{listen} Listen to <name>") replays it: a Listen press or
// a ↓ press while its prompt shows (the touch prompt's tap) brings the bubble and the chirp back (holeReplay, MetaRun.hear), the lines after the pickup
// being crickets.<id>.holeAfter. Holding Listen still does what it always did (the call louder); the ear guide doesn't
// pop out for that hold (main.js earStep reads MetaRun.atHole).
// Once per zone per slot (meta.flags['holeTalk:<zone>'] is saved with it); a zone whose moment has passed (the item
// held, the cricket freed) is marked silently. Zones 1-9 (the Attic has no item). Replays and recordings are untouched:
// it runs from MetaRun.step, isn't a trigger, npc, dialog or story event (tools/sim.mjs MetaLite opens those as
// modals), takes no input, and its chirp plays through the sfx player only (never emit('chirp'): mechanics.js onChirp
// would flip chirp switches and answer decoys). main.js draws it (drawHoleTalk, the Carrier's hub.drawBubble).
export const HOLE_TALK_R = 3 * TILE, HOLE_TALK_FRAMES = 360, HOLE_TALK_MAX = 840, HOLE_FAR = 8 * TILE, HOLE_FADE = 24;
// [issue 54] how near counts for hearing it again and for keeping the bubble up: 4.5 tiles (the Bedroom's hole is on the
// shaft's far wall, 4 tiles from the last floor you can stand on)
export const HOLE_NEAR = 4.5 * TILE, HOLE_CHIRP_GAP = 45;
// frames a bubble stays up: 1 s + 20 characters a second, at least HOLE_TALK_FRAMES (6 s), at most HOLE_TALK_MAX (14 s)
export function holeTalkFrames(lines) {
  const n = (Array.isArray(lines) ? lines : [lines]).join(' ').length;
  return Math.max(HOLE_TALK_FRAMES, Math.min(HOLE_TALK_MAX, Math.round(60 * (1 + n / 20))));
}
const bubbleOf = (g, id, lines, room, spots) => ({ id, lines, room, x: spots[0].x, y: spots[0].y, spots, f0: g.frame, until: g.frame + holeTalkFrames(lines) });
function holePending(g, m) {
  const z = g.zone; if (!z || g.inCarrier || !(z.n >= 1 && z.n <= 9)) return null;
  const key = `holeTalk:${z.id}`; if (m.flags[key]) return null;
  const s = beaconSpec(g), cr = zoneInfo(z).cricket;
  if (!s || s.phase !== 'hole' || !s.cricket) { if (!s ? cr && g.rescued?.has(cr) : s.phase !== 'hole') m.flags[key] = true; return null; } // the moment has passed: marked silently
  return { key, id: s.cricket, room: s.target.room, x: s.target.x, y: s.target.y };
}
export function holeTalk(g, m) {
  const h = holePending(g, m), p = g.player;
  if (!h || g.room?.id !== h.room) return null;
  // near the hole, or near the zone's item when it lies in the hole's room (the Bedroom's hole is on the far wall of a
  // shaft 8 tiles past the Booties: walking in from the left you'd take them first and never hear Stripe)
  const it = g.pickups?.find((q) => q.kind === 'item' && q.item === zoneInfo(g.zone).item);
  const near = Math.hypot(p.cx - h.x, p.cy - h.y) <= HOLE_TALK_R || (it && Math.hypot(p.cx - (it.x + it.w / 2), p.cy - (it.y + it.h / 2)) <= HOLE_TALK_R);
  if (!near) return null;
  const lines = line(`crickets.${h.id}.hole`);
  if (!Array.isArray(lines)) return null;
  m.flags[h.key] = true;
  const spots = [{ x: h.x, y: h.y }]; if (it) spots.push({ x: it.x + it.w / 2, y: it.y + it.h / 2 }); // it stays while you're near either
  return bubbleOf(g, h.id, lines, h.room, spots);
}
// [issue 54] The hole you can hear again: in this room, within HOLE_NEAR, its cricket not freed yet (zones 1-9, not in
// the Carrier). Returns {id, name, lines, room, x, y} (lines: crickets.<id>.hole, or .holeAfter once the item is held), or null.
export function holeReplay(g) {
  const z = g.zone, p = g.player; if (!z || g.inCarrier || !(z.n >= 1 && z.n <= 9) || !p) return null;
  const zi = zoneInfo(z), id = zi.cricket; if (!id || g.rescued?.has(id)) return null;
  const h = holeSpot(g); if (!h || h.room !== g.room?.id || Math.hypot(p.cx - h.x, p.cy - h.y) > HOLE_NEAR) return null;
  const after = !!(zi.item && p.has?.(zi.item)), lines = holeLines(id, after);
  if (!lines) return null;
  return { id, name: CRICKETS[id]?.name || line(`npcs.${id}.name`), lines, after, room: h.room, x: h.x, y: h.y };
}
// the hole's lines: crickets.<id>.hole, or .holeAfter once the zone's item is held (falls back to .hole)
function holeLines(id, after) {
  const a = after ? line(`crickets.${id}.holeAfter`) : null;
  if (Array.isArray(a)) return a;
  const l = line(`crickets.${id}.hole`);
  return Array.isArray(l) ? l : null;
}
// [issue 49] the first time a save slot's cricket goes under in deep water without the Raft (game.fallOut
// 'water': a heart, back on the bank), a tip says the water wants something that floats, without naming it
// (once per slot: meta.flags.waterTold is saved with it; an old save has no flag and is told at most once).
// Never with the Raft (it never sinks then, and is checked anyway), nor on the sinking that takes the last heart
// (not marked told then). Returns true when it told.
export function firstDeepWater(g, m, left) {
  if (m.flags.waterTold || g.inCarrier || g.player?.has?.('raft')) return false;
  if (left != null && left <= 0) return false; // that sinking took the last heart: die()'s fade and "Back on your feet." follow; tell it next time
  m.flags.waterTold = true;
  g.toast(line('ui.waterFirst'), 330);
  return true;
}
// [issue 55] the first time a save slot walks into a room with a robot vacuum that can catch you (the Rug), a tip names
// the threat and the hiding spots there (once per slot: meta.flags.vacuumTold is saved with it). Not in the test zones.
export function firstVacuum(g, m) {
  if (m.flags.vacuumTold || g.inCarrier || g.zone?.n >= 98 || !(g.enemies || []).some((e) => e.T?.suck)) return false;
  m.flags.vacuumTold = true;
  g.toast(line('ui.vacuumFirst'), 480);
  return true;
}
// [issue 48] the first time a save slot swaps to each cricket in play (the 'swap' event: player._doSwap; the picker's
// Done and the lair door's auto-swap don't emit it), a tip names its perk with the real controls (data/crickets.js
// PERK_TIPS; once per slot and cricket: meta.flags['perkTold:<id>'] is saved with it, and an old save has none, so it
// is told at most once each). Never in the Carrier, in a boss fight (g.boss not done) or with two toasts already up:
// none is marked told, so a later swap tells it. Pip, the starter, has no tip. Returns true when it told.
export function firstPerk(g, m, id) {
  if (!id || id === 'pip' || !PERK_TIPS[id] || m.flags[`perkTold:${id}`]) return false;
  if (g.inCarrier || (g.boss && !g.boss.done)) return false;
  // the HUD shows the last two toasts: when two are already up, it waits for the next swap rather than crowd them
  if ((g.toasts || []).filter((t) => g.frame - t.f < t.dur).length >= 2) return false;
  m.flags[`perkTold:${id}`] = true;
  g.toast(PERK_TIPS[id], 330); // the toast renders {down} {jump} ... as key caps (ui.js richText)
  return true;
}
const ov = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

export class MetaRun {
  constructor(A) { this.A = A; this.lastFx = -1; this.pendingCard = null; }
  reset() { this.lastFx = -1; this.pendingCard = null; this.nextScreen = null; this.bubble = null; this.atHole = false; }
  // [polish-T] the dialog -> next screen handoff (main.js calls it as any dialog closes): the screen that
  // follows a dialog starts on the frame it closes, so the arena never shows between them. A dialog
  // event's `then` (Nana's lines: the ending) or a pending rescue card (a gecko's post-fight lines) opens
  // now; tools/sim.mjs MetaLite opens it on the same frame. Returns true when it opened something.
  handoff() {
    const A = this.A, g = A.game;
    if (!g || A.ui.screen || A.dialog.active || A.story.active) return false;
    if (this.nextScreen) { const n = this.nextScreen; this.nextScreen = null; A.storyEvent(n); return true; }
    if (this.pendingCard && !g.inCarrier) { const c = this.pendingCard; this.pendingCard = null; A.zoneComplete(c.id); A.ui.guard = 30; return true; } // guard: a dialog-advancing press can't pick on the card
    return false;
  }

  // after game.update(f)
  step(f) {
    const A = this.A, g = A.game, m = ensure(g), p = g.player;
    // ---- events ----
    for (const e of g.fx) {
      if (e.f <= this.lastFx) continue;
      this.event(e.type, e.d || {}, e);
    }
    this.lastFx = g.frame;
    if (this.pendingCard && g.frame >= this.pendingCard.at) { const c = this.pendingCard; this.pendingCard = null; A.zoneComplete(c.id); return; }
    if (A.ui.screen || A.dialog.active) return;
    // [issue 42] the trapped cricket talks through the sound hole (a bubble; main.js draws this.bubble)
    // [issue 54] it stays while you're near and fades (HOLE_FADE) once its time is up and you've moved off, or at once when you're far
    const b = this.bubble;
    if (b && (g.frame < b.f0 || g.room?.id !== b.room || !b.until)) this.bubble = null;
    else if (b) {
      const d = Math.min(...(b.spots || [b]).map((q) => Math.hypot(p.cx - q.x, p.cy - q.y)));
      if (g.card) b.until++; // [issue #90] not shown under the Found! card: no time lost
      if (d > HOLE_FAR) b.until = Math.min(b.until, g.frame + HOLE_FADE);
      else if (d <= HOLE_NEAR) b.until = Math.max(b.until, g.frame + HOLE_FADE);
      if (g.frame >= b.until) this.bubble = null;
      else if (!b.after && zoneInfo(g.zone).item && p.has?.(zoneInfo(g.zone).item)) { // the item's picked up while it talks: "Grab it..." would be stale
        const al = holeLines(b.id, true); b.after = true; b.spots = [(b.spots || [b])[0]];
        if (al && al !== b.lines) { b.lines = al; b.until = Math.max(b.until, g.frame + holeTalkFrames(al)); }
      }
    }
    // [issue 54] near the hole: a Listen press, or a ↓ press while its prompt is the one showing (the touch prompt's tap), says it again
    const rp = holeReplay(g), rpLabel = rp ? `Listen to ${rp.name}` : null;
    this.atHole = !!rp && !rp.after; // main.js earStep: the ear stays in for a Listen hold here, in the hole phase only (after the pickup it shows the way)
    let said = null;
    if (rp && f.pressed?.listen) this.hear(g, m, rp); // (the ↓ press is taken below, once this frame's prompt is known)
    else if (!this.bubble && (said = holeTalk(g, m))) {
      this.bubble = said; this.chirpAt = g.frame;
      A.sfx?.(said.id, { pitch: individualPitch(said.id), gain: 0.8 }); // a cricket id plays its chirp (Hump's: a knock)
      this.bubble.again = g.frame + 170;
    } else if (this.bubble?.again && g.frame >= this.bubble.again) { this.bubble.again = 0; A.sfx?.(this.bubble.id, { pitch: individualPitch(this.bubble.id), gain: 0.7 }); }
    firstHole(g, m, !!this.bubble); // [issue 28]
    // ---- meta entities ----
    const pb = { x: p.x, y: p.y, w: p.w, h: p.h };
    let prompt = null;
    for (const e of g.metaEnts || []) {
      if (e.done) continue;
      // [playtest] a trigger's y is its top row (as every room writes them: the lair doorways, the fridge); the rest stand on y
      const box = { x: e.px, y: e.type === 'trigger' ? e.py : e.py - (e.h ? (e.h - 1) * TILE : 0), w: (e.w || 1) * TILE, h: (e.h || 1) * TILE };
      switch (e.type) {
        case 'crumbs':
          if (ov(pb, box)) { e.done = true; g.rs(g.room.id).taken.add(e.key); m.crumbs += e.n || 5; g.emit('crumb', { x: box.x + 20, y: box.y + 20, n: e.n || 5 }); A.sfx('crumb'); firstCrumb(g, m, e.n || 5); }
          break;
        case 'secret':
          if (ov(pb, box)) { e.done = true; g.rs(g.room.id).taken.add(e.key); this.event('secret', { id: e.id || e.key }); }
          break;
        case 'trigger':
          if (ov(pb, box)) { e.done = true; g.rs(g.room.id).taken.add(e.key); const { type, x, y, w, h, key, px, py, emit, textKey, ...data } = e; if (textKey) data.key = textKey; void type; void x; void y; void w; void h; void key; void px; void py; g.emit(emit || 'story', data); this.event(emit || 'story', data); } // [playtest] handle it now: its fx event is stamped with this frame, which the events loop above has already passed (trigger dialogs and the Lashes/Peridot/Gargy Ready? cards never showed)
          break;
        case 'npc': {
          const near = Math.abs(p.cx - (box.x + TILE / 2)) < 56 && Math.abs(p.y + p.h - (box.y + TILE)) < 40;
          if (near && p.grounded) { prompt = ['enter', 'Talk']; if (f.pressed.enter) this.talk(e); }
          break;
        }
        case 'lair': {
          if (ov(pb, box) && p.grounded) { prompt = ['enter', `${line(`geckos.${e.boss}.name`)}'s lair`]; if (f.pressed.enter) { const door = { boss: e.boss, to: e.to, at: e.at, room: g.room.id }; if (g.bossBeaten?.(e.boss)) { A.enterLair(door); A.toast(e.boss === 'barty' ? `${line('geckos.barty.name')} waves you in.` : `${line(`geckos.${e.boss}.name`)} is asleep.`); } else A.lairReady(door); } } // [final-2] a won lair: in, no Ready? card
          break;
        }
        default: break;
      }
    }
    // [mech] door entities (Enter to go through) and switches/thermostats you use with Enter ([issue #27] ↓) get a prompt too
    if (!prompt) for (const d of g.doors || []) if (!d.auto && ov(pb, d)) { prompt = ['enter', d.label || 'Go in']; break; }
    if (!prompt) for (const s of [...(g.mech?.thermostats || []), ...(g.mech?.switches || []).filter((x) => x.by === 'up' && !x.on)]) if (ov({ x: pb.x - 8, y: pb.y - 8, w: pb.w + 16, h: pb.h + 16 }, s)) { prompt = ['enter', s.target != null ? 'Read' : 'Pull']; break; }
    if (!prompt && rp) prompt = ['listen', rpLabel]; // [issue 54]
    // a ↓ press says it again only when the hole's prompt is this frame's and was the one on screen (ui.shownPrompt: no Hide,
    // Save, Grab, Talk or lair door took ↓ there); the touch prompt's tap is a ↓ press
    if (rp && !f.pressed?.listen && f.pressed?.enter && prompt?.[1] === rpLabel && A.ui.shownPrompt?.[1] === rpLabel) this.hear(g, m, rp);
    if (!prompt && m.flags.firstChirp) prompt = ['chirp', 'Call out. Somebody might answer.'];
    if (!g.inCarrier) A.ui.extraPrompt = prompt;
    // the ear on the map: where this zone's beacon was first heard
    if (p.listening && g.zone && !m.heardAt[g.zone.id]) {
      const ind = A.indicator();
      if (ind && ind.show) m.heardAt[g.zone.id] = { room: g.room.id, x: Math.round(p.cx / TILE), y: Math.round(p.cy / TILE) };
    }
  }

  // [issue 54] say the hole's lines again (holeReplay's rp): the bubble (no second fade-in if one is up) and the chirp,
  // at most one chirp per HOLE_CHIRP_GAP frames however fast Listen is pressed. A press before it ever spoke marks it spoken.
  hear(g, m, rp) {
    holeTalk(g, m);
    const nb = bubbleOf(g, rp.id, rp.lines, rp.room, [{ x: rp.x, y: rp.y }]);
    nb.after = rp.after;
    if (this.bubble && this.bubble.room === rp.room) nb.f0 -= 10;
    nb.again = g.frame + 170;
    this.bubble = nb;
    if (!(this.chirpAt != null && this.chirpAt <= g.frame && g.frame - this.chirpAt < HOLE_CHIRP_GAP)) { this.chirpAt = g.frame; this.A.sfx?.(rp.id, { pitch: individualPitch(rp.id), gain: 0.8 }); }
  }

  talk(e) {
    const A = this.A, g = A.game;
    // [fixer] someone who has already joined (Peeper after his chirp-off, ...) no longer offers to join:
    // their post-join line (npcs.<who>.after, else their Carrier line)
    const m0 = ensure(g), who = e.recruit || e.who;
    if (g.recruits.has(who) || m0.notCrickets.includes(who) || (who === 'barty' && m0.barty)) {
      let l = line(`npcs.${e.who}.after`);
      if (l === 'after') l = line(`npcs.${e.who}.carrier`);
      if (Array.isArray(l)) l = l[l.length - 1];
      if (l && l !== 'carrier') A.dialogSay([[e.who, l]]);
      return;
    }
    // [mech] give: an item the npc wants (Beep and the battery): with it, giveTalk plays, the item
    // is handed over (removed), flag `gave:<who>` is set and the npc joins if recruit is set
    if (e.give && g.player.has(e.give)) {
      const gl = e.giveLines || line(e.giveTalk || `npcs.${e.who}.${e.give}`);
      const list = (Array.isArray(gl) ? gl : [gl]).map((l) => (typeof l === 'string' ? [e.who, l] : l));
      A.dialogSay(list, () => { g.player.items.delete(e.give); ensure(g).flags[`gave:${e.who}`] = true; g.emit('gave', { who: e.who, item: e.give }); if (e.recruit) this.recruit(e.recruit, e); });
      return;
    }
    if (e.give && e.recruit) { const l0 = e.lines || line(e.talk || `npcs.${e.who}.meet`); A.dialogSay((Array.isArray(l0) ? l0 : [l0]).map((l) => (typeof l === 'string' ? [e.who, l] : l))); return; }
    const lines = e.lines || line(e.talk || `npcs.${e.who}.meet`);
    const list = (Array.isArray(lines) ? lines : [lines]).map((l) => (typeof l === 'string' ? [e.who, l] : l));
    if (e.recruit && !e.lines && !e.talk) { const j = line(`npcs.${e.who}.join`); if (j !== 'join') list.push([e.who, j]); }
    A.dialogSay(list, () => { if (e.recruit) this.recruit(e.recruit, e); });
  }
  recruit(id, ent) {
    const A = this.A, g = A.game, m = ensure(g);
    if (RECRUITS.includes(id)) g.recruits.add(id);
    else if (NOT_CRICKETS.includes(id)) { if (!m.notCrickets.includes(id)) m.notCrickets.push(id); }
    else if (id === 'barty') m.barty = true;
    else g.recruits.add(id);
    if (ent) { ent.done = true; g.rs(g.room.id).taken.add(ent.key); }
    if (line(`sounds.${id}.name`) !== 'name' && !m.sounds.includes(id)) m.sounds.push(id);
    A.toast(id === 'barty' ? line('npcs.barty.giftToast') : `${line(`npcs.${id}.name`)} will move into the Carrier.`); // [fixer] Barty sends a gift
    A.sfx('unlock');
    A.autosave();
  }

  event(type, d) {
    const A = this.A, g = A.game, m = ensure(g);
    switch (type) {
      case 'rescue': {
        const id = d.cricket;
        if (id && !m.sounds.includes(id)) m.sounds.push(id);
        m.lairCrack = lairCrack(g.world, d.boss || g.room.id) || null; // [final-S] "Return to the Carrier" then back to the lair's save crack
        A.autosave();
        // the sandbox (zone 99) has no story: no card there unless asked for
        if (d.final) break; // [builder D] the last rescue (Nana): the ending follows instead of the card
        if (!(g.zone?.n >= 98) || m.flags.cardsInSandbox) this.pendingCard = { id, at: g.frame + CARD_DELAY }; // [mech] test zones 98/99: no card
        break;
      }
      case 'save': {
        const c = g.saveCrack;
        if (c && !m.cracks.some((k) => k.room === c.room && k.tx === c.tx && k.ty === c.ty)) m.cracks.push({ ...c });
        A.crackMenu();
        break;
      }
      case 'room': {
        const tr = g.zone?.music || g.zone?.id;
        if (tr && !g.inCarrier && !m.songs.includes(tr)) m.songs.push(tr);
        firstVacuum(g, m); // [issue 55]
        break;
      }
      case 'recruit': this.recruit(d.id); break;
      case 'dialog': {
        const lines = d.lines || line(d.key);
        const who = d.who || (d.key && d.key.startsWith('geckos.') ? d.key.split('.')[1] : d.key && d.key.startsWith('npcs.') ? d.key.split('.')[1] : d.key && d.key.startsWith('crickets.') ? d.key.split('.')[1] : null);
        const list = (Array.isArray(lines) ? lines : [lines]).map((l) => (typeof l === 'string' ? [who, l] : l));
        A.dialogSay(list, () => { if (d.id || d.key) m.flags[`dialog:${d.id || d.key}`] = true; if (d.then) this.nextScreen = d.then; }); // [polish-T] then: the story that follows (handoff)
        break;
      }
      case 'ready': if (!g.bossBeaten?.(d.boss)) A.lairReady({ boss: d.boss, to: d.to, at: d.at, room: g.room.id }); break; // [final-2] no Ready? card in a won arena
      case 'story': if (!(g.zone?.n >= 98) || m.flags.cardsInSandbox) A.storyEvent(d.name, d); break; // [mech] no modal cards in the test zones
      case 'heard': if (d.sound && !m.sounds.includes(d.sound)) m.sounds.push(d.sound); break;
      case 'crumbs': m.crumbs += d.n || 1; firstCrumb(g, m, d.n || 1); break;
      case 'pit': if (d.why === 'water') firstDeepWater(g, m, d.left); break; // [issue 49]
      case 'sentBack': if (d.why === 'vacuum') g.toast(line('ui.vacuumSpat'), 200); break; // [issue 55]
      case 'swap': firstPerk(g, m, d.id); break; // [issue 48]
      case 'chirp': if (d.id) firstMeter(g, m); break; // [issue 39] the player's own chirp (it carries the cricket's id)
      case 'secret': {
        const id = d.id;
        if (!id || m.secrets.includes(id)) break;
        m.secrets.push(id);
        const kind = secretKind(id);
        if (kind === 'heart') { g.player.maxHealth += 1; g.player.health = g.player.maxHealth; A.toast(line('ui.heart')); A.sfx('seed-heart'); }
        else if (kind === 'song') { A.toast(line('ui.songSeed')); A.sfx('seed-heart'); A.applyUpgrades(); }
        else if (kind === 'crumbs') { const n = d.n || secretCrumbs(id) || 10; m.crumbs += n; A.toast(line('ui.crumbs', { n })); A.sfx('crumb'); firstCrumb(g, m, n); }
        else if (kind === 'duet') { // [fixer] Chip's duet music boxes: a crumb hoard and the Duet for the Stage
          const n = d.n || secretCrumbs(id) || 100; m.crumbs += n; A.toast(line('ui.duet', { n })); A.sfx('crumb'); firstCrumb(g, m, n);
          if (!m.songs.includes('finale')) m.songs.push('finale');
        }
        else if (kind === 'shortcut') { A.toast(line('ui.shortcut')); A.sfx('unlock'); } // [fixer]
        else A.toast('A secret!');
        break;
      }
      default: break;
    }
  }
  // Lair door: Hump can't chirp, so the next trio member who can steps up.
  humpCheck() {
    const A = this.A, p = A.game.player;
    if (canChirp(p.id)) return;
    const i = p.trio.findIndex((id) => canChirp(id));
    if (i >= 0) { p.active = i; p.queuedSwap = null; p.setCricket(p.id); A.toast(line('hump.cheer')); }
  }
}
export { CRICKETS };
