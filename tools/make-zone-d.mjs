#!/usr/bin/env node
// Builder D's rooms: the Hall, the stairwell, the chimney shaft (game/data/rooms/links.js) and
// zone 10, the Attic (game/data/rooms/zone-10.js). The grids are drawn here with a few box
// helpers and written out as plain data; edit this script and re-run it:
//   node tools/make-zone-d.mjs
// Coordinates are tiles inside the room (x = column, y = row; 32x18 tiles per screen cell).
// The exact link spans come from game/data/house.js (see design/zones/links.md).
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEXT } from '../game/data/text.js';
import { ZONE_INFO } from '../game/data/zones.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// ---------------------------------------------------------------- grid helpers
class G {
  constructor(sw, sh) { this.w = sw * 32; this.h = sh * 18; this.t = Array.from({ length: this.h }, () => Array(this.w).fill('.')); }
  set(x, y, c) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.t[y][x] = c; return this; }
  box(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); return this; }
  border(c = '#') { this.box(0, 0, this.w, 1, c).box(0, this.h - 1, this.w, 1, c).box(0, 0, 1, this.h, c).box(this.w - 1, 0, 1, this.h, c); return this; }
  // open a span on an edge: side 'left'|'right' -> rows a..b; 'top'|'bottom' -> cols a..b
  open(side, a, b, depth = 1) {
    for (let i = a; i <= b; i++) for (let d = 0; d < depth; d++) {
      if (side === 'left') this.set(d, i, '.'); else if (side === 'right') this.set(this.w - 1 - d, i, '.');
      else if (side === 'top') this.set(i, d, '.'); else this.set(i, this.h - 1 - d, '.');
    }
    return this;
  }
  mark(x, y, c) { return this.set(x, y, c); } // P S k H h m B markers
  rows() { return this.t.map((r) => r.join('')); }
}

// ---------------------------------------------------------------- output helpers
const J = (v) => JSON.stringify(v);
function roomJS(r, ind = '    ') {
  const { grid, entities = [], ...rest } = r;
  const lines = [`${ind}{`];
  for (const [k, v] of Object.entries(rest)) lines.push(`${ind}  ${k}: ${J(v)},`);
  lines.push(`${ind}  grid: [`);
  for (const row of grid.rows()) lines.push(`${ind}    '${row}',`);
  lines.push(`${ind}  ],`);
  lines.push(`${ind}  entities: [`);
  for (const e of entities) lines.push(`${ind}    ${J(e)},`);
  lines.push(`${ind}  ],`);
  lines.push(`${ind}},`);
  return lines.join('\n');
}
function zoneJS(name, z) {
  const { rooms, ...rest } = z;
  const head = Object.entries(rest).map(([k, v]) => `  ${k}: ${J(v)},`).join('\n');
  return `export const ${name} = {\n${head}\n  rooms: [\n${rooms.map((r) => roomJS(r)).join('\n')}\n  ],\n};\n`;
}
const sign = (x, y, w, text, nx) => ({ type: 'sign', x, y, w, ...(nx != null ? { nx } : {}), text }); // [issue 9] nx: the note's column
const deco = (prop, x, y, h, o = {}) => ({ prop, x, y, h, ...o });

