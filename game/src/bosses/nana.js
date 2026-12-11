// Nana, the New Caledonian giant gecko (zone 10, the Attic): the lullaby. Builder D; [#81] at her real size.
// Built on base.js (phases, checkpoints, tells, Gentle Mode, losing restarts the phase).
//
// [#81] She is a real 37-cm giant gecko (~13 T tall as she clings, tail curled) on the bricks beside the chimney
// breast, fixed in the room, facing out over her corner of the attic (the arena, cols 12-37, closed by tea chests;
// the way in is the crawl under them). Her body is a climb: one-way ledges on her toes, knee, forearm, raised hand
// and head (LEDGES, written into the grid from her state: base.js ledges). Resting on her head she lifts you (a
// power-8 spring: rise 8.00) onto the bell's hanging bar, 7 rows up (one row of margin).
//   Phase 1: she growls and sweeps, always after a tell (the tail tip wiggles at the height it will sweep): low (her
//            tail lashes along the floor and the low rafters, rows 27-34; the coil she rests it on is gone) or
//            high (she leans out from the bricks and her tail whips over the rafters and up past the bar, rows
//            13-27, from past her body's edge; her raised hand and head are gone from under you). Both reach the
//            chests (X1), so nothing in her corner is out of reach. Hide in a floor
//            crack or be on the other level. Kick each of the three music stones once to light it: the fork on
//            the floor, the glass on the rafter, the bell on its bar (climb her, ride the lift). Ends: three lit.
//   Phase 2: each stone glows the colour of the voice it wants (fork low, glass middle, bell high); the trio
//            portraits with that voice glow too. Swap and chirp at each stone with the right voice (a stone hears
//            9 T: the bell from her head or the bar). Sweeps go on, faster but less often. Ends: all sung.
//   Phase 3: the chorus. No sweeps. Rings close on the cricket on the beat (72 BPM = 50 frames,
//            the game clock); press Chirp on the beat (+/-150 ms). Nothing fails: every good
//            chirp makes the chorus louder (every rescued cricket and every Not-Cricket met
//            joins). 16 beats, then Nana yawns, sings along a little and falls asleep: Chip free.
//   After: her post lines, then the ending story (the zone-complete card is skipped: final).
//
// Entity: { type:'boss', boss:'nana', x, y, cricket:'chip', checkpoints:[[x,y]x3] }
// No DOM in the sim parts; Audio.cue schedules on the game clock (no-op in node).
import { TILE, DT } from '../../data/movement.js';
import { makeBoss } from './base.js';
import * as Geckos from '../geckos.js';
import * as S from '../sprites.js';
import * as Audio from '../audio.js';
import { voiceOf } from '../meta.js';
import { line } from '../lines.js';
import { constant } from '../world.js'; // [issue 11] frozen module constants: a rewind shares them

const T = TILE;
const X0 = 12 * T, X1 = 38 * T;                        // [#81] her reach: the bricks to the tea chests
// [#81] a high sweep is her tail raised past her own body's edge: it sweeps from there to the chests (her head, her
// raised hand and the bell's bar above her are behind it); a low one lashes from her coil at the bricks
const X0_HIGH = 18.5 * T;
const BANDS = constant({ low: [27 * T, 34 * T], high: [13 * T, 27 * T] }); // [#81 review] high reaches the bell's bar
const STONES = constant([
  { id: 'fork', prop: 'music-stone-fork', voice: 'low', x: 22, y: 33, note: 0 },    // on the floor, by her feet
  { id: 'glass', prop: 'music-stone-glass', voice: 'mid', x: 30, y: 25, note: 2 },  // on the rafter, by Chip's shoebox
  { id: 'bell', prop: 'music-stone-bell', voice: 'high', x: 15, y: 14, note: 4 },   // on its bar above her head
]);
// [#81] where she is drawn (render) and where her parts are (sim): art px (idle canvas, 781 x 1490, as painted:
// head up and left) -> room px. 0.0086 T an art px (12.8 T tall); art x 0 on col 12, the coil's foot (art y 1484)
// just under the floorboards' top (row 34.45).
const ART = constant({ x: 12 * T, y: 34.45 * T, k: 0.0086 * T, foot: 1484 });
// Her footholds (tiles; a run of one-way tiles at row y from col x, w wide), each fitted to the drawing (the top of a
// toe, the knee, the forearm, the crown). low: gone while her tail lashes low (the coil is her tail); high: gone
// while she leans out for a high sweep (her raised hand and head move).
export const LEDGES = constant([
  { id: 'foot', x: 15, y: 32, w: 1 },               // her near hind foot's top toe
  { id: 'tail', x: 16, y: 32, w: 2, low: true },    // the coil of her tail
  { id: 'toe', x: 13, y: 30, w: 1 },                // her far hind foot's middle toe
  { id: 'knee', x: 15, y: 29, w: 1 },               // her knee
  { id: 'hand', x: 13, y: 28, w: 1 },               // her lower fore hand's bottom toe
  { id: 'arm', x: 12, y: 26, w: 4 },                // that hand's top and her forearm to the elbow
  { id: 'paw', x: 12, y: 24, w: 2, high: true },    // her raised hand
  { id: 'head', x: 13, y: 22, w: 2, high: true },   // the top of her head
]);
export const HEAD = LEDGES[7], BAR = 15;                      // the lift: head row 22 -> the bar's top row 15 (rise 8)
const LIFT = 8, STILL = 12;                            // spring power (tiles); frames resting on her head first
const SWEEP_V = constant({ 1: 0.5 * T, 2: 0.68 * T }); // [#81] px a frame over her 26-T reach (was 1.25 / 1.7 T over 83)
const REST = constant({ 1: 230, 2: 340 });             // frames between sweeps (phase 2: faster, less often)
const SHOEBOX = constant({ x: 33.2 * T, y: 26 * T });  // Chip's shoebox on the glass's rafter
const VOICE_COLOR = constant({ low: '#9DB2E0', mid: '#E8B85A', high: '#E8846F' });
const VOICE_NAME = constant({ low: 'low', mid: 'middle', high: 'high' });
const BEAT = 50, BEATS = 16, WINDOW = 9;               // 72 BPM; +/-150 ms
// [issue #68] render only: each music stone drawn about true size (tiles tall: a 14 cm tuning fork on its block, an
// 11 cm glass, an 11 cm bell), towering over the cricket; its kick box stays the tile at its foot
const STONE_H = { fork: 5.5, glass: 4.5, bell: 4.5 };
const STONE_W = { fork: 5.5 * 193 / 434, glass: 4.5 * 270 / 366, bell: 4.5 * 254 / 433 };
const STONE_HEAR = 9;                                  // [fixer] tiles: a stone hears its voice this far (was 6)
const NC_VOICE = constant({ peeper: 'peeper', soot: 'swift-chitter', velvet: 'bat-squeaks', beep: 'alarm' });
const ov = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const stoneBox = (s) => ({ x: s.x * T - 4, y: s.y * T - 8, w: T + 8, h: T + 8 });

