#!/usr/bin/env node
// [request 28] Decor rules (design/changes/req28-decor.md section 1; GAME_DESIGN Art direction). Headless.
// Part A (issue #57), rule 5, "mechanic art is not decoration" (the kinds' fields: game/data/decor-scale.js):
//   - `self` kinds (hook, coil-spring ends, steam-vent, mister-nozzle, thermostat-lock, damper, save-crack, sound-hole):
//     the game draws every one of those mechanics itself (render.js, mech-draw.js), so a decor copy either doubles
//     the drawn one or fakes one. Never decor;
//   - other mechanic kinds stand within 1.5 tiles of one of their `at` targets: dryer-vent <-> the sound hole
//     (beacon) or a decoy calling through it; smoke-alarm-wall <-> an alarm decoy (entity, zone or room decoys);
//   - `placed` kinds (judgment calls of the req28 audit) only in their `zones` / `rooms` or at an `at` target:
//     furnace-grate (the Basement, the lair, a peeper's floor register), mesh-lid (on the real tanks),
//     faucet-handle (on taps, never the stove);
//   - a hiding spot's art (role 'hideArt') is either on its own spot (within 1 tile) or at least 8 tiles
//     from every hiding spot drawn with it, in the same room (the Dragon's Lair is exempt: it is a hoard);
//     `onSpot` kinds only in their `zones` (the tank's own log); [issue #62] no hide art on a spot (the spot draws
//     its own picture) and the request 29 hide pictures never as decor.
// Rooms' own decor plus data/look decor; release zones only (not 98/99). Distances are in tiles, from the
// prop's middle ((x + 0.5, y + 1 - h/2): x is its centre column, its feet on row y + 1) to the entity's box
// (a lift: to its base, where mech-draw.js draws it: the bottom middle, or the top for a mister).
// Part B (issue #58): `behind` only on signed-off pieces, pictures exist, haze in range, standable props (lid) and
// rule 3 near them, every loud zone has a `what`.
// Part C (issue #59): rules 1-4 against the scale table (game/data/decor-scale.js DECOR_SCALE):
//   1. every decor kind has a house-scale entry and is drawn inside its h range; retired kinds are gone;
//   2. a set piece (`piece` kinds) is on the back layer, hazed, stands on a top across 80% of its width (not a
//      breakable one: cereal, a crack, crumbling floor; wall pieces:
//      on a wall), has no solid tile in its body above its bottom 0.3 tile and no one-way plank through it (its top
//      may meet the plank above), and is clear of the room's doorways, save cracks, sign notes, checkpoint flags,
//      items, hiding spots, floss hooks, sound holes, den doors and the crickets you talk to. `behind` pieces (the Hall's two) are exempt from the geometry;
//   3. a flat-topped floor prop over 1.2 tiles (`flat`: a spool, a tap) is on the back layer with a light haze
//      (0.25-0.35), with nothing solid or one-way through its body, clear of the same things as a set piece; 6+ tiles
//      from a standable decor prop (a `lid`: the part B block). Standable terrain is not checked: the haze is what
//      keeps a spool from reading as a step;
//   4. at most one set piece per 16 x 18-tile area (no two middles within 16 across and 18 down); no screen that had decor
//      before part C is left with none (tools/decor-before.json, the counts at the start of part C).
//   node tools/decor-check.mjs                 # the checks; exit 1 on a failure
//   node tools/decor-check.mjs --list          # every mechanic and hide-art placement and what it stands by
//   node tools/decor-check.mjs --screens FILE  # write decor counts per screen (JSON) to FILE
//   node tools/decor-check.mjs --compare FILE  # fail on a screen that had decor in FILE and has none now (rule 4;
//                                              # default tools/decor-before.json)
//   node tools/decor-check.mjs --report        # the set pieces' fit table and per-room / per-screen before/after counts
//   node tools/decor-check.mjs --fit ROOM PROP H [--floor]  # every spot in ROOM where a PROP set piece of height H
//                                              # fits (rule 2); --floor: standing on a top even if it's a wall kind
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ZONES } from '../game/data/rooms/index.js';
import { Room } from '../game/src/world.js';
import { LOOK } from '../game/data/look/index.js';
import { SCREEN_W, SCREEN_H } from '../game/data/movement.js';
import { ASSET_FILES } from '../game/data/assets.js'; // [request 28 #58] retired pictures
import { DECOR_KINDS, DECOR_EXEMPT, DECOR_PENDING, DECOR_SCALE, SEAT_LOOK_EXEMPT, HIDE_EXEMPT } from '../game/data/decor-scale.js';
import { K } from '../game/src/physics.js';
import { STANDABLE, BLOCK_KINDS } from '../game/src/notes.js';
import { HIDE_ART, CODE_HIDES, hideArtOf, hidePicOf, hideBox } from '../game/data/hide-art.js'; // [issue #62]

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const NEAR = 1.5, ON_SPOT = 1, HIDE_GAP = 8;
const HIDE_EXEMPT_ZONES = new Set(['lair']); // the Dragon's hoard

// the `at` targets: entity tests (room entities with grid markers, plus zone and room decoys)
const TARGETS = {
  'floss hook': (e) => e.type === 'hook',
  spring: (e) => e.type === 'spring',
  'steam lift': (e) => e.type === 'lift' && (e.kind || 'steam') === 'steam',
  'updraft lift': (e) => e.type === 'lift' && e.kind === 'updraft',
  'mister lift': (e) => e.type === 'lift' && e.kind === 'mister',
  thermostat: (e) => e.type === 'thermostat',
  'damper gate': (e) => e.type === 'gate' && e.card === 'damper',
  'save crack': (e) => e.type === 'save',
  'sound hole': (e) => e.type === 'beacon',
  decoy: (e) => e.type === 'decoy',
  'alarm decoy': (e) => e.type === 'decoy' && e.voice === 'alarm',
  'peeper decoy': (e) => e.type === 'decoy' && e.voice === 'peeper',
};
for (const [k, v] of Object.entries(DECOR_KINDS)) for (const t of [v.self ? v.of : null, ...(v.at || [])]) if (t && !TARGETS[t]) throw new Error(`decor-scale.js ${k}: unknown target '${t}'`);
const hideArt = (e) => (e.type === 'hide' || e.type === 'hideSmall' ? hidePicOf(e, []) : null); // its kind (data/hide-art.js)

