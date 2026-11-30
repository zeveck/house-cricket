// Builder D's recorded solutions (the Hall, the stairwell, the chimney, the Attic, Nana), authored
// with the headless sim (tools/author.mjs). Re-run after changing tools/make-zone-d.mjs or the engine:
//   node tools/solutions/zone-d.mjs [filter]
import { Author } from '../author.mjs';
const R = 'ArrowRight', L = 'ArrowLeft', U = 'ArrowUp', D = 'ArrowDown', J = 'KeyZ', KICK = 'KeyX', CHIRP = 'KeyC', USE = 'KeyV';
const SWAPN = 'KeyE';
const T = 40;
const only = process.argv[2];
const want = (n) => !only || n.includes(only);
const ground = (g) => g.player.state === 'ground';
const tx = (g) => g.player.cx / T, ty = (g) => (g.player.y + g.player.h) / T; // feet, in tiles
export const helpers = { ground, tx, ty };

// Wall-jump up a 3-wide # shaft until done(g).
function climb(a, done, first = R) {
  let dir = first;
  a.down(dir).tap(J, 10);
  for (let i = 0; i < 40 && !done(a.g); i++) {
    a.until((g) => g.player.state === 'cling' || ground(g), 90, 'cling');
    if (done(a.g)) break;
    a.up(dir); dir = dir === R ? L : R; a.down(dir).tap(J, 6);
  }
  a.up(dir);
  return a;
}

// ---- link-hall: [issue #80] in through the bedroom door's gap onto its handle, down the shaft onto the dehumidifier and
// along the shoe bench's seat to the Bathroom door; then back up over the bench (the vacuum's lid, its dock, the shoes on the
// shelves, the seat), onto the dehumidifier and up the shaft with the Booties to the handle ----
// Hop onto the one-way row `top` (feet in tiles) at column x: walk there, then jump until standing on it. With `hop`
// ('R' or 'L'), walk to x and jump on across that way (onto a step beside the one you stand on).
function stepTo(a, x, top, label, hop) {
  const dir = tx(a.g) < x ? R : L;
  a.down(dir).until((g) => (dir === R ? tx(g) >= x : tx(g) <= x), 600, `${label}: to ${x}`).up(dir).wait(3);
  if (hop) { const h = hop === 'R' ? R : L; a.down(h).tap(J, 16).until((g) => ground(g), 90, `${label}: landed`).up(h).wait(3); }
  for (let i = 0; i < 4 && ty(a.g) > top + 0.1; i++) a.tap(J, 16).until((g) => ground(g), 90, `${label}: landed`).wait(2);
  if (Math.abs(ty(a.g) - top) > 0.1) throw new Error(`${label}: not on row ${top} ${JSON.stringify(a.state())}`);
  return a.log(label);
}
if (want('hall')) {
  const a = new Author({ room: 'hall-top', x: 3, y: 13, items: ['booties'], party: ['duo'] });
  // (Duo, Jump 2 and Speed 2, can't clear the 3-wide shaft to the pole's top: he drops down it onto the dehumidifier)
  a.wait(20).down(R).until((g) => tx(g) > 7.6, 120, 'off the handle').up(R)
    .until((g) => g.room.id === 'hall-floor' && ground(g), 300, 'down the shaft').log('on the dehumidifier')
    .down(R).until((g) => ground(g) && ty(g) > 16.9 && tx(g) > 17, 200, 'onto the seat').log('on the seat')
    .until((g) => ground(g) && ty(g) > 33.9, 600, 'on the floor').log('floor')
    .until((g) => tx(g) > 60, 900, 'at the bathroom door').up(R).log('bathroom door');
  stepTo(a, 33.5, 32, 'the vacuum\'s lid');
  stepTo(a, 34.2, 31, 'the dock', 'R');
  stepTo(a, 36.5, 29, 'the lower shelf');
  stepTo(a, 25.5, 27, 'slipper');
  stepTo(a, 24.6, 25, 'trainer', 'L');
  stepTo(a, 22, 23, 'the upper shelf');
  stepTo(a, 25.5, 21, 'slipper');
  stepTo(a, 24.6, 19, 'trainer', 'L');
  stepTo(a, 22, 17, 'the seat');
  stepTo(a, 16.6, 16, 'the dehumidifier', 'L');
  a.down(L).until((g) => tx(g) < 8.6, 120, 'in the shaft').up(L);
  climb(a, (g) => g.room.id === 'hall-top' && ground(g), L);
  a.log('top of the shaft').wait(6).down(R).wait(8).up(R).down(L).until((g) => g.player.x < 384, 60).tap(J, 16)
    .until((g) => ground(g) && tx(g) < 7, 90, 'on the handle').up(L).log('handle').end();
  a.save('link-hall', { room: 'hall-top' });
}

