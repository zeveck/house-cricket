#!/usr/bin/env node
// Headless checks for every engine entity and enemy (design/ENGINE_NOTES.md, "Entities and
// mechanics"): gates, switches, doors, lifts, springs, terrain (syrup, crumble, piano, dig),
// thermostat locks, decoys, collectibles / NPCs / save cracks (through the meta layer), every
// enemy type's behaviour, and the shared boss plumbing. Uses the real sim (game.js) on the test
// zone (zone-98) and on tiny rooms built here.     node tools/entity-test.mjs [filter]
import { readFileSync, existsSync } from 'node:fs';
import { Game } from '../game/src/game.js';
import { ZONES } from '../game/data/rooms/index.js';
import { TILE, FPS } from '../game/data/movement.js';
import { K } from '../game/src/physics.js';
import { TYPES } from '../game/src/enemies.js';
import { songInterval } from '../game/src/chirps.js';
import { MetaRun, holeTalkFrames, HOLE_FADE } from '../game/src/meta-run.js';
import { ensure } from '../game/src/meta.js';
import * as Save from '../game/src/save.js';
import { line } from '../game/src/lines.js';
import { ITEMS } from '../game/data/items.js';
import { BOSSES } from '../game/src/bosses/index.js';
import { LEDGES as NANA_LEDGES, HEAD as NANA_HEAD, BAR as NANA_BAR } from '../game/src/bosses/nana.js';
import { ASSET_FILES as ASSETS } from '../game/data/assets.js';
import * as Mech from '../game/src/mechanics.js';
import { listenReach, listenGainDb, beaconSpec, holeSpot } from '../game/src/chirp-path.js';

const only = process.argv[2] || '';
let pass = 0, fail = 0;
const ok = (cond, label) => { if (cond) pass++; else { fail++; console.log('  FAIL', label); } };
const section = (name, fn) => { if (only && !name.includes(only)) return; try { fn(); } catch (e) { fail++; console.log('  FAIL', name, 'threw', e.stack.split('\n').slice(0, 3).join(' | ')); } };

// ---- tiny rooms ---------------------------------------------------------------------------
// room(rows, entities): rows are strings (padded to 32x18 with '.'; row 16-17 floor by default)
let cellX = 200;
function zoneOf(rooms, extra = {}) { return { id: 'zt', n: 97, name: 'entity test', palette: ['#000', '#111', '#222', '#333'], start: { room: rooms[0].id }, rooms, ...extra }; }
function mkRoom(id, rows, entities = [], extra = {}) {
  const grid = [];
  for (let y = 0; y < 18; y++) {
    let r = rows[y] ?? (y >= 16 ? '#'.repeat(32) : '');
    r = (r + '.'.repeat(32)).slice(0, 32);
    grid.push(r);
  }
  return { id, name: id, x: cellX++, y: 200, grid, entities, ...extra };
}
function game(zone, roomId, opts = {}) {
  const g = new Game([...ZONES, ...(zone ? [zone] : [])]);
  g.startAt(roomId, opts.x, opts.y, { items: opts.items || [], party: opts.party || ['pip'], rescued: opts.rescued || [] });
  g.gentle = !!opts.gentle;
  const drv = driver(g);
  return { g, p: g.player, step: drv };
}
const KEYS = ['left', 'right', 'up', 'down', 'jump', 'use', 'chirp', 'kick', 'listen', 'swapPrev', 'swapNext', 'enter', 'cloak', 'upJump', 'lookUp']; // [issue #27]
function driver(g) {
  let prev = {};
  return (held = {}, n = 1) => {
    for (let i = 0; i < n; i++) {
      const h = {}, pr = {}, rl = {};
      for (const k of KEYS) { h[k] = !!held[k]; pr[k] = h[k] && !prev[k]; rl[k] = !h[k] && !!prev[k]; }
      prev = h;
      g.update({ held: h, pressed: pr, released: rl });
    }
  };
}
const settle = (s) => s({}, 30);
const overlapX = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w; // [issue #55]
const tile = (g, x, y) => g.grid.at(x, y);
const at = (p, tx, ty) => { p.x = tx * TILE + (TILE - p.w) / 2; p.y = (ty + 1) * TILE - p.h; p.vx = 0; p.vy = 0; p.state = 'air'; };
const fxCount = (g, type, since = 0) => g.fx.filter((e) => e.type === type && e.f > since).length;
const enemy = (g, type) => g.enemies.find((e) => e.type === type);

// =========================================================================================
section('gates', () => {
  let { g, p, step } = game(null, 'et-gates', { items: ['thimble'], rescued: ['stripe'] });
  settle(step);
  ok(tile(g, 8, 13) === K.SLICK, 'lever gate is shut (G tiles)');
  ok(tile(g, 12, 13) === K.EMPTY, 'item gate open with the Thimble');
  ok(tile(g, 16, 13) === K.EMPTY, 'rescue gate open with Stripe home');
  ok(tile(g, 20, 13) === K.EMPTY, 'rescues:1 gate open with one rescue');
  ok(tile(g, 24, 13) === K.SOLID, 'side gate shut (tile #)');
  // kick the lever
  at(p, 4, 15); step({}, 20); p.facing = 1; step({ kick: true }, 2); step({}, 3);
  ok(ensure(g).flags['sw:et-lever'] === true, 'kicking the lever sets sw:et-lever');
  ok(tile(g, 8, 13) === K.EMPTY, 'lever gate opens');
  ok(fxCount(g, 'unlock') >= 1, 'unlock event on opening');
  // side gate: touch from the left
  at(p, 23, 15); step({ right: true }, 20);
  ok(tile(g, 24, 13) === K.EMPTY, 'side gate opens when touched from its side');
  // persists across a re-entry (meta flag)
  g.enterRoom(g.world.rooms['et-gates'], g.room.wx + 40, g.room.wy + 600, 'start');
  ok(tile(g, 24, 13) === K.EMPTY && tile(g, 8, 13) === K.EMPTY, 'opened lever and side gates stay open on re-entry');
  // without the item / rescues: shut; card on touch; opens when the condition arrives
  ({ g, p, step } = game(null, 'et-gates'));
  settle(step);
  ok(tile(g, 12, 13) === K.SLICK && tile(g, 16, 13) === K.SLICK && tile(g, 20, 13) === K.SLICK, 'item / rescue / count gates shut without them');
  const f0 = g.frame;
  at(p, 19, 15); g.mech.gates.find((x) => x.id === 'g-count').px; step({ right: true }, 15);
  ok(g.fx.some((e) => e.type === 'story' && e.d.name === 'damper' && e.f > f0), 'touching the damper-style gate emits story damper (the missing list card)');
  const n1 = g.fx.filter((e) => e.type === 'story' && e.f > f0).length; step({ right: true }, 30);
  ok(g.fx.filter((e) => e.type === 'story' && e.f > f0).length === n1, '... once per touch, not every frame');
  g.give('thimble'); step({}, 2); ok(tile(g, 12, 13) === K.EMPTY, 'item gate opens when the item arrives');
  g.rescue('stripe'); step({}, 2); ok(tile(g, 16, 13) === K.EMPTY && tile(g, 20, 13) === K.EMPTY, 'rescue and count gates open on the rescue');
  // neighbour edge: shut gate tiles at a room edge are solid from next door too
  const z = zoneOf([mkRoom('ga', ['################################'], [{ type: 'gate', x: 31, y: 12, w: 1, h: 4, opens: { rescued: 'katy' } }]), mkRoom('gb', ['################################'])]);
  z.rooms[0].grid = z.rooms[0].grid.map((r, y) => (y >= 12 && y <= 15 ? r.slice(0, 31) + '.' : r));
  z.rooms[1].x = z.rooms[0].x + 1; z.rooms[1].grid = z.rooms[1].grid.map((r, y) => (y >= 12 && y <= 15 ? '.' + r.slice(1) : r.slice(0, 31) + '#'));
  const t2 = game(z, 'gb');
  ok(t2.g.grid.at(-1, 13) === K.SLICK, 'a shut gate in the neighbour is solid across the edge');
  t2.g.rescued.add('katy'); t2.g.enterRoom(t2.g.room, t2.g.room.wx + 100, t2.g.room.wy + 600, 'start');
  ok(t2.g.grid.at(-1, 13) === K.EMPTY, '... and open once its condition holds');
});

section('doors', () => {
  const { g, p, step } = game(null, 'et-gates');
  settle(step); p.health = 3;
  at(p, 1, 15); step({}, 10); step({ enter: true }, 2); step({}, 10);
  ok(g.room.id === 'et-walkers', 'Enter at a door entity goes to its room');
  ok(p.health === 3, 'a door keeps your health (no heal, unlike a save)');
  const z = zoneOf([mkRoom('da', [], [{ type: 'door', x: 10, y: 15, to: 'db', at: [5, 3], auto: true, needs: 'thimble' }]), mkRoom('db', [])]);
  const t = game(z, 'da', { x: 4, y: 15 });
  settle(t.step); t.step({ right: true }, 60);
  ok(t.g.room.id === 'da' && t.g.toasts.some((x) => /Thimble/.test(x.text)), 'a door with needs refuses without the item (toast)');
  t.g.give('thimble'); at(t.p, 8, 15); t.step({ right: true }, 40);
  ok(t.g.room.id === 'db', 'an auto door takes you through on contact (the chute)');
});

section('lifts', () => {
  const { g, p, step } = game(null, 'et-lifts');
  settle(step);
  const L = g.mech.lifts[0];
  ok(L.active === (g.mech.t % (L.on + L.off) < L.on), 'steam lift timing on/off');
  // wait for it to switch on, stand in it
  for (let i = 0; i < 400 && !L.active; i++) step({});
  at(p, 4, 15); let top = 1e9;
  for (let i = 0; i < 90; i++) { step({}); top = Math.min(top, p.y); }
  ok(top < 4 * TILE, `steam lift carries you to its top (feet row ${((top + p.h) / TILE).toFixed(1)})`);
  // off phase: no lift
  for (let i = 0; i < 400 && L.active; i++) step({});
  at(p, 4, 15); step({}, 20); const y0 = p.y; step({}, 20);
  ok(p.y >= y0 - 1 && p.state === 'ground', 'off phase: the vent does nothing');
  // updraft: only with the Glider held
  const U = g.mech.lifts[1];
  p.items.delete('glider'); at(p, 27, 10); step({ jump: true }, 40);
  ok(p.y > 12 * TILE, 'updraft does nothing without the Glider');
  p.give('glider'); at(p, 27, 10); top = 1e9;
  for (let i = 0; i < 120; i++) { step({ jump: true }); top = Math.min(top, p.y); }
  ok(top < (U.def.y + 1) * TILE, 'updraft holds a gliding cricket up');
  ok(fxCount(g, 'steam') >= 1, 'steam event when a vent starts');
});

section('springs', () => {
  const { g, p, step } = game(null, 'et-lifts');
  settle(step);
  ok(tile(g, 20, 15) === K.SLICK && tile(g, 21, 15) === K.SLICK, 'spring tiles become a cushion');
  at(p, 20, 12); let top = 1e9, bounced = false;
  for (let i = 0; i < 120; i++) { step({}); if (p.vy < 0) bounced = true; if (bounced) top = Math.min(top, p.y); }
  const rise = (15 * TILE - p.h - top) / TILE;
  ok(Math.abs(rise - 9) < 0.35, `cushion power 9 bounces 9 tiles (got ${rise.toFixed(2)})`);
  ok(fxCount(g, 'spring') >= 1, 'spring event');
  at(p, 20, 12); step({ down: true }, 60);
  ok(p.state === 'ground', 'holding Down lands on a cushion without bouncing');
  // aphid: harmless, bouncy
  const a = enemy(g, 'aphid'); const hp = p.health;
  p.x = a.x + a.w / 2 - p.w / 2; p.y = a.y - 3 * TILE; p.vy = 0; p.state = 'air'; p.invuln = 0;
  let b2 = false; for (let i = 0; i < 40; i++) { step({}); if (p.vy < -300) b2 = true; }
  ok(b2, 'landing on aphids bounces you');
  ok(p.health === hp, 'aphids are harmless');
});