// distance (tiles) from a decor's middle to an entity's box
const mid = (d) => [d.x + 0.5, d.y + 1 - (d.h || 1.5) / 2];
const dist = (d, e) => {
  const [px, py] = mid(d);
  if (e.type === 'lift') return Math.hypot(px - (e.x + e.w / 2), py - (e.kind === 'mister' ? e.y + 0.2 : e.y + e.h));
  const dx = Math.max(e.x - px, 0, px - (e.x + (e.w || 1))), dy = Math.max(e.y - py, 0, py - (e.y + (e.h || 1)));
  return Math.hypot(dx, dy);
};
const same = (a, room, d) => a.room === room && a.prop === d.prop && a.x === d.x && a.y === d.y;

let pass = 0, fail = 0;
const failures = [], pending = [], listed = [];
const pendingHit = new Set();
const screens = {}; // room -> {"sx,sy": n}

for (const zone of ZONES) {
  if (typeof zone.n === 'number' && zone.n >= 98) continue;
  for (const def of zone.rooms) {
    const room = new Room(def, zone);
    const decoys = [...(zone.decoys || []).filter((q) => q.room === def.id), ...(def.decoys || [])];
    const ents = [...room.entities, ...decoys.map((q) => ({ ...q, type: 'decoy' }))];
    const decor = [...(def.decor || []), ...(LOOK[def.id]?.decor || [])];
    const counts = (screens[def.id] = {});
    for (let sy = 0; sy < room.sh; sy++) for (let sx = 0; sx < room.sw; sx++) counts[`${sx},${sy}`] = 0;
    for (const d of decor) {
      const key = `${Math.min(room.sw - 1, Math.max(0, Math.floor((d.x + 0.5) / SCREEN_W)))},${Math.min(room.sh - 1, Math.max(0, Math.floor(d.y / SCREEN_H)))}`;
      counts[key] = (counts[key] || 0) + 1;
      const kind = DECOR_KINDS[d.prop];
      if (!kind) continue;
      const where = `${def.id} ${d.prop}@${d.x},${d.y}`;
      let bad = null;
      const nearest = (names) => {
        const ds = ents.filter((e) => names.some((n) => TARGETS[n](e))).map((e) => dist(d, e));
        return ds.length ? Math.min(...ds) : Infinity;
      };
      const say = (b) => (b === Infinity ? 'none in the room' : b.toFixed(1) + ' tiles');
      if (kind.role === 'mechanic' && kind.self) {
        const best = nearest([kind.of]);
        listed.push(`${where}: ${kind.of} ${say(best)}`);
        bad = best <= NEAR ? `${where} doubles the ${kind.of} the game already draws there (a decor copy of drawn mechanic art)`
          : `${where} fakes a ${kind.of} (none within ${NEAR} tiles; the game draws every real one itself)`;
      } else if (kind.role === 'mechanic' || kind.role === 'placed') {
        const best = kind.at ? nearest(kind.at) : Infinity;
        const inPlace = (kind.zones || []).includes(zone.id) || (kind.rooms || []).includes(def.id);
        listed.push(`${where}: ${(kind.at || []).join(' / ') || 'its place'} ${inPlace ? 'in its zone or room' : say(best)}`);
        if (!inPlace && best > NEAR) bad = `${where} is ${kind.of || d.prop} art away from its place: ${kind.at ? `no ${kind.at.join(' or ')} within ${NEAR} tiles (${say(best)})` : ''}${kind.at && (kind.zones || kind.rooms) ? ', and ' : ''}${kind.zones || kind.rooms ? `not in ${[...(kind.zones || []), ...(kind.rooms || [])].join(', ')}` : ''}`;
      } else if (kind.role === 'hideArt') {
        // [issue #62 review] a hiding spot draws its own picture (data/hide-art.js), so hide art is never decor on a
        // spot (that doubled it: the Bedroom's logs over a sock), and a hide-only kind (`onSpot`, no `zones`: the
        // request 29 pictures) is never decor anywhere, the hoard included
        const near = ents.filter((e) => hideArt(e) === d.prop).map((e) => dist(d, e));
        const best = near.length ? Math.min(...near) : Infinity;
        if (near.length) listed.push(`${where}: hiding spot drawn with it ${best.toFixed(1)} tiles`);
        const onAny = Math.min(Infinity, ...ents.filter((e) => e.type === 'hide' || e.type === 'hideSmall').map((e) => dist(d, e)));
        if (kind.onSpot && !kind.zones) bad = `${where} is a hiding spot's picture as decor (only a spot draws it: on a spot it doubles it, anywhere else it reads as one)`;
        else if (onAny <= ON_SPOT) bad = `${where} is a hiding spot's art on a hiding spot (${say(onAny)}): the spot draws its own picture, this doubles it`;
        else if (HIDE_EXEMPT_ZONES.has(zone.id)) bad = null;
        else if (kind.onSpot && !(kind.zones || []).includes(zone.id)) bad = `${where} is a hiding spot's art away from its place (${say(onAny)} from a spot): it reads as one`;
        else if (best < HIDE_GAP) bad = `${where} is a hiding spot's art ${best.toFixed(1)} tiles from such a spot (keep it ${HIDE_GAP}+ tiles away)`;
      }
      if (!bad) { pass++; continue; }
      if (DECOR_EXEMPT.some((a) => same(a, def.id, d))) { pass++; continue; }
      const p = DECOR_PENDING.findIndex((a) => same(a, def.id, d));
      if (p >= 0) { pendingHit.add(p); pending.push(`${bad} [part ${DECOR_PENDING[p].part}: ${DECOR_PENDING[p].why}]`); continue; }
      fail++; failures.push(bad);
    }
  }
}

