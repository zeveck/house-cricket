#!/usr/bin/env node
// [issue #79] Old saves at a save crack that has moved (scale pass batch 3: bed-dresser (41,15) -> (15,2), and
// liv-armchair (8,46) -> (23,33) once #78 moves it). save.js fixCracks: a stored crack whose tile is no longer a
// save crack in its room becomes the room's crack, in d.crack (Continue), d.returnCrack (the Carrier's Back),
// meta.cracks (the Post) and meta.lairCrack ("Return to the Carrier"). Loads a save at each old crack headless and
// checks where the cricket stands.            node tools/save-crack-test.mjs
import { Game } from '../game/src/game.js';
import { ZONES } from '../game/data/rooms/index.js';
import { TILE } from '../game/data/movement.js';
import * as Save from '../game/src/save.js';
import { ensure } from '../game/src/meta.js';

let pass = 0, fail = 0;
const ok = (c, label) => { if (c) pass++; else { fail++; console.log('  FAIL', label); } };
const MOVED = [
  { room: 'bed-dresser', old: [41, 15], now: [15, 2] },   // #79
  { room: 'liv-armchair', old: [8, 46], now: [23, 33] },  // #78 (part D)
];
const fresh = () => { const g = new Game(ZONES); g.startAt('bed-carrier', undefined, undefined, { items: [], party: ['pip'] }); ensure(g); return g; };
const drive = (g, n) => { const z = {}; for (let i = 0; i < n; i++) g.update({ held: z, pressed: z, released: z }); };
const tileOf = (g) => [Math.floor(g.player.cx / TILE), Math.round((g.player.y + g.player.h) / TILE) - 1];
const same = (c, x, y) => c && c.tx === x && c.ty === y;