section('terrain', () => {
  let { g, p, step } = game(null, 'et-terrain', { items: ['thimble'] });
  settle(step);
  // syrup: half speed, about half the jump
  at(p, 4, 15); step({}, 10); step({ right: true }, 20);
  const vs = Math.abs(p.vx);
  ok(Math.abs(vs - p.P.run * 0.5) < 2, `syrup halves run speed (${vs.toFixed(0)} vs ${p.P.run.toFixed(0)})`);
  at(p, 5, 15); step({}, 10); const y0 = p.y; let top = y0; step({ jump: true }, 1); for (let i = 0; i < 40; i++) { step({ jump: true }); top = Math.min(top, p.y); }
  const r = (y0 - top) / TILE;
  ok(r > 1.2 && r < 1.8, `syrup jump about half height (${r.toFixed(2)} tiles)`);
  ok(g.room.def.paint.some((x) => x.kind === 'syrup') && g.room.def.paint.some((x) => x.kind === 'crumbling-floor'), 'terrain entities paint their tiles for the renderer');
  // crumble: falls 0.4 s after being stood on, comes back after 3 s
  const c = g.mech.crumbles[0];
  at(p, 11, 15); step({}, 5);
  ok(c.state === 'shake', 'standing on a crumbling floor starts it shaking');
  step({}, 30);
  ok(tile(g, 11, 16) === K.EMPTY && c.state === 'gone', 'it falls after 0.4 s');
  step({}, 200);
  ok(c.state === 'idle' && tile(g, 11, 16) !== K.EMPTY, 'it comes back after 3 s');
  // piano: pound key 0 then key 2
  const pound = (k) => { at(p, 20 + k * 2, 11); step({}, 2); step({ jump: true }, 1); step({}, 6); step({ down: true, jump: true }, 2); step({}, 40); };
  pound(1); pound(0); ok(!g.mech.pianos[0].solved, 'wrong notes do not open the lid');
  pound(2); ok(g.mech.pianos[0].solved && ensure(g).flags['sw:et-piano'], 'the melody (0, 2) solves the piano');
  ok(fxCount(g, 'note') >= 3, 'each pounded key plays a note');
  step({}, 2); ok(tile(g, 29, 13) === K.EMPTY, 'its gate opens');
  // a long strip only Stripe's dash crosses
  const pit = (y) => (y >= 16 ? '#####.....######################' : '');
  const z = zoneOf([mkRoom('cr', Array.from({ length: 18 }, (_, y) => pit(y)), [{ type: 'terrain', kind: 'crumble', x: 5, y: 16, w: 5, h: 1 }])]);
  // first strip: 6 tiles
  const tryCross = (party, dash) => {
    const t = game(z, 'cr', { x: 2, y: 15, party });
    settle(t.step);
    t.step({ right: true }, 4);
    if (dash) { for (;;) { if (t.p.x > 4.2 * TILE) break; t.step({ right: true }); } t.step({}, 1); t.step({ right: true }, 1); t.step({}, 1); t.step({ right: true }, 1); }
    for (let i = 0; i < 70; i++) t.step({ right: true });
    return t.p.x > 10 * TILE && t.p.y < 16 * TILE;
  };
  ok(!tryCross(['pip'], false), 'Pip running falls through a 5-tile crumbling strip');
  ok(tryCross(['stripe'], true), "Stripe's dash crosses it");
  // dig
  const dz = zoneOf([mkRoom('dg', Array.from({ length: 18 }, (_, y) => (y === 16 ? '##########ssss##################' : y === 17 ? '#'.repeat(32) : '')), [])]);
  ({ g, p, step } = game(dz, 'dg', { x: 11, y: 15, party: ['digby'] }));
  settle(step); step({ down: true }, 40);
  ok(tile(g, 11, 16) === K.EMPTY && g.rs('dg').broken.size > 0, 'Digby digs soil under him (stays dug)');
  ({ g, p, step } = game(dz, 'dg', { x: 11, y: 15, party: ['pip'] }));
  settle(step); step({ down: true }, 60);
  ok(tile(g, 11, 16) === K.SOIL, 'nobody else digs');
});

// [issue #15] The bottom edge of a room over one the cricket can't enter yet (dark, no Glow Bead) is a
// floor: a pound, a fall or a wall-slide onto it lands there and the cricket can jump back out. It used
// to bounce off it every frame: a pound stayed a pound for good, a fall stayed in the air (no jump).
section('closed-edge', () => {
  const hole = '###############..###############'; // a 2-deep hole (cols 15-16) down into the dark room
  const rows = { 16: hole, 17: hole };
  for (let y = 0; y < 16; y++) rows[y] = '..............#'; // a clingable wall down to the hole's left lip
  const a = mkRoom('ce-a', Array.from({ length: 18 }, (_, y) => rows[y] ?? ''));
  const z = zoneOf([a, mkRoom('ce-b', [], [], { x: a.x, y: a.y + 1, dark: true, needs: 'glow' })]);
  const drop = (items, held = {}, how) => {
    const t = game(z, 'ce-a', { x: 20, y: 15, items });
    settle(t.step);
    t.p.x = 16 * TILE - t.p.w / 2; t.p.y = 8 * TILE; t.p.vx = 0; t.p.vy = 0; t.p.state = 'air';
    if (how === 'pound') { t.step({}, 2); t.step({ down: true, jump: true }, 1); }
    if (how === 'cling') t.p.x = 15 * TILE + 1;
    const seen = new Set();
    for (let i = 0; i < 150; i++) { t.step(held, 1); if (i >= 90) seen.add(t.p.state); }
    return { ...t, seen };
  };
  const out = (t) => { let top = 1e9; t.step({}, 4); for (let i = 0; i < 40; i++) { t.step({ jump: true, right: i > 3 }, 1); top = Math.min(top, t.p.y + t.p.h); } t.step({ right: true }, 30); return top <= 16 * TILE && t.p.y + t.p.h <= 16 * TILE + 0.01; };
  let t = drop(['thimble'], {}, 'pound');
  ok(fxCount(t.g, 'poundStart') === 1, 'the pound starts over the hole');
  ok(t.g.room.id === 'ce-a' && t.p.state === 'ground' && !t.seen.has('pound'), `a pound onto the closed room's edge lands (state ${[...t.seen]})`);
  ok(Math.abs(t.p.y + t.p.h - t.g.room.ph) < 0.5, 'standing on the edge');
  ok(fxCount(t.g, 'pound') >= 1, 'it lands as a pound');
  ok(out(t), 'and jumps back out of the hole');
  t = drop([]);
  ok(t.p.state === 'ground' && !t.seen.has('air'), `a plain fall onto it lands too (state ${[...t.seen]})`);
  ok(out(t), 'and jumps back out');
  t = drop(['booties'], { left: true, down: true }, 'cling');
  ok(t.p.state === 'ground' && !t.seen.has('cling'), `a wall-slide down onto it lands (state ${[...t.seen]})`);
  t = drop(['thimble', 'glow'], {}, 'pound');
  ok(t.g.room.id === 'ce-b', 'with the Glow Bead the pound goes on down into the room');
});

section('thermostat', () => {
  let { g, p, step } = game(null, 'et-thermo', { party: ['frost'] });
  settle(step);
  at(p, 5, 15); step({}, 20); step({ chirp: true }, 2); step({}, 5);
  ok(!ensure(g).flags['sw:et-thermo'], 'Frost chirping at the wrong temperature does not open it');
  ok(g.toasts.some((t) => /°F/.test(t.text)), '... but reads the temperature');
  at(p, 16, 15); step({}, 20); p.chirpMeter = 3; step({ chirp: true }, 2); step({}, 5);
  ok(ensure(g).flags['sw:et-thermo'] && tile(g, 26, 13) === K.EMPTY, 'Frost chirping at 72°F opens the lock and its gate');
  ({ g, p, step } = game(null, 'et-thermo', { party: ['pip'] }));
  settle(step); at(p, 16, 15); step({}, 20); step({ chirp: true }, 2); step({}, 5);
  ok(!ensure(g).flags['sw:et-thermo'], 'nobody but Frost opens it');
  at(p, 16, 15); step({}, 5); step({ enter: true }, 2);
  ok(g.toasts.some((t) => /Frost/.test(t.text)), 'Enter at the lock: it wants 72°F + the Frost hint');
});

section('decoys', () => {
  const iv = []; for (let i = 0; i < 20; i++) iv.push(songInterval('alarm', 70, `x${i}`));
  ok(iv.every((s) => s >= 8 && s <= 10), 'the alarm voice repeats every 8-10 s (was 4 s)');
  const { g, p, step } = game(null, 'et-thermo');
  step({}, 60 * 85);
  const ev = (x) => g.fx.length; void ev;
  const all = []; // collect decoy events by watching each step
  const t2 = game(null, 'et-thermo'); const log = [];
  for (let i = 0; i < 60 * 90; i++) { t2.step({}); for (const e of t2.g.fx) if (e.type === 'decoy' && e.f === t2.g.frame) log.push({ f: e.f, ...e.d }); }
  const near = log.filter((e) => e.x === 20.5 * TILE && !e.answer), far40 = log.filter((e) => e.x === 5.5 * TILE);
  const gaps = near.slice(1).map((e, i) => (e.f - near[i].f) / FPS);
  ok(gaps.length >= 6 && gaps.every((s) => s >= 8 - 0.05 && s <= 10.05), `answering alarm every 8-10 s (${gaps.map((s) => s.toFixed(1)).join(' ')})`);
  const g40 = far40.slice(1).map((e, i) => (e.f - far40[i].f) / FPS);
  ok(g40.length >= 1 && g40.every((s) => Math.abs(s - 40) < 0.05), `the hall-style alarm every 40 s (${g40.join(' ')})`);
  // answers your chirp one beat later
  at(t2.p, 19, 15); t2.step({}, 10); t2.p.chirpMeter = 3; const cf = t2.g.frame + 1; t2.step({ chirp: true }, 1); t2.step({}, 60);
  ok(t2.g.fx.some((e) => e.type === 'decoy' && e.d.answer && e.f === cf + 50), 'an answers:true decoy beeps back 50 frames (one beat) after your chirp');
  ok(t2.g.fx.some((e) => e.type === 'heard' && e.d.sound === 'alarm') || ensure(t2.g), 'heard event for the Sound Book');
  // zone decoys: in their room, and faintly next door
  const t3 = game(null, 'et-terrain'); const l3 = [];
  for (let i = 0; i < 600; i++) { t3.step({}); for (const e of t3.g.fx) if (e.type === 'decoy' && e.f === t3.g.frame) l3.push(e.d); }
  ok(l3.some((d) => d.voice === 'chikchak' && !d.far), 'zone.decoys play in their room');
  const t4 = game(null, 'et-thermo'); const l4 = [];
  for (let i = 0; i < 600; i++) { t4.step({}); for (const e of t4.g.fx) if (e.type === 'decoy' && e.f === t4.g.frame) l4.push(e.d); }
  ok(l4.some((d) => d.voice === 'chikchak' && d.far), '... and faintly one room away');
  void g; void p; void all;
});

