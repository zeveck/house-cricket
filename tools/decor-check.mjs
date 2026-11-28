#!/usr/bin/env node
// [request 28] Decor rules (design/changes/req28-decor.md section 1; GAME_DESIGN Art direction). Headless.
// Part A (issue #57), rule 5, "mechanic art is not decoration":
//   - a mechanic prop (game/data/decor-scale.js role 'mechanic') stands within 1.5 tiles of the thing it
//     pictures: hook <-> a floss hook (grid H / hook entity); cushion <-> spring; steam-vent / mister-nozzle
//     <-> a lift of that kind; dryer-vent <-> an updraft lift, the sound hole (beacon) or a decoy calling through it;
//     thermostat-lock <-> thermostat; damper <-> damper gate; smoke-alarm-wall <-> an alarm decoy (entity, zone or
//     room decoys);
//     save-crack <-> save (grid S); sound-hole <-> beacon. Kinds marked `self` (hook, cushion: the game draws
//     every floss hook and spring itself) are never decor at all;
//   - a hiding spot's art (role 'hideArt') is either on its own spot (within 1 tile) or at least 8 tiles
//     from every hiding spot drawn with it, in the same room (the Dragon's Lair is exempt: it is a hoard).
// Rooms' own decor plus data/look decor; release zones only (not 98/99). Distances are in tiles, from the
// prop's middle ((x + 0.5, y + 1 - h/2): x is its centre column, its feet on row y + 1) to the entity's box.
// Part C adds rules 1-4 (house scale, set pieces, mid-size props, density) on the same loop.
//   node tools/decor-check.mjs                 # the checks; exit 1 on a failure
//   node tools/decor-check.mjs --list          # every mechanic and hide-art placement and what it stands by
//   node tools/decor-check.mjs --screens FILE  # write decor counts per screen (JSON) to FILE
//   node tools/decor-check.mjs --compare FILE  # fail on a screen that had decor in FILE and has none now (rule 4)
import { readFileSync, writeFileSync } from 'node:fs';
import { ZONES } from '../game/data/rooms/index.js';
import { Room } from '../game/src/world.js';
import { LOOK } from '../game/data/look/index.js';
import { SCREEN_W, SCREEN_H } from '../game/data/movement.js';
import { DECOR_KINDS, DECOR_EXEMPT, DECOR_PENDING } from '../game/data/decor-scale.js';

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const NEAR = 1.5, ON_SPOT = 1, HIDE_GAP = 8;
const HIDE_EXEMPT_ZONES = new Set(['lair']); // the Dragon's hoard

// what each mechanic prop pictures: entity tests (room entities with grid markers, plus the zone's decoys)
const PICTURES = {
  hook: (e) => e.type === 'hook',
  cushion: (e) => e.type === 'spring',
  'steam-vent': (e) => e.type === 'lift' && (e.kind || 'steam') === 'steam',
  'mister-nozzle': (e) => e.type === 'lift' && e.kind === 'mister',
  'dryer-vent': (e) => (e.type === 'lift' && e.kind === 'updraft') || e.type === 'beacon' || e.type === 'decoy', // a vent a decoy calls through
  'thermostat-lock': (e) => e.type === 'thermostat',
  damper: (e) => e.type === 'gate' && e.card === 'damper',
  'smoke-alarm-wall': (e) => e.type === 'decoy' && e.voice === 'alarm',
  'save-crack': (e) => e.type === 'save',
  'sound-hole': (e) => e.type === 'beacon',
};
const hideArt = (e) => (e.type === 'hide' ? e.art || 'hide-log' : e.type === 'hideSmall' ? e.art || null : null);

// distance (tiles) from a decor's middle to an entity's box
const mid = (d) => [d.x + 0.5, d.y + 1 - (d.h || 1.5) / 2];
const dist = (d, e) => {
  const [px, py] = mid(d);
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
      if (kind.role === 'mechanic') {
        const near = ents.filter(PICTURES[d.prop]).map((e) => dist(d, e));
        const best = near.length ? Math.min(...near) : Infinity;
        listed.push(`${where}: ${kind.of} ${near.length ? best.toFixed(1) + ' tiles' : 'none in the room'}`);
        if (kind.self) bad = `${where}: the game draws every ${kind.of} itself, so a decor copy only doubles it or fakes one`;
        else if (best > NEAR) bad = `${where} is ${kind.of} art with no ${kind.of} within ${NEAR} tiles (${near.length ? 'nearest ' + best.toFixed(1) : 'none in the room'})`;
      } else if (kind.role === 'hideArt' && !HIDE_EXEMPT_ZONES.has(zone.id)) {
        const near = ents.filter((e) => hideArt(e) === d.prop).map((e) => dist(d, e));
        const best = near.length ? Math.min(...near) : Infinity;
        if (near.length) listed.push(`${where}: hiding spot drawn with it ${best.toFixed(1)} tiles`);
        if (best > ON_SPOT && best < HIDE_GAP) bad = `${where} is a hiding spot's art ${best.toFixed(1)} tiles from such a spot (keep it on the spot or ${HIDE_GAP}+ tiles away)`;
      }
      if (!bad) { pass++; continue; }
      if (DECOR_EXEMPT.some((a) => same(a, def.id, d))) { pass++; continue; }
      const p = DECOR_PENDING.findIndex((a) => same(a, def.id, d));
      if (p >= 0) { pendingHit.add(p); pending.push(`${bad} [part ${DECOR_PENDING[p].part}: ${DECOR_PENDING[p].why}]`); continue; }
      fail++; failures.push(bad);
    }
  }
}
DECOR_PENDING.forEach((a, i) => { if (!pendingHit.has(i)) { fail++; failures.push(`stale DECOR_PENDING entry ${a.room} ${a.prop}@${a.x},${a.y}: it no longer breaks a rule (remove it)`); } });
DECOR_EXEMPT.forEach((a) => {
  const def = ZONES.flatMap((z) => z.rooms).find((r) => r.id === a.room);
  if (!def || ![...(def.decor || []), ...(LOOK[a.room]?.decor || [])].some((d) => same(a, a.room, d))) { fail++; failures.push(`stale DECOR_EXEMPT entry ${a.room} ${a.prop}@${a.x},${a.y}: no such placement`); }
});

if (opt('--screens')) { writeFileSync(opt('--screens'), JSON.stringify(screens, null, 1)); console.log('wrote', opt('--screens')); }
if (opt('--compare')) {
  const before = JSON.parse(readFileSync(opt('--compare'), 'utf8'));
  for (const [id, c] of Object.entries(before)) for (const [s, n] of Object.entries(c)) {
    if (n > 0 && !(screens[id]?.[s] > 0)) { fail++; failures.push(`${id} screen ${s} had ${n} decor and now has none (rule 4: refill it with true-scale small props)`); }
    else if (n > 0) pass++;
  }
}
if (args.includes('--list')) for (const l of listed) console.log('  ' + l);
for (const p of pending) console.log('  PENDING', p);
for (const f of failures) console.log('  FAIL', f);
console.log(`decor-check: ${pass} ok, ${fail} failed${pending.length ? `, ${pending.length} pending (a later part fixes them)` : ''}`);
process.exit(fail ? 1 : 0);
