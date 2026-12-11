// Three save slots in localStorage, versioned JSON, with migration and a corrupt-save guard.
// Settings are shared across slots.
import { lairCrack, homeCrack } from './meta.js';

export const VERSION = 1;
const KEY = (n) => `housecricket.v1.slot${n}`;
const SETTINGS = 'housecricket.v1.settings';
export const SLOTS = [1, 2, 3];

const store = () => { try { return globalThis.localStorage || null; } catch { return null; } };

function migrate(d) {
  if (!d || typeof d !== 'object') return null;
  if (d.v === VERSION) return d;
  // future versions: step d.v up one at a time here
  return null;
}
function valid(d) {
  return d && typeof d.room === 'string' && Array.isArray(d.items) && Array.isArray(d.trio) && d.trio.length > 0;
}

export function readSlot(n) {
  const s = store(); if (!s) return null;
  try {
    const raw = s.getItem(KEY(n));
    if (!raw) return null;
    const d = migrate(JSON.parse(raw));
    return valid(d) ? d : { corrupt: true };
  } catch { return { corrupt: true }; }
}
export function writeSlot(n, data) {
  const s = store(); if (!s) return false;
  try { s.setItem(KEY(n), JSON.stringify({ ...data, v: VERSION, savedAt: Date.now() })); return true; } catch { return false; }
}
export function clearSlot(n) { try { store()?.removeItem(KEY(n)); } catch { /* ignore */ } }
export function listSlots() { return SLOTS.map((n) => ({ n, data: readSlot(n) })); }
export function latestSlot() {
  let best = null;
  for (const { n, data } of listSlots()) if (data && !data.corrupt && (!best || data.savedAt > best.data.savedAt)) best = { n, data };
  return best;
}

// every setting in the design's Settings screen (shared across slots)
export const SETTINGS_DEFAULTS = {
  muted: false, music: 0.8, sfx: 0.9, beacon: 0.9,
  beaconChirps: 'always',      // 'always' | 'call' (only when I chirp) | 'off'
  ear: 'helps',                // [issue 10] the Ear guide: 'helps' | 'always' (out) | 'listen' (only when I listen)
  vibration: true, gentle: false, ripples: false, easyPitch: false, shake: true,
  textSpeed: 'normal',         // 'slow' | 'normal' | 'fast' | 'instant'
  touchControls: 'auto',       // [issue 60] the on-screen controls: 'auto' (after a touch, until a key / mouse / pad) | 'on' | 'off'
};
/** Stored settings -> today's. [issue 10] Issue #3's `indicator` (true or false) becomes Ear guide "When it helps". */
export function migrateSettings(stored) {
  const s = { ...SETTINGS_DEFAULTS, ...(stored && typeof stored === 'object' ? stored : {}) };
  if (!['helps', 'always', 'listen'].includes(s.ear)) s.ear = 'helps';
  if (!['auto', 'on', 'off'].includes(s.touchControls)) s.touchControls = 'auto'; // [issue 60] older saves have none
  delete s.indicator;
  return s;
}
export function loadSettings() {
  try { return migrateSettings(JSON.parse(store()?.getItem(SETTINGS) || '{}')); } catch { return migrateSettings({}); }
}
export function saveSettings(st) { try { store()?.setItem(SETTINGS, JSON.stringify(st)); } catch { /* ignore */ } }