// Swing on the current hook pumping toward `dir` and fling (Jump) when the swing reaches `ang`
// (radians from hanging straight down, signed: + = right of the hook) moving that way.
function swingFling(a, dir, ang = 0.7, label = 'fling', minW = 0) {
  a.down(dir === 1 ? R : L);
  if (minW < 0) a.until((g) => { const s = g.player.swing; return s && Math.abs(s.ang) < 0.15; }, 300, `${label}: through the bottom`);
  a.until((g) => { const s = g.player.swing; return g.player.state === 'swing' && s && Math.sign(s.w) === dir && s.ang * dir > ang && Math.abs(s.w) >= Math.abs(minW); }, 400, label);
  a.tap(J, 4);
  return a;
}
// Keep tapping Use until a hook is caught (or `max` frames pass).
function grab(a, max = 60, label = 'grab') {
  for (let i = 0; i < max / 2 && a.g.player.state !== 'swing'; i++) a.tap(USE, 1).wait(1);
  if (a.g.player.state !== 'swing') throw new Error(`${label}: no hook caught ${JSON.stringify(a.state())}`);
  return a;
}
// Climb one-way shelves straight up: hop until standing at or above row `top`.
function hopUp(a, top, max = 12) {
  for (let i = 0; i < max && ty(a.g) > top + 0.1; i++) a.tap(J, 16).until((g) => ground(g), 90, 'hop landed').wait(2);
  return a;
}

// ---- link-stairs: [issue #80] over the pet gate with the Floss (up the bookcase's book edges to the top shelf, the two
// picture-rail hooks, a fling over the gate's top rail), then down the 9 big steps: off the picture ledge onto A2, the
// half-landing, in front of the gown onto B1, down the toy train to B2 and on down flight B's treads to the foot ----
// Walk `dir` off whatever you stand on and land on the next thing below.
function dropOff(a, dir, label) {
  const k = dir < 0 ? L : R;
  a.down(k).until((g) => g.player.state === 'air', 300, `${label}: off`).up(k).until((g) => ground(g), 200, `${label}: landed`).wait(3);
  return a.log(label);
}
if (want('stairs')) {
  const a = new Author({ room: 'stair-landing', x: 3, y: 33, items: ['booties', 'floss'], party: ['duo'] });
  a.wait(20).down(R).until((g) => tx(g) > 9.4, 200, 'at the bookcase').up(R).log('bookcase');
  hopUp(a, 12).log('top shelf');
  a.down(R).until((g) => tx(g) > 13.4, 60, 'shelf end').up(R).wait(2).tap(J, 16).wait(4);
  grab(a, 60, 'H1').log('H1');
  swingFling(a, 1, 1.1, 'fling to H2');
  a.down(R); for (let i = 0; i < 60 && a.g.player.state !== 'swing'; i++) a.tap(USE, 1); a.up(R);
  grab(a, 2, 'H2').log('H2');
  swingFling(a, 1, 0.6, 'fling over the gate').until((g) => ground(g), 120, 'landed past the gate').log('past the gate');
  a.down(R).until((g) => ground(g) && ty(g) > 23.9 && tx(g) > 30, 300, 'the picture ledge').up(R).log('picture ledge');
  dropOff(a, 1, 'A2');
  dropOff(a, 1, 'the half-landing');
  dropOff(a, -1, 'B1 (under the gown)');
  a.down(L).until((g) => tx(g) < 37, 200, 'B1\'s front').up(L);
  dropOff(a, -1, 'the toy train');
  while (!(a.g.room.id === 'stair-foot' && ty(a.g) > 25.9)) dropOff(a, -1, `down (${a.g.room.id} row ${ty(a.g).toFixed(0)})`);
  dropOff(a, -1, 'the ankle boot');
  dropOff(a, -1, 'the foot (off the boot by the wall)');
  a.down(R);
  // hop the silverfish on the way to the save crack
  const fish = (g) => g.enemies.find((e) => e.type === 'silverfish' && e.state !== 'flipped' && Math.abs(e.x + e.w / 2 - g.player.cx) < 400);
  for (let i = 0; i < 6 && tx(a.g) < 29.8; i++) {
    a.until((g) => tx(g) > 29.8 || (fish(g) && Math.abs(fish(g).x + fish(g).w / 2 - g.player.cx) < 60 && ground(g)), 400, 'save crack or fish');
    if (tx(a.g) < 29.8) a.tap(J, 14).until(ground, 60, 'hopped');
  }
  a.up(R).log('save crack').end();
  a.save('link-stairs', { room: 'stair-foot' });
}