// =================================================================================================
// THE HALL (cells x 8-9, y 3-5; the Bedroom's palette and paintings)
// =================================================================================================
function hallTop() {
  // 64x18. [issue #80] In from the bed-lair (left, rows 10-13, floor row 14) through the ajar bedroom door's gap, onto its
  // lever handle 95 cm up (the top of # (0,14)). The door is the cut end wall, side-on (cols 0-6), running up out of
  // frame; only the part by the handle stands open. The coat stand's pole (cols 10-11) rises to row 10, its top in the
  // coats hanging over it; the loft hatch has its real 65-cm frame (G cols 26-35 and 42-51) round the opening (cols 36-41).
  const g = new G(2, 1).border('#');
  g.box(0, 0, 7, 10, '#');                               // the door above the gap (up out of frame)
  g.open('left', 10, 13);
  g.box(26, 0, 10, 1, 'G').box(42, 0, 10, 1, 'G').open('top', 36, 41); // the attic hatch's frame (the C latch is in att-hatch)
  g.box(0, 14, 7, 4, '#');                               // the door below the gap: its top is the lever handle
  g.box(7, 17, 56, 1, '.');                              // the whole floor is open: drop into the Hall
  g.box(10, 10, 2, 8, '#');                              // the coat-stand pole's top: up in the coats' hems (its turned collar is below)
  g.box(63, 0, 1, 18, 'G');                              // far wall (G: nothing to climb near the hatch)
  g.mark(3, 13, 'k');
  return {
    id: 'hall-top', name: 'The Hall, Up High', x: 8, y: 3,
    bg: { v: 'a', x: 0.5, y: 0.15 },
    decor: [
      deco('smoke-alarm', 22, 3.1, 3.1, { layer: 'mid' }), // [issue #69] 13 cm across, on the ceiling
      deco('pull-chain', 46.4, 2.5, 2.6, { unlessBroken: 'att-hatch' }), // [issue #80] the shut hatch's pull cord (once it hangs open, its ring catch shows instead)
      deco('marble', 2, 13, 0.65, { layer: 'mid' }),
    ],
    fx: [{ kind: 'dust', x: 8, y: 2, w: 50, h: 12 }],
    grid: g,
    entities: [
      { type: 'decoy', voice: 'alarm', x: 22, y: 1, every: 40 },
      sign(1, 13, 6, TEXT.oneLiners.hallAlarm),
    ],
  };
}
function hallFloor() {
  // 64x36. [issue #80] Nothing half-size: the bedroom door (cols 0-6) runs up out of frame; a 45-cm dehumidifier (G
  // (7,16) 9x16, plastic: slick) stands against it on casters, its loud crawl underneath (rows 32-33, a cul-de-sac
  // against the door) guarding the song-seed; the coat stand's pole (cols 10-11, rows 0-13) stands behind it, so a
  // 3-wide shaft (cols 7-9) rises from the machine's top to the handle (Booties back up). Beside it a slatted pine shoe
  // bench (one-way slats: the seat row 17, shelves rows 23 and 29; legs drawn behind, walk under it), its shoes the
  // 2-row steps between the shelves, and the robot vacuum (the Rug's) asleep on its dock under it: its lid is a hidden
  // one-way row (look-d.js `bare`). Long runner rug to the Bathroom door (right, rows 30-33).
  const g = new G(2, 2).border('#');
  g.box(7, 0, 56, 1, '.');                               // open to hall-top
  g.box(0, 34, 64, 2, '#').open('right', 30, 33);        // the floor (runner rug); the Bathroom door
  g.box(0, 0, 7, 34, '#');                               // the bedroom door, side-on
  g.box(10, 0, 2, 14, '#');                              // the coat-stand pole: a 3-wide # shaft with the door (Booties back up)
  g.box(7, 16, 9, 16, 'G');                              // the dehumidifier (its crawl, rows 32-33, open under it)
  // the shoe bench: the seat and two shelves (one-way slats), and its shoes, toe-on: a slipper (2 rows) and a trainer
  // (4 rows) on each shelf, so every step up is 2 rows (Jump 2)
  g.box(16, 17, 28, 1, '=').box(17, 23, 26, 1, '=').box(17, 29, 26, 1, '=');
  g.box(24, 27, 3, 1, '=').box(21, 25, 3, 1, '=').box(24, 21, 3, 1, '=').box(21, 19, 3, 1, '=');
  // [request 28 #58] the sleeping vacuum's lid (now under the bench): walk past it on the floor, jump on, Down+Jump to
  // drop off; a Rubber Band super-jump from it reaches the bench's slats (owners of the Band always have the Booties)
  g.box(28, 32, 7, 1, '=');
  g.box(35, 31, 2, 1, '=');                              // [req28 review] the dock's tower top, a tile above the lid: a step, so it holds you
  g.mark(30, 33, 'P').mark(22, 33, 'k').mark(38, 16, 'k').mark(48, 33, 'k');
  return {
    id: 'hall-floor', name: 'The Hall', x: 8, y: 4,
    // [request 28 #58] the dehumidifier's own hum, louder near its intake over the crawl, muffled with the Earplugs (audio.js loopAt)
    bg: { v: 'b', x: 0.4, y: 0.6 }, loops: ['dehumidifier-hum'], loopAt: { 'dehumidifier-hum': { x: 11, y: 33, near: 16, far: 4, r: 30 } },
    decor: [
      // its dock behind its rear end (drawn first), its green charge light blinking. [req28 review] Its tower top reads
      // as a step a tile above the lid, so it is one (row 31, cols 35-36, look `bare`). [issue #80] Both are drawn on the
      // mid layer, over the shoe bench they sleep under, so the steps you stand on are the ones you see
      deco('vacuum-dock', 34.76, 33, 3.0, { layer: 'mid', behind: true, lid: [35, 31, 2], light: [0.497, 0.181, '#7CE08A', 150] }), // its tower top (cols 35-36) is a hidden one-way row too
      // asleep: wheels on the runner, its lid on the hidden row 32 (cols 28-34), a contact shadow, a darker lid edge,
      // the blue ring breathing every 4 s; landing on it dips it 1 px with a sleepy bloop (render.js, audio.js)
      deco('sprites/enemies/vacuum/0.webp', 31, 33.145, 2.21, { layer: 'mid', lid: [28, 32, 7], shadow: [0.92, 0], edge: [0.035, 0.1, 0.9], breathe: [0.103, 0.26, 0.875, '#7FD6E8', 240] }),
      deco('bottle-cap', 46, 33, 0.6, { layer: 'mid' }), // [issue 40] was a die
      deco('pillow-hill', 54.75, 33, 3, { layer: 'back', haze: 0.3 }), // [request 28 #59] the throw pillow at house scale: a hill by the Bathroom door
    ],
    grid: g,
    entities: [
      { type: 'loud', x: 7, y: 32, w: 9, h: 2, what: 'The dehumidifier', lint: true },
      { type: 'secret', id: 'hall-songseed-closet', x: 8, y: 33 },
      sign(7, 15, 3, TEXT.signs.wallJump),
      sign(17, 33, 6, TEXT.signs.earplugsHall),
    ],
  };
}

// =================================================================================================
// THE STAIRWELL (cells x 16-17, y 3-8; the Study's palette, its own stairwell paintings)
// =================================================================================================
// [issue #80] A real dog-leg stair: 9 carpeted risers of 8 tiles (20 cm) with 8-10 tile treads (stair painter, look-d).
// Flight A (the far flight, behind) goes right and down from the landing (stair-landing row 34, global 88) to A1
// (stair-flight row 6), A2 (row 14) and the half-landing (row 22, cols 44-51); flight B (the near flight, in front)
// comes back left under it: B1 (stair-flight row 30), B2-B5 (stair-foot rows 2, 10, 18, 26) to the hall floor
// (stair-foot row 34, global 160). A riser is a wall to a cricket: each one is climbed by something left on that step
// (one-way rows 2 apart) or a Booties wall-jump against a dressing gown hung over the flight above (B1 -> the
// half-landing); the Floss swings you over the pet gate at the top. Two risers are drawn only: the bottom step (the
// hall floor runs in front of it) and flight A's last riser (you pass in front of it on the half-landing).