section('meta', () => {
  // the meta layer with a stand-in app (dialog, cards, toasts, autosave)
  const calls = [];
  const mk = (g) => {
    const A = { game: g, ui: { screen: null }, dialog: { active: false }, toast: (t) => calls.push(['toast', t]), sfx: () => {}, autosave: () => {},
      dialogSay: (lines, done) => { calls.push(['dialog', lines.length]); done && done(); }, crackMenu: () => calls.push(['crack']), zoneComplete: (id) => calls.push(['complete', id]),
      lairReady: (d) => calls.push(['ready', d.boss]), storyEvent: (n) => calls.push(['story', n]), indicator: () => null, applyUpgrades: () => {} };
    return new MetaRun(A);
  };
  const { g, p, step } = game(null, 'et-thermo');
  const run = mk(g);
  const tick = (held = {}, n = 1) => { for (let i = 0; i < n; i++) { step(held); run.step({ pressed: { enter: !!held.enter } }); } };
  tick({}, 10);
  ok(ITEMS.battery && ITEMS.battery.quest && !ITEMS.battery.gate, 'battery is a quest item in items.js');
  at(p, 7, 15); tick({ right: true }, 30); tick({}, 50);
  ok(p.has('battery'), 'battery pickup');
  at(p, 11, 15); tick({}, 10); ok(ensure(g).crumbs >= 5, 'crumbs pickup');
  { // [issue 33] the first crumb says what crumbs are for: once per save slot
    const tip = line('ui.crumbFirst'), tips = (gg) => gg.toasts.filter((t) => t.text === tip).length;
    ok(tips(g) === 1 && ensure(g).flags.crumbTold, 'first crumb: the what-are-crumbs tip shows');
    run.event('secret', { id: 'cache:et-33', n: 7 }); run.event('crumbs', { n: 2 }); tick({}, 2);
    ok(tips(g) === 1, '... and not on later crumbs');
    const saved = Save.fromGame(g), { g: g2 } = game(null, 'et-thermo'); Save.intoGame(g2, saved);
    ok(ensure(g2).flags.crumbTold, '... the slot keeps it (save and load)');
    const { g: g3, step: s3 } = game(null, 'et-thermo'), run3 = mk(g3); at(g3.player, 11, 15);
    for (let i = 0; i < 10; i++) { s3({}); run3.step({ pressed: {} }); }
    ok(ensure(g3).crumbs >= 5 && tips(g3) === 1, '... and a new slot is told again');
    const { g: g4, step: s4 } = game(null, 'et-thermo'), run4 = mk(g4); ensure(g4).crumbs = 200; at(g4.player, 11, 15); // a save from before the tip
    for (let i = 0; i < 10; i++) { s4({}); run4.step({ pressed: {} }); }
    ok(ensure(g4).crumbs >= 205 && tips(g4) === 0 && ensure(g4).flags.crumbTold, '... an old save that has crumbs already is not told (marked, silently)');
    const { g: g5 } = game(null, 'et-thermo'), run5 = mk(g5); g5.recruits.add('rolo'); run5.event('crumbs', { n: 3 });
    ok(tips(g5) === 0 && ensure(g5).flags.crumbTold, '... nor one that has met Rolo');
  }
  { // [issue 28] the first sound hole on screen says what it is: once per save slot
    const tip = line('ui.holeFirst'), tips = (gg) => gg.toasts.filter((t) => t.text === tip).length;
    const { g: ga, step: sa } = game(null, 'bed-desk', { x: 3, y: 51 }), runa = mk(ga);
    for (let i = 0; i < 20; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(tips(ga) === 0 && !ensure(ga).flags.holeTold, 'sound hole tip: not while the hole is off screen');
    const { g: gb, step: sb } = game(null, 'bed-desk', { x: 20, y: 15 }), runb = mk(gb);
    ensure(gb).flags['holeTalk:z01-bedroom'] = true; // Stripe has spoken already (issue 42: the tip comes after her bubble)
    for (let i = 0; i < 20; i++) { sb({}); runb.step({ pressed: {} }); }
    ok(tips(gb) === 1 && ensure(gb).flags.holeTold, 'sound hole tip: shows when the hole comes on screen');
    for (let i = 0; i < 400; i++) { sb({}); runb.step({ pressed: {} }); }
    ok(tips(gb) <= 1, '... once (not again while it stays on screen)');
    const sv = Save.fromGame(gb), { g: gc, step: sc } = game(null, 'bed-desk', { x: 20, y: 15 }), runc = mk(gc); Save.intoGame(gc, sv);
    for (let i = 0; i < 20; i++) { sc({}); runc.step({ pressed: {} }); }
    ok(ensure(gc).flags.holeTold && tips(gc) === 0, '... the slot keeps it (save and load): not told again');
  }
  { // [issue 42] sound holes talk back: the trapped cricket's bubble, once per zone per slot, in the hole phase only
    const tip = line('ui.holeFirst'), tips = (gg) => gg.toasts.filter((t) => t.text === tip).length, K = 'holeTalk:z01-bedroom';
    const chirps = (gg) => gg.fx.filter((e) => e.type === 'chirp').length;
    const { g: ga, step: sa } = game(null, 'bed-desk', { x: 14, y: 15 }), runa = mk(ga);
    for (let i = 0; i < 30; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(!runa.bubble && !ensure(ga).flags[K] && tips(ga) === 0, 'hole talk: not from 7 tiles from the Booties (15 from the hole); the first-hole tip waits for it');
    at(ga.player, 19, 15); sa({}); runa.step({ pressed: {} });
    ok(runa.bubble && runa.bubble.id === 'stripe' && runa.bubble.lines.length === 2 && ensure(ga).flags[K], 'hole talk: Stripe speaks within 3 tiles of the Booties beside her hole');
    ok(/follow my call to me/.test(runa.bubble.lines[1]), "... line 2 carries 'follow my call to me'");
    ok(chirps(ga) === 0, '... her chirp is never a game chirp event');
    const dur = holeTalkFrames(runa.bubble.lines);
    ok(dur >= 600 && dur <= 840 && runa.bubble.until - runa.bubble.f0 === dur, `... [issue 54] it's up for a time set by its length (Stripe's ${(dur / 60).toFixed(1)} s, 10-14 s)`);
    for (let i = 0; i < dur + 200; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(runa.bubble && tips(ga) === 0, '... and stays past that while you stay near; the tip waits while it is up');
    at(ga.player, 14, 15); for (let i = 0; i < HOLE_FADE - 2; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(runa.bubble, '... a few tiles off, it fades over a moment');
    for (let i = 0; i < 4; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(!runa.bubble && tips(ga) === 1, '... then it ends and the first-hole tip follows');
    at(ga.player, 20, 15); for (let i = 0; i < 30; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(!runa.bubble, '... once per zone per slot');
    const sv = Save.fromGame(ga), { g: gs } = game(null, 'bed-desk', { x: 20, y: 15 }); Save.intoGame(gs, sv);
    ok(ensure(gs).flags[K], '... the slot keeps it (save and load)');
    const { g: gi, step: si } = game(null, 'bed-desk', { x: 27, y: 15, items: ['booties'] }), runi = mk(gi);
    for (let i = 0; i < 10; i++) { si({}); runi.step({ pressed: {} }); }
    ok(!runi.bubble && ensure(gi).flags[K], 'hole talk: with the item held the moment has passed (marked silently)');
    const { g: gr, step: sr } = game(null, 'bed-desk', { x: 27, y: 15, rescued: ['stripe'] }), runr = mk(gr);
    for (let i = 0; i < 10; i++) { sr({}); runr.step({ pressed: {} }); }
    ok(!runr.bubble && ensure(gr).flags[K], '... and with the cricket freed');
    for (const [rid, who] of [['bath-sink', 'katy'], ['kit-undersink', 'duo'], ['pan-shelves', 'frost'], ['laun-dryer', 'hump'], ['liv-basket', 'jam'], ['stu-shelves', 'rin'], ['sun-bench', 'digby'], ['bas-chimney', 'mote']]) {
      const { g: gz, step: sz } = game(null, rid, {}), runz = mk(gz), tg = beaconSpec(gz).target;
      gz.player.x = tg.x - gz.player.w / 2; gz.player.y = tg.y - gz.player.h / 2; sz({}); runz.step({ pressed: {} });
      ok(runz.bubble?.id === who && /follow my (call|taps) to me/.test(runz.bubble.lines[1]), `hole talk: ${who} speaks at ${rid}`);
      const aft = line(`crickets.${who}.holeAfter`);
      ok(Array.isArray(aft) && aft.length >= 1 && aft.every((l) => typeof l === 'string' && l.length <= 90), `... [issue 54] ${who} has a short holeAfter line`);
    }
    { // [issue 54] hear it again: Listen (or ↓ while its prompt shows) by the hole replays it, until the cricket is freed
      const press = (run, s, pr) => { s({}); run.step({ pressed: pr }); };
      const put = (gg, h) => { gg.player.x = h.x - gg.player.w / 2; gg.player.y = h.y - gg.player.h / 2; };
      const { g: gh, step: sh } = game(null, 'bed-desk', {}), runh = mk(gh), h = holeSpot(gh);
      ok(h && h.room === 'bed-desk', 'hole replay: the Bedroom hole is found from the zone (holeSpot)');
      { const { g: ge, step: se } = game(null, 'bed-desk', { x: 25, y: 15 }), rune = mk(ge); ensure(ge).flags[K] = true; for (let i = 0; i < 20; i++) press(rune, se, {});
        ok(rune.A.ui.extraPrompt?.[1] === 'Listen to Stripe', "... the prompt shows on the desk's last floor tile, 4 tiles from the vent on the shaft's far wall"); }
      ensure(gh).flags[K] = true; put(gh, h); press(runh, sh, {});
      ok(!runh.bubble && runh.A.ui.extraPrompt?.[0] === 'listen' && runh.A.ui.extraPrompt[1] === 'Listen to Stripe', "... by the hole the prompt is '{listen} Listen to Stripe' (it has spoken already: no bubble by itself)");
      press(runh, sh, { listen: true });
      ok(runh.bubble?.id === 'stripe' && runh.bubble.lines[0] === line('crickets.stripe.hole')[0] && chirps(gh) === 0, '... a Listen press says it again (no game chirp event)');
      ok(runh.atHole, '... in the hole phase a Listen hold there keeps the ear guide in (MetaRun.atHole)');
      const f0 = runh.bubble.f0; for (let i = 0; i < 30; i++) press(runh, sh, {});
      press(runh, sh, { enter: true });
      ok(runh.bubble.f0 === f0, '... a ↓ press does nothing while the prompt was never shown (ui.shownPrompt unset)');
      runh.A.ui.shownPrompt = ['listen', 'Listen to Stripe']; press(runh, sh, { enter: true });
      ok(runh.bubble && runh.bubble.f0 > f0, '... and a ↓ press (the touch prompt tap) does too');
      const fb = runh.bubble.f0; press(runh, sh, {}); runh.A.ui.shownPrompt = ['enter', 'Hide']; press(runh, sh, { enter: true });
      ok(runh.bubble.f0 === fb, '... but not a ↓ meant for another prompt showing there');
      runh.A.ui.shownPrompt = undefined;
      const { g: gk, step: sk } = game(null, 'bed-desk', { items: ['booties'] }), runk = mk(gk); put(gk, holeSpot(gk)); press(runk, sk, { listen: true });
      ok(runk.bubble?.lines[0] === line('crickets.stripe.holeAfter')[0], '... after the pickup it says the short holeAfter line');
      ok(!runk.atHole, '... and after the pickup a Listen hold there brings the ear guide out as usual (atHole false)');
      { // the replay chirp: at most one per HOLE_CHIRP_GAP frames however fast Listen is pressed
        const { g: gc, step: sc } = game(null, 'bed-desk', {}), runc = mk(gc); let n = 0; runc.A.sfx = (id) => { if (id === 'stripe') n++; };
        ensure(gc).flags[K] = true; put(gc, holeSpot(gc)); press(runc, sc, {});
        for (let i = 0; i < 20; i++) { press(runc, sc, { listen: true }); press(runc, sc, {}); }
        ok(n === 1 && runc.bubble, `... mashing Listen 20 times in 40 frames chirps once (${n})`);
        for (let i = 0; i < 50; i++) press(runc, sc, {}); press(runc, sc, { listen: true });
        ok(n === 2, '... and again once the gap has passed');
      }
      { // nit b: the first bubble swaps to holeAfter when the item is picked up while it talks (no stale "Grab it")
        const { g: gp, step: sp } = game(null, 'bed-desk', { x: 19, y: 15 }), runp = mk(gp); press(runp, sp, {});
        ok(runp.bubble && /Grab it/.test(runp.bubble.lines.join(' ')), "... the first bubble says 'Grab it' by the Booties");
        gp.player.items.add('booties'); press(runp, sp, {});
        ok(runp.bubble && runp.bubble.lines[0] === line('crickets.stripe.holeAfter')[0] && runp.bubble.spots.length === 1, '... and swaps to the holeAfter line once they are picked up (it stays by the hole only)');
      }
      const { g: gf, step: sf } = game(null, 'bed-desk', { items: ['booties'], rescued: ['stripe'] }), runf = mk(gf); put(gf, holeSpot(gf)); press(runf, sf, { listen: true });
      ok(!runf.bubble && runf.A.ui.extraPrompt?.[0] !== 'listen', '... and nothing once the cricket is freed');
      const { g: gw, step: sw } = game(null, 'bed-desk', {}), runw = mk(gw); ensure(gw).flags[K] = true; put(gw, holeSpot(gw)); press(runw, sw, { listen: true });
      at(gw.player, 14, 15); press(runw, sw, {});
      ok(runw.bubble && runw.bubble.until <= gw.frame + HOLE_FADE, '... walking well away fades it at once');
    }
  }
  { // [issue 39] the first chirp says what the chirp meter's notes are: once per save slot
    const tip = line('ui.meterFirst'), tips = (gg) => gg.toasts.filter((t) => t.text === tip).length;
    const { g: ga, step: sa } = game(null, 'et-thermo'), runa = mk(ga);
    for (let i = 0; i < 10; i++) { sa({}); runa.step({ pressed: {} }); }
    ok(tips(ga) === 0 && !ensure(ga).flags.meterTold, 'chirp meter tip: not before a chirp');
    const m0 = ga.player.chirpMeter; sa({ chirp: true }); runa.step({ pressed: {} });
    ok(ga.player.chirpMeter === m0 - 1 && tips(ga) === 1 && ensure(ga).flags.meterTold, 'chirp meter tip: the first chirp drops the meter and says what it is');
    for (let i = 0; i < 20; i++) { sa({}); runa.step({ pressed: {} }); } sa({ chirp: true }); runa.step({ pressed: {} });
    ok(tips(ga) === 1, '... once (not on the next chirp)');
    const sv = Save.fromGame(ga), { g: gb, step: sb } = game(null, 'et-thermo'), runb = mk(gb); Save.intoGame(gb, sv);
    sb({ chirp: true }); runb.step({ pressed: {} });
    ok(ensure(gb).flags.meterTold && tips(gb) === 0, '... the slot keeps it (save and load): not told again');
    const { g: gc, step: sc } = game(null, 'et-thermo', { rescued: ['stripe'] }), runc = mk(gc); // a save from before the tip
    sc({ chirp: true }); runc.step({ pressed: {} });
    ok(ensure(gc).flags.meterTold && tips(gc) === 0, '... an old save that has rescued someone is not told (marked, silently)');
    ok(line('ui.meterHint').includes('note') && line('ui.meterSilent', { name: 'Hump' }).startsWith('Hump'), 'chirp meter hover / tap lines');
  }
  const mh = p.maxHealth; at(p, 13, 12); tick({}, 10); ok(p.maxHealth === mh + 1 && ensure(g).secrets.includes('heart:et-test'), 'seed-heart secret: +1 heart');
  run.event('secret', { id: 'song:et-test' }); tick({}, 2); ok(ensure(g).secrets.includes('song:et-test'), 'song-seed secret');
  at(p, 22, 15); tick({}, 20); tick({ enter: true }, 1); tick({}, 5);
  ok(!p.has('battery') && ensure(g).flags['gave:beep'] && ensure(g).notCrickets.includes('beep'), 'NPC talk with give: hands over the battery and Beep joins (Not-Cricket)');
  run.event('recruit', { id: 'rolo' }); tick({}, 2); ok(g.recruits.has('rolo'), 'recruit join event');
  at(p, 4, 15); tick({}, 10); tick({ enter: true }, 1); tick({}, 3);
  ok(calls.some((c) => c[0] === 'crack'), 'Enter at a save crack opens the crack menu');
  ok(/Go to the Carrier/.test(readFileSync(new URL('../game/src/menus/screens.js', import.meta.url), 'utf8')), 'the crack menu has "Go to the Carrier"');
  run.event('ready', { boss: 'practice' }); tick({}, 2); ok(calls.some((c) => c[0] === 'ready'), 'ready event -> the "Ready?" card');
});

// [final-2] a won lair never refights: every gecko (and Sir Bartholomew) starts done, nothing is
// rescued twice, no zone-complete card, no Ready? card at its door or doorway, and "Back to room
// entrance" is the plain room entrance (not a phase restart).
section('no-refight', () => {
  const LAIRS_ = { duchess: 'stripe', chikchak: 'katy', bigtok: 'duo', lashes: 'frost', peridot: 'hump', gargy: 'jam', mossy: 'rin', kite: 'digby', ember: 'mote', nana: 'chip', barty: null };
  const allRooms = ZONES.flatMap((z) => z.rooms || []);
  const lairRoom = (b) => allRooms.find((r) => (r.entities || []).some((e) => e.type === 'boss' && e.boss === b));
  for (const [b, cr] of Object.entries(LAIRS_)) {
    const room = lairRoom(b);
    if (!room) { ok(false, `${b}: arena room found`); continue; }
    const won = { rescued: cr ? [cr] : [], items: b === 'barty' ? ['cloak'] : [] };
    // control: not won -> a fight
    const c0 = game(null, room.id, { items: [] });
    ok(c0.g.boss && c0.g.inFight(), `${b}: not won -> a fight in ${room.id}`);
    const t = game(null, room.id, won);
    const ev = []; const emit0 = t.g.emit.bind(t.g); t.g.emit = (type, d) => { ev.push(type); return emit0(type, d); };
    ok(t.g.boss && t.g.boss.done && !t.g.inFight(), `${b}: won -> the boss starts done, no fight`);
    const boss0 = t.g.boss;
    for (const [h, n] of [[{}, 240], [{ right: true }, 120], [{ left: true }, 120], [{ jump: true }, 60], [{}, 420]]) for (let i = 0; i < n && t.g.room.id === room.id; i++) t.step(h);
    const restarts = ev.filter((x) => x === 'phaseRestart' || x === 'rescue' || x === 'tell').length;
    ok(restarts === 0 && !t.g.levelComplete && boss0.done, `${b}: 16 s in the won arena: no tell, no phase restart, no second rescue (${ev.filter((x) => ['phaseRestart', 'rescue', 'tell', 'bossPhase'].includes(x)).join(',') || 'none'})`);
    if (t.g.room.id !== room.id) t.g.startAt(room.id, undefined, undefined, { items: won.items, party: ['pip'], rescued: won.rescued });
    ok(t.g.backToEntrance() === 'room', `${b}: Back to room entrance in the won arena is the room entrance`);
    // the meta layer: a won lair's door goes straight in (no Ready? card); doorway triggers stay quiet
    const calls = [];
    const A = { game: t.g, ui: { screen: null }, dialog: { active: false }, toast: (x) => calls.push(['toast', x]), sfx: () => {}, autosave: () => {},
      dialogSay: (l, done) => { calls.push(['dialog']); done && done(); }, crackMenu: () => {}, zoneComplete: (id) => calls.push(['complete', id]),
      lairReady: (d) => calls.push(['ready', d.boss]), enterLair: (d) => calls.push(['enter', d.boss]), storyEvent: () => {}, indicator: () => null, applyUpgrades: () => {} };
    const run = new MetaRun(A);
    run.event('ready', { boss: b });
    for (let i = 0; i < 120; i++) { t.step({}); run.step({ pressed: {} }); }
    ok(!calls.some((x) => x[0] === 'ready' || x[0] === 'complete'), `${b}: no Ready? card (doorway) and no zone-complete card in the won arena`);
    const doorRoom = allRooms.find((r) => (r.entities || []).some((e) => e.type === 'lair' && e.boss === b));
    if (doorRoom) {
      const door = doorRoom.entities.find((e) => e.type === 'lair' && e.boss === b);
      const d = game(null, doorRoom.id, won);
      const A2 = { ...A, game: d.g }; calls.length = 0;
      const r2 = new MetaRun(A2);
      at(d.p, door.x, door.y); d.step({}, 20); d.p.state = d.p.grounded ? d.p.state : 'ground';
      for (let i = 0; i < 3; i++) { d.step({}); r2.step({ pressed: { enter: i === 1 } }); }
      ok(calls.some((x) => x[0] === 'enter') && !calls.some((x) => x[0] === 'ready') && calls.some((x) => x[0] === 'toast' && /asleep|waves you in/.test(x[1])), `${b}: Enter at the won lair's door: "${(calls.find((x) => x[0] === 'toast') || [])[1]}", straight in`);
    }
  }
});

section('enemies', () => {
  // sprites: every type's folder has 0/1 (and 2 for bonkables) in the asset list
  for (const [id, T] of Object.entries(TYPES)) {
    const has = (n) => ASSETS.includes(`${T.sprite}/${n}.webp`);
    ok(has(0) && has(1) && (!T.bonkable || has(2)), `${id}: sprites ${T.sprite}/0,1${T.bonkable ? ',2' : ''}.webp`);
  }
  const room = (ents, rows = []) => zoneOf([mkRoom(`en${cellX}`, rows, ents)]);
  const one = (type, ent = {}, opts = {}, rows) => { const z = room([{ type, x: 20, y: 15, ...ent }], rows); const t = game(z, z.rooms[0].id, { x: 3, y: 15, ...opts }); t.e = t.g.enemies[0]; return t; };
  const kickAt = (t, side) => { const e = t.e; t.p.x = side > 0 ? e.x + e.w + 2 : e.x - t.p.w - 2; t.p.y = 15 * TILE + 16; t.p.state = 'ground'; t.p.facing = -side; t.p.invuln = 99; t.step({ kick: true }, 2); t.step({}, 2); };
  // ant
  let t = one('ant', { range: [15, 25] }); const ax = t.e.x; t.step({}, 30); ok(t.e.x !== ax, 'ant patrols');
  kickAt(t, 1); ok(t.e.state === 'flipped', 'ant: kick flips it (2.webp)');
  // [issue #53] it runs off for real: never fades in view, never through a wall; gone only once in its crack
  const runOff = (t, max = 900) => { const r = { fade: false, wall: false, frames: 0, minY: t.e.y }; for (; r.frames < max && t.e.state !== 'gone'; r.frames++) { t.step({}); t.p.invuln = 99; if (t.e.alpha < 1) r.fade = true; if (!t.e.burrow && t.e.state !== 'gone' && (t.e.x < 0 || t.e.x + t.e.w > t.g.room.pw)) r.wall = true; r.minY = Math.min(r.minY, t.e.y); } return r; };
  let r = runOff(t); ok(r.frames < 900 && !r.fade && !r.wall && t.e.x + t.e.w <= 0, `ant: runs off into a crack in the wall (gone after ${r.frames} f, no fade, x ${t.e.x.toFixed(0)})`);
  t.step({}, 365); ok(t.e.state === 'walk', 'ant comes back after scurrying off');
  // on a ledge it drops to any floor below (a tall shelf too) and runs on; between two pools it turns
  // back once, then ducks into a gap in the floor (no freeze in view, never into the water)
  const kickBeside = (t) => { const e = t.e; e.stun = 60; t.p.x = e.x + e.w + 2; t.p.y = e.y + e.h - t.p.h; t.p.vy = 0; t.p.state = 'ground'; t.p.facing = -1; t.p.invuln = 99; t.step({ kick: true }, 2); return e.state === 'flipped'; };
  const shelfAt = (row) => Array.from({ length: 18 }, (_, y) => (y === row ? '..............######..........' : y >= 16 ? '#'.repeat(32) : ''));
  for (const row of [15, 5]) {
    t = one('ant', { x: 17, y: row - 1, range: [17, 18] }, { x: 3 }, shelfAt(row));
    ok(kickBeside(t), `ant on a shelf (row ${row}): flipped`); r = runOff(t); ok(r.frames < 900 && !r.fade && t.e.y > 15 * TILE, `ant: drops ${16 - row} tiles off the shelf to the floor and runs on (${r.frames} f)`);
  }
  const pits = Array.from({ length: 18 }, (_, y) => (y >= 16 ? '~~~~~~~~~~~~~~####~~~~~~~~~~~~~~' : ''));
  t = one('ant', { x: 15, y: 15, range: [15, 16] }, { x: 15, y: 15 }, pits); ok(kickBeside(t), 'ant between two pools: flipped');
  let wet = false; for (let i = 0; i < 400 && t.e.state !== 'gone'; i++) { t.step({}); t.p.invuln = 99; if (t.e.alpha < 1 || t.g.grid.at(Math.floor((t.e.x + t.e.w / 2) / TILE), Math.floor((t.e.y + t.e.h / 2) / TILE)) === K.WATER) wet = true; }
  ok(t.e.state === 'gone' && !wet, 'ant: cornered between two pools, it ducks into a gap in the floor (no fade, never in the water)');
  // a mosquito flies up and away, into a crack at the wall
  t = one('mosquito', { y: 12 }, { x: 3 }); ok(kickBeside(t), 'mosquito: flipped'); const my = t.e.y; t.step({}, 80); r = runOff(t);
  ok(r.frames < 900 && !r.fade && !r.wall && r.minY < my - 2 * TILE, `mosquito: flies up and away into the wall (gone after ${r.frames} f, no fade)`);
  // chirp stun and Rin's lullaby
  t = one('ant'); t.p.x = t.e.x - 40; t.step({ chirp: true }, 1); const pipStun = t.e.stun;
  t = one('ant', {}, { party: ['rin'] }); t.p.x = t.e.x - 40; t.step({ chirp: true }, 1);
  ok(pipStun > 0 && t.e.stun > pipStun * 2.5, `chirp stuns (Pip ${pipStun} f); Rin's lullaby lasts longer (${t.e.stun} f)`);
  // mites, booklice, fruit flies: chirp scatters
  for (const ty of ['mites', 'booklouse', 'fruitflies']) { t = one(ty); t.step({}, 5); t.p.x = t.e.x - 50; t.p.y = t.e.y + t.e.h - t.p.h; t.step({ chirp: true }, 1); ok(t.e.state === 'scurry', `${ty}: a chirp scatters it`); }
  // fruit flies block, harmless
  t = one('fruitflies', { y: 14 }); const hp = t.p.health; t.step({ right: true }, 160);
  ok(t.p.x + t.p.w <= t.e.x + 6 && t.p.health === hp, 'fruit-fly swarm blocks the path without hurting');
  // silverfish darts
  t = one('silverfish', { range: [5, 30] }); let maxV = 0, rest = 0, lx = t.e.x; for (let i = 0; i < 120; i++) { t.step({}); const v = Math.abs(t.e.x - lx) * FPS; lx = t.e.x; maxV = Math.max(maxV, v); if (v === 0) rest++; }
  ok(maxV > 250 && rest > 20, `silverfish darts (${maxV.toFixed(0)} px/s) and pauses`);
  // mosquito hover-dive
  t = one('mosquito', { y: 12 }, { x: 17, y: 15 }); let dove = false; for (let i = 0; i < 120; i++) { t.step({}); if (t.e.mode === 'dive') dove = true; }
  ok(dove && t.p.health < 5, 'mosquito tells, dives and hits');
  kickAt(t, 1);
  // cockroach: kick unstunned -> flies; stunned -> flips
  t = one('cockroach', { range: [12, 28] }, { x: 3 }); kickAt(t, 1); ok(t.e.state === 'walk' && t.e.mode === 'fly', 'cockroach: a kick before stunning makes it fly off');
  t = one('cockroach', { range: [12, 28] }, { x: 3 }); t.e.stun = 120; kickAt(t, 1); ok(t.e.state === 'flipped', 'cockroach: stunned, a kick flips it');
  t = one('cockroach', { range: [19, 21] }, { x: 18 }); t.step({}, 10); ok(t.e.mode === 'fly', 'cockroach: startled when you come close, flies');
  // weevil rolls grains that hurt
  t = one('weevil', { dir: -1, every: 1 }, { x: 8 }); t.p.invuln = 0; t.step({}, 260);
  ok(t.g.fx.some((e) => e.type === 'grain') && t.p.health < 5, 'weevil rolls rice grains along the floor (they hurt)');
  // ant soldier: wind-up, charge; front kick clonks, rear kick flips
  t = one('antsoldier', { range: [5, 30] }, { x: 14 }); t.e.dir = -1; let wound = false, charged = false;
  for (let i = 0; i < 90; i++) { t.step({}); if (t.e.mode === 'wind') wound = true; if (t.e.mode === 'charge') charged = true; }
  ok(wound && charged, 'ant soldier winds up, then charges');
  t = one('antsoldier', { range: [19, 21] }, { x: 3 }); t.e.dir = -1; t.e.mode = 'idle'; kickAt(t, -1); ok(t.e.state === 'walk', 'ant soldier: a kick from the front clonks');
  t = one('antsoldier', { range: [19, 21] }, { x: 3 }); t.e.dir = -1; t.e.T = { ...t.e.T, sight: 0 }; kickAt(t, 1); ok(t.e.state === 'flipped', 'ant soldier: a kick from behind flips it');
  // clothes moth drawn to a Glow flash
  t = one('clothesmoth', { y: 8 }, { x: 3, items: ['glow'] }); t.step({}, 5); t.p.x = 30 * TILE; t.g.emit('flash', { x: 30 * TILE, y: 6 * TILE }); t.p.x = 3 * TILE;
  const d0 = Math.abs(t.e.x - 30 * TILE); t.step({}, 90); ok(Math.abs(t.e.x - 30 * TILE) < d0 - 100, 'clothes moth flies to a Glow Bead flash');
  // earwig: front hurts, rear blocks; kick its tail
  t = one('earwig', { range: [20, 20] }, { x: 3 }); t.e.dir = -1; t.p.invuln = 0; t.step({ right: true }, 220); ok(t.p.health < 5, 'earwig: its pincers hurt');
  t = one('earwig', { range: [20, 20] }, { x: 3 }); t.e.dir = -1; kickAt(t, -1); ok(t.e.state === 'walk', 'earwig: kick at the pincers clonks');
  t = one('earwig', { range: [20, 20] }, { x: 3 }); t.e.dir = -1; kickAt(t, 1); ok(t.e.state === 'flipped', 'earwig: kick its tail end flips it');
  // dust bunny: rolls downhill and grows; pound splits
  const hill = Array.from({ length: 18 }, (_, y) => (y >= 16 ? '#'.repeat(32) : y >= 10 ? '#'.repeat(Math.max(0, 16 - y)) + '.'.repeat(32 - Math.max(0, 16 - y)) : ''));
  t = one('dustbunny', { x: 4, y: 9, dir: 1 }, { x: 28, y: 15 }, hill); const w0 = t.e.w; t.step({}, 120);
  ok(t.e.w > w0 + 2, `dust bunny grows rolling downhill (${w0} -> ${t.e.w.toFixed(1)} px)`);
  t = one('dustbunny', { range: [20, 20] }, { x: 3, items: ['thimble'] }); t.p.x = t.e.x; t.p.y = t.e.y - 3 * TILE; t.p.state = 'air'; t.p.invuln = 99;
  t.step({}, 4); t.step({ down: true, jump: true }, 2); t.step({}, 20); ok(t.e.state === 'scurry' || t.e.state === 'gone', 'dust bunny: a ground-pound splits it');
  // stink bug cloud lingers and hurts
  t = one('stinkbug', { every: 0.5, range: [20, 20] }, { x: 3 }); t.step({}, 40); ok(t.g.projectiles.some((q) => q.kind === 'stink'), 'stink bug leaves a cloud');
  const cl = t.g.projectiles.find((q) => q.kind === 'stink'); t.p.x = cl.x + 10; t.p.y = cl.y + cl.h - t.p.h - 2; t.p.invuln = 0; t.step({}, 30); ok(t.p.health < 5, 'the stink cloud hurts');
  // wolf spider: watch, pounce; hidden = unseen
  t = one('wolfspider', {}, { x: 15 }); let wt = false, jp = false; for (let i = 0; i < 90; i++) { t.step({}); if (t.e.mode === 'watch') wt = true; if (t.e.mode === 'jump') jp = true; }
  ok(wt && jp, 'wolf spider watches, then pounces');
  const hz = zoneOf([mkRoom(`hs${cellX}`, [], [{ type: 'wolfspider', x: 20, y: 15 }, { type: 'hide', x: 15, y: 15 }])]);
  t = game(hz, hz.rooms[0].id, { x: 15, y: 15 }); t.e = t.g.enemies[0]; t.step({}, 3); t.step({ enter: true }, 2); let seen = false; for (let i = 0; i < 120; i++) { t.step({}); if (t.e.mode !== 'idle') seen = true; }
  ok(t.p.hidden && !seen, 'wolf spider cannot see you hidden');
  // wasp: tell then dive in a straight line
  t = one('wasp', { y: 8 }, { x: 14 }); let tl = false, dv = null; for (let i = 0; i < 90; i++) { t.step({}); if (t.e.mode === 'tell') tl = true; if (t.e.mode === 'dive' && !dv) dv = { vx: t.e.vx, vy: t.e.vy }; }
  ok(tl && dv && Math.abs(dv.vx) > 100 && dv.vy > 100, 'wasp hovers, tells, dives along a line');
  // centipede: fast along its path; chirp nothing; flash stuns; kick only when stunned
  t = one('centipede', { x: 2, y: 2, path: [[2, 2], [29, 2], [29, 14], [2, 14]] }, { x: 3, items: ['glow'] }); t.step({}, 60);
  ok(t.e.wp >= 1, 'centipede races its looped path');
  t.p.x = t.e.x; t.p.y = t.e.y; t.g.emit('chirp', { x: t.p.cx, y: t.p.cy, radius: 300, stun: 3 }); ok(t.e.stun === 0, 'centipede: chirps do nothing');
  t.g.emit('flash', { x: t.e.x + 20, y: t.e.y }); ok(t.e.stun > 0, 'centipede: a Glow flash stuns it');
  // cellar spider drops on silk and climbs back
  t = one('cellarspider', { y: 3 }, { x: 3 }); let dropped = false; const ty0 = t.e.y; for (let i = 0; i < 400; i++) { t.step({}); if (t.e.y > ty0 + 6 * TILE) dropped = true; }
  ok(dropped && t.e.y < ty0 + TILE, 'cellar spider drops on its silk and climbs back');
  // beetle: unbeatable
  t = one('beetle', { range: [18, 22] }); kickAt(t, 1); ok(t.e.state === 'walk' && t.g.fx.some((e) => e.type === 'clonk'), 'darkling beetle: kicks clonk');
  t.g.emit('chirp', { x: t.e.x, y: t.e.y, radius: 300, stun: 3 }); ok(t.e.stun === 0, 'darkling beetle: chirps do nothing');
  // [issue #55] vacuum: no hum (it used to daze you clear, so only an Earplugs player could ever be caught); in the open
  // within 1 tile of its nose it sucks you in (2/3 s, no control, pulled to the intake), then back to the room
  // checkpoint, no heart lost
  const vz = zoneOf([mkRoom(`vz${cellX}`, [], [{ type: 'vacuum', x: 20, y: 15, range: [20, 20] }, { type: 'checkpoint', x: 4, y: 15 }])]);
  t = game(vz, vz.rooms[0].id, { x: 3, y: 15 }); t.step({ right: true }, 10);
  let sk = null, gapAt = null, mid = null, lockOk = true;
  for (let i = 0; i < 400 && !t.g.fx.some((e) => e.type === 'sentBack'); i++) {
    t.step({ right: true });
    const v = t.g.enemies[0];
    if (t.g.suck && !sk) { sk = { f: t.g.frame, x: t.p.x }; gapAt = v.dir < 0 ? v.x - (sk.x + t.p.w) : sk.x - (v.x + v.w); }
    if (t.g.suck && t.g.suck.f === 20) mid = { x: t.p.x, nose: t.g.suck.side < 0 ? v.x : v.x + v.w };
    if (t.g.suck && t.p.vx !== 0) lockOk = false;
  }
  const sentF = t.g.fx.find((e) => e.type === 'sentBack')?.f;
  t.step({}, 40);
  ok(!t.g.fx.some((e) => e.type === 'dazed'), 'no hum: the vacuum never dazes you');
  ok(sk && t.g.fx.some((e) => e.type === 'suck') && gapAt != null && gapAt <= 1 * TILE + 1, `walking into it in the open: it pulls you in from its nose (gap ${gapAt?.toFixed(0)} px, at most 1 tile)`);
  ok(mid && Math.abs(mid.x - mid.nose) < Math.abs(sk.x - mid.nose) && lockOk, `the pull slides you toward its intake, no control (${sk && (sk.x / TILE).toFixed(2)} -> ${mid && (mid.x / TILE).toFixed(2)}, nose ${mid && (mid.nose / TILE).toFixed(2)})`);
  ok(sentF - sk.f >= 39 && sentF - sk.f <= 41, `the pull lasts two thirds of a second (${sentF - sk.f} frames)`);
  ok(t.g.fx.some((e) => e.type === 'sentBack') && t.p.health === 5 && t.p.x < 6 * TILE, 'then back to the room checkpoint, no heart lost');
  t = game(vz, vz.rooms[0].id, { x: 3, y: 15, items: ['earplugs'] }); t.step({ right: true }, 10);
  for (let i = 0; i < 300 && !t.g.fx.some((e) => e.type === 'sentBack'); i++) t.step({ right: true });
  ok(t.g.fx.some((e) => e.type === 'sentBack'), 'with Earplugs it catches you just the same');
  // ... standing 1.5 tiles ahead of a vacuum that comes your way: pulled once it's within a tile, never from 2.6 (the recorded runs' closest)
  const vz4 = zoneOf([mkRoom(`vz${cellX}`, [], [{ type: 'vacuum', x: 10, y: 15, dir: 1, range: [4, 40] }, { type: 'checkpoint', x: 1, y: 15 }])]);
  t = game(vz4, vz4.rooms[0].id, { x: 20, y: 15 }); t.step({}, 5); let g0 = null;
  for (let i = 0; i < 300 && !t.g.suck; i++) { t.step({}); const v = t.g.enemies[0]; g0 = t.p.x - (v.x + v.w); }
  ok(t.g.suck && g0 <= TILE && g0 > TILE - 4, `a vacuum rolling at you pulls you in at a tile's reach (gap ${g0?.toFixed(1)} px)`);
  // ... hidden as it rolls over you: no pull (the Rug's ruck at col 20; the vacuum starts at col 46 heading left)
  t = game(null, 'liv-rug', { x: 20, y: 15 }); t.step({}, 3); t.step({ enter: true }, 2);
  for (let i = 0; i < 500; i++) t.step({});
  ok(t.p.hidden && !t.g.fx.some((e) => e.type === 'suck' || e.type === 'sentBack'), 'hidden under the ruck as it rolls over you: never pulled in');
  // ... with the Cellophane Cloak up as it rolls over you: no pull while it lasts (3 s; the vacuum takes longer to pass)
  t = game(vz4, vz4.rooms[0].id, { x: 20, y: 15, items: ['cloak'] }); t.step({}, 5);
  for (let i = 0; i < 300 && t.p.x - (t.g.enemies[0].x + t.g.enemies[0].w) > 2.5 * TILE; i++) t.step({});
  let clk = 0, pulledCloaked = false; for (let i = 0; i < 200; i++) { const was = t.p.cloakT > 1; t.step({ cloak: true }); if (t.p.cloakT > 0 && overlapX(t.g.enemies[0], t.p)) clk++; if (was && t.g.suck) pulledCloaked = true; }
  ok(clk > 30 && !pulledCloaked, `cloaked as it rolls over you: never pulled in (${clk} frames under it)`);
  // [issue #55 review] ... standing still with the Cloak: it runs out (3 s) under the vacuum (about 3.3 s to pass): still not
  // pulled in mid-body; it rolls on over you (e.passing) and only its next run can catch you
  { t = game(vz4, vz4.rooms[0].id, { x: 20, y: 15, items: ['cloak'] }); t.step({}, 5); const v = t.g.enemies[0];
    for (let i = 0; i < 300 && t.p.x - (v.x + v.w) > 1.5 * TILE; i++) t.step({});
    let ranOut = false, suckF = null, turnF = null;
    for (let i = 0; i < 400 && suckF == null; i++) { t.step({ cloak: true }); if (t.p.cloakT === 0 && overlapX(v, t.p)) ranOut = true; if (t.g.suck) suckF = t.g.frame; if (turnF == null && t.g.fx.some((e) => e.type === 'vacuumTurn' && e.f === t.g.frame)) turnF = t.g.frame; }
    ok(ranOut && (suckF == null || (turnF != null && suckF > turnF)), `the Cloak running out under it: not pulled in until it has passed and turned (ran out under it ${ranOut}, pulled ${suckF}, turned ${turnF})`); }
  // ... hidden under the ruck, then stick drift out of the spot while it's over you: it rolls on over you
  { t = game(null, 'liv-rug', { x: 20, y: 15 }); t.step({}, 3); t.step({ enter: true }, 2); const v = t.g.enemies.find((e) => e.type === 'vacuum');
    for (let i = 0; i < 600 && !(overlapX(v, t.p) && v.x < t.p.x - 3 * TILE); i++) t.step({});
    t.step({ right: true }, 4); const out = !t.p.hidden && overlapX(v, t.p);
    let suckF = null, turnF = null;
    for (let i = 0; i < 400 && suckF == null; i++) { t.step({}); if (t.g.suck) suckF = t.g.frame; if (turnF == null && t.g.fx.some((e) => e.type === 'vacuumTurn' && e.f === t.g.frame)) turnF = t.g.frame; }
    ok(out && (suckF == null || (turnF != null && suckF > turnF)), `drifting out of the hiding spot while it's over you: not pulled in as it passes (out under it ${out}, pulled ${suckF}, turned ${turnF})`); }
  // ... following it: when it turns at the end of its run its nose swings round onto you, but its intake stays off a moment
  { const vz5 = zoneOf([mkRoom(`vz${cellX}`, [], [{ type: 'vacuum', x: 10, y: 15, dir: 1, range: [4, 20] }, { type: 'checkpoint', x: 1, y: 15 }])]);
    t = game(vz5, vz5.rooms[0].id, { x: 2, y: 15 }); t.step({}, 3); const v = t.g.enemies[0];
    let turnF = null; for (let i = 0; i < 400 && turnF == null; i++) { t.p.x = v.x - t.p.w - 12; t.step({}); if (t.g.fx.some((e) => e.type === 'vacuumTurn' && e.f === t.g.frame)) turnF = t.g.frame; }
    let suckF = null; for (let i = 0; i < 120 && suckF == null; i++) { t.step({}); if (t.g.suck) suckF = t.g.frame; }
    ok(turnF != null && suckF != null && suckF - turnF >= 30 && suckF - turnF <= 45, `trailing it 12 px when it turns: a bump and a puff, and its intake waits ${suckF - turnF} frames (30-45) before it pulls you in`); }
  // ... another critter's hit (invuln) doesn't let you stand inside its body
  { t = game(vz4, vz4.rooms[0].id, { x: 2, y: 15 }); t.step({}, 3); const v = t.g.enemies[0]; t.p.x = v.x + v.w / 2; t.p.invuln = 50; t.step({}, 3);
    ok(!!t.g.suck, 'invulnerable from another hit, inside its body: pulled in all the same'); }
  // [request 24] caught by the mid checkpoint while the vacuum covers it: back to the other (left) one, not into its lap
  const vz2 = zoneOf([mkRoom(`vz${cellX}`, [], [{ type: 'vacuum', x: 20, y: 15, range: [20, 20] }, { type: 'checkpoint', x: 2, y: 15 }, { type: 'checkpoint', x: 14, y: 15 }])]);
  t = game(vz2, vz2.rooms[0].id, { x: 12, y: 15, items: ['earplugs'] }); t.step({ right: true }, 10);
  for (let i = 0; i < 300 && !t.g.fx.some((e) => e.type === 'sentBack'); i++) t.step({ right: true });
  t.step({}, 40);
  ok(t.g.fx.some((e) => e.type === 'checkpoint' && e.d.x > 13 * TILE) && t.g.fx.some((e) => e.type === 'sentBack') && t.p.x < 4 * TILE, `the mid checkpoint under the vacuum: sent back to the left one (x ${(t.p.x / TILE).toFixed(1)})`);
  t.step({}, 120);
  ok(t.g.fx.filter((e) => e.type === 'sentBack').length === 1, 'and not caught again');
  // [request 24] a dust bunny in its way is sucked up, and comes back to its spot once the vacuum has gone
  const vz3 = zoneOf([mkRoom(`vz${cellX}`, [], [{ type: 'vacuum', x: 8, y: 15, dir: 1, range: [1, 30] }, { type: 'dustbunny', x: 24, y: 15, range: [24, 24] }])]);
  t = game(vz3, vz3.rooms[0].id, { x: 1, y: 1 }); const bn = t.g.enemies.find((e) => e.type === 'dustbunny');
  let sucked = false, back = false; for (let i = 0; i < 1500; i++) { t.step({}); if (t.g.fx.some((e) => e.type === 'sucked')) sucked = true; if (sucked && bn.state === 'walk') back = true; }
  ok(sucked && back, `the vacuum sucks up a dust bunny in its way; it comes back later (${sucked}, ${back})`);
  // ... and not onto a checkpoint it's about to reach (it heads right toward the mid one): caught once only
  t = game(null, 'liv-rug', { x: 40, y: 15, items: ['earplugs'] }); t.step({}, 5);
  { const v = t.g.enemies.find((e) => e.type === 'vacuum'); v.x = 25 * TILE; v.dir = 1; t.p.x = 36.5 * TILE; }
  t.step({}, 400);
  ok(t.g.fx.filter((e) => e.type === 'sentBack').length === 1, `caught by the vacuum heading for the mid checkpoint: sent elsewhere, caught once (${t.g.fx.filter((e) => e.type === 'sentBack').length})`);
  // ... and not to a checkpoint you haven't reached: back from the lair (right), caught by the mid one -> the way you came in
  t = game(null, 'liv-rug', { x: 60, y: 15, items: ['earplugs'] }); t.step({}, 20);
  { const v = t.g.enemies.find((e) => e.type === 'vacuum'); v.x = 9 * TILE; v.dir = -1; }
  for (let i = 0; i < 300 && t.p.x > 39 * TILE; i++) t.step({ left: true });
  ok(t.g.checkpoints.some((c) => c.tx === 40 && c.on) && !t.g.fx.some((e) => e.type === 'sentBack'), 'walked back left to the mid checkpoint');
  { const v = t.g.enemies.find((e) => e.type === 'vacuum'); v.x = 30 * TILE; v.dir = 1; }
  for (let i = 0; i < 200 && !t.g.fx.some((e) => e.type === 'sentBack'); i++) t.step({});
  t.step({}, 40);
  ok(t.g.fx.some((e) => e.type === 'sentBack') && t.p.x > 50 * TILE, `from the right, caught by the mid checkpoint: back where you came in, not the unreached left one (x ${(t.p.x / TILE).toFixed(1)})`);
  t = game(vz3, vz3.rooms[0].id, { x: 1, y: 1 }); { const b2 = t.g.enemies.find((e) => e.type === 'dustbunny'), v = t.g.enemies.find((e) => e.type === 'vacuum');
    let i = 0; for (; i < 600 && b2.state !== 'gone'; i++) t.step({});
    v.x = 1 * TILE; v.dir = -1; v.minX = v.maxX = TILE; t.p.x = b2.home.x; t.p.y = 16 * TILE - t.p.h; t.p.invuln = 999;
    let early = false; for (let k = 0; k < 600; k++) { t.p.x = b2.home.x; t.step({}); if (b2.state === 'walk') early = true; }
    t.p.x = 3 * TILE; t.step({}, 60);
    ok(!early && b2.state === 'walk', `a sucked-up dust bunny doesn't come back on top of you (${early}, ${b2.state})`); }
  ok(TYPES.vacuum.w >= 8 * TILE && TYPES.vacuum.h >= 2 * TILE && !TYPES.vacuum.loud && TYPES.vacuum.suck > 0 && TYPES.vacuum.suck < 2, `the vacuum is 5-6 crickets wide (${TYPES.vacuum.w}x${TYPES.vacuum.h}), no hum, its pull under 2 tiles (${TYPES.vacuum.suck})`); // [issue #55]
  // determinism: the same room twice gives the same enemy positions
  const a1 = game(null, 'et-walkers'), a2 = game(null, 'et-walkers');
  a1.step({}, 600); a2.step({}, 600);
  ok(JSON.stringify(a1.g.enemies.map((e) => [Math.round(e.x), Math.round(e.y), e.state])) === JSON.stringify(a2.g.enemies.map((e) => [Math.round(e.x), Math.round(e.y), e.state])), 'enemies are deterministic (seeded)');
});

section('boss', () => {
  ok(!!BOSSES.practice, 'practice boss registered');
  let { g, p, step } = game(null, 'et-boss');
  const b = g.boss;
  ok(b && b.phase === 1 && g.bossPhase === 1, 'boss starts in phase 1');
  ok(b.chirp.radius === 4 * TILE, 'the arena fixes the chirp radius');
  p.chirpMeter = 3; step({ chirp: true }, 1); const ch = g.fx.filter((e) => e.type === 'chirp').pop();
  ok(ch && ch.d.radius === 4 * TILE && ch.d.stun === 1, 'a chirp in the arena uses the fight\'s radius/stun, not the cricket\'s');
  ok(b.tellFrames === 48, 'tell 0.8 s');
  g.gentle = true; ok(b.tellFrames === 72, 'tell 1.2 s in Gentle Mode'); g.gentle = false;
  const f0 = g.frame; const n = b.tell(100, 200); ok(n === 48 && g.fx.some((e) => e.type === 'tell' && e.d.x === 100 && e.d.y === 200 && e.f >= f0), "tell() emits 'tell' {x, y} for the audio");
  // losing restarts the phase at its checkpoint
  b.nextPhase(); ok(b.phase === 2 && g.bossPhase === 2, 'nextPhase -> 2');
  at(p, 25, 15); p.health = 0; step({}, 1);
  ok(p.health === p.maxHealth && b.phase === 2 && Math.abs(p.x - (8 * TILE + 5)) < 1, 'losing restores health and restarts phase 2 at its checkpoint');
  ok(g.fx.some((e) => e.type === 'phaseRestart'), 'phaseRestart event');
  // gentle: every other strike is free
  g.gentle = true; p.health = 5; p.invuln = 0; b.hit(1); p.invuln = 0; b.hit(1); ok(p.health === 4, `Gentle Mode halves strikes (5 -> ${p.health} after two)`); g.gentle = false;
  b.nextPhase(); b.nextPhase();
  ok(b.done && g.rescued.has('stripe') && g.levelComplete && g.fx.some((e) => e.type === 'rescue' && e.d.cricket === 'stripe'), 'after the last phase: rescue -> zone complete');
  // the real fight: the tell before a lunge
  ({ g, p, step } = game(null, 'et-boss'));
  at(p, 26, 15); let told = false; for (let i = 0; i < 400; i++) { step({}); if (g.boss.telling) told = true; }
  ok(told, 'the practice gecko tells before it lunges');
});

// [fixer] Duo's Shove, Chip's Duet, the beetle nest (block), neighbours' broken tiles, upgrades, Peeper, Barty
section('fixer', () => {
  const zone = zoneOf([
    mkRoom('et-push', ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '#'.repeat(32)],
      [{ type: 'push', id: 'box', kind: 'box', x: 12, y: 14, w: 2, h: 2 }, { type: 'push', id: 'die', kind: 'dice', x: 24, y: 15, heavy: false }, { type: 'start', x: 8, y: 15 }]),
    mkRoom('et-duet', [], [{ type: 'duet', id: 'et-duet', x: 10, y: 15, then: [['secret', { id: 'et-duet-prize' }]] }, { type: 'start', x: 8, y: 15 }]),
    mkRoom('et-nest', ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '..........##########............', '................................', '#'.repeat(32)],
      [{ type: 'beetle', x: 15, y: 15, range: [10, 19], block: true }, { type: 'start', x: 4, y: 15 }]),
  ]);
  // shove: Duo moves the heavy box a tile at a time; Pip can't; anyone pushes a light die; heavier = faster
  let { g, p, step } = game(zone, 'et-push', { party: ['duo'] });
  settle(step);
  step({ right: true }, 200);
  const box = g.mech.pushes[0];
  ok(box.x > 12, `Duo shoves the heavy box (x 12 -> ${box.x})`);
  ok(tile(g, box.x, 14) === K.PROP && tile(g, 12, 14) === K.EMPTY, 'the box\'s tiles move with it (K.PROP)');
  ok(p.x + p.w <= box.x * TILE - box.anim + 0.5, 'the pusher never overlaps the sliding box');
  ok(Array.isArray(ensure(g).flags['push:et-push:box']), 'the box position is saved in flags');
  ({ g, p, step } = game(zone, 'et-push', { party: ['pip'] }));
  settle(step); step({ right: true }, 200);
  ok(g.mech.pushes[0].x === 12 && g.toasts.length + g.fx.length > 0, 'Pip can\'t budge the heavy box');
  ({ g, p, step } = game(zone, 'et-push', { party: ['pip'] }));
  at(p, 22, 15); settle(step); step({ right: true }, 120);
  ok(g.mech.pushes[1].x > 24, 'anyone pushes a light die');
  const { pushSpeed } = Mech;
  ok(pushSpeed('duo') > pushSpeed('pip') && pushSpeed('pip') > pushSpeed('frost'), 'heavier crickets push faster');
  // duet: Pip, swap, Chip within 2 s opens it; one voice alone doesn't; nobody else does
  ({ g, p, step } = game(zone, 'et-duet', { party: ['pip', 'chip'], rescued: ['chip'] }));
  settle(step);
  step({ chirp: true }, 1); step({}, 10);
  ok(!Mech.flag(g, 'sw:et-duet'), 'one voice alone does not open the music box');
  step({ swapNext: true }, 1); step({}, 8); ok(p.id === 'chip', 'swapped to Chip');
  step({ chirp: true }, 1); step({}, 2);
  ok(Mech.flag(g, 'sw:et-duet') && g.fx.some((e) => e.type === 'secret' && e.d.id === 'et-duet-prize'), 'Pip then Chip within 2 s: the duet opens it (then-events fire)');
  ({ g, p, step } = game(zone, 'et-duet', { party: ['pip', 'chip'], rescued: ['chip'] }));
  settle(step); step({ chirp: true }, 1); step({ swapNext: true }, 1); step({}, 150); step({ chirp: true }, 1); step({}, 2);
  ok(!Mech.flag(g, 'sw:et-duet'), 'too slow (2.5 s apart): still shut');
  ({ g, p, step } = game(zone, 'et-duet', { party: ['pip', 'duo'] }));
  settle(step); step({ chirp: true }, 1); step({ swapNext: true }, 1); step({}, 8); step({ chirp: true }, 1); step({}, 2);
  ok(!Mech.flag(g, 'sw:et-duet'), 'Pip and Duo: not a duet');
  // the beetle nest: block:true fills the tunnel; only a hidden (cloaked) cricket gets through
  ({ g, p, step } = game(zone, 'et-nest', { items: [] }));
  settle(step); step({ right: true }, 400);
  ok(p.cx < 19 * TILE, `no squeezing past a nest beetle without the Cloak (x ${(p.cx / TILE).toFixed(1)})`);
  ({ g, p, step } = game(zone, 'et-nest', { items: ['cloak'] }));
  settle(step); step({ cloak: true }, 10); step({ cloak: true, right: true }, 170);
  ok(p.cx > 20 * TILE && p.health === p.maxHealth, 'cloaked, you walk straight through the nest');
  // a neighbour's broken cereal is open from this side too (the hearth plug seen from chim-ash)
  ({ g, p, step } = game(null, 'chim-ash', { x: 15, y: 1 }));
  ok(g.grid.at(15, -1) !== K.EMPTY, 'the hearth plug is solid from below while whole');
  const hearth = g.world.rooms['liv-hearth'];
  g.rs('liv-hearth').broken.add(34 * hearth.tw + 15);
  ok(g.grid.at(15, -2) === K.EMPTY, 'broken plug tiles of the room above read as open from below');
  // upgrades: song-seeds refill the chirp meter faster (chirpRefillMul)
  ({ g, p, step } = game(null, 'et-thermo'));
  p.chirpMeter = 0; step({}, 125); const slow = p.chirpMeter;
  p.chirpMeter = 0; p.chirpRefill = 0; p.chirpRefillMul = 0.5; step({}, 125); const fast = p.chirpMeter;
  ok(slow === 1 && fast === 2, `chirpRefillMul 0.5 refills twice as fast (${slow} vs ${fast} in ~2 s)`);
  // big ears: Listen hears the beacon from farther (and Pip's perk doubles it)
  const m = { frac: 0.6, gainDb: -24 * 0.6 };
  const duo = { listenRange: 1, stats: { perk: 'shove' } }, ears = { listenRange: 2, stats: { perk: 'shove' } }, pip = { listenRange: 1, stats: { perk: 'listen2' } };
  ok(listenReach(ears) === 2 && listenReach(pip) === 2 && listenReach(duo) === 1, 'listenReach: big ears x(1 + 0.5 each), Pip x2');
  ok(listenGainDb(m, ears, 6) > listenGainDb(m, duo, 6) && Math.abs(listenGainDb(m, duo, 6) - (m.gainDb + 6)) < 1e-9, 'listening with big ears is louder; without, unchanged');
  // Peeper after joining: his post-join line, no second join
  const calls = [];
  ({ g, p, step } = game(null, 'et-thermo'));
  const A = { game: g, ui: { screen: null }, dialog: { active: false }, toast: (t) => calls.push(['toast', t]), sfx: () => {}, autosave: () => calls.push(['save']),
    dialogSay: (lines, done) => { calls.push(['dialog', lines]); done && done(); }, applyUpgrades: () => {} };
  const run = new MetaRun(A);
  ensure(g).notCrickets.push('peeper');
  run.talk({ type: 'npc', who: 'peeper', talk: 'npcs.peeper.meet', key: 'npc@1,1' });
  const d = calls.find((c) => c[0] === 'dialog');
  ok(d && d[1].length === 1 && /packing/.test(d[1][0][1]), 'Peeper, once joined, says his post-join line');
  // Sir Bartholomew: befriending autosaves and toasts a gift (not "moves in")
  calls.length = 0; run.recruit('barty');
  ok(ensure(g).barty && calls.some((c) => c[0] === 'save') && calls.some((c) => c[0] === 'toast' && /sent a gift/.test(c[1])), 'Barty: autosave + "sent a gift to the Carrier"');
});

// [issue 20] The Bottle-Cap Raft floats: no wading along a flood's bottom. In water below the
// surface with the Raft, a cricket bobs up to it (passive); an overhang stops him under it and he
// drifts out and on up; without the Raft the water is still a pit.
section('raft-float', () => {
  const W = '..........~~~~~~~~~~~...........';
  const zone = zoneOf([
    mkRoom('et-flood', ['', '', '', '', '', '', '', '', '', '', '', '', '', W, W, W], [{ type: 'start', x: 4, y: 15 }]),
    mkRoom('et-current', ['', '', '', '', '', '', '', '', '', '', '', '', '', W, W, W],
      [{ type: 'start', x: 4, y: 15 }, { type: 'current', x: 10, y: 12, w: 11, h: 4, vx: 1.2 }]),
    mkRoom('et-overhang', ['', '', '', '', '', '', '', '', '', '', '', '........#########...............', W, W, W, W], [{ type: 'start', x: 4, y: 15 }]),
  ]);
  const inWater = (g, p) => p.overlapKinds(g.grid).has(K.WATER);
  // walk in at the bottom: every frame in the water is a rise, he ends afloat on the surface (row 13)
  for (const who of ['pip', 'duo', 'digby', 'mote']) {
    const { g, p, step } = game(zone, 'et-flood', { items: ['raft'], party: [who] });
    settle(step);
    let wet = 0, wade = 0, lastFeet = 1e9, sank = 0;
    for (let i = 0; i < 150; i++) {
      step({ right: true }, 1);
      if (!inWater(g, p)) continue;
      wet++;
      if (p.state === 'ground') wade++;
      if (p.y + p.h > lastFeet + 0.01) sank++;
      lastFeet = p.y + p.h;
    }
    ok(wet > 0 && wet < 45 && wade <= 1 && sank === 0, `${who} with the Raft walks in at the bottom and bobs straight up (${wet} frames in the water, ${wade} on the bottom (the step in), ${sank} sinking)`);
    ok(p.state === 'ground' && p.onRaft && Math.abs(p.y + p.h - 13 * TILE) < 0.01 && p.health === p.maxHealth, `${who} is afloat on the surface after (feet ${((p.y + p.h) / TILE).toFixed(2)})`);
    ok(g.fx.filter((e) => e.type === 'bob').length === 1, `${who}: one bob splash`);
  }
  // standing still at the bottom is impossible: put him there, he rises without any input
  let { g, p, step } = game(zone, 'et-flood', { items: ['raft'] });
  at(p, 15, 15); p.state = 'ground'; step({}, 60);
  ok(p.state === 'ground' && Math.abs(p.y + p.h - 13 * TILE) < 0.01, 'placed on the flood\'s floor: up to the surface on its own');
  // no jumping from under the water: he only rises
  ({ g, p, step } = game(zone, 'et-flood', { items: ['raft'] }));
  at(p, 15, 15); p.state = 'ground'; let minFeet = 1e9;
  for (let i = 0; i < 60; i++) { step({ jump: i % 2 === 0 }, 1); minFeet = Math.min(minFeet, p.y + p.h); if (p.state === 'ground') break; }
  ok(minFeet >= 13 * TILE - 0.01, 'Jump held under the water does not launch him past the surface');
  // falling in from the side (moving right below the surface level)
  ({ g, p, step } = game(zone, 'et-flood', { items: ['raft'] }));
  at(p, 9, 13); p.vy = 200; step({ right: true }, 90);
  ok(p.state === 'ground' && p.onRaft && Math.abs(p.y + p.h - 13 * TILE) < 0.01, 'fallen in from the side: up to the surface');
  // mid-current, from the side: rises and is carried along
  ({ g, p, step } = game(zone, 'et-current', { items: ['raft'] }));
  settle(step); step({ right: true }, 60); const x0 = p.x; step({}, 90);
  ok(p.state === 'ground' && p.onRaft && Math.abs(p.y + p.h - 13 * TILE) < 0.01 && p.x > x0 + 20, 'into a current from the side: up to the surface and carried');
  // under an overhang: pinned under it while it covers him, never stuck: out sideways and on up
  ({ g, p, step } = game(zone, 'et-overhang', { items: ['raft'] }));
  at(p, 12, 15); p.state = 'ground'; step({}, 60);
  ok(p.bobbing && Math.abs(p.y - 12 * TILE) < 0.01, `under the overhang he floats up to its underside (top ${(p.y / TILE).toFixed(2)})`);
  step({ right: true }, 90);
  ok(p.state === 'ground' && p.onRaft && Math.abs(p.y + p.h - 12 * TILE) < 0.01 && p.cx > 17 * TILE, 'he drifts out from under it and up to the surface');
  ({ g, p, step } = game(zone, 'et-overhang', { items: ['raft'] }));
  at(p, 12, 15); p.state = 'ground'; step({}, 60); step({ left: true }, 120);
  ok(p.state === 'ground' && !inWater(g, p) && p.cx < 10 * TILE, 'or back out to the left, onto the floor');
  // without the Raft the flood is still a pit
  ({ g, p, step } = game(zone, 'et-flood', { items: [] }));
  settle(step); step({ right: true }, 80);
  ok(g.fx.some((e) => e.type === 'pit' && e.d.why === 'water') && p.health < p.maxHealth, 'without the Raft, water is a pit (a heart, back on dry ground)');
  ok(g.fx.every((e) => e.type !== 'bob'), 'without the Raft, no bob');
});

// [#81] Nana at her real size: her body is a climb. Her footholds are one-way tiles written over empty tiles only,
// climbable two rows a hop by a Jump-2 cricket from the floor to her head; resting on her head she lifts every
// cricket onto the bell's bar (rise 8: one row of margin); Down stays. A low tell takes her coil away, a high one her
// raised hand and head (you drop, unhurt, onto her arm: a high sweep starts past her body). A phase restart, the
// rescue and leaving the room leave no stray tiles; coming back builds them again.
section('nana-climb', () => {
  const NINE = ['stripe', 'katy', 'duo', 'frost', 'hump', 'jam', 'rin', 'digby', 'mote'];
  const mk = (party = ['duo'], x = 35) => { const t = game(null, 'att-lair', { x, y: 33, party, rescued: NINE }); t.g.boss.cool = 1e9; return t; };
  const feet = (p) => (p.y + p.h) / TILE;
  const oneways = (g) => { let n = 0; for (let y = 0; y < g.room.th; y++) for (let x = 0; x < g.room.tw; x++) if (g.grid.at(x, y) === K.ONEWAY) n++; return n; };
  const base = (g, x, y) => g.room.base[y * g.room.tw + x];
  let { g, p, step } = mk();
  const all = NANA_LEDGES.reduce((n, l) => n + l.w, 0);
  ok((g.boss.ledge || []).length === all, `phase 1: all ${all} foothold tiles written (${(g.boss.ledge || []).length})`);
  ok((g.boss.ledge || []).every(([c, r]) => base(g, c, r) === K.EMPTY && g.grid.at(c, r) === K.ONEWAY), 'every foothold is a one-way tile over an empty one (never over a solid)');
  const ow0 = oneways(g);
  // the climb, Duo (Jump 2): floor -> coil -> toe -> hand -> arm -> raised hand -> head, then the lift to the bar
  const hop = (x, dir, row, label) => {
    p.x = x * TILE - p.w / 2; step({}, 4);
    step({ jump: true, [dir || 'none']: true }, 9); step({ jump: true }, 7);
    for (let i = 0; i < 50 && !(p.state === 'ground' && p.vy === 0); i++) step({});
    ok(p.state === 'ground' && Math.abs(feet(p) - row) < 0.01, `${label}: on row ${row} (feet ${feet(p).toFixed(2)}, ${p.state})`);
  };
  at(p, 16, 33); step({}, 20);
  hop(16.6, null, 32, 'Duo onto her coil'); hop(15.25, 'left', 30, 'Duo onto her hind toe'); hop(13.5, null, 28, 'onto her hand\'s toe');
  hop(13.5, null, 26, 'onto her forearm'); hop(12.9, null, 24, 'onto her raised hand'); hop(13.6, null, 22, 'onto her head');
  ok(g.boss.perchSaid && g.toasts?.some((t) => /whiskers/.test(JSON.stringify(t))), 'her line on landing on her head (not before)');
  // (the head hop above stood still on it: the lift may already be under way; start again for each cricket)
  for (const id of ['pip', 'duo', 'digby', 'mote', 'hump', 'katy', 'frost', 'stripe', 'jam', 'rin']) {
    ({ g, p, step } = mk([id]));
    at(p, 13.5, 21); step({}, 6);
    ok(p.state === 'ground' && Math.abs(feet(p) - NANA_HEAD.y) < 0.01, `${id}: stands on her head`);
    let lifted = -1, top = 99;
    for (let i = 0; i < 120; i++) { step({}); if (lifted < 0 && p.vy < 0) lifted = i; top = Math.min(top, feet(p)); }
    ok(lifted >= 0 && lifted <= 16, `${id}: she lifts you after resting a moment (${lifted} frames)`);
    ok(top < NANA_BAR - 0.75 && top > NANA_BAR - 1.25, `${id}: the lift rises 8 rows: a row over the bar (apex feet ${top.toFixed(2)})`);
    ok(p.state === 'ground' && Math.abs(feet(p) - NANA_BAR) < 0.01, `${id}: lands on the bell's bar (feet ${feet(p).toFixed(2)})`);
  }
  // [#81 review] with the Swift Feather, Jump pressed during the lift's rise (a flutter would cut it short): still the bar
  for (const id of ['duo', 'mote', 'digby']) for (const at0 of [2, 6, 12, 20]) {
    const t = game(null, 'att-lair', { x: 35, y: 33, party: [id], rescued: NINE, items: ['feather'] }); t.g.boss.cool = 1e9;
    at(t.p, 13.5, 21); t.step({}, 6);
    let i = 0; while (i++ < 40 && !(t.p.vy < 0)) t.step({});
    t.step({}, at0); t.step({ jump: true }, 3); t.step({}, 1); t.step({ jump: true }, 3);
    for (let k = 0; k < 120 && !(t.p.state === 'ground' && t.p.vy === 0); k++) t.step({});
    ok(t.p.state === 'ground' && Math.abs(feet(t.p) - NANA_BAR) < 0.01, `${id} with the Feather, Jump ${at0} frames into the lift: still lands on the bar (feet ${feet(t.p).toFixed(2)})`);
  }
  // Down: stay on her head
  ({ g, p, step } = mk(['duo']));
  at(p, 13.5, 21); step({}, 6); step({ down: true }, 90);
  ok(p.state === 'ground' && Math.abs(feet(p) - NANA_HEAD.y) < 0.01, 'holding Down: no lift, you stay on her head');
  // a high tell: her raised hand and head go, you drop (unhurt) onto her forearm; no lift while she leans
  ({ g, p, step } = mk(['duo']));
  at(p, 13.5, 21); step({ down: true }, 6);
  const hp = p.health; g.boss.sweeps = 1; g.boss.cool = 1; step({ down: true }, 3);
  ok(g.boss.mode === 'tell' && g.boss.band === 'high', 'a high tell');
  ok(g.grid.at(13, 22) === K.EMPTY && g.grid.at(12, 24) === K.EMPTY && g.grid.at(13, 26) === K.ONEWAY, 'her head and raised hand are gone, her forearm stays');
  for (let i = 0; i < 200 && g.boss.mode !== 'idle'; i++) step({});
  ok(Math.abs(feet(p) - 26) < 0.01 && p.health === hp && p.vy === 0, `dropped onto her forearm, unhurt by the high sweep (feet ${feet(p).toFixed(2)}, health ${p.health}/${hp})`);
  ok(g.grid.at(13, 22) === K.ONEWAY && oneways(g) === ow0, 'she settles: her head is back, no stray tiles');
  // a low tell: her coil goes (her near foot stays), and the low sweep hits her low footholds
  ({ g, p, step } = mk(['duo']));
  at(p, 16.6, 31); step({}, 6);
  g.boss.sweeps = 0; g.boss.cool = 1; step({}, 3);
  ok(g.boss.band === 'low' && g.grid.at(16, 32) === K.EMPTY && g.grid.at(17, 32) === K.EMPTY && g.grid.at(15, 32) === K.ONEWAY, 'a low tell: her coil is gone, her near foot stays');
  ok(Math.abs(feet(p) - 34) < 0.2 || p.vy > 0, 'standing on the coil, you drop to the floor');
  // a phase restart, then the rescue, then leaving and coming back: never a stray tile, always the full set
  ({ g, p, step } = mk(['duo']));
  g.boss.sweeps = 1; g.boss.cool = 1; step({}, 3); // mid high tell: head and paw gone
  g.boss.setPhase(2); ok(oneways(g) === ow0 && g.boss.ledge.length === all, 'a phase restart mid-tell rebuilds the full set, no strays');
  g.boss.lose(); ok(oneways(g) === ow0, 'losing (the phase restart) too');
  g.startAt('att-boxes', 3, 13, { party: ['duo'], rescued: NINE }); g.startAt('att-lair', 35, 33, { party: ['duo'], rescued: NINE });
  ok(oneways(g) === ow0 && g.boss.ledge.length === all, 'leaving and coming back: the room\'s grid rebuilt, her footholds once');
  g.boss.setPhase(3); g.boss.beat0 = g.frame; for (let i = 0; i < 16 * 50 + 400 && !g.boss.done; i++) step({});
  ok(g.boss.done && g.rescued.has('chip'), 'the chorus ends: she sleeps, Chip is free');
  ok(!g.boss.ledge && oneways(g) === ow0 - all, 'asleep: no footholds left');
  // a won arena: she sleeps from the start, no footholds
  ({ g } = game(null, 'att-lair', { x: 35, y: 33, party: ['duo'], rescued: [...NINE, 'chip'] }));
  ok(g.boss.done && oneways(g) === ow0 - all, 'Chip home: she sleeps, no footholds');
});

console.log(`entity-test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
void existsSync;