// ---- link-stairs-glide: from the picture ledge, glide across the stairwell void to the Study door ----
if (want('glide')) {
  const a = new Author({ room: 'stair-landing', x: 30, y: 23, items: ['booties', 'floss', 'raft', 'glider'], party: ['duo'] });
  a.wait(20).down(R).until((g) => tx(g) > 42.2, 200, 'ledge end').down(J).wait(2).log('jump and hold')
    .until((g) => g.room.id === 'stu-door', 600, 'across').wait(10).up(R).up(J).log('in the Study')
    .until(ground, 120, 'landed').log('landed').end();
  a.save('link-stairs-glide', {});
}

// ================================================================================================
// A small frame-by-frame driver: decide(g) returns the set of keys to hold this frame (taps are
// "hold for one decision"); the driver records the key changes.
function drive(a, decide, done, max = 6000, label = 'drive') {
  for (let i = 0; i < max; i++) {
    if (done(a.g)) return a;
    const want = decide(a.g) || new Set();
    if (process.env.TRACE && i % 20 === 0) { const g = a.g, b = g.boss; console.log(i, 'on', surfOf(g), 'x', tx(g).toFixed(1), 'y', ty(g).toFixed(1), g.player.state, g.player.id, 'hp', g.player.health, b && b.mode, b && b.band, b && b.stones.map((s) => +s.lit + '' + +s.sung).join(','), [...want].join('+')); }
    for (const k of [...a.held]) if (!want.has(k)) a.up(k);
    for (const k of want) if (!a.held.has(k)) a.down(k);
    a.wait(1);
  }
  throw new Error(`${label}: not done after ${max} frames ${JSON.stringify(a.state())}`);
}

// ---- Nana ([#81] at her real size: the climb): the surfaces of her corner (feet row, cols x0..x1 exclusive), two climbs
// up from the floor (the rafters to the glass; her body to her head, then her lift to the bell's bar), and the cracks ----
const SURF = {
  F: { y: 34, x0: 12, x1: 96 },
  R32: { y: 32, x0: 24, x1: 29 }, R30: { y: 30, x0: 27, x1: 33 }, R28: { y: 28, x0: 30, x1: 36 }, R26: { y: 26, x0: 27, x1: 36 },
  N32: { y: 32, x0: 15, x1: 18 }, N30: { y: 30, x0: 13, x1: 14 }, N28: { y: 28, x0: 13, x1: 14 }, N26: { y: 26, x0: 12, x1: 16 },
  N24: { y: 24, x0: 12, x1: 14 }, N22: { y: 22, x0: 13, x1: 15 }, BAR: { y: 15, x0: 13, x1: 17 },
};
const CHAINS = [['F', 'R32', 'R30', 'R28', 'R26'], ['F', 'N32', 'N30', 'N28', 'N26', 'N24', 'N22', 'BAR']];
// the way up onto each surface: stand at x on the one below, jump (holding dir for a few frames); BAR: rest on her head
const UPTO = { R32: { x: 26 }, R30: { x: 28 }, R28: { x: 31.5 }, R26: { x: 32.5 }, N32: { x: 16.6 }, N30: { x: 15.25, dir: 'L' },
  N28: { x: 13.5 }, N26: { x: 13.5 }, N24: { x: 12.9 }, N22: { x: 13.6 }, BAR: { lift: true } };