function stairLanding() {
  // 64x36. In from the tub rim (left, rows 30-33). A 60-cm pet gate (G (22,10) 1x24, clear panels: slick) across the
  // top step, fixed to the newel post (drawn, up out of frame). Over it: up the bookcase's book edges (one-way, rows
  // 32-12) to the top shelf, two picture-rail hooks, a swing and a fling over the gate's top rail (row 10). Beyond: the
  // top step, the stairs down, and a picture ledge out over the stairwell (the Study door, right rows 26-29, a glide
  // away). The way back: the banister rungs, the picture ledge and the spindles' collars (rows 22-12) to the gate's top.
  const g = new G(2, 2).border('#');
  g.open('left', 30, 33);
  g.box(0, 34, 28, 2, '#');                              // the landing floor and the top step
  g.box(28, 34, 35, 2, '.');                             // the stairwell: open below (onto the stairs)
  g.box(63, 0, 1, 36, 'G').open('right', 26, 29);        // the far wall: G (no climbing to the Study)
  // the bookcase: its books' edges to climb (one-way), up to the top shelf (row 12)
  g.box(7, 32, 5, 1, '=').box(9, 30, 5, 1, '=').box(7, 28, 5, 1, '=').box(9, 26, 5, 1, '=').box(10, 24, 4, 1, '=');
  for (const y of [22, 18, 14]) g.box(8, y, 5, 1, '=');
  for (const y of [20, 16, 12]) g.box(10, y, 4, 1, '=');
  g.mark(14, 8, 'H').mark(19, 8, 'H');                  // picture-rail hooks: the swing over the gate (the grab test: a Jump-2
                                                         // cricket's fling from the first catches the second level with it, not 2 rows up)
  g.box(22, 10, 1, 24, 'G');                             // the pet gate: 60 cm, its top rail on row 10
  g.box(25, 32, 3, 1, '=').box(25, 30, 3, 1, '=').box(25, 28, 3, 1, '=').box(25, 26, 3, 1, '=');  // banister rungs (far side)
  g.box(25, 24, 18, 1, '=');                             // the picture ledge out over the void (ends at col 42)
  // the spindles' turned collars and a picture frame: the way back up to the gate's top rail (the top one a hop from it)
  for (const y of [22, 18, 14]) g.box(26, y, 3, 1, '=');
  for (const y of [20, 16, 12]) g.box(24, y, 3, 1, '=');
  g.mark(3, 33, 'k').mark(26, 33, 'k').mark(25, 23, 'k');
  return {
    id: 'stair-landing', name: 'The Landing', x: 16, y: 3,
    bg: { v: 'a', x: 0.3, y: 0.5 },
    decor: [
      deco('book-tent', 34.5, 23, 2.6, { layer: 'back', haze: 0.25 }), // [request 28 #59] an open book on the picture ledge (the 3 "step" books were cricket-sized)
      deco('marble', 12, 25, 0.65, { layer: 'mid' }), // [issue 40] was a die
      deco('pin', 39.5, 23, 0.6, { layer: 'mid' }),
      deco('fake-plant', 3, 33, 2.2),
    ],
    fx: [{ kind: 'motes', x: 30, y: 4, w: 30, h: 18 }],
    grid: g,
    entities: [
      sign(2, 33, 5, TEXT.signs.floss),
      { type: 'crumbs', x: 41, y: 23, n: 5 },
    ],
  };
}
function stairFlight() {
  // 64x36. Flight A: the top riser (col 27, under the landing's edge), A1 (row 6, cols 28-36), its riser (col 36), A2
  // (row 14, cols 36-43) and the half-landing (row 22, cols 44-51); flight A's last riser (col 44, rows 15-21) is drawn
  // only: you pass in front of it. Flight B: its top riser (col 44, rows 23-29) under the half-landing, B1 (row 30, cols
  // 36-44) and its riser (col 36) on down into stair-foot. The ways up: the toy train (B2 -> B1, its tunnel in
  // stair-foot), a Booties wall-jump between a dressing gown hung over A2's edge (# col 40, rows 15-27, its hem over B1)
  // and B's top riser, the plant pot on a paperback (half-landing -> A2), a stack of hardbacks (A2 -> A1), slippers and a
  // hairbrush (A1 -> the landing). Two coat hangers on A's handrail are optional swings. From the half-landing's right end
  // the curtain pelmet (right, rows 22-25) is 12 tiles of open air away: glide in (nothing within 12 tiles of the gap).
  const g = new G(2, 2);
  g.box(0, 0, 1, 36, '#');                               // left wall
  g.box(63, 0, 1, 36, 'G').open('right', 22, 25);        // right wall (G: the spindles), the pelmet gap
  g.box(1, 0, 27, 1, '#');                               // the underside of the landing floor
  g.box(27, 0, 1, 6, '#');                               // the top riser
  g.box(28, 6, 9, 1, '#').box(36, 7, 1, 7, '#');         // A1 and its riser
  g.box(36, 14, 8, 1, '#');                              // A2
  g.box(44, 22, 8, 1, '#');                              // the half-landing (its right end 12 tiles from the gap)
  g.box(44, 23, 1, 7, '#');                              // flight B's top riser
  g.box(36, 30, 9, 1, '#').box(36, 31, 1, 5, '#');       // B1 and its riser (on into stair-foot)
  g.box(40, 15, 1, 13, '#');                             // the dressing gown hung over A2's edge: the wall-jump's other wall
  g.box(28, 4, 3, 1, '=').box(29, 2, 3, 1, '=').box(28, 0, 3, 1, '=');    // A1 -> the landing: slippers and a hairbrush
  g.box(37, 12, 4, 1, '=').box(38, 10, 4, 1, '=').box(37, 8, 4, 1, '=');  // A2 -> A1: three hardbacks (each its book's width)
  g.box(44, 20, 3, 1, '=').box(45, 18, 3, 1, '=').box(44, 16, 4, 1, '='); // half-landing -> A2: a plant pot (its rim 4 wide) on a paperback
  g.box(32, 32, 4, 1, '=').box(33, 34, 3, 1, '=');       // B2 -> B1: the toy train on its tunnel (its bottom block in stair-foot)
  g.mark(36, 2, 'H');                                    // a coat hanger on A's handrail: an optional swing ([review] a second one at (42,3)
  // let a Floss fling chain reach the pelmet gap without the Glider)
  g.mark(48, 21, 'k').mark(40, 29, 'k');
  return {
    id: 'stair-flight', name: 'The Stairs', x: 16, y: 5,
    bg: { v: 'b', x: 0.5, y: 0.5 },
    decor: [
      deco('spool', 36.6, 29, 2.2, { layer: 'back', haze: 0.3 }), // dropped on B1 carrying the sewing basket down
      deco('cork', 43, 29, 0.9, { layer: 'mid' }),
    ],
    fx: [{ kind: 'dust', x: 30, y: 4, w: 30, h: 26 }],
    grid: g,
    entities: [
      { type: 'hide', x: 38, y: 29, w: 1, art: 'sock-cuff', flip: true }, // [issue #62] dropped carrying the wash down: now on B1
      { type: 'crumbs', x: 42, y: 29, n: 5 },
    ],
  };
}
function stairFoot() {
  // 64x36. The hall floor at the foot of the stairs: save crack (the hub between the Kitchen and the Living Room). Left
  // (rows 30-33): the Kitchen. Right (rows 30-33): the Living Room, where the glazed plant pot (in liv-armchair) is the
  // Rubber Band's wall. Flight B comes down left: B2 (row 2, cols 28-35), B3 (row 10, cols 20-27), B4 (row 18, cols
  // 12-19), B5 (row 26, cols 4-11), each with its riser; the bottom riser (col 4, rows 27-33) is drawn only: the hall
  // floor runs in front of it. The ways up: shoes kicked off at the foot (floor -> B5), a pile of folded towels (B5 ->
  // B4), a banister spindle's turned collars (B4 -> B3), a stack of hardbacks waiting to go up (B3 -> B2), the toy
  // train's tunnel (B2 -> B1). Under the stairs: their closed, panelled side (drawn). Silverfish.
  const g = new G(2, 2);
  g.box(0, 0, 1, 36, '#').open('left', 30, 33);
  g.box(63, 0, 1, 36, 'G').open('right', 30, 33);
  g.box(0, 34, 64, 2, '#');
  g.box(36, 0, 1, 2, '#');                               // B1's riser (from stair-flight)
  g.box(28, 2, 8, 1, '#').box(28, 3, 1, 7, '#');         // B2 and its riser
  g.box(20, 10, 8, 1, '#').box(20, 11, 1, 7, '#');       // B3
  g.box(12, 18, 8, 1, '#').box(12, 19, 1, 7, '#');       // B4
  g.box(4, 26, 8, 1, '#');                               // B5 (its riser drawn only: the hall floor runs in front of it)
  // floor -> B5: a slipper, a trainer, an ankle boot (a gap by the wall: walk off the boot to the floor on the way down)
  g.box(2, 32, 3, 1, '=').box(2, 30, 3, 1, '=').box(2, 28, 3, 1, '=');
  g.box(8, 24, 4, 1, '=').box(9, 22, 3, 1, '=').box(8, 20, 4, 1, '=');    // B5 -> B4: folded towels (the top one against B4's riser)
  g.box(18, 16, 2, 1, '=').box(18, 14, 2, 1, '=').box(18, 12, 2, 1, '='); // B4 -> B3: a spindle's turned collars
  g.box(24, 8, 4, 1, '=').box(23, 6, 4, 1, '=').box(24, 4, 4, 1, '=');    // B3 -> B2: a stack of hardbacks (the coat-hanger chain
  // the plan tried here failed the grab test: a Jump-2 fling never catches a hanger 2 rows up and 1-2 across)
  g.box(33, 0, 3, 1, '=');                               // B2 -> B1: the toy train's tunnel (its train in stair-flight)
  g.mark(30, 33, 'S').mark(5, 33, 'k').mark(50, 33, 'k').mark(22, 9, 'k');
  return {
    id: 'stair-foot', name: 'The Foot of the Stairs', x: 16, y: 7,
    bg: { v: 'a', x: 0.6, y: 0.8 },
    decor: [
      deco('marble', 22, 33, 0.65, { layer: 'mid' }),
      deco('pillow-hill', 40.5, 33, 3.2, { layer: 'back', haze: 0.3 }),
      deco('marble', 44, 33, 0.65, { layer: 'mid' }),
      deco('cork', 7, 33, 0.9, { layer: 'mid' }),
    ],
    grid: g,
    entities: [
      { type: 'hide', x: 58, y: 33, w: 1, art: 'sock-cuff' }, // [issue #62] one spot (a grid marker doubled it), the sock's cuff
      { type: 'silverfish', x: 40, y: 33, range: [33, 56] },
      { type: 'silverfish', x: 18, y: 33, range: [12, 26] },
      sign(26, 33, 6, TEXT.signs.save),
    ],
  };
}