// ---- Part C (issue #59): house scale, set pieces, mid-size props, density (rules 1-4) ----
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const webpSize = (file) => { // the art's real size, from the WebP header (as sign-check.mjs)
  try {
    const b = readFileSync(file), kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  } catch { /* no art */ }
  return null;
};
const aspects = new Map();
const aspectOf = (prop) => {
  if (!aspects.has(prop)) { const sz = webpSize(path.join(ROOT, 'game/assets', prop.includes('/') ? prop : `props/${prop}.webp`)); aspects.set(prop, sz ? sz[0] / sz[1] : 0.8); }
  return aspects.get(prop);
};
const BEHIND_OK = new Set(['hall-floor dehumidifier-big', 'hall-floor vacuum-dock']);
// set-piece pairs allowed closer than one per 16 x 18 area, each with its reason ('room propA propB'). None now:
// [issue #67]'s Hall pair went when the dehumidifier moved back over its loud nook (569af81)
const NEAR_OK = new Set([]);
const HAZE3 = [0.25, 0.35], AREA_W = 16, AREA_H = 18, SUPPORT = 0.8, SINK = 0.3;
// the places a set piece must keep off (tiles: [x0, y0, x1, y1]): doorways (open cells on the room's edge, 2 tiles in),
// save cracks, sign notes (the sign's span and 2 rows over it), checkpoint flags (3 rows over), items, hiding spots
// entity types a set piece needn't keep off: zones and scripts, the whole-arena boss, the Rug's roaming vacuum, the piano
const KEEP_IGNORE = new Set(['loud', 'terrain', 'trigger', 'current', 'carrier', 'decoy', 'boss', 'vacuum', 'piano', 'duet', 'paint']);
// things (not creatures): kept 0.5 tile off; anything else is a creature's start point, kept a tile off
const KEEP_THINGS = new Set(['door', 'switch', 'lift', 'spring', 'gate', 'secret', 'thermostat', 'cage', 'push', 'light', 'crumbs', 'start']);
function keepOff(room) {
  const out = [], at = (x, y) => room.base[y * room.tw + x];
  const open = (k) => !BLOCK_KINDS.has(k);
  for (let y = 0; y < room.th; y++) {
    if (open(at(0, y))) out.push({ what: 'the left doorway', b: [0, y, 2, y + 1] });
    if (open(at(room.tw - 1, y))) out.push({ what: 'the right doorway', b: [room.tw - 2, y, room.tw, y + 1] });
  }
  for (let x = 0; x < room.tw; x++) {
    if (open(at(x, 0))) out.push({ what: 'the doorway up', b: [x, 0, x + 1, 2] });
    if (open(at(x, room.th - 1))) out.push({ what: 'the doorway down', b: [x, room.th - 2, x + 1, room.th] });
  }
  for (const e of room.entities) {
    const w = e.w || 1;
    if (e.type === 'save') out.push({ what: `the save crack at ${e.x},${e.y}`, b: [e.x, e.y - 1, e.x + 1, e.y + 1] });
    else if (e.type === 'checkpoint') out.push({ what: `the checkpoint flag at ${e.x},${e.y}`, b: [e.x - 0.5, e.y - 3, e.x + 1.5, e.y + 1] });
    else if (e.type === 'item') out.push({ what: `the item at ${e.x},${e.y}`, b: [e.x, e.y - 0.5, e.x + 1, e.y + 1] });
    else if (e.type === 'sign') out.push({ what: `the sign's note at ${e.x},${e.y}`, b: [e.x, e.y - 2, e.x + w, e.y + 1] });
    else if (e.type === 'lair') out.push({ what: `the den door at ${e.x},${e.y}`, b: [e.x, e.y - (e.h || 3) + 1, e.x + w, e.y + 1] });
    else if (e.type === 'npc') out.push({ what: `the cricket at ${e.x},${e.y}`, b: [e.x - 1, e.y - 1, e.x + 2, e.y + 1] });
    else if (e.type === 'hook' || e.type === 'beacon') out.push({ what: `the ${e.type === 'hook' ? 'floss hook' : 'sound hole'} at ${e.x},${e.y}`, b: [e.x - 1, e.y - 1, e.x + 2, e.y + 2] });
    else if (e.type === 'hide' || e.type === 'hideSmall') out.push({ what: `the hiding spot at ${e.x},${e.y}`, b: [e.x, e.y - (e.h || 1) + 1, e.x + w, e.y + 1] });
    // [request 28 review] everything else you meet or use: doors, switches, lifts, springs, gates, secrets, thermostats,
    // cages, push boxes, lights, crumbs (a tile clear) and where each enemy starts (a tile clear)
    else if (!KEEP_IGNORE.has(e.type) && e.x != null && e.y != null) {
      const m = e.type === 'crumbs' || !KEEP_THINGS.has(e.type) ? 1 : 0.5, h = e.h || 1;
      out.push({ what: `the ${KEEP_THINGS.has(e.type) ? e.type : `${e.type} (it starts there)`} at ${e.x},${e.y}`, b: [e.x - m, e.y - m, e.x + w + m, e.y + h + m] });
    }
  }
  return out;
}
// a decor's box (tiles; unturned) and, for a set piece, what's wrong with where it stands
function boxOf(d) {
  const h = d.h || 1.5, w = h * aspectOf(d.prop), cx = d.x + 0.5, foot = d.y + 1;
  return { h, w, x0: cx - w / 2, x1: cx + w / 2, top: foot - h, foot, cx, cy: foot - h / 2 };
}
// [request 28 review] any floor prop: the tiles it stands on, and how much of that is breakable (cereal, a crack, a
// crumbling floor): standing mostly on what a pound or a step takes away, it would float once that goes
function breakableUnder(room, d) {
  const at = (x, y) => (x < 0 || x >= room.tw || y < 0 ? K.EMPTY : y >= room.th ? K.SOLID : room.base[y * room.tw + x]);
  const crumble = (room.entities || []).filter((e) => e.type === 'terrain' && e.kind === 'crumble');
  const breaks = (x, y) => at(x, y) === K.CEREAL || at(x, y) === K.CRACK || crumble.some((e) => x >= e.x && x < e.x + (e.w || 1) && y >= e.y && y < e.y + (e.h || 1));
  const b = boxOf(d);
  let best = null;
  for (let t = Math.ceil(b.foot - SINK - 1e-6); t <= Math.floor(b.foot + 0.15); t++) {
    let all = 0, firm = 0;
    for (let x = Math.floor(b.x0); x < Math.ceil(b.x1); x++) {
      const f = Math.min(x + 1, b.x1) - Math.max(x, b.x0);
      if (STANDABLE.has(at(x, t)) && !BLOCK_KINDS.has(at(x, t - 1))) { all += f; if (!breaks(x, t)) firm += f; }
    }
    if (all > 0 && (!best || all > best.all)) best = { all, firm, row: t };
  }
  return best && best.firm < best.all * 0.75 ? best : null; // more than a quarter of its support breaks
}
function pieceFit(room, d, scale, off) {
  const at = (x, y) => (x < 0 || x >= room.tw || y < 0 ? K.EMPTY : y >= room.th ? K.SOLID : room.base[y * room.tw + x]);
  const b = boxOf(d), errs = [];
  const cols = []; for (let x = Math.floor(b.x0); x < Math.ceil(b.x1); x++) cols.push([x, Math.min(x + 1, b.x1) - Math.max(x, b.x0)]);
  // support: the top it stands on (a row whose top is within SINK above or 0.15 below its feet), across 80% of its width
  let support = 0, row = null;
  // breakable tops don't hold a set piece (it would hang in the air once they go): cereal, cracks, crumbling floor
  const crumble = (room.entities || []).filter((e) => e.type === 'terrain' && e.kind === 'crumble');
  const breaks = (x, y) => at(x, y) === K.CEREAL || at(x, y) === K.CRACK || crumble.some((e) => x >= e.x && x < e.x + (e.w || 1) && y >= e.y && y < e.y + (e.h || 1));
  if (scale.mount !== 'wall') {
    for (let t = Math.ceil(b.foot - SINK - 1e-6); t <= Math.floor(b.foot + 0.15); t++) {
      let s = 0; for (const [x, f] of cols) if (STANDABLE.has(at(x, t)) && !BLOCK_KINDS.has(at(x, t - 1)) && !breaks(x, t)) s += f;
      if (s / b.w > support) { support = s / b.w; row = t; }
    }
    if (support < SUPPORT) errs.push(`stands on a top across ${Math.round(support * 100)}% of its width (needs ${SUPPORT * 100}%)`);
  }
  // the body: no solid tile above its bottom 0.3 tile, no one-way plank through it (its top may meet the plank above)
  const solid = [], plank = [];
  for (let y = Math.floor(b.top); y < Math.ceil(b.foot); y++) for (const [x, f] of cols) {
    if (f < 0.15 || y + 1 <= b.top + 0.1 || y >= b.foot - SINK) continue;
    const k = at(x, y);
    if (BLOCK_KINDS.has(k)) solid.push(`${x},${y}`); else if (k === K.ONEWAY) plank.push(`${x},${y}`);
  }
  if (solid.length) errs.push(`a solid tile inside its body (${solid.slice(0, 3).join(' ')}${solid.length > 3 ? ` +${solid.length - 3}` : ''})`);
  if (plank.length) errs.push(`a one-way plank through its body (${plank.slice(0, 3).join(' ')}${plank.length > 3 ? ` +${plank.length - 3}` : ''})`);
  for (const o of off) {
    const [x0, y0, x1, y1] = o.b;
    if (Math.min(x1, b.x1) - Math.max(x0, b.x0) > 0.05 && Math.min(y1, b.foot) - Math.max(y0, b.top) > 0.05) errs.push(`over ${o.what}`);
  }
  return { b, support, row, errs: [...new Set(errs)] };
}