const CRACKS = [14, 20, 27, 33];
const NBANDS = { low: [27, 34], high: [13, 27] };
function surfOf(g) {
  const fy = ty(g), cx = tx(g);
  let best = null;
  for (const [id, sf] of Object.entries(SURF)) if (Math.abs(sf.y - fy) < 0.05 && cx > sf.x0 - 0.6 && cx < sf.x1 + 0.6 && (!best || id !== 'F')) best = id;
  return best;
}
const chainOf = (id) => CHAINS.find((c) => c.includes(id) && id !== 'F') || CHAINS[0];
// is a cricket standing with its feet on row y inside a band? (the boss tests its body, 3 px in)
const rowIn = (band, y) => band && y - 0.53 < NBANDS[band][1] && y - 0.08 > NBANDS[band][0];
const nanaBand = (b) => (b && !b.done && (b.mode === 'tell' || b.mode === 'sweep' || b.mode === 'retract') ? b.band : null);

// target(g) -> { s: surface, x, then: 'kick-left'|'kick-right'|'chirp'|null, who? } or null (wait where you are)
function nanaBrain(target) {
  const m = { jumpT: 0, jdir: null, dirT: 0, tapT: 0, last: null };
  return (g) => {
    const keys = new Set(), p = g.player, b = g.boss, cx = tx(g);
    if (m.jumpT > 0) { m.jumpT--; keys.add(J); if (m.jdir && m.dirT-- > 0) keys.add(m.jdir); return keys; }
    if (m.tapT > 0) { m.tapT--; return keys; }
    const grounded = ground(g) || p.state === 'hide';
    if (!grounded) return keys;
    const here = p.state === 'hide' ? 'F' : surfOf(g), band = nanaBand(b);
    const drop = () => { keys.add(D); keys.add(J); m.jumpT = 3; m.jdir = D; m.dirT = 3; return keys; };
    const go = (x) => { keys.add(x > cx ? R : L); return keys; };
    const hide = () => {
      if (p.hidden) return keys;
      const hx = CRACKS.reduce((a2, h) => (Math.abs(h + 0.5 - cx) < Math.abs(a2 + 0.5 - cx) ? h : a2));
      if (Math.abs(hx + 0.5 - cx) > 0.3) return go(hx + 0.5);
      if (m.last !== 'enter') { m.last = 'enter'; keys.add(D); m.tapT = 2; return keys; } // [issue #27] Enter: ↓
      m.last = null; return keys;
    };
    const t = target(g);
    // ---- danger: a sweep (its tell included) through the band you stand in ----
    if (here && rowIn(band, SURF[here].y) && !(band === 'high' && cx < 18) && !p.hidden) { // (a high sweep starts past her body)
      if (here === 'F') return hide();
      const ch = chainOf(here), i = ch.indexOf(here), up = ch[i + 1];
      // climbing her for the bell: a low sweep while you're on her low footholds: keep climbing (two rows a hop)
      if (band === 'low' && t && ch.includes(t.s) && ch.indexOf(t.s) > i && up && UPTO[up] && !UPTO[up].lift && !UPTO[up].dir) {
        if (Math.abs(cx - UPTO[up].x) > 0.25) return go(UPTO[up].x);
        m.jumpT = 16; keys.add(J); return keys;
      }
      if (here === 'BAR') return go(17.6);                 // off the bar's right end, down onto her coil
      if (here === 'N24' && cx > 12.6) return go(12.4);    // off the paw where nothing's under it but the floor
      return drop();
    }
    if (p.hidden) { if (band) return keys; keys.add(U); m.tapT = 4; return keys; } // out of the crack once it's past
    m.last = null;
    if (!t) return keys;
    if (t.who && p.id !== t.who) { if (p.queuedSwap == null) { keys.add(SWAPN); m.tapT = 6; } return keys; }
    if (here !== t.s) {
      const ch = chainOf(t.s), hi = ch.indexOf(here), ti = ch.indexOf(t.s);
      if (hi < 0 || hi > ti) { // down first: off the bar's end, then through each foothold or rafter to the floor
        if (band === 'low' && SURF[here].y <= 26) return keys; // (not down into a low sweep)
        if (here === 'BAR') return go(17.6);
        if (here === 'N24') return go(12.4);
        if (here === 'F') return go(t.x);
        return drop();
      }
      const up = ch[hi + 1], u = UPTO[up];
      if (u.lift) { return keys; } // rest on her head: she lifts you
      if (Math.abs(cx - u.x) > 0.25) return go(u.x);
      m.jumpT = 16; m.jdir = u.dir === 'L' ? L : u.dir === 'R' ? R : null; m.dirT = 9; keys.add(J); if (m.jdir) keys.add(m.jdir);
      return keys;
    }
    if (Math.abs(cx - t.x) > 0.2) return go(t.x);
    if (t.then === 'kick-left' || t.then === 'kick-right') {
      if ((t.then === 'kick-left') !== (p.facing < 0)) { keys.add(t.then === 'kick-left' ? L : R); return keys; }
      keys.add(KICK); m.tapT = 8; return keys;
    }
    if (t.then === 'chirp') { keys.add(CHIRP); m.tapT = 20; return keys; }
    return keys;
  };
}