function setHint(g, text) {
  // [issue 9] a card-only tip (no paper note, glint or read tracking): the phase hint shows while it's up
  // (the HUD card renders {chirp} etc. as key caps)
  g.signs = (g.signs || []).filter((s) => !s.nana);
  if (text) g.signs.push({ nana: true, kind: 'card', key: 'nana', x: 0, y: 0, w: 96 * T, text });
}

function chorusMembers(g) {
  const out = [];
  for (const id of g.rescued || []) if (id !== 'chip') out.push({ kind: 'cricket', id, voice: id });
  out.push({ kind: 'cricket', id: 'pip', voice: 'pip' });
  for (const id of g.meta?.notCrickets || []) if (NC_VOICE[id]) out.push({ kind: 'npc', id, voice: NC_VOICE[id] });
  return out;
}
// [art] the stones, Chip, and the chorus that came along (drawn in phase 3)
function nanaArt(g) {
  const crickets = { chip: ['idle', 'leap'] }, props = STONES.map((s) => s.prop);
  for (const m of g ? chorusMembers(g) : []) {
    if (m.kind === 'npc') props.push(`sprites/npcs/${m.id}.webp`);
    else crickets[m.id] = ['idle', 'chirp'];
  }
  return { props, crickets };
}

// [#81] the band a sweep is moving through (its tell included), or null while she rests
const sweeping = (b) => (b.mode === 'tell' || b.mode === 'sweep' || b.mode === 'retract') ? b.band : null;
// her footholds as they are now: all of them while she's still; the coil gone while her tail lashes low, her raised
// hand and head while she leans out high; none once she sleeps
function ledgesFor(b) {
  if (b.done) return null;
  const band = sweeping(b);
  return LEDGES.filter((l) => !(l.low && band === 'low') && !(l.high && band === 'high'));
}
// write them only when they change (a phase start always rewrites them: the restart clears first)
function setLedges(b, force = false) {
  const list = ledgesFor(b), key = list ? list.map((l) => l.id).join(',') : '';
  if (!force && key === b.ledgeKey) return;
  b.ledgeKey = key; b.ledges(list && list.length ? list : null);
}
// the cricket standing on a foothold (feet on its row, over its columns)
const standsOn = (p, l) => p.state === 'ground' && Math.abs(p.y + p.h - l.y * T) < 2 && p.x + p.w > l.x * T && p.x < (l.x + l.w) * T;