for (const m of MOVED) {
  const g0 = fresh(), room = g0.world.rooms[m.room];
  if (!room) { console.log(`  skip ${m.room}: no such room`); continue; }
  const saves = room.entities.filter((e) => e.type === 'save');
  if (saves.some((s) => s.x === m.old[0] && s.y === m.old[1])) { console.log(`  skip ${m.room}: its crack is still at (${m.old}) (not moved yet)`); continue; }
  ok(saves.some((s) => s.x === m.now[0] && s.y === m.now[1]), `${m.room}: the crack is at (${m.now}) now`);
  const old = { room: m.room, tx: m.old[0], ty: m.old[1] }, other = { room: 'bed-carrier', tx: 8, ty: 14 };
  // a save made on the old crack (Continue)
  const d = Save.fromGame(g0);
  Object.assign(d, { zone: room.zone.id, room: m.room, crack: { ...old }, returnCrack: { ...old }, carrier: false });
  d.meta = { ...d.meta, cracks: [{ ...other }, { ...old }, { room: m.room, tx: m.now[0], ty: m.now[1] }], lairCrack: { ...old } };
  const g = new Game(ZONES); ensure(g);
  Save.intoGame(g, JSON.parse(JSON.stringify(d)));
  ok(g.room.id === m.room, `${m.room}: Continue starts in the room (${g.room.id})`);
  drive(g, 40);
  const [tx, ty] = tileOf(g);
  ok(tx === m.now[0] && ty === m.now[1] && g.player.state === 'ground', `${m.room}: Continue stands on the new crack (${m.now}): at (${tx},${ty}) ${g.player.state}`);
  ok(same(g.saveCrack, ...m.now), `${m.room}: saveCrack is the new crack ${JSON.stringify(g.saveCrack)}`);
  ok(same(g.returnCrack, ...m.now), `${m.room}: returnCrack (the Carrier's Back) is the new crack ${JSON.stringify(g.returnCrack)}`);
  const mm = ensure(g);
  ok(same(mm.lairCrack, ...m.now), `${m.room}: meta.lairCrack is the new crack ${JSON.stringify(mm.lairCrack)}`);
  ok(mm.cracks.length === 2 && mm.cracks.some((c) => same(c, ...m.now)) && mm.cracks.some((c) => same(c, other.tx, other.ty)) && !mm.cracks.some((c) => same(c, ...m.old)),
    `${m.room}: the Post's list holds the new crack once and keeps the others ${JSON.stringify(mm.cracks)}`);
  // a save made in the Carrier (main.js: goCarrier(d.returnCrack || d.crack)): the data itself is mended in place
  const dc = JSON.parse(JSON.stringify({ ...d, carrier: true }));
  const gc = new Game(ZONES); ensure(gc); Save.intoGame(gc, dc);
  ok(same(dc.returnCrack, ...m.now) && same(dc.crack, ...m.now), `${m.room}: a Carrier save's returnCrack / crack read by main.js are the new crack`);
  // "Back" from the Carrier: main.js leaveCarrier starts at game.returnCrack
  const gb = new Game(ZONES); ensure(gb); Save.intoGame(gb, JSON.parse(JSON.stringify(d)));
  gb.startAt(gb.returnCrack.room, gb.returnCrack.tx, gb.returnCrack.ty); drive(gb, 40);
  const [bx, by] = tileOf(gb);
  ok(bx === m.now[0] && by === m.now[1] && gb.player.state === 'ground', `${m.room}: Back from the Carrier stands on the new crack: at (${bx},${by})`);
}
// an unmoved crack is left alone
{
  const g0 = fresh(), d = Save.fromGame(g0), c = { room: 'bed-carrier', tx: 8, ty: 14 };
  d.crack = { ...c }; d.returnCrack = null;
  const g = new Game(ZONES); ensure(g); Save.intoGame(g, d);
  ok(same(g.saveCrack, 8, 14) && g.saveCrack.room === 'bed-carrier', `an unmoved crack is kept ${JSON.stringify(g.saveCrack)}`);
  ok(Save.fixCrack(g.world, null) === null && Save.fixCrack(g.world, { room: 'bed-dresser', tx: null, ty: null }).tx === null, 'no crack / no tile: left alone');
}
// [issue #83] a save made in any room before a crack was ever used: an old one (a room, no tile) and a new one
// (fromGame) both load standing free: not inside anything, on the ground, able to walk; also after Back to room entrance
{
  const free = (g, label) => {
    drive(g, 90);
    const p = g.player, z = {}, solid = (x, y) => g.grid.at(Math.floor(x / TILE), Math.floor(y / TILE)) === 1;
    ok(!solid(p.cx, p.cy), `${label}: not inside a wall`);
    const x0 = p.x; let far = 0;
    for (const k of ['right', 'left']) for (let i = 0; i < 40; i++) { g.update({ held: { [k]: true }, pressed: z, released: z }); far = Math.max(far, Math.abs(p.x - x0)); }
    ok(far > TILE / 2 || g.room.id.startsWith('tank'), `${label}: can walk (${far.toFixed(0)} px)`);
  };
  const moved = new Set();
  for (const id of Object.keys(fresh().world.rooms)) {
    if (id.startsWith('carrier') || /^(et|sb)-/.test(id)) continue;
    const g0 = fresh(); g0.startAt(id); g0.saveCrack = undefined;
    const d = JSON.parse(JSON.stringify(Save.fromGame(g0)));
    const old = { ...d, room: id, crack: { room: id, tx: null, ty: null }, returnCrack: null };
    for (const [kind, data] of [['old', old], ['new', d]]) {
      const g = new Game(ZONES); ensure(g); Save.intoGame(g, JSON.parse(JSON.stringify(data)));
      if (g.room.id !== id) moved.add(`${id}->${g.room.id}`);
      free(g, `${id} (${kind} save) in ${g.room.id}`);
      g.backToEntrance(); free(g, `${id} (${kind} save), room entrance`);
    }
  }
  console.log(`  crack-less rooms: ${[...moved].join(' ')}`);
}
console.log(`save-crack-test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