let before = null;
const beforeFile = opt('--compare') || path.join(ROOT, 'tools/decor-before.json');
if (existsSync(beforeFile) && !opt('--screens')) before = JSON.parse(readFileSync(beforeFile, 'utf8'));
const fitRows = [], roomRows = [];
for (const zone of ZONES) {
  if (typeof zone.n === 'number' && zone.n >= 98) continue;
  for (const def of zone.rooms) {
    const room = new Room(def, zone), off = keepOff(room);
    const decor = [...(def.decor || []), ...(LOOK[def.id]?.decor || [])].filter((d) => d.prop && !d.gecko);
    const areas = new Map();
    for (const d of decor) {
      const where = `${def.id} ${d.prop}@${d.x},${d.y}`;
      const sc = DECOR_SCALE[d.prop], kind = DECOR_KINDS[d.prop];
      const errs = [];
      if (!sc) { if (!(kind?.self)) errs.push(`${where}: not in the house-scale table (decor-scale.js DECOR_SCALE)`); }
      else if (sc.retired) errs.push(`${where}: ${d.prop} is retired at house scale (now ${sc.retired})`);
      else {
        const h = d.h || 1.5, layer = d.layer || 'back', hazy = d.haze != null || d.hazeTop;
        // rule 1
        if (h < sc.h[0] - 1e-6 || h > sc.h[1] + 1e-6) errs.push(`${where}: h ${h} is off its house scale (${sc.h[0]}-${sc.h[1]} tiles)`);
        // rule 2
        if (sc.piece) {
          if (layer !== 'back') errs.push(`${where}: a set piece on the ${layer} layer (back only)`);
          if (!(d.behind && BEHIND_OK.has(`${def.id} ${d.prop}`)) && (d.haze || 0) < 0.1) errs.push(`${where}: a set piece needs haze (about 0.25; a hazeTop gradient still needs it at the foot) so the platforms stay darkest`);
          if (!(d.behind && BEHIND_OK.has(`${def.id} ${d.prop}`))) {
            const f = pieceFit(room, d, sc, off);
            fitRows.push([def.id, d.prop, d.x, d.y, h, f.b.w.toFixed(1), sc.mount === 'wall' ? 'wall' : `${Math.round(f.support * 100)}%`, f.errs.length ? f.errs.join('; ') : 'fits']);
            for (const e of f.errs) errs.push(`${where}: ${e}`);
          } else fitRows.push([def.id, d.prop, d.x, d.y, h, boxOf(d).w.toFixed(1), '-', 'behind (signed off by screenshot)']);
          // one per 16 x 18 area: no two pieces' middles within 16 tiles across and 18 down of each other
          const b = boxOf(d), near = [...areas].find(([k, q]) => Math.abs(q.cx - b.cx) < AREA_W && Math.abs(q.cy - b.cy) < AREA_H && !NEAR_OK.has(`${def.id} ${d.prop}|${k.split('@')[0]}`));
          if (near) errs.push(`${where}: within 16 x 18 tiles of another set piece (${near[0]}) (rule 4)`); else areas.set(`${d.prop}@${d.x},${d.y}`, b);
        }
        // [request 28 review] no floor prop stands mostly on breakable terrain (set pieces: pieceFit's support)
        if (!sc.piece && sc.mount !== 'wall' && d.prop !== 'steam-puff') { const bu = breakableUnder(room, d); if (bu) errs.push(`${where}: stands on breakable terrain (row ${bu.row}: ${Math.round((1 - bu.firm / bu.all) * 100)}% of its support breaks; it would float after a pound)`); }
        // rule 3
        if (sc.flat && !sc.piece && h > 1.2 + 1e-6) {
          if (layer !== 'back') errs.push(`${where}: a ${h}-tile flat-topped prop on the ${layer} layer reads as a step (rule 3: back)`);
          const hz = d.haze ?? 0;
          if (!(hz >= HAZE3[0] && hz <= HAZE3[1])) errs.push(`${where}: a ${h}-tile flat-topped prop needs a light haze (${HAZE3.join('-')}; rule 3)`);
          // and, like a set piece, nothing solid or one-way through its body (a spool poking through a shelf), and clear
          // of what you meet or use (an item, a sign's note, a door...): a step-sized thing on them reads as part of them
          for (const e of pieceFit(room, d, { mount: 'wall' }, sc.mount === 'wall' ? off.filter((o) => !/doorway/.test(o.what)) : off).errs) if (sc.mount !== 'wall' || /^over /.test(e)) errs.push(`${where}: ${e}`);
        }
      }
      const ex = DECOR_EXEMPT.find((a) => same(a, def.id, d));
      if (ex && !ex.only) { pass++; continue; }
      if (ex) { const kept = errs.filter((e) => !e.includes(ex.only)); errs.length = 0; errs.push(...kept); } // excused for one rule
      const p = DECOR_PENDING.findIndex((a) => same(a, def.id, d));
      if (p >= 0 && errs.length) { pendingHit.add(p); pending.push(...errs.map((e) => `${e} [part ${DECOR_PENDING[p].part}: ${DECOR_PENDING[p].why}]`)); continue; }
      if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++;
    }
    if (before?.[def.id]) {
      const b = Object.values(before[def.id]).reduce((a, n) => a + n, 0), a = Object.values(screens[def.id] || {}).reduce((q, n) => q + n, 0);
      const scr = Object.keys(before[def.id]).map((k) => `${k}:${before[def.id][k]}->${screens[def.id]?.[k] ?? 0}`).join(' ');
      roomRows.push(`${def.id.padEnd(16)} ${String(b).padStart(3)} -> ${String(a).padEnd(3)} ${scr}`);
    }
  }
}
if (opt('--fit')) { // a placement helper: every spot where a set piece of that height fits rule 2
  const i = args.indexOf('--fit'), [id, prop, hs] = args.slice(i + 1, i + 4);
  const zone = ZONES.find((z) => z.rooms.some((r) => r.id === id)), def = zone.rooms.find((r) => r.id === id);
  const room = new Room(def, zone), off = keepOff(room), sc = args.includes('--floor') ? { mount: 'floor' } : DECOR_SCALE[prop] || { mount: 'floor' };
  for (let y = 0; y < room.th; y++) {
    const ok = [];
    for (let x = 0; x < room.tw; x += 0.5) if (!pieceFit(room, { prop, x, y, h: +hs }, sc, off).errs.length) ok.push(x);
    if (!ok.length) continue;
    const runs = []; let s0 = ok[0], prev = ok[0];
    for (const x of [...ok.slice(1), Infinity]) { if (x - prev > 0.5) { runs.push(s0 === prev ? `${s0}` : `${s0}-${prev}`); s0 = x; } prev = x; }
    console.log(`  ${id} ${prop} h ${hs} (w ${(+hs * aspectOf(prop)).toFixed(1)}): y ${y}, x ${runs.join(', ')}`);
  }
  process.exit(0);
}
if (args.includes('--report')) {
  console.log('Set pieces (rule 2 fit): room, prop, x, y, h, width, support, verdict');
  for (const r of fitRows) console.log('  ' + r.join('  '));
  console.log(`Decor per room before part C -> now (${path.relative(ROOT, beforeFile)}), and per screen "sx,sy:before->now":`);
  for (const r of roomRows) console.log('  ' + r);
}
if (before) for (const [id, c] of Object.entries(before)) for (const [s, n] of Object.entries(c)) {
  if (n > 0 && !(screens[id]?.[s] > 0)) { fail++; failures.push(`${id} screen ${s} had ${n} decor before part C and now has none (rule 4: refill it with true-scale small props)`); }
  else if (n > 0) pass++;
}