// =================================================================================================
// THE CHIMNEY (x 24; its own palette and one tall painting, tiled)
// =================================================================================================
// A flutter-only climb (Swift Feather): 8-wide G shaft (cols 12-19), brick lips 2 deep on
// alternating sides, 4 rows apart and 4 tiles of air across. One jump can't do 4 up AND 4 across
// (Jam's 4-rise apex is too close, Stripe's too low, the Rubber Band goes straight up into the lip
// above); a jump plus a flutter can. (Hump's huge leap can cheat it: known, harmless.)
function shaft(sh) { const g = new G(1, sh); g.box(0, 0, 32, g.h, 'G').box(12, 0, 8, g.h, '.'); return g; }
function lip(g, y, side, w = 2) { g.box(side === 'L' ? 12 : 20 - w, y, w, 1, 'G'); }

function chimFlue() {
  // 32x72. Bottom (cols 12-19) is the throat over the hearth (liv-hearth); top (cols 12-19) is
  // the damper (in chim-top). Lips from row 70 (right) up to row 2 (left), every 4 rows.
  const g = shaft(4);
  for (let y = 70, s = 'R'; y >= 2; y -= 4, s = s === 'R' ? 'L' : 'R') lip(g, y, s);
  lip(g, 70, 'R', 3);                                    // the first lip is a little wider (the hop in from the hearth crosses a room edge)
  // Soot's lookout, halfway up: the left lip at row 34 runs back into a niche in the brick
  g.box(7, 31, 5, 3, '.').box(7, 34, 7, 1, 'G');
  g.mark(18, 69, 'P').mark(9, 33, 'k').mark(16, 49, 'k').mark(16, 13, 'k');
  return {
    id: 'chim-flue', name: 'The Flue', x: 24, y: 3,
    bg: { v: 'a', x: 0.5 }, near: false,
    decor: [
      deco('carrier/lookout-tower.webp', 9, 33, 2.6, { alpha: 0.9 }),
      deco('steam-puff', 16, 60, 2.0, { alpha: 0.25 }),
    ],
    fx: [{ kind: 'dust', x: 12, y: 0, w: 8, h: 72 }],
    grid: g,
    entities: [
      { type: 'secret', id: 'chim-songseed-lookout', x: 8, y: 33 },
      { type: 'gate', id: 'damper-under', x: 12, y: 0, w: 8, h: 1, opens: { rescues: 9 }, card: 'damper' }, // the damper's underside (the card from below)
      sign(13, 69, 6, TEXT.signs.feather, 17), // [issue 9] the note on the glass ledge
    ],
  };
}
function chimTop() {
  // 32x54. Above the damper (row 53, a gate that opens at nine rescues; touching it shows who is
  // still missing). Lips carry on up to the attic gap (left, rows 28-31, floor row 32) and past it
  // to the chimney pot under the moon.
  const g = shaft(3);
  g.box(0, 0, 32, 1, 'G');
  for (let y = 52, s = 'R'; y >= 12; y -= 4, s = s === 'R' ? 'L' : 'R') lip(g, y, s);
  lip(g, 52, 'R', 3);                                    // a little wider: the hop up through the damper crosses a room edge
  g.box(0, 28, 12, 4, '.').box(0, 32, 14, 2, '#');       // the gap in the brick into the attic (floor row 32)
  g.mark(5, 31, 'k');
  return {
    id: 'chim-top', name: 'The Chimney Top', x: 24, y: 0,
    bg: { v: 'a', x: 0.5, y: 0.1 }, near: false,
    decor: [
      // [request 28] no decor damper: mech-draw.js draws the damper gate (closed) itself, and nothing once it opens
      deco('pebble-chip', 3, 31, 0.6, { layer: 'mid' }),
    ],
    fx: [{ kind: 'motes', x: 12, y: 1, w: 8, h: 26 }],
    grid: g,
    entities: [
      { type: 'gate', id: 'damper', x: 12, y: 53, w: 8, h: 1, opens: { rescues: 9 }, card: 'damper' },
      { type: 'crumbs', x: 18, y: 11, n: 10 },
    ],
  };
}
function chimAsh() {
  // 32x36, dark. The hearth's ash dump (top, cols 14-17) drops in; the chimney base (bottom,
  // cols 12-19) is below. Falling is free; climbing back up is the flutter climb (lips from row 34
  // right up to row 2 right, under the hearth floor).
  const g = shaft(2);
  g.box(12, 0, 2, 1, 'G').box(18, 0, 2, 1, 'G');         // the hearth floor's underside: only cols 14-17 open
  for (let y = 34, s = 'R'; y >= 2; y -= 4, s = s === 'R' ? 'L' : 'R') lip(g, y, s);
  g.mark(18, 33, 'P').mark(16, 17, 'k');
  return {
    id: 'chim-ash', name: 'The Ash Pit', x: 24, y: 9, dark: true, needs: 'glow', needsMsg: TEXT.gates.dark,
    bg: { v: 'a', x: 0.5, y: 0.8 }, near: false,
    fx: [{ kind: 'dust', x: 12, y: 0, w: 8, h: 36 }],
    terrainKinds: { C: 'plaster' },
    grid: g,
    entities: [],
  };
}