// [#81 review] the band a sweep is moving through, shaded from where it starts to its front, with its edges marked
// [#86] painted behind her, its wash and edges fading in from where it starts and out past its front: no hard-edged
// pale box over her body
function swish(b, c, band) {
  const [t0, t1] = BANDS[band], sx = band === 'high' ? X0_HIGH : X0;
  const end = b.mode === 'tell' ? sx + 3 * T : Math.max(sx + 3 * T, b.front + 20), tell = b.mode === 'tell';
  const x1 = end + 1.5 * T, u = (x) => Math.max(0, Math.min(1, (x - sx) / (x1 - sx))), full = u(Math.min(sx + 5 * T, end));
  const wash = (col, k0, k1) => { const gr = c.createLinearGradient(sx, 0, x1, 0); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(full, `rgba(${col},${k0})`); gr.addColorStop(Math.max(full, u(end)), `rgba(${col},${k1})`); gr.addColorStop(1, `rgba(${col},0)`); return gr; };
  c.save(); c.fillStyle = wash('250,240,224', tell ? 0.1 : 0.16, tell ? 0.14 : 0.42); c.fillRect(sx, t0, x1 - sx, t1 - t0);
  c.strokeStyle = wash('244,235,221', 0.55, 0.55); c.lineWidth = 3; c.setLineDash([14, 12]);
  for (const y of [t0, t1]) { c.beginPath(); c.moveTo(sx, y); c.lineTo(x1, y); c.stroke(); }
  c.restore();
}
// [#86] her real tail: one painted tail (lash-tail.webp: her skin and bands, thick at the left, tapering to its tip)
// bent in thin slices along a smooth curve. It leaves her rump where her coil does, hooks out past her body's edge,
// then snakes along its band (high: it rises behind her back first); the tell: it uncoils to a short length and its
// tip wiggles at the band's height. out: draw only past this x (the part in front of the rafters and stones).
const TAIL_ART = constant({ file: 'sprites/geckos/nana/lash-tail.webp', r: 1.02 * T, h: 230 / 209 }); // r: her tail's radius at its root; h: the picture's height over the root's
const HOOK = constant({
  low: [[16.95, 30.4], [17.45, 31.6], [18.6, 32.2], [19.8, 31.7]],
  high: [[16.95, 30.4], [17.45, 31.6], [18.7, 32.2], [20.2, 31.4], [21.1, 29], [21.45, 26.4], [21.8, 23.9], [22.5, 22.1]],
});
function tailCurve(b, t, band) {
  const [t0, t1] = BANDS[band], high = band === 'high', mid = high ? 21 * T : (t0 + t1) / 2, amp = high ? 3.2 * T : (t1 - t0) / 2 - 0.9 * T;
  const pts = HOOK[band].map(([x, y]) => [x * T, y * T]), [hx, hy] = pts[pts.length - 1], root = pts[0][0];
  const tell = b.mode === 'tell', end = tell ? 23 * T : Math.max(23 * T, b.front + 20);
  const n = Math.max(1, Math.round((end - hx) / (1.2 * T)));
  for (let i = 1; i <= n; i++) {
    const x = hx + (end - hx) * i / n, u = (x - root) / (end - root), rise = Math.min(1, (x - hx) / ((high ? 1.5 : 3) * T)), e = rise * rise * (3 - 2 * rise);
    let y = hy + (mid - hy) * e;
    if (tell) y += Math.sin(t * 0.9) * 22 * u * u * e;
    else y += Math.sin(t / 4 - u * (high ? 5 : 7)) * amp * 0.8 * e * Math.min(1, (x - hx) / (6 * T) + 0.2);
    pts.push([x, y]);
  }
  // a Catmull-Rom curve through them, then even steps along it
  const cl = [], P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 12; j++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)], k = j / 12;
    cl.push([0, 1].map((q) => 0.5 * (2 * p1[q] + (p2[q] - p0[q]) * k + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * k * k + (3 * p1[q] - p0[q] - 3 * p2[q] + p3[q]) * k * k * k)));
  }
  cl.push(pts[pts.length - 1]);
  const STEP = 5, out = [];
  let left = 0;
  for (let i = 1; i < cl.length; i++) {
    const [ax, ay] = cl[i - 1], dx = cl[i][0] - ax, dy = cl[i][1] - ay, d = Math.hypot(dx, dy);
    let s = left;
    for (; s < d; s += STEP) out.push([ax + dx * s / d, ay + dy * s / d]);
    left = s - d;
  }
  // the tell's first frames: it uncoils
  const grown = tell ? Math.min(1, 0.3 + 0.7 * (b.tellFrames - b.mt) / 14) : 1;
  return { pts: out.slice(0, Math.max(8, Math.round(out.length * grown))), step: STEP, end };
}
function drawTail(b, c, t, band, out = null) {
  const img = S.get(TAIL_ART.file);
  if (!img) return;
  const { pts, step, end } = tailCurve(b, t, band), n = pts.length, H = 2 * TAIL_ART.r * TAIL_ART.h, sw = img.width / n;
  const ang = (i) => { const p = pts[Math.max(0, i - 2)], q = pts[Math.min(n - 1, i + 2)]; return Math.atan2(q[1] - p[1], q[0] - p[0]); };
  const fade = 0.8 * T / step; // its root melts into her rump
  c.save();
  if (out != null) { c.beginPath(); c.rect(out, 0, 96 * T, 36 * T); c.clip(); }
  for (let i = 0; i < n; i++) {
    const a = ang(i), soft = i < fade, turn = Math.abs(Math.atan2(Math.sin(ang(i + 1) - a), Math.cos(ang(i + 1) - a))) * TAIL_ART.r * (1 - i / n); // how far the outside of a bend opens
    c.save();
    if (soft) c.globalAlpha *= (i + 0.5) / fade;
    c.translate(pts[i][0], pts[i][1]); c.rotate(a);
    const w = soft ? step + turn : step + 1 + turn;
    c.drawImage(img, i * sw, 0, Math.min(img.width - i * sw, sw * w / step), img.height, -turn / 2, -H / 2, w, H);
    c.restore();
  }
  c.restore();
  // motion swish lines behind the tip
  if (b.mode === 'sweep') { const tip = pts[n - 1]; c.save(); c.strokeStyle = 'rgba(244,235,221,0.6)'; c.lineWidth = 3; for (let kk = -1; kk <= 1; kk++) { c.beginPath(); c.moveTo(end - 30, tip[1] + kk * 34); c.lineTo(end - 160, tip[1] + kk * 34); c.stroke(); } c.restore(); }
}