// Game -> save data, and back. [issue 9] tipsRead: the slot's read tutorial notes (kept outside the game by
// main.js; a load hands them back as data.tipsRead)
export function fromGame(game, tipsRead = null) {
  const p = game.player;
  const broken = {};
  for (const [id, rs] of Object.entries(game.roomState)) if (rs.broken.size) broken[id] = [...rs.broken];
  // [final-S] never save a Carrier (hub) room as the crack: the crack, else where "Back" goes, else zone 1's start crack
  const hub = (c) => !c || typeof c.room !== 'string' || c.room.startsWith('carrier-');
  const ret = !hub(game.returnCrack) ? game.returnCrack : null;
  let crack = !hub(game.saveCrack) ? game.saveCrack : null;
  if (!crack && !game.inCarrier && !hub({ room: game.room?.id })) crack = { room: game.room.id, tx: null, ty: null };
  if (!crack) crack = ret || game.homeCrack || { room: game.room.id, tx: null, ty: null };
  crack = fixCrack(game.world, crack); // [issue #83]
  return {
    zone: game.zone?.id, room: crack.room, crack, returnCrack: ret || (game.inCarrier ? crack : null),
    items: [...p.items], rescued: [...game.rescued], recruits: [...game.recruits],
    trio: [...p.trio], active: p.active, maxHealth: p.maxHealth,
    visited: [...game.visited], broken,
    secrets: [...(game.meta?.secrets || [])], crumbs: game.meta?.crumbs || 0, upgrades: { ...(game.meta?.upgrades || {}) },
    taken: Object.fromEntries(Object.entries(game.roomState).filter(([, rs]) => rs.taken.size).map(([id, rs]) => [id, [...rs.taken]])),
    meta: game.meta ? JSON.parse(JSON.stringify(game.meta)) : null,
    carrier: !!game.inCarrier,          // saved in the Carrier: load back into it
    zoneName: game.zone?.name || '',
    playTime: Math.round(game.playFrames / 60),
    tipsRead: tipsRead ? [...tipsRead] : [],
  };
}
const marker = (r) => r.entities?.find((e) => e.type === 'start') || r.entities?.find((e) => e.type === 'save');
// [issue #79] a save crack that moved (the scale pass reshaped bed-dresser and liv-armchair): a stored crack whose tile
// is no longer a save crack in its room becomes the room's crack (the nearest one, if it has several), so Continue,
// the Carrier's Back, the Post and "Return to the Carrier" never start you inside a block or in the air
// [issue #83] a room with no tile (saved before any crack was used) and no marker to start at (a lair, a recruit's room)
// would drop you inside its wall: the lair's save crack instead, else its zone's start, else zone 1's
export function fixCrack(world, c) {
  if (!c || typeof c !== 'object' || !world?.rooms) return c;
  if (c.tx == null) {
    const r0 = world.rooms[c.room];
    if (!r0 || marker(r0)) return c;
    if (r0.base?.[(r0.th - 3) * r0.tw + 2] === 0) return c; // startAt's own spot (2, th - 3) is open there: it resumes in the room
    const lair = lairCrack(world, c.room);
    if (lair) return lair;
    const zr = world.rooms[world.zones?.[r0.zone?.id]?.start?.room || r0.zone?.start?.room];
    const m = zr && marker(zr);
    return m ? { room: zr.id, tx: m.x, ty: m.y } : homeCrack(world) || c;
  }
  const r = world.rooms[c.room];
  const saves = r?.entities?.filter((e) => e.type === 'save') || [];
  if (!saves.length || saves.some((s) => s.x === c.tx && s.y === c.ty)) return c;
  // on purpose: any other tile is snapped too, e.g. a returnCrack from A.here() (where you stood) in a room with cracks
  const s = saves.reduce((a, b) => (Math.hypot(b.x - c.tx, b.y - c.ty) < Math.hypot(a.x - c.tx, a.y - c.ty) ? b : a));
  return { ...c, tx: s.x, ty: s.y };
}
// the same for every crack a save holds (in place: main.js reads d.returnCrack / d.crack after a load)
export function fixCracks(world, d) {
  if (!d || !world) return d;
  d.crack = fixCrack(world, d.crack);
  d.returnCrack = fixCrack(world, d.returnCrack);
  if (d.meta) {
    if (d.meta.lairCrack) d.meta.lairCrack = fixCrack(world, d.meta.lairCrack);
    if (Array.isArray(d.meta.cracks)) {
      const seen = new Set();
      d.meta.cracks = d.meta.cracks.map((c) => fixCrack(world, c)).filter((c) => { const k = `${c?.room}:${c?.tx}:${c?.ty}`; if (seen.has(k)) return false; seen.add(k); return true; });
    }
  }
  return d;
}
export function intoGame(game, d) {
  fixCracks(game.world, d); // [issue #79] old saves at a crack that has moved
  game.rescued = new Set(d.rescued || []);
  game.recruits = new Set(d.recruits || []);
  game.visited = new Set(d.visited || []);
  game.roomState = {};
  for (const [id, list] of Object.entries(d.broken || {})) game.roomState[id] = { broken: new Set(list), taken: new Set() };
  for (const [id, list] of Object.entries(d.taken || {})) (game.roomState[id] ||= { broken: new Set(), taken: new Set() }).taken = new Set(list);
  if (d.meta) game.meta = JSON.parse(JSON.stringify(d.meta));
  if (game.meta) { game.meta.crumbs = d.crumbs ?? game.meta.crumbs; game.meta.secrets = d.secrets || game.meta.secrets; }
  game.playFrames = (d.playTime || 0) * 60;
  game.player.maxHealth = d.maxHealth || game.player.maxHealth;
  // [final-S] old saves may hold a Carrier room as the crack: use where "Back" goes, else zone 1's start crack
  const hub = (c) => !c || typeof c.room !== 'string' || c.room.startsWith('carrier-') || (game.world && !game.world.rooms[c.room]);
  const crack = !hub(d.crack) ? d.crack : !hub(d.returnCrack) ? d.returnCrack : !hub({ room: d.room }) ? fixCrack(game.world, { room: d.room, tx: null, ty: null }) : (game.homeCrack || null);
  game.returnCrack = !hub(d.returnCrack) ? d.returnCrack : null;
  game.startAt(crack.room, crack.tx ?? undefined, crack.ty ?? undefined, { items: d.items, party: d.trio });
  game.player.active = Math.min(d.active || 0, game.player.trio.length - 1);
  game.player.setCricket(game.player.id);
  game.saveCrack = !hub(d.crack) ? d.crack : null;
}