// =================================================================================================
// ZONE 10: THE ATTIC (x 7-23, y 0-2). Everything combined; loud zones (Cotton Earplugs).
// =================================================================================================
const bat = (x, y, h = 0.9, flip = false) => deco('sprites/npcs/velvet.webp', x, y, h, { layer: 'mid', rot: 3.14, flip, alpha: 0.85 });
const hide = (x, y, art) => ({ type: 'hide', x, y, w: 1, art });

function attEntry() {
  // 64x36. In from the chimney top (right, rows 10-13, floor row 14). Save crack 1. The bat roost
  // hangs over the beam: a 2-high passage, loud (Earplugs), to both exits on the left: the rafters
  // (top, rows 2-13) and, down through a hole in the beam, the trunks (bottom, rows 30-33).
  const g = new G(2, 2).border('#');
  g.open('right', 10, 13);
  g.box(1, 14, 62, 4, '#').box(6, 14, 4, 4, '.').box(6, 14, 4, 1, '=');  // the beam (floor row 14); slats over a hole (drop through)
  g.box(18, 2, 27, 10, '#');                             // the roost rafter: a low ceiling over the passage
  g.open('left', 2, 13);                                 // to the rafters
  g.box(0, 34, 64, 2, '#').open('left', 30, 33);         // the lower floor; to the trunks
  for (let y = 32, i = 0; y >= 18; y -= 2, i++) g.box(i % 2 ? 7 : 4, y, 5, 1, '=');  // a ladder of slats up to the hole
  g.mark(56, 13, 'S').mark(12, 13, 'k').mark(20, 33, 'k').mark(50, 33, 'k');
  return {
    id: 'att-entry', name: 'The Bat Roost', x: 22, y: 1,
    bg: { v: 'a', x: 0.8, y: 0.3 },
    decor: [
      // [issue #69] small 3 cm pipistrelles roost under the beam, where the squeaking (the loud zone) is: the 2-tile crawl
      // fits only those; 9 cm bats (3.6 T) hang from the roof boards either side of the beam
      bat(21, 11, 1.2), bat(27, 11, 1.1, true), bat(34, 11, 1.2), bat(40, 11, 1.1, true),
      bat(4, 0, 3.4), bat(9, 0, 3.8, true), bat(14, 0, 3.2), bat(48, 0, 3.6, true), bat(53, 0, 3.3), bat(59, 0, 3.7, true),
      deco('spool', 54, 33, 2.2, { layer: 'back', haze: 0.3 }), deco('book-row', 45, 33, 9, { layer: 'back', haze: 0.4, hazeTop: [0.6, 0.2, 0.9] }), deco('marble', 40, 33, 0.65, { layer: 'mid' }),
      deco('spool', 28, 33, 2.2, { haze: 0.3 }), // [issue 40] was Duo's dice stack (it belongs in the Carrier)
    ],
    fx: [{ kind: 'motes', x: 46, y: 2, w: 16, h: 10 }, { kind: 'dust', x: 2, y: 18, w: 60, h: 14 }],
    grid: g,
    entities: [
      { type: 'loud', x: 18, y: 12, w: 27, h: 2, what: 'The bats\' squeaking' }, // [request 28] the daze toast names it
      { type: 'decoy', voice: 'bat-squeaks', x: 30, y: 10, every: [4, 7] },
      sign(46, 13, 6, TEXT.signs.earplugs),
      sign(4, 13, 7, TEXT.signs.drop),
      { type: 'crumbs', x: 60, y: 33, n: 10 },
    ],
  };
}
function attRafters() {
  // 128x36. Right to left: glide (or swing) the nail gap, wall-jump the posts up to the high beam
  // (Velvet hangs there), swing the nails, land on the second beam, glide down to the insulation
  // (left, rows 22-31) or drop through the floor into the trunks (bottom, cols 11-31).
  const g = new G(4, 2).border('#');
  g.open('right', 20, 31);
  g.box(108, 32, 19, 4, '#');                            // the entry joists (floor row 32)
  g.box(98, 35, 10, 1, '^');                             // nails in the gap
  g.box(82, 33, 16, 3, '#');                             // the landing joist (floor row 33)
  g.box(87, 14, 2, 16, '#');                             // post A (walk under it into the shaft)
  g.box(82, 14, 2, 19, '#');                             // post B
  g.box(56, 14, 26, 1, '#');                             // the high beam (Velvet)
  g.box(32, 35, 50, 1, '^');                             // nails along the old floorboards
  g.mark(55, 10, 'H').mark(49, 11, 'H');                 // nails to swing on
  g.box(30, 18, 22, 1, '#');                             // the second beam
  g.box(11, 32, 21, 4, '.');                             // the gap in the boards: down to the trunks
  g.box(0, 32, 11, 4, '#').open('left', 22, 31);         // the ledge by the insulation
  g.mark(120, 31, 'k').mark(92, 32, 'k').mark(72, 13, 'k').mark(36, 17, 'k').mark(4, 31, 'k');
  return {
    id: 'att-rafters', name: 'The Rafters', x: 18, y: 0,
    bg: { v: 'b', x: 0.5, y: 0.3 },
    decor: [
      deco('spool', 116, 31, 2.2, { layer: 'back', haze: 0.3 }), deco('pin', 92, 32, 0.6, { layer: 'mid' }),
      deco('book-row', 43, 17, 9, { layer: 'back', haze: 0.4, hazeTop: [0.6, 0.2, 0.9] }), deco('marble', 42, 17, 0.65, { layer: 'mid' }),
    ],
    fx: [{ kind: 'motes', x: 14, y: 2, w: 14, h: 30 }, { kind: 'motes', x: 60, y: 2, w: 12, h: 12 }, { kind: 'motes', x: 100, y: 2, w: 14, h: 28 }],
    grid: g,
    entities: [
      { type: 'npc', who: 'velvet', x: 63, y: 13, size: 144, upright: true, recruit: 'velvet' }, // [issue #69] a 9 cm bat (3.6 T), perched the right way up on the plank (her picture hangs head-down)
      { type: 'wasp', x: 72, y: 7 },
      { type: 'light', x: 20, y: 5 },
      { type: 'clothesmoth', x: 24, y: 8 },
      { type: 'crumbs', x: 59, y: 13, n: 5 },
    ],
  };
}
function attTrunks() {
  // 128x18. The beetle sneak: steamer trunks (G) on the floorboards; a darkling beetle plods each
  // stretch between them; trunk straps and dust-sheet folds to hide in, never more than a few tiles apart.
  // Up on a shelf at the left, a beetle walks a stretch with nowhere to hide (the Cloak's cache).
  const g = new G(4, 1).border('#');
  g.open('right', 12, 15).open('left', 12, 15).box(1, 0, 31, 1, '.').box(0, 16, 128, 2, '#');
  for (const [a, b] of [[96, 101], [70, 76], [44, 50], [18, 23]]) g.box(a, 12, b - a + 1, 4, 'G');
  g.box(2, 8, 13, 1, '#');                               // the high shelf (cloak cache)
  g.mark(118, 15, 'k').mark(98, 11, 'k').mark(46, 11, 'k').mark(20, 11, 'k');
  const hides = [[104, 'sheet-fold'], [78, 'strap-loop'], [86, 'sheet-fold'], [94, 'strap-loop'], [52, 'sheet-fold'], [60, 'strap-loop'], [68, 'sheet-fold'], [25, 'strap-loop'], [34, 'sheet-fold'], [42, 'strap-loop'], [8, 'sheet-fold']]; // [issue #62] was cushions and socks
  return {
    id: 'att-trunks', name: 'The Trunks', x: 18, y: 2,
    bg: { v: 'a', x: 0.2, y: 0.8 },
    decor: [deco('drawer-pull', 98, 13, 1.5, { layer: 'mid' }), deco('drawer-pull', 73, 13, 1.5, { layer: 'mid' }), deco('drawer-pull', 47, 13, 1.5, { layer: 'mid' }), deco('drawer-pull', 20, 13, 1.5, { layer: 'mid' }),
      deco('spool', 13.5, 7, 2.2, { layer: 'back', haze: 0.3 })],
    fx: [{ kind: 'dust', x: 2, y: 2, w: 120, h: 12 }],
    grid: g,
    entities: [
      ...hides.map(([x, art]) => (x === 25 || x === 78 ? { ...hide(x, 15, art), flip: true } : hide(x, 15, art))), // (flipped: the strap lies on the floor, not into a trunk)
      { type: 'beetle', x: 86, y: 15, range: [77, 95] },
      { type: 'beetle', x: 60, y: 15, range: [51, 69] },
      { type: 'beetle', x: 34, y: 15, range: [24, 43] },
      { type: 'antsoldier', x: 73, y: 11, range: [70, 76] },
      { type: 'beetle', x: 10, y: 7, range: [2, 14] },
      { type: 'secret', id: 'att-cloak', x: 3, y: 7 },
      sign(108, 15, 6, TEXT.signs.sneak),
    ],
  };
}
function attInsulation() {
  // 128x36. Two ways in on the right (the rafters, top; the trunks, bottom). Wall-jump the joist
  // posts, swing the nails, glide to the joist, flutter over the chimney-brick wall, then the attic
  // fan's low passage (loud: Earplugs) on the left, to the boxes.
  const g = new G(4, 2).border('#');
  g.open('right', 4, 13).open('right', 30, 33).open('left', 30, 33);
  g.box(89, 14, 38, 2, '#');                             // the upper joist from the rafters (floor row 14)
  g.box(84, 34, 43, 2, '#');                             // the lower floor from the trunks
  g.box(87, 14, 2, 18, '#');                             // post 2 (walk under it into the shaft)
  g.box(82, 14, 2, 22, '#').box(79, 14, 3, 1, '#');      // post 1 (a cap on top)
  g.mark(76, 10, 'H').mark(70, 11, 'H');
  g.box(46, 20, 27, 1, '#');                             // the joist the swing and glide reach
  g.box(45, 35, 37, 1, '^');                             // insulation staples
  g.box(42, 16, 3, 20, 'G');                             // the chimney-brick wall: flutter over it
  g.box(0, 34, 42, 2, '#');                              // the floor by the fan
  g.box(1, 2, 14, 28, '#');                              // the gable wall; the fan's low passage under it
  g.box(22, 27, 9, 1, '=');                              // a high joist over the fluff
  g.mark(110, 33, 'k').mark(100, 13, 'k').mark(55, 19, 'k').mark(25, 33, 'k');
  return {
    id: 'att-insulation', name: 'The Attic Fan', x: 14, y: 1,
    bg: { v: 'b', x: 0.2, y: 0.6 },
    decor: [
      deco('dryer-vent', 8, 29, 3.2, { layer: 'mid' }),
      deco('spool', 120, 13, 2.2, { layer: 'back', haze: 0.3 }), deco('marble', 52, 19, 0.65, { layer: 'mid' }),
      deco('marble', 90, 13, 0.65, { layer: 'mid' }), // [issue 57] refill (req28 rule 4): the screen of the two floss hooks
    ],
    fx: [{ kind: 'dust', x: 1, y: 30, w: 14, h: 4 }, { kind: 'motes', x: 50, y: 2, w: 20, h: 16 }],
    grid: g,
    entities: [
      { type: 'loud', x: 1, y: 30, w: 14, h: 4, what: 'The attic fan' }, // [request 28] the daze toast names it
      { type: 'spring', x: 27, y: 33, w: 2, power: 7 },
      { type: 'crumbs', x: 26, y: 26, n: 10 },
      { type: 'antsoldier', x: 110, y: 33, range: [92, 124] },
      { type: 'antsoldier', x: 34, y: 33, range: [17, 40] },
      { type: 'light', x: 60, y: 3 },
      { type: 'clothesmoth', x: 58, y: 7 },
      sign(16, 33, 6, TEXT.signs.earplugs),
    ],
  };
}
function attBoxes() {
  // 128x36. The box mountain: super-jump the 7-tall glass-smooth box (Rubber Band), swing the
  // tinsel hooks over the broken ornaments, glide to the next stack, climb the steps to the top
  // box: save crack 2 and Nana's door (left, rows 12-15). Under the top box, the way to the hatch.
  const g = new G(4, 2).border('#');
  g.open('right', 30, 33).open('left', 30, 33);
  g.box(106, 34, 21, 2, '#');                            // the floor by the door in
  g.box(100, 27, 6, 9, 'G');                             // box 1: 7 tall, smooth (super-jump)
  g.box(85, 35, 15, 1, '^');                             // broken ornaments
  g.mark(99, 23, 'H').mark(94, 25, 'H');                 // tinsel hooks
  g.box(74, 28, 16, 8, '#');                             // box 2 (the tinsel swing, or a glide)
  g.box(57, 35, 17, 1, '^');                             // more broken ornaments
  g.box(50, 30, 7, 6, '#');                              // box 3 (a glide away)
  for (let i = 0; i < 6; i++) g.box(46 - 4 * i, 28 - 2 * i, 4, 8 + 2 * i, '#');  // the steps (28 up to 18)
  g.box(35, 23, 2, 2, '.').box(35, 22, 2, 1, '%');       // a crack in a box (Mote): crumbs inside
  g.box(1, 16, 25, 2, '#').box(9, 16, 2, 2, '.');        // the top box, a hole in its lid
  g.open('left', 12, 15);                                // Nana's door (a gate until her lines are heard)
  g.box(0, 34, 26, 2, '#');
  for (let y = 32, i = 0; y >= 18; y -= 2, i++) g.box(i % 2 ? 9 : 6, y, 4, 1, '=');
  g.mark(16, 15, 'S').mark(115, 33, 'k').mark(102, 26, 'k').mark(80, 27, 'k').mark(53, 29, 'k').mark(20, 33, 'k');
  return {
    id: 'att-boxes', name: 'The Box Mountain', x: 10, y: 1,
    bg: { v: 'a', x: 0.3, y: 0.4 },
    decor: [
      // [issue 40] the marbles were over the tacks and on the box's face, the spool in mid-air: all on the box top now
      deco('marble', 88, 27, 0.65, { layer: 'mid' }), deco('marble', 84, 27, 0.65, { layer: 'mid' }), deco('marble', 86, 27, 0.65, { layer: 'mid' }),
      deco('spool', 76, 27, 2.2, { layer: 'back', haze: 0.3 }), deco('pin', 99, 22, 0.6, { layer: 'mid' }), deco('pin', 93, 23, 0.6, { layer: 'mid' }), // [issue #67] in the cork board (look-d.js back), drawn over it
      deco('marble', 40, 23, 0.65, { layer: 'mid' }), // [issue 40] was a die in mid-air
      deco('music-stone-bell', 22, 15, 1.2, { layer: 'mid', alpha: 0.8 }),
      deco('book-row', 120, 33, 9, { layer: 'back', haze: 0.4, hazeTop: [0.6, 0.2, 0.9] }), // [issue 40] was Duo's dice stack
    ],
    fx: [{ kind: 'motes', x: 30, y: 2, w: 40, h: 14 }],
    grid: g,
    entities: [
      { type: 'gate', id: 'nana-door', x: 0, y: 12, w: 1, h: 4, opens: { flag: 'pre:nana' }, tile: '#', msg: 'Nana is waiting behind this door. Knock at the Ready card first.' },
      { type: 'lair', boss: 'nana', x: 2, y: 15, w: 2, h: 3, to: 'att-lair', at: [88, 33] },
      { type: 'secret', id: 'att-mote', x: 35, y: 24 },
      { type: 'duet', id: 'att-duet', x: 22, y: 15, hear: 6, window: 2, then: [['secret', { id: 'att-duet' }]] }, // [fixer] Chip's Duet (post-game)
      sign(19, 15, 3, 'A music box with two keyholes. Two house crickets singing as one might open it.'),
      sign(108, 33, 6, TEXT.signs.band),
      { type: 'crumbs', x: 3, y: 33, n: 10 },
    ],
  };
}
function attHatch() {
  // 64x18. Old toys round the attic hatch: the latch (C, cols 36-41) in the floor breaks with a
  // ground-pound and drops you into the Hall: the shortcut home. From below it can't be opened.
  const g = new G(2, 1).border('#');
  g.open('right', 12, 15);
  g.box(0, 16, 64, 2, '#').box(36, 16, 6, 2, 'C');
  g.mark(50, 15, 'k');
  return {
    id: 'att-hatch', name: 'The Hatch', x: 8, y: 2,
    bg: { v: 'b', x: 0.7, y: 0.8 }, terrainKinds: { C: 'plaster' },
    decor: [deco('cork', 44, 15, 0.8, { layer: 'mid' }), deco('bottle-cap', 20, 15, 0.6, { layer: 'mid' }), // [issue 40] a cork (req28 review: off the latch's cereal, which a pound breaks) (was a pull chain standing on the floor), a bottle cap (was a die)
      deco('marble', 26, 15, 0.65, { layer: 'mid' }),
      deco('spool', 12, 15, 2.2, { layer: 'back', haze: 0.3 }), deco('book-row', 7, 15, 9, { layer: 'back', haze: 0.4, hazeTop: [0.6, 0.2, 0.9] }), // [issue 40] was Duo's dice stack
      deco('remote-side', 56, 15, 1.08, { layer: 'back', haze: 0.3 })],
    grid: g,
    entities: [sign(32, 15, 12, TEXT.signs.hatch), { type: 'crumbs', x: 16, y: 15, n: 5 }],
  };
}
function attLair() {
  // 96x36. [#81] Nana at her real size (a 37-cm New Caledonian giant gecko, ~13 T tall as she clings with her tail
  // curled) on the bricks beside the chimney breast (G, cols 0-11), facing out over her corner of the attic. Her
  // corner is the arena (cols 12-37): tea chests stacked to the roof (G, cols 38-41, rows 1-29) close it, the way in
  // from the door is the crawl under them (rows 30-33), and both her sweeps reach the chests, so nothing inside is out
  // of her reach. Her body is a climb: the fight writes one-way ledges on her toes, knee, forearm and head (nana.js);
  // standing on her head she lifts you to the bell's hanging bar (row 15, cols 13-16). Rafters climb from the floor
  // to the glass (row 26) and Chip's shoebox; four floor cracks to hide in. Right of the chests, the approach.
  const g = new G(3, 2).border('#');
  g.open('right', 30, 33);
  g.box(0, 0, 12, 36, 'G').box(0, 34, 96, 2, '#');
  g.box(38, 1, 4, 29, 'G');                              // the tea chests (the crawl under them: rows 30-33)
  g.box(13, 15, 4, 1, '=');                              // the bell's hanging bar (drawn by bell-hanger: look.bare)
  g.box(24, 32, 5, 1, '=').box(27, 30, 6, 1, '=').box(30, 28, 6, 1, '=').box(27, 26, 9, 1, '=');  // the arena's rafters, up to the glass
  g.box(42, 26, 13, 1, '=').box(53, 24, 12, 1, '=').box(67, 22, 16, 1, '=').box(82, 26, 8, 1, '=');  // the approach's rafters
  return {
    id: 'att-lair', name: 'Nana\'s Nest', x: 7, y: 0,
    bg: { v: 'a', x: 0.5, y: 0.2 }, near: false,
    decor: [deco('spool', 90, 33, 2.2, { layer: 'back', haze: 0.3 }), deco('cork', 84, 25, 0.9, { layer: 'mid' })],
    fx: [{ kind: 'motes', x: 14, y: 2, w: 60, h: 18 }],
    grid: g,
    entities: [
      { type: 'boss', boss: 'nana', x: 15, y: 33, cricket: 'chip', checkpoints: [[35, 33], [35, 33], [35, 33]] },
      ...[14, 20, 27, 33].map((x) => hide(x, 33, 'crack')),
    ],
  };
}