export default makeBoss('nana', {
  sfx: ['bat-squeaks', 'gecko-growl', 'gecko-snore', 'swift-chitter'], // [issue 14] the recorded effects the fight plays (src/zone-sfx.js loads them with the zone)
  art: (e, o) => nanaArt(o.game), // [art] what the fight draws (room-art.js loads it before the lair shows)
  phases: 3, len: 980,
  // [#81] the arena camera frames her, head to coil (she stays put on the bricks)
  // (render only: from the cricket's height) her, head to coil, while you're low; her head, the bar and the bell while
  // you're up on her, so the goal shows from her shoulders
  focus(b) {
    const p = b.game.player;
    // (and her corner out to the right, nearly a view wide: her corner fills the view, not the chimney breast's bricks)
    const x1 = Math.min(42 * T, 11.5 * T + 0.9 * (b.game.camera?.vw || 0));
    // [#84] the chorus sings along the floor, wherever the last stone was sung from: from up on her or on the bar, out
    // (as far as it takes: a phone, about 0.5x) to the floorboards, the cricket still in view
    if (b.phase === 3) {
      const up = p.y + p.h < 28 * T;
      b._camHigh = false;
      return { x0: 11.5 * T, y0: 20.2 * T, x1, y1: (up ? 36 : 34.5) * T, minZoom: up ? 0.45 : undefined };
    }
    // [#81 review] with a little hysteresis: up at her forearm (row 26), back down only below her hand (row 29) or away
    const fy = p.y + p.h;
    if (!b._camHigh && fy <= 26.5 * T && p.cx < 21 * T) b._camHigh = true;
    else if (b._camHigh && (fy > 29.5 * T || p.cx > 22 * T)) b._camHigh = false;
    return b._camHigh ? { x0: 11.5 * T, y0: 10.3 * T, x1, y1: 28.5 * T } : { x0: 11.5 * T, y0: 20.2 * T, x1, y1: 34.5 * T };
  },
  // [#85] render-only: how strongly the cricket wears its paper-and-ink rim (render.js drawPlayer), 0..1: over her body
  // and the bell on its bar, where a tan cricket sank into her tan skin and the brass; as everywhere else off her
  playerRim(b, p) {
    return p.cy < 8 * T ? 0 : Math.max(0, Math.min(1, (20 * T - p.cx) / T));
  },
  quietBeacon: (b) => b.phase === 3 && !b.done, // [#84] the HUD's rhythm strip (Chip's chirps) stays off the chorus line
  frameAfter: (b) => b.after != null && b.after < 9999, // [#84] she falls asleep in view, till the ending takes over
  start(b, g) {
    b.x = 15 * T; b.y = 34 * T; b.facing = -1;
    b.stones = b.stones || STONES.map((s) => ({ ...s }));
    b.front = X0; b.band = null; b.sweeps = 0; b.pose = 'idle'; b.growl = 0; b.pops = []; b.perchT = 0; b.liftT = 0;
    g.portraitGlow = null;
    b.glowF = null; // [#81 review] her footholds glow from when you first reach her corner in each phase
    b.ledges(null); b.ledgeKey = null; // [#81] a (re)start clears her footholds, then rebuilds them (below)
    if (g.rescued?.has('chip')) { b.done = true; b.asleep = true; b.mode = 'asleep'; b.pose = 'sleep'; b.after = 9999; setHint(g, null); return; }
    if (b.phase === 1) { for (const s of b.stones) { s.lit = false; s.sung = false; } b.mode = 'idle'; b.cool = 100; setHint(g, line('nana.p1')); }
    if (b.phase === 2) { for (const s of b.stones) { s.lit = true; s.sung = false; } b.mode = 'idle'; b.cool = 220; setHint(g, line('nana.p2')); } // [fixer] a breather first
    if (b.phase === 3) {
      for (const s of b.stones) { s.lit = true; s.sung = true; }
      b.mode = 'chorus'; b.beat0 = g.frame + 130; b.hits = 0; b.hitBeats = new Set(); b.cued = -1; // [fixer] the count-in is shorter (was 200)
      setHint(g, line('nana.chorus'));
      Audio.music('finale');
      for (let k = -4; k < BEATS; k++) Audio.cue(b.beat0 + k * BEAT, 'brush', { gain: k < 0 ? 0.45 : 0.8 });
    }
    setLedges(b, true);
  },

  tick(b, g) {
    const p = g.player, f = g.frame;
    if (b.phase < 3) {
      // ---- the sweep cycle ----
      if (b.mode === 'idle') {
        b.pose = 'idle';
        if (--b.cool <= 0) {
          b.band = b.sweeps % 2 === 0 ? 'low' : 'high';
          if (b.phase === 2 && b.rng() < 0.35) b.band = b.band === 'low' ? 'high' : 'low';
          const [t0, t1] = BANDS[b.band];
          b.mt = b.tell(X0 + 8 * T, (t0 + t1) / 2);
          b.mode = 'tell';
          if (b.phase === 1) { b.growl = 50; Audio.cue(f + 2, 'gecko-growl', { gain: 0.7 }); }
        }
      } else if (b.mode === 'tell') {
        if (--b.mt <= 0) { b.mode = 'sweep'; b.front = X0; b.hold = 18; const [t0, t1] = BANDS[b.band]; g.emit('tailSweep', { x: X0 + 10 * T, y: (t0 + t1) / 2 }); }
      } else if (b.mode === 'sweep') {
        b.front = Math.min(X1, b.front + SWEEP_V[b.phase]);
        if (b.front >= X1 && --b.hold <= 0) b.mode = 'retract';
      } else if (b.mode === 'retract') {
        b.front -= 2 * T;
        if (b.front <= X0) { b.front = X0; b.mode = 'idle'; b.sweeps++; b.cool = REST[b.phase]; b.band = null; }
      }
      // [#81] a low sweep keeps her pose (her tail lashes, drawn in code); a high one is the lean
      if (b.liftT <= 0) b.pose = sweeping(b) === 'high' ? 'lean' : 'idle';
      if ((b.mode === 'sweep' || b.mode === 'retract') && b.band) {
        const [t0, t1] = BANDS[b.band];
        const body = { x: p.x + 3, y: p.y + 3, w: p.w - 6, h: p.h - 6 };
        if (!p.hidden && p.invuln === 0 && body.y + body.h > t0 && body.y < t1 && body.x < b.front && body.x + body.w > (b.band === 'high' ? X0_HIGH : X0)) b.hit(1, X0);
      }
      if (b.growl > 0) b.growl--;
    }
    setLedges(b);
    // [#81] her body is a climb. The first landing on her: a word. Resting on her head (STILL frames, not holding
    // Down) while she isn't leaning out, she lifts you: a power-8 spring onto the bell's bar.
    if (!b.done) {
      if (b.glowF == null && p.cx < X1) b.glowF = f;
      const head = standsOn(p, HEAD) && sweeping(b) !== 'high' && g.grid.at(Math.floor(p.cx / T), HEAD.y) === 3;
      if (head && !b.perchSaid) { b.perchSaid = true; g.toast(line('nana.perch'), 150); } // [#81 review] on her head, just before the lift
      b.perchT = head && Math.abs(p.vx) < 5 && !g.inp?.held?.down ? b.perchT + 1 : 0;
      if (b.perchT >= STILL) {
        b.perchT = 0; b.liftT = 30; b.pose = 'strike';
        p.bounce(LIFT, g.ctx); p.canFlutter = false; // [#81 review] a Feather flutter must never cut the lift short
        g.emit('sfx', { name: 'gecko-growl', x: p.cx, gain: 0.3, rate: 1.5 });
      }
      if (b.liftT > 0 && --b.liftT === 0) b.pose = 'idle';
    }

    if (b.phase === 1) {
      const kb = p.kickBox();
      for (const s of b.stones) if (!s.lit && kb && ov(kb, stoneBox(s))) {
        s.lit = true; g.emit('note', { i: s.note, x: (s.x + 0.5) * T, y: s.y * T }); g.emit('unlock', { x: (s.x + 0.5) * T, y: s.y * T });
      }
      if (b.stones.every((s) => s.lit) && (b.mode === 'idle' || b.mode === 'tell')) b.nextPhase();
    } else if (b.phase === 2) {
      // portraits glow for the voices still wanted
      const want = new Set(b.stones.filter((s) => !s.sung).map((s) => s.voice));
      const glow = {};
      for (const id of p.trio) { const v = voiceOf(id); if (v && want.has(v)) glow[id] = VOICE_COLOR[v]; }
      g.portraitGlow = glow;
      for (const e of g.fx) {
        if (e.f !== f || e.type !== 'chirp') continue;
        const v = voiceOf(e.d.id), cx = e.d.x, cy = e.d.y, r = STONE_HEAR * T; // [fixer] quicker recognition: a wider ear
        for (const s of b.stones) {
          if (s.sung || Math.hypot((s.x + 0.5) * T - cx, (s.y + 0.5) * T - cy) > r) continue;
          if (v === s.voice) { s.sung = true; g.emit('note', { i: s.note + 7, x: (s.x + 0.5) * T, y: s.y * T }); g.emit('unlock', { x: (s.x + 0.5) * T, y: s.y * T }); }
          else g.toast(line('nana.wants', { stone: line(`nana.${s.id}`), voice: VOICE_NAME[s.voice] }), 150);
        }
      }
      if (b.stones.every((s) => s.sung) && (b.mode === 'idle' || b.mode === 'tell')) { g.portraitGlow = null; b.nextPhase(); }
    } else if (b.phase === 3) {
      p.chirpMeter = Math.max(p.chirpMeter, 3);
      const last = b.beat0 + (BEATS - 1) * BEAT;
      // the chorus: on each beat, more voices the more good chirps
      const k = Math.round((f + 6 - b.beat0) / BEAT);
      if (k >= 0 && k < BEATS && k !== b.cued && b.beat0 + k * BEAT === f + 6) {
        b.cued = k;
        const all = chorusMembers(g), n = Math.min(all.length, 2 + b.hits * 2);
        for (let i = 0; i < n; i++) {
          const m = all[(i + k) % all.length];
          if ((i + k) % 2 === 0 || n >= all.length) Audio.cue(f + 6, m.voice, { gain: 0.18 + 0.03 * Math.min(10, b.hits), seed: m.id });
        }
      }
      for (const e of g.fx) {
        if (e.f !== f || (e.type !== 'chirp' && e.type !== 'tap')) continue;
        const kk = Math.round((f - b.beat0) / BEAT);
        if (kk < 0 || kk >= BEATS || b.hitBeats.has(kk) || Math.abs(f - (b.beat0 + kk * BEAT)) > WINDOW) continue;
        b.hitBeats.add(kk); b.hits++;
        b.pops.push({ f, x: p.cx, y: p.y - 10 });
        g.emit('chorusHit', { beat: kk, hits: b.hits });
      }
      if (b.mode === 'chorus' && f > last + 40) { b.mode = 'yawn'; b.mt = 150; setHint(g, null); Audio.cue(f + 4, 'gecko-growl', { gain: 0.35, rate: 0.6 }); }
      if (b.mode === 'yawn') {
        b.pose = b.mt > 100 ? 'strike' : 'idle';
        if (b.mt === 90 || b.mt === 60 || b.mt === 30) Audio.cue(f + 6, 'house', { pitch: 0.42, gain: 0.5, seed: 'nana' }); // she sings along, low
        if (--b.mt <= 0) {
          b.mode = 'asleep'; b.pose = 'sleep'; b.asleep = true;
          Audio.cue(f + 6, 'gecko-snore', { gain: 0.6 });
          // the rescue (final: no zone-complete card; the ending follows)
          b.done = true; b.after = 0; g.portraitGlow = null;
          b.ledges(null); b.ledgeKey = ''; // [#81] asleep: no footholds left (anyone on her drops, unhurt)
          b.chipTo = { x: p.cx + (p.cx > SHOEBOX.x ? -46 : 46), y: p.y + p.h }; // [fixer] where Chip lands (draw)
          g.rescue(b.cricket); g.levelComplete = true;
          g.emit('rescue', { cricket: b.cricket, x: SHOEBOX.x + 37, y: SHOEBOX.y - 20, boss: 'nana', final: true });
        }
      }
    }
  },

  // after the win (base calls this every step once done)
  after(b, g) {
    if (b.after == null || b.after >= 9999) return;
    b.after++;
    if (b.after === 60) g.emit('dialog', { key: 'geckos.nana.post', then: 'ending' }); // [polish-T] the ending starts as her lines close (meta-run handoff; it was 30 frames later, after a flash of the arena)
    if (b.after > 120) b.after = 9999;
  },

  // [#81] render-only: Nana at her real size on the bricks beside the chimney breast, behind the play (drawBack),
  // fixed in the room where her footholds are (ART); she nods off as the chorus grows and sleeps at the end. Her tail
  // is hidden on the rig while it sweeps (drawn in front, in draw()). For a high sweep she leans out (the lean frame).
  drawBack(b, c, R) {
    const g = b.game, t = R.t ?? g.frame;
    if (!b.rig) { b.rig = Geckos.create('nana'); Geckos.preload('nana'); }
    if (b._wiggle) { b.rig.wiggle(b._wiggle); b._wiggle = 0; }
    if (!Geckos.ready('nana')) return;
    const rig = b.rig;
    // [#86] while she sweeps, a whole body with no coil on it (bare; the lean has none either): the tail is drawTail's
    const band = sweeping(b);
    if (b.pose === 'lean' && rig.meta?.anims?.lean) rig.hold('lean', 0); else if (band === 'low' && rig.meta?.anims?.bare) rig.hold('bare', 0); else rig.setPose(b.pose === 'lean' ? 'idle' : b.pose);
    rig.showTail = !band; // [#86] either way the tail is what lashes: never a coil and a second tail
    const [ax, ay] = rig.anchor(), k = ART.k / 1;
    const sway = b.phase === 3 && !b.asleep ? Math.sin(((g.frame - (b.beat0 || 0)) / 50) * Math.PI) * 4 : 0;
    const x = ART.x + ax * k + sway, y = ART.y - (ART.foot - ay) * k + (b.asleep ? Math.sin(t / 40) * 2 : 0);
    // a soft shadow sits her on the bricks
    c.save(); c.globalAlpha = 0.1; c.fillStyle = '#2A1E16';
    c.beginPath(); c.ellipse(x + 10, y + 40, 781 * k * 0.4, 1400 * k * 0.46, 0, 0, 7); c.fill(); c.restore();
    rig.alpha = 1; // [#81] she is in the room now (not painted on the far wall): her footholds must read as solid
    // drowsy eyelids: the more the chorus sings, the lower they droop (phase 3). [final-G] drawn by the
    // rig in art space over both eyes (geckos.js _lids)
    // [polish-V] from fully open (a thin lid at the start read as a floating brow); geckos.js draws the lid inside the eye's rim
    const drowse = b.phase === 3 && !b.asleep ? Math.min(0.85, (b.hits || 0) * 0.07 + (b.mode === 'yawn' ? 0.4 : 0)) : 0;
    rig.lids = b.pose !== 'sleep' && drowse >= 0.12 ? drowse : 0;
    if (band) swish(b, c, band);
    rig.draw(c, x, y, k, -1);
    if (band) drawTail(b, c, t, band);
    b._head = rig.point('eye', x, y, k, -1); b._s = k; b._coil = { x: ART.x + 735 * k, y: ART.y - (ART.foot - 1290) * k };
    // [#81] her footholds glow softly the first few seconds of the fight (and of phase 2): teach the climb
    const glow = !b.done && b.phase < 3 && b.glowF != null ? Math.max(0, 1 - (g.frame - b.glowF) / 300) : 0;
    if (glow > 0) {
      c.save(); c.globalAlpha = glow * (0.55 + 0.25 * Math.sin(t / 7)); c.strokeStyle = '#F7D88A'; c.lineWidth = 3; c.lineCap = 'round';
      for (const l of ledgesFor(b) || []) {
        const y0 = l.y * T - 2;
        for (let i = 0; i < l.w * 2; i++) { const cx = (l.x + 0.25 + i * 0.5) * T; c.beginPath(); c.moveTo(cx - 6, y0 + 5); c.lineTo(cx, y0 - 1); c.lineTo(cx + 6, y0 + 5); c.stroke(); }
      }
      c.restore();
    }
  },

  draw(b, c, R) {
    const g = b.game, f = g.frame, t = R.t ?? f;
    // growl rings (the loud pulse)
    if (b.growl > 0) {
      c.save(); c.strokeStyle = `rgba(90,70,50,${(b.growl / 50) * 0.5})`; c.lineWidth = 5;
      for (let i = 0; i < 3; i++) { const r = 60 + ((50 - b.growl) * 6 + i * 70) % 260; const hx = b._head?.x ?? b.x + 120, hy = b._head?.y ?? 8 * T; c.beginPath(); c.arc(hx, hy, r, -0.9, 0.9); c.stroke(); c.beginPath(); c.arc(hx, hy, r, Math.PI - 0.9, Math.PI + 0.9); c.stroke(); }
      c.restore();
    }
    // Chip in the old shoebox on the glass's rafter ([#81] was by her chin), then hopping out after the rescue
    const sb = SHOEBOX;
    c.save(); c.fillStyle = '#C9A57A'; c.strokeStyle = '#5A4632'; c.lineWidth = 3;
    c.beginPath(); c.rect(sb.x, sb.y - 34, 74, 34); c.fill(); c.stroke();
    c.fillStyle = '#E8D9BC'; c.fillRect(sb.x + 4, sb.y - 30, 66, 6); c.restore();
    // [fixer] after the win Chip hops all the way down to land beside you (in view), not just out of the box
    const hop = b.done && b.after != null ? Math.min(1, b.after / 55) : 0;
    const x0 = sb.x + 37, y0 = sb.y - 18;
    const to = b.chipTo || { x: x0 + 120, y: y0 + 18 };
    const hx = x0 + (to.x - x0) * hop, hy = y0 + (to.y - y0) * hop - Math.sin(hop * Math.PI) * 140;
    R.drawCricketAt?.(c, 'chip', hx, hy, hop > 0 ? (to.x >= x0 ? 1 : -1) : -1, { look: hop > 0 && hop < 1 ? 'leap' : 'idle', scale: 0.9 });
    c.save(); c.strokeStyle = '#5A4632'; c.lineWidth = 3; c.beginPath(); c.moveTo(sb.x - 4, sb.y - 34); c.lineTo(sb.x + 78, sb.y - 34); c.stroke(); c.restore();

    // ---- the tail sweep ([#81 review] drawTail): all of it behind the rafters (drawBack); a low one, past her body, here
    // in front of them too ----
    const band = sweeping(b);
    if (band === 'low') drawTail(b, c, t, band, 19 * T);

    // [#81 review] the bell, out of view above you while you're down on the floor: a warm glow and its chains at the
    // top edge of the view, over her head, while it's still wanted
    const bell = (b.stones || []).find((q) => q.id === 'bell'), cam = g.camera;
    if (bell && !b.done && b.phase < 3 && !(b.phase === 1 ? bell.lit : bell.sung) && cam && cam.y > 11 * T) {
      const bx = (bell.x + 0.5) * T, top = cam.y, pulse = 0.7 + 0.25 * Math.sin(t / 9);
      const gr = c.createRadialGradient(bx, top, 6, bx, top, 3.2 * T);
      gr.addColorStop(0, b.phase === 2 ? VOICE_COLOR.high : '#F2C46D'); gr.addColorStop(1, 'rgba(242,196,109,0)');
      c.save(); c.globalAlpha = pulse; c.fillStyle = gr; c.beginPath(); c.arc(bx, top, 3.2 * T, 0, Math.PI); c.fill();
      c.globalAlpha = 0.9; c.strokeStyle = '#4A3A2C'; c.lineWidth = 4; c.setLineDash([9, 6]);
      for (const cx of [13.3 * T, 16.7 * T]) { c.beginPath(); c.moveTo(cx, top); c.lineTo(cx, top + 1.4 * T); c.stroke(); }
      c.restore();
    }
    // ---- the music stones ----
    for (const s of b.stones || []) {
      const x = (s.x + 0.5) * T, y = (s.y + 1) * T;
      let glow = null;
      if (b.phase === 2 && !s.sung && !b.done) glow = VOICE_COLOR[s.voice];
      else if (s.sung) glow = '#FFF3C8';
      else if (s.lit) glow = '#F2C46D';
      const H = (STONE_H[s.id] || 1.6) * T, gy = y - H * 0.45, gr0 = H * 0.75;
      if (glow) {
        const pulse = 0.55 + 0.3 * Math.sin(t / 8 + s.note);
        const gr = c.createRadialGradient(x, gy, 4, x, gy, gr0);
        gr.addColorStop(0, glow); gr.addColorStop(1, 'rgba(255,255,255,0)');
        c.save(); c.globalAlpha = pulse; c.fillStyle = gr; c.beginPath(); c.arc(x, gy, gr0, 0, 7); c.fill(); c.restore();
      }
      if (!R.drawProp?.(c, s.prop, x, y, H)) { c.save(); c.fillStyle = glow || '#A9B8C2'; c.strokeStyle = '#5A4632'; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 24, 18, 0, 7); c.fill(); c.stroke(); c.restore(); }
      if (b.phase === 2 && !s.sung && !b.done) { // a voice tag over the stone
        c.save(); c.font = 'bold 20px Nunito, sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = 'rgba(42,32,26,0.8)'; c.fillStyle = glow;
        const lbl = VOICE_NAME[s.voice]; c.strokeText(lbl, x, y - H - 14); c.fillText(lbl, x, y - H - 14); c.restore();
      }
    }

    // ---- the chorus ----
    if (b.phase === 3 && (!b.asleep || (b.after != null && b.after < 9999))) { // [#84] they stay when she drops off
      const p = g.player;
      // everyone who came along, along the floor, bobbing on the beat
      const all = chorusMembers(g).filter((m) => m.id !== p.id);
      const k = (f - b.beat0) / BEAT, onBeat = b.asleep ? 0 : Math.max(0, 1 - Math.abs(k - Math.round(k)) * 5);
      all.forEach((m, i) => {
        // [#81] along the floor of her corner, facing her
        const x = (20 + i * (17 / Math.max(1, all.length))) * T, y = 34 * T - onBeat * 8 * ((i + Math.round(k)) % 2);
        if (Math.abs(x - p.cx) < 40) return;
        if (m.kind === 'npc') R.drawNPC?.(c, m.id, x, y, { h: 50, t, facing: -1 });
        else R.drawCricketAt?.(c, m.id, x, y, -1, { look: onBeat > 0.5 ? 'chirp' : 'idle', t });
      });
      // rings closing on the cricket for the next beats
      for (let j = 0; j < BEATS; j++) {
        if (b.asleep) break;
        const bf = b.beat0 + j * BEAT, d = bf - f;
        if (d < -8 || d > 45) continue;
        const r = 26 + Math.max(0, d) * 4, hit = b.hitBeats.has(j);
        c.save(); c.globalAlpha = d < 0 ? 0.5 : 0.85; c.strokeStyle = hit ? '#F2C46D' : '#F4EBDD'; c.lineWidth = hit ? 7 : 4;
        c.beginPath(); c.arc(p.cx, p.cy, r, 0, 7); c.stroke(); c.restore();
      }
      // beat counter
      const done = Math.max(0, Math.min(BEATS, Math.floor(k) + 1));
      c.save(); c.textAlign = 'center'; c.font = 'bold 22px Nunito, sans-serif';
      if (!b.asleep) for (let j = 0; j < BEATS; j++) { c.fillStyle = b.hitBeats.has(j) ? '#F2C46D' : j < done ? 'rgba(244,235,221,0.45)' : 'rgba(244,235,221,0.18)'; c.beginPath(); c.arc(p.cx - (BEATS - 1) * 9 + j * 18, p.y - 70, 6, 0, 7); c.fill(); }
      c.restore();
    }
    // "Louder!" pops
    for (const pp of b.pops || []) {
      const a = (f - pp.f) / 45; if (a > 1) continue;
      c.save(); c.globalAlpha = 1 - a; c.textAlign = 'center'; c.font = `bold ${26 + a * 10}px Nunito, sans-serif`;
      c.lineWidth = 6; c.strokeStyle = 'rgba(42,32,26,0.85)'; c.fillStyle = '#F2C46D';
      const txt = line('nana.louder'); c.strokeText(txt, pp.x, pp.y - a * 50); c.fillText(txt, pp.x, pp.y - a * 50); c.restore();
    }
    if (b.pops && b.pops.length > 20) b.pops.splice(0, b.pops.length - 20);
    // Zzz once asleep
    if (b.asleep) {
      c.save(); c.font = 'bold 44px "Patrick Hand", sans-serif'; c.fillStyle = 'rgba(74,52,32,0.85)';
      for (let i = 0; i < 3; i++) { const ph = ((t / 60) + i / 3) % 1; c.globalAlpha = 1 - ph; c.fillText('z', (b._head?.x ?? b.x + 140) + 60 + ph * 80 + i * 6, (b._head?.y ?? 6 * T) - 40 - ph * 120); }
      c.restore();
    }
    return true;
  },
});