// ---- zone-10-boss: Nana with Mote, Duo and Digby (the weakest trio covering the three voices) ----
if (want('boss')) {
  const ALL = ['booties', 'floss', 'raft', 'band', 'glider', 'thimble', 'glow', 'earplugs', 'feather'];
  const NINE = ['stripe', 'katy', 'duo', 'frost', 'hump', 'jam', 'rin', 'digby', 'mote'];
  const a = new Author({ room: 'att-lair', x: 88, y: 33, items: ALL, party: ['mote', 'duo', 'digby'], rescued: NINE });
  const stone = (g, id) => g.boss.stones.find((s) => s.id === id);
  // the next sweep (phase 1 alternates low, high) and how soon its tell starts
  const nextLow = (b) => b.sweeps % 2 === 0, soon = (b, n) => b.mode === 'idle' && b.cool < n;
  // phase 1: the fork on the floor while a high sweep passes; then straight up her (a high sweep just gone: the low one
  // finds you on her shoulders) to the bell; down onto her coil before the next high; the glass from the rafters
  drive(a, nanaBrain((g) => {
    const b = g.boss;
    if (!stone(g, 'fork').lit) {
      if (tx(g) > 37.5 && !(nanaBand(b) === 'high' || (!nextLow(b) && soon(b, 60)))) return { s: 'F', x: 39 }; // wait in the crawl
      return { s: 'F', x: 23.55, then: 'kick-left' };
    }
    if (!stone(g, 'bell').lit) {
      if (surfOf(g) === 'F' && !(nanaBand(b) === 'high' || (b.mode === 'idle' && nextLow(b) && b.cool > 110))) return { s: 'F', x: 19 };
      return { s: 'BAR', x: 14.4, then: 'kick-right' };
    }
    if (!stone(g, 'glass').lit) {
      if (surfOf(g) === 'R28' && nanaBand(b) === 'high') return null;           // the high one passes over R28
      if (surfOf(g) === 'R28' && b.mode === 'idle' && !nextLow(b) && b.cool < 120) return null;
      return { s: 'R26', x: 29.35, then: 'kick-right' };
    }
    return null;
  }), (g) => g.boss.phase >= 2, 9000, 'phase 1');
  a.log('phase 2');
  drive(a, nanaBrain((g) => {
    const b = g.boss;
    if (!stone(g, 'glass').sung) return { s: 'R28', x: 31.5, then: 'chirp', who: 'duo' };
    if (!stone(g, 'bell').sung) return { s: 'N22', x: 13.6, then: 'chirp', who: 'mote' };
    if (!stone(g, 'fork').sung) return { s: 'F', x: 20.5, then: 'chirp', who: 'digby' };
    return null;
  }), (g) => g.boss.phase >= 3, 9000, 'phase 2');
  a.log('phase 3');
  // the chorus: chirp on every beat
  const b = a.g.boss;
  for (let k = 0; k < 16; k++) { a.until((g) => g.frame >= b.beat0 + k * 50 - 1, 400, `beat ${k}`).tap(CHIRP, 2); }
  a.log(`chorus ${b.hits} hits`).until((g) => g.levelComplete, 600, 'Nana asleep').log('Chip is free').end();
  a.save('zone-10-boss', { levelComplete: true });
}