// =================================================================================================
// write
// =================================================================================================
const Z = (n) => ZONE_INFO[n];
const hall = { id: 'hall', n: 'hall', name: Z('hall').name, palette: Z('hall').palette, bg: Z('hall').bg, music: Z('hall').music,
  start: { room: 'hall-floor' }, beacon: { room: 'hall-floor', x: 62, y: 33 }, rooms: [hallTop(), hallFloor()] };
const stairwell = { id: 'stairwell', n: 'stairwell', name: Z('stairwell').name, palette: Z('stairwell').palette, bg: Z('stairwell').bg, music: Z('stairwell').music,
  start: { room: 'stair-foot' }, beacon: { room: 'stair-foot', x: 30, y: 33 }, rooms: [stairLanding(), stairFlight(), stairFoot()] };

const chimney = { id: 'chimney', n: 'chimney', name: Z('chimney').name, palette: Z('chimney').palette, bg: Z('chimney').bg, music: Z('chimney').music,
  start: { room: 'chim-flue' }, beacon: { room: 'chim-top', x: 2, y: 31 }, rooms: [chimFlue(), chimTop(), chimAsh()] };

const linksOut = `// Builder D: the linking spaces (the Hall, the stairwell, the chimney shaft), three zone modules.
// Generated by tools/make-zone-d.mjs: edit that script and re-run it.
${zoneJS('hall', hall)}
${zoneJS('stairwell', stairwell)}
${zoneJS('chimney', chimney)}`;
writeFileSync(path.join(ROOT, 'game/data/rooms/links.js'), linksOut);
console.log('wrote game/data/rooms/links.js');

const zi = Z(10);
const attic = { id: zi.id, n: 10, name: zi.name, palette: zi.palette, bg: 'z10-attic', music: zi.music, motes: true,
  start: { room: 'att-entry' }, lair: { room: 'att-lair', x: 33, y: 25 }, beacon: { room: 'att-lair', x: 33, y: 25 },
  decoys: [{ voice: 'bat-squeaks', room: 'att-rafters', x: 63, y: 11, every: 6 }],
  rooms: [attEntry(), attRafters(), attTrunks(), attInsulation(), attBoxes(), attHatch(), attLair()] };
writeFileSync(path.join(ROOT, 'game/data/rooms/zone-10.js'), `// Builder D: zone 10, the Attic. Generated by tools/make-zone-d.mjs: edit that script and re-run it.\n${zoneJS('attic', attic)}export default attic;\n`);
console.log('wrote game/data/rooms/zone-10.js');
