#!/usr/bin/env node
// [request 28] Decor rules (design/changes/req28-decor.md section 1; GAME_DESIGN Art direction). Headless.
// Part A (issue #57), rule 5, "mechanic art is not decoration" (the kinds' fields: game/data/decor-scale.js):
//   - `self` kinds (hook, cushion, steam-vent, mister-nozzle, thermostat-lock, damper, save-crack, sound-hole):
//     the game draws every one of those mechanics itself (render.js, mech-draw.js), so a decor copy either doubles
//     the drawn one or fakes one. Never decor;
//   - other mechanic kinds stand within 1.5 tiles of one of their `at` targets: dryer-vent <-> the sound hole
//     (beacon) or a decoy calling through it; smoke-alarm-wall <-> an alarm decoy (entity, zone or room decoys);
//   - `placed` kinds (judgment calls of the req28 audit) only in their `zones` / `rooms` or at an `at` target:
//     furnace-grate (the Basement, the lair, a peeper's floor register), mesh-lid (on the real tanks),
//     faucet-handle (on taps, never the stove);
//   - a hiding spot's art (role 'hideArt') is either on its own spot (within 1 tile) or at least 8 tiles
//     from every hiding spot drawn with it, in the same room (the Dragon's Lair is exempt: it is a hoard);
//     `onSpot` kinds (hide-log, candy-wrapper) only on a spot (or in their `zones`).
// Rooms' own decor plus data/look decor; release zones only (not 98/99). Distances are in tiles, from the
// prop's middle ((x + 0.5, y + 1 - h/2): x is its centre column, its feet on row y + 1) to the entity's box
// (a lift: to its base, where mech-draw.js draws it: the bottom middle, or the top for a mister).
// Part B (issue #58): `behind` only on signed-off pieces, pictures exist, haze in range, standable props (lid) and
// rule 3 near them, every loud zone has a `what` (the block before the output). Part C adds rules 1-4 (house scale,
// set pieces, mid-size props, density) on the same loop.
//   node tools/decor-check.mjs                 # the checks; exit 1 on a failure
//   node tools/decor-check.mjs --list          # every mechanic and hide-art placement and what it stands by
//   node tools/decor-check.mjs --screens FILE  # write decor counts per screen (JSON) to FILE
//   node tools/decor-check.mjs --compare FILE  # fail on a screen that had decor in FILE and has none now (rule 4)
import { readFileSync, writeFileSync } from 'node:fs';
import { ZONES } from '../game/data/rooms/index.js';
import { Room } from '../game/src/world.js';
import { LOOK } from '../game/data/look/index.js';
import { SCREEN_W, SCREEN_H } from '../game/data/movement.js';
import { ASSET_FILES } from '../game/data/assets.js'; // [request 28 #58] retired pictures
import { DECOR_KINDS, DECOR_EXEMPT, DECOR_PENDING } from '../game/data/decor-scale.js';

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
const hideArt = (e) => (e.type === 'hide' ? e.art || 'hide-log' : e.type === 'hideSmall' ? e.art || null : null);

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
      } else if (kind.role === 'hideArt' && !HIDE_EXEMPT_ZONES.has(zone.id)) {
        const near = ents.filter((e) => hideArt(e) === d.prop).map((e) => dist(d, e));
        const best = near.length ? Math.min(...near) : Infinity;
        if (near.length) listed.push(`${where}: hiding spot drawn with it ${best.toFixed(1)} tiles`);
        if (kind.onSpot && best > ON_SPOT && !(kind.zones || []).includes(zone.id)) bad = `${where} is a hiding spot's art that is not on a hiding spot (${say(best)}): it reads as one`;
        else if (best > ON_SPOT && best < HIDE_GAP) bad = `${where} is a hiding spot's art ${best.toFixed(1)} tiles from such a spot (keep it on the spot or ${HIDE_GAP}+ tiles away)`;
      }
      if (!bad) { pass++; continue; }
      if (DECOR_EXEMPT.some((a) => same(a, def.id, d))) { pass++; continue; }
      const p = DECOR_PENDING.findIndex((a) => same(a, def.id, d));
      if (p >= 0) { pendingHit.add(p); pending.push(`${bad} [part ${DECOR_PENDING[p].part}: ${DECOR_PENDING[p].why}]`); continue; }
      fail++; failures.push(bad);
    }
  }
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
        }
        if (errs.length) { fail += errs.length; failures.push(...errs); } else pass++;
      }
      for (const e of def.entities || []) if (e.type === 'loud') { if (e.what) pass++; else { fail++; failures.push(`${def.id} loud zone @${e.x},${e.y}: no \`what\` (the daze toast names what's loud)`); } }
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