// ---- Part B (issue #58): the Hall's set pieces, standable props and loud zones ----
//   - `behind: true` only on the pieces signed off by screenshot (BEHIND below: the Hall's dehumidifier and dock);
//   - every decor prop's picture exists (game/data/assets.js), so a retired prop can't linger in a room;
//   - haze / hazeTop values lie in 0..1 (hazeTop [value, from, to] with from <= to);
//   - a standable prop (decor `lid: [x, y, w]`) has its one-way row in the grid and a look `bare` region over it, and
//     no 1.2-2.5-tile floor prop (a step at hop height, rule 3) stands within 6 tiles of it;
//   - every loud zone in a release room has a `what`, so its daze toast names what's loud.
{
  const BEHIND = new Set(['hall-floor dehumidifier-big', 'hall-floor vacuum-dock']);
  const WALL = new Set(['drawer-pull', 'pin', 'spice-rack', 'smoke-alarm-wall', 'furnace-grate', 'dryer-vent', 'faucet-handle', 'pull-chain', 'mesh-lid', 'save-crack', 'sound-hole', 'thermostat-lock', 'mister-nozzle', 'steam-vent', 'damper']);
  const files = new Set(ASSET_FILES);
  const box = (d) => { const h = d.h || 1.5; return [d.x + 0.5, d.y + 1 - h / 2]; };
  for (const zone of ZONES) {
    if (typeof zone.n === 'number' && zone.n >= 98) continue;
    for (const def of zone.rooms) {
      const look = { ...def, ...(LOOK[def.id] || {}) };
      const decor = [...(def.decor || []), ...(LOOK[def.id]?.decor || [])].filter((d) => d.prop && !d.gecko);
      const lids = decor.filter((d) => d.lid);
      for (const d of decor) {
        const where = `${def.id} ${d.prop}@${d.x},${d.y}`;
        const errs = [];
        if (d.behind && !BEHIND.has(`${def.id} ${d.prop}`)) errs.push(`${where}: behind: true is only for the pieces signed off by screenshot (decor-check BEHIND)`);
        if (!files.has(d.prop.includes('/') ? d.prop : `props/${d.prop}.webp`)) errs.push(`${where}: no such picture in game/data/assets.js (a retired prop?)`);
        const hz = [d.haze, ...(d.hazeTop || [])].filter((v) => v != null);
        if (hz.some((v) => !(v >= 0 && v <= 1)) || (d.hazeTop && d.hazeTop[1] > d.hazeTop[2])) errs.push(`${where}: haze / hazeTop out of range`);
        const h = d.h || 1.5;
        if (lids.length && !d.lid && !WALL.has(d.prop) && h >= 1.2 && h < 2.5) {
          for (const L of lids) {
            const [px, py] = box(d), [lx, ly, lw] = L.lid;
            const dx = Math.max(lx - px, 0, px - (lx + lw)), dy = Math.max(ly - py, 0, py - (ly + 1));
            if (Math.hypot(dx, dy) < 6) errs.push(`${where}: a ${h}-tile floor prop ${Math.hypot(dx, dy).toFixed(1)} tiles from a standable prop (rule 3: 6+ tiles, or under 1.2 / 2.5+)`);
          }
        }
        if (d.lid) {
          const [lx, ly, lw] = d.lid;
          for (let x = lx; x < lx + lw; x++) if (def.grid[ly]?.[x] !== '=') { errs.push(`${where}: its lid row ${ly} has no one-way tile at col ${x}`); break; }
          const bare = look.bare || [];
          if (!bare.some((r) => r.x <= lx && r.x + r.w >= lx + lw && r.y <= ly && r.y + r.h > ly)) errs.push(`${where}: its lid row is not inside a look \`bare\` region (a plank would be painted over it)`);
          // [req28 review] the row is the picture's top (within 0.15 tile) and lies within its width (0.25 tile slack)
          const pb = boxOf(d);
          if (Math.abs(pb.top - ly) > 0.15) errs.push(`${where}: its lid row ${ly} is ${(pb.top - ly).toFixed(2)} tiles off the picture's top (${pb.top.toFixed(2)})`);
          if (lx < pb.x0 - 0.25 || lx + lw > pb.x1 + 0.25) errs.push(`${where}: its lid (cols ${lx}-${lx + lw - 1}) runs past the picture (${pb.x0.toFixed(1)}-${pb.x1.toFixed(1)})`);
        }
        if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++;
      }
      for (const e of def.entities || []) if (e.type === 'loud') { if (e.what) pass++; else { fail++; failures.push(`${def.id} loud zone @${e.x},${e.y}: no \`what\` (the daze toast names what's loud)`); } }
    }
  }
}