// ---- zone-10-path: the chimney top -> the bat roost -> the rafters -> the attic fan -> the box mountain -> Nana's door ----
function runTo(a, x, dir, max = 900, label = `x ${x}`) {
  a.down(dir).until((g) => (dir === R ? tx(g) >= x : tx(g) <= x), max, label);
  return a;
}
if (want('path')) {
  const ALL = ['booties', 'floss', 'raft', 'band', 'glider', 'thimble', 'glow', 'earplugs', 'feather'];
  const NINE = ['stripe', 'katy', 'duo', 'frost', 'hump', 'jam', 'rin', 'digby', 'mote'];
  const a = new Author({ room: 'att-entry', items: ALL, party: ['duo', 'digby', 'mote'], rescued: NINE });
  // the bat roost: through the loud passage (Earplugs) to the rafters
  a.wait(20);
  runTo(a, 1, L, 900, 'through the roost').until((g) => g.room.id === 'att-rafters', 200, 'into the rafters').log('rafters');
  // the nail gap: glide
  runTo(a, 108.3, L, 300, 'gap edge').down(J).wait(2).until((g) => ground(g), 300, 'glided over').up(J).log('over the nails');
  // under post A into the shaft, wall-jump up between the posts
  runTo(a, 85.5, L, 400, 'in the shaft').up(L);
  climb(a, (g) => ground(g) && ty(g) < 15, L);
  a.log('top of the posts');
  if (tx(a.g) > 83) { a.down(R).wait(10).up(R).down(L).until((g) => g.player.x < 87 * T - 16, 60).tap(J, 16).until((g) => ground(g), 60, 'over the shaft').up(L).log('beam'); }
  runTo(a, 56.6, L, 900, 'beam end').up(L).wait(2).tap(J, 16).wait(2);
  grab(a, 60, 'nail 1').log('nail 1');
  swingFling(a, -1, 0.75, 'fling to beam 2');
  if (process.env.TRACE) for (let i = 0; i < 60; i += 6) { a.wait(6); a.log('fl'); }
  a.until(ground, 120, 'beam 2').up(L).log('beam 2');
  runTo(a, 30.4, L, 600, 'beam 2 end').down(J).wait(2).until((g) => g.room.id === 'att-insulation', 400, 'glide to the insulation').up(J).log('insulation');
  a.until(ground, 200, 'landed');
  // the posts' tops, the nails, the joist
  runTo(a, 88.2, L, 900, 'post 2').down(L).until((g) => g.player.x < 87 * T - 16, 60).tap(J, 16).until(ground, 60, 'over the shaft').log('post 1 cap');
  runTo(a, 79.4, L, 200, 'cap edge').up(L).wait(2).down(L).tap(J, 16).up(L);
  grab(a, 60, 'insulation nail 1').log('nail 1');
  swingFling(a, -1, 0.5, 'fling to the joist', 3);
  if (process.env.TRACE) for (let i = 0; i < 60; i += 6) { a.wait(6); a.log('fl'); }
  a.until(ground, 160, 'joist').up(L).log('joist');
  runTo(a, 46.2, L, 600, 'joist end').up(L).down(L).tap(J, 18).wait(4).tap(J, 14).until(ground, 120, 'on the wall').up(L).log('over the wall');
  // down to the fan; hop the ant soldier
  const ant = (g) => g.enemies.find((e) => e.type === 'antsoldier' && Math.abs(e.x - g.player.x) < 800);
  a.down(L).until((g) => ground(g) && ty(g) > 33.9, 200, 'by the fan');
  for (let i = 0; i < 6 && a.g.room.id === 'att-insulation'; i++) {
    a.until((g) => g.room.id !== 'att-insulation' || (ant(g) && ant(g).state !== 'flipped' && ant(g).x < g.player.x && g.player.x - ant(g).x < 70 && ground(g)), 600, 'fan or ant');
    if (a.g.room.id === 'att-insulation') a.tap(J, 16).until(ground, 60, 'hopped');
  }
  a.until((g) => g.room.id === 'att-boxes', 300, 'boxes').up(L).log('boxes');
  // the box mountain: super-jump the smooth box
  a.until(ground, 60).down(L).until((g) => tx(g) < 107.2, 300, 'box 1').up(L).wait(4)
    .down(USE).wait(30).down(L).up(USE).until((g) => ground(g) && ty(g) < 27.5, 120, 'on box 1').up(L).log('box 1');
  runTo(a, 100.3, L, 200, 'box 1 edge').down(J).wait(2).until(ground, 300, 'glided to box 2').up(J).log('box 2');
  runTo(a, 74.3, L, 400, 'box 2 edge').down(J).wait(2).until(ground, 300, 'glided to box 3').up(J).log('box 3');
  for (let i = 0; i < 7; i++) {
    const top = 28 - 2 * i, edge = 50 - 4 * i + 0.4;
    runTo(a, edge, L, 300, `step ${top}`).tap(J, 16).until((g) => ground(g) && ty(g) <= top + 0.05, 90, `onto ${top}`);
  }
  runTo(a, 11.6, L, 400, 'the hole in the lid').tap(J, 16).until((g) => ground(g) && tx(g) < 8, 90, 'over the hole').log('over the hole');
  runTo(a, 3.5, L, 600, 'Nana\'s door').up(L).log('at the door').end();
  a.save('zone-10-path', { room: 'att-boxes' });
}