// the patterns seat cushions are painted in (quilt, stripe): plump fabric in one of them reads as a seat
const SEAT_PATTERNS = new Set(ZONES.flatMap((z) => z.rooms).flatMap((d) => [...(LOOK[d.id]?.paint || []), ...(d.paint || [])]).filter((r) => r.obj === 'fabric' && r.seat).map((r) => r.pattern || 'plain'));
// ---- Request 29 (issue #63): springs at house scale (design/changes/req29-hides-springs.md section 5, checks 4-6) ----
//   4. a seat spring (`seat: true`) is painted by a `seat` fabric look object over exactly its columns, from its row
//      (it paints every one of the spring's tiles: the first region over them); every `seat` object is over a seat
//      spring; no other plump fabric (a box the painter rounds) is in a seat's pattern (quilt, stripe): it reads as a seat;
//   5. nothing covers a free-standing spring's tiles: no look paint region, no decor (only its coil shows);
//   6. a dryer vent (the ribbed duct, the nearest coil look-alike) keeps 8 tiles from every spring.
{
  const VENT_GAP = 8;
  for (const zone of ZONES) {
    if (typeof zone.n === 'number' && zone.n >= 98) continue;
    for (const def of zone.rooms) {
      const room = new Room(def, zone);
      const springs = room.entities.filter((e) => e.type === 'spring');
      const paint = [...(LOOK[def.id]?.paint || []), ...(def.paint || [])].map((p) => ({ ...p, w: p.w || 1, h: p.h || 1 })); // as render.js roomLook: the look's first
      const decor = [...(def.decor || []), ...(LOOK[def.id]?.decor || [])].filter((d) => d.prop && !d.gecko);
      const inSpring = (x, y) => springs.some((e) => y === e.y && x >= e.x && x < e.x + (e.w || 2));
      const solid = (x, y) => x >= 0 && y >= 0 && x < room.tw && y < room.th && (BLOCK_KINDS.has(room.base[y * room.tw + x]) || inSpring(x, y));
      const first = (x, y) => paint.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
      const ok = (errs) => { if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++; };
      for (const e of springs) {
        const w = e.w || 2, where = `${def.id} spring@${e.x},${e.y} (w ${w})`, errs = [];
        if (e.seat) { // 4
          const seat = paint.filter((r) => r.obj === 'fabric' && r.seat && r.y === e.y && r.x === e.x && r.w === w);
          if (seat.length !== 1) errs.push(`${where}: a seat spring needs one \`seat\` fabric look object over exactly cols ${e.x}-${e.x + w - 1} from row ${e.y} (found ${seat.length})`);
          else for (let x = e.x; x < e.x + w; x++) if (first(x, e.y) !== seat[0]) { errs.push(`${where}: its seat cushion is not what paints tile ${x},${e.y} (an earlier paint region covers it)`); break; }
        } else { // 5
          for (const r of paint) if (r.x < e.x + w && r.x + r.w > e.x && r.y <= e.y && r.y + r.h > e.y) errs.push(`${where}: look paint (${r.obj || r.kind}@${r.x},${r.y} ${r.w}x${r.h}) covers its tiles: they stay unpainted under the coil`);
          for (const d of decor) {
            const b = boxOf(d);
            if (Math.min(b.x1, e.x + w) - Math.max(b.x0, e.x) > 0.05 && Math.min(b.foot, e.y + 1) - Math.max(b.top, e.y) > 0.05) errs.push(`${where}: decor ${d.prop}@${d.x},${d.y} covers its tiles`);
          }
        }
        for (const d of decor) if (d.prop === 'dryer-vent' && dist(d, { ...e, w, h: 1 }) < VENT_GAP) errs.push(`${where}: a dryer vent (a coil look-alike) ${dist(d, { ...e, w, h: 1 }).toFixed(1)} tiles away at ${d.x},${d.y} (keep ${VENT_GAP}+)`); // 6
        listed.push(`${where}: ${e.seat ? 'a seat (its own cushion)' : 'a coil, its tiles unpainted'}`);
        ok(errs);
      }
      paint.forEach((r) => { // 4: seat fabric only over a seat spring; no other plump fabric patterned like a seat
        if (r.obj !== 'fabric') return;
        const where = `${def.id} fabric@${r.x},${r.y} ${r.w}x${r.h}`, errs = [];
        if (r.seat && !springs.some((e) => e.seat && e.x === r.x && e.y === r.y && (e.w || 2) === r.w)) errs.push(`${where}: \`seat\` fabric that is not over a seat spring (it would look bouncy)`);
        if (!r.seat && SEAT_PATTERNS.has(r.pattern || 'plain')) {
          let full = r.round ?? true;
          for (let y = r.y; full && y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (!solid(x, y) || first(x, y) !== r) { full = false; break; }
          if (full && !SEAT_LOOK_EXEMPT.some((a) => a.room === def.id && a.x === r.x && a.y === r.y)) errs.push(`${where}: plump ${r.pattern} fabric that is not a seat spring's cushion (a seat's pattern: only seats look bouncy; plain, knit or flat-topped)`);
        }
        ok(errs);
      });
    }
  }
}
// ---- Request 31 (issue #64): block pictures and what the fights draw ----
//   - a look paint region with `pic` (a block drawn as a real thing: Gargy's box of cards) covers solid tiles only,
//     is what paints each of them (the first region over it), and its picture exists (data/assets.js);
//   - every prop a fight draws (its boss's art()) exists, and none is a kind retired from the fights (`noFight`: the
//     cricket-sized throw pillow).
{
  const files = new Set(ASSET_FILES);
  const { BOSSES } = await import('../game/src/bosses/index.js');
  for (const zone of ZONES) {
    if (typeof zone.n === 'number' && zone.n >= 98) continue;
    for (const def of zone.rooms) {
      const room = new Room(def, zone);
      const paint = [...(LOOK[def.id]?.paint || []), ...(def.paint || [])].map((p) => ({ ...p, w: p.w || 1, h: p.h || 1 }));
      const first = (x, y) => paint.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
      for (const r of paint.filter((q) => q.pic)) {
        const where = `${def.id} ${r.obj}@${r.x},${r.y} ${r.w}x${r.h} (pic ${r.pic})`, errs = [];
        if (!files.has(`props/${r.pic}.webp`)) errs.push(`${where}: no picture props/${r.pic}.webp`);
        if (!r.obj) errs.push(`${where}: a block picture needs an obj painter (its stand-in until the picture arrives)`);
        for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) {
          // [issue #71] a checkpoint or secret set into a block (bed-closet's flag at 20,33, pan-high's song seed in the
          // cereal): its tile is open, drawn over the picture (a picCut picture shows it as a hole)
          if (!BLOCK_KINDS.has(room.base[y * room.tw + x]) && room.entities.some((e) => (e.type === 'checkpoint' || e.type === 'secret') && e.x === x && e.y === y)) continue;
          // [issue #73] a gate's tiles (solid while shut: the photo frame's side) and a picture's clear middle (picHole)
          // (only where the picture leaves the gate out while it is open: a picGap over it, or the gate drawn as a picture)
          const gp = r.picGap, inGap = gp && x >= gp[0] && x < gp[0] + gp[2] && y >= gp[1] && y < gp[1] + gp[3];
          if (!BLOCK_KINDS.has(room.base[y * room.tw + x]) && room.entities.some((e) => e.type === 'gate' && (inGap || LOOK[def.id]?.gatePics?.[e.id]) && x >= e.x && x < e.x + (e.w || 1) && y >= e.y && y < e.y + (e.h || 1))) continue;
          if (r.picCut && !BLOCK_KINDS.has(room.base[y * room.tw + x])) continue; // [issue #74] picCut: an open tile is drawn as a hole (att-boxes' cache in the books)
          if (r.picHole && x >= r.picHole[0] && x < r.picHole[0] + r.picHole[2] && y >= r.picHole[1] && y < r.picHole[1] + r.picHole[3]) continue;
          if (!BLOCK_KINDS.has(room.base[y * room.tw + x])) errs.push(`${where}: tile ${x},${y} is not solid (a block picture covers its block exactly)`);
          else if (first(x, y) !== r) errs.push(`${where}: tile ${x},${y} is painted by an earlier region`);
        }
        listed.push(`${where}: a block drawn as a picture`);
        if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++;
      }
      for (const e of room.entities.filter((q) => q.type === 'boss')) {
        const props = BOSSES[e.boss]?.art?.(e, null)?.props || [], where = `${def.id} boss ${e.boss}`, errs = [];
        for (const k of props) {
          const f = k.includes('/') ? k : `props/${k}.webp`;
          if (!files.has(f)) errs.push(`${where}: draws ${k}, no picture ${f}`);
          if (DECOR_SCALE[k]?.noFight) errs.push(`${where}: draws ${k}, retired from the fights (now ${typeof DECOR_SCALE[k].noFight === 'string' ? DECOR_SCALE[k].noFight : DECOR_SCALE[k].retired})`); // [issue #68] noFight may name what the fight draws instead
        }
        if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++;
      }
    }
  }
}
const hideExemptHit = new Set();
// ---- Request 29 (issue #62): hiding spots at house scale (design/changes/req29-hides-springs.md section 5, hide rules 1-3) ----
//   1. every release hide names its art: a kind in data/hide-art.js or a code-drawn one (CODE_HIDES: the crack); no grid
//      marker, no default, no retired or scenery kind (a cushion, a sock, a bottle cap), the hide log only in Duchess's
//      tanks; every picture it draws exists (data/assets.js);
//   2. no two hides share an x and y;
//   3. a hide's drawn box (its picture placed on its opening; a crack 1.6 x 0.6 tiles) keeps 0.25 tiles from a sign's
//      note, an item or crumb cache, a doorway, a save crack, a checkpoint flag, a den door and another hide's drawn
//      box, and its feet are on a top across 80% of its width;
//   and its family's scenery (the sock-long by a sock cuff) keeps 8 tiles from it.
{
  const files = new Set(ASSET_FILES), GAP = 0.25, LOG_ROOMS = new Set(['tank-sand', 'bed-lair']), FAMILY_GAP = 8;
  const KEEP = /the item|crumbs|doorway|save crack|den door/;
  // the notes' markers and the flags as the game places and draws them (notes.js markerSpot, render.js: the flag's pole
  // stands at the tile's middle, 0.75 tile tall, its pennant 15 px to one side)
  const { Game } = await import('../game/src/game.js');
  const { MARKER } = await import('../game/src/notes.js');
  const live = (id) => { // (a room that won't start can't have its badges checked: that is a failure, not a skip)
    try { const g = new Game(ZONES); g.startAt(id, undefined, undefined, { party: ['pip'], items: [] }); return g; }
    catch (err) { fail++; failures.push(`${id}: the game would not start the room to place its notes and flags (${err.message}): hide rule 3 unchecked there`); return null; }
  };
  const T = 40;
  for (const zone of ZONES) {
    if (typeof zone.n === 'number' && zone.n >= 98) continue;
    for (const def of zone.rooms) {
      const room = new Room(def, zone), off = keepOff(room).filter((o) => KEEP.test(o.what));
      if (room.entities.some((e) => e.type === 'hide') && room.entities.some((e) => e.type === 'sign' || e.type === 'checkpoint')) {
        const g = live(def.id);
        for (const sg of g?.signs || []) if (sg.mx != null) {
          const m = MARKER[sg.mark] || MARKER.hover;
          // (the note is drawn over a hiding spot's picture: the picture must not reach its badge, bobbing)
          off.push({ what: `the note's marker of the sign at ${sg.tx ?? '?'},${(sg.gy ?? 0) - 1}`, gap: 0, b: [(sg.mx - m.rT) / T, (sg.my - m.rT - m.bob) / T, (sg.mx + m.rT) / T, (sg.my + m.rT + m.bob) / T] });
        }
        for (const ck of g?.checkpoints || []) off.push({ what: `the checkpoint flag at ${ck.tx},${ck.ty}`, b: [ck.tx + 0.45, ck.ty + 1 - 0.8, ck.tx + 0.9, ck.ty + 1] });
      }
      const at = (x, y) => (x < 0 || x >= room.tw || y < 0 ? K.EMPTY : y >= room.th ? K.SOLID : room.base[y * room.tw + x]);
      const hides = room.entities.filter((e) => e.type === 'hide' || e.type === 'hideSmall');
      const decor = [...(def.decor || []), ...(LOOK[def.id]?.decor || [])].filter((d) => d.prop && !d.gecko);
      const drawn = hides.map((e) => {
        const pic = hidePicOf(e, room.entities), cx = e.x + (e.w || 1) / 2, foot = e.y + 1;
        const b = CODE_HIDES.has(pic) ? { x0: cx - 0.8, x1: cx + 0.8, top: foot - 0.2, foot, w: 1.6, h: 0.6 } : hideBox(e, pic);
        return { e, pic, b };
      });
      const seen = new Map();
      for (const { e, pic, b } of drawn) {
        const kind = hideArtOf(e), where = `${def.id} hide@${e.x},${e.y} (${pic})`, errs = [];
        // 1
        if (e.type === 'hide' && !e.art) errs.push(`${where}: no art named (a grid marker or the default): name a kind from data/hide-art.js or 'crack'`);
        if (DECOR_SCALE[kind]?.retired) errs.push(`${where}: ${kind} is retired (now ${DECOR_SCALE[kind].retired})`);
        else if (!CODE_HIDES.has(kind) && !HIDE_ART[kind]) errs.push(`${where}: '${kind}' is not a hiding-spot kind (data/hide-art.js): drawn at the cricket's scale with a way in`);
        if (kind === 'hide-log' && !LOG_ROOMS.has(def.id)) errs.push(`${where}: a hide log outside Duchess's tanks (logs belong in a reptile tank)`);
        if (pic && !CODE_HIDES.has(pic) && !files.has(`props/${pic}.webp`)) errs.push(`${where}: no picture props/${pic}.webp`);
        // 2
        const key = `${e.x},${e.y}`;
        if (seen.has(key)) errs.push(`${where}: a second hiding spot at ${key}`); else seen.set(key, e);
        // 3
        if (b) {
          const parts = b.parts || [[b.x0, b.top, b.x1, b.foot]]; // its silhouette (tenths of its width)
          const hit = (x0, y0, x1, y1, G = GAP) => parts.some(([px0, py0, px1, py1]) => Math.min(x1 + G, px1) - Math.max(x0 - G, px0) > 0 && Math.min(y1 + G, py1) - Math.max(y0 - G, py0) > 0);
          for (const o of off) if (hit(...o.b, o.gap ?? GAP)) errs.push(`${where}: its picture (${b.x0.toFixed(1)}-${b.x1.toFixed(1)}) is over or within ${o.gap ?? GAP} of ${o.what}`);
          for (const q of drawn) if (q.e !== e && q.b && (q.b.parts || [[q.b.x0, q.b.top, q.b.x1, q.b.foot]]).some((r) => hit(...r))) errs.push(`${where}: its picture is over or within ${GAP} of the hiding spot at ${q.e.x},${q.e.y}`);
          let sup = 0;
          for (let x = Math.floor(b.x0); x < Math.ceil(b.x1); x++) if (STANDABLE.has(at(x, e.y + 1)) && !BLOCK_KINDS.has(at(x, e.y))) sup += Math.min(x + 1, b.x1) - Math.max(x, b.x0);
          if (sup / b.w < 0.8 - 1e-6) errs.push(`${where}: its picture stands on a top across ${Math.round((sup / b.w) * 100)}% of its width (needs 80%)`);
          // its family's scenery keeps away (a scenery sock-long by a sock's cuff)
          const fam = HIDE_ART[kind]?.family;
          if (fam) for (const d of decor) if (d.prop === fam && dist(d, { x: b.x0, y: b.top, w: b.w, h: b.h }) < FAMILY_GAP) errs.push(`${where}: a ${fam} (scenery of its family) ${dist(d, { x: b.x0, y: b.top, w: b.w, h: b.h }).toFixed(1)} tiles away at ${d.x},${d.y} (keep ${FAMILY_GAP}+)`);
          listed.push(`${where}: drawn ${b.x0.toFixed(1)}-${b.x1.toFixed(1)} x ${b.top.toFixed(1)}-${b.foot.toFixed(1)}${b.mouth ? `, opening ${b.mouth[0].toFixed(1)}-${b.mouth[1].toFixed(1)} from ${b.mouthTop.toFixed(2)}` : ' (a crack in the floor)'}, on ${Math.round((sup / b.w) * 100)}% top`);
        }
        if (errs.length && HIDE_EXEMPT.some((a) => a.room === def.id && a.x === e.x && a.y === e.y)) { hideExemptHit.add(`${def.id} ${e.x},${e.y}`); pass++; continue; }
        if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++;
      }
    }
  }
}
HIDE_EXEMPT.forEach((a) => { if (!hideExemptHit.has(`${a.room} ${a.x},${a.y}`)) { fail++; failures.push(`stale HIDE_EXEMPT entry ${a.room} ${a.x},${a.y}: it no longer breaks a hide rule`); } });
SEAT_LOOK_EXEMPT.forEach((a) => {
  if (!(LOOK[a.room]?.paint || []).some((r) => r.x === a.x && r.y === a.y && r.obj === 'fabric' && SEAT_PATTERNS.has(r.pattern || 'plain'))) { fail++; failures.push(`stale SEAT_LOOK_EXEMPT entry ${a.room} ${a.x},${a.y}: no seat-patterned fabric there`); }
});
DECOR_PENDING.forEach((a, i) => { if (!pendingHit.has(i)) { fail++; failures.push(`stale DECOR_PENDING entry ${a.room} ${a.prop}@${a.x},${a.y}: it no longer breaks a rule (remove it)`); } });
DECOR_EXEMPT.forEach((a) => {
  const def = ZONES.flatMap((z) => z.rooms).find((r) => r.id === a.room);
  if (!def || ![...(def.decor || []), ...(LOOK[a.room]?.decor || [])].some((d) => same(a, a.room, d))) { fail++; failures.push(`stale DECOR_EXEMPT entry ${a.room} ${a.prop}@${a.x},${a.y}: no such placement`); }
});

if (opt('--screens')) { writeFileSync(opt('--screens'), JSON.stringify(screens, null, 1)); console.log('wrote', opt('--screens')); }
if (args.includes('--list')) for (const l of listed) console.log('  ' + l);
for (const p of pending) console.log('  PENDING', p);
for (const f of failures) console.log('  FAIL', f);
console.log(`decor-check: ${pass} ok, ${fail} failed${pending.length ? `, ${pending.length} pending (a later part fixes them)` : ''}`);
process.exit(fail ? 1 : 0);