// ---- link-chimney: from the hearth's smoke shelf up the flue (jump + flutter, lip to lip), through
// the damper (nine home), up the chimney top and left into the Attic ----
if (want('chimney')) {
  const ALL = ['booties', 'floss', 'raft', 'band', 'glider', 'thimble', 'glow', 'earplugs', 'feather'];
  const NINE = ['stripe', 'katy', 'duo', 'frost', 'hump', 'jam', 'rin', 'digby', 'mote'];
  const a = new Author({ room: 'liv-hearth', x: 12, y: 1, items: ALL, party: ['duo'], rescued: NINE });
  a.wait(20);
  const hop = () => {
    const left = tx(a.g) < 16, d = left ? R : L, y0 = ty(a.g), room = a.g.room.id;
    // walk to the inner edge of the lip, then jump and flutter at the top of the jump
    a.down(d).until((g) => (left ? g.player.x + g.player.w > 14 * T + 4 : g.player.x < 18 * T - 4), 60, 'lip edge');
    a.tap(J, 17).tap(J, 14).until((g) => ground(g) && (g.room.id !== room || ty(g) < y0 - 1), 120, 'next lip').up(d);
    if (process.env.TRACE) a.log('lip');
  };
  for (let i = 0; i < 40 && !(a.g.room.id === 'chim-top' && ty(a.g) <= 33); i++) hop();
  a.log('at the attic gap');
  runTo(a, 2, L, 300, 'the gap').until((g) => g.room.id === 'att-entry', 200, 'into the attic').up(L).log('attic').end();
  a.save('link-chimney', { room: 'att-entry' });
}

// ---- link-stairs-pelmet: from a step halfway down, glide out through the spindles onto the Living Room's curtain pelmet ----
if (want('pelmet')) {
  const a = new Author({ room: 'stair-flight', x: 50, y: 21, items: ['booties', 'floss', 'raft', 'glider'], party: ['duo'] }); // [issue #80] on the half-landing
  a.wait(20).down(R).until((g) => tx(g) > 51.5, 60, 'step edge').down(J).wait(2).log('jump and glide')
    .until((g) => g.room.id === 'liv-armchair', 400, 'into the living room').wait(4).up(J).up(R).until(ground, 200, 'landed').log('pelmet').end();
  a.save('link-stairs-pelmet', { room: 'liv-armchair' });
}
