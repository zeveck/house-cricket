// [request 28] What each decor prop kind is, for tools/decor-check.mjs (design/changes/req28-decor.md,
// GAME_DESIGN Art direction "Mechanic art is not decoration"). Tools only: the game never reads it.
//
// Part A (issue #57) fills in `role` for the kinds that rule 5 is about:
//   mechanic: the picture of a mechanic (`of` names it).
//             `self`: the game draws every one of that mechanic itself (render.js: floss hooks, save cracks, sound
//             holes; mech-draw.js: springs as cushions, lift bases, thermostats, the closed damper), so the kind is
//             never decor: a copy doubles the drawn one or fakes one.
//             Otherwise decor is that mechanic's only picture, and it stands within 1.5 tiles of an `at` target.
//   placed:   scenery the audit keeps only in some places: in its `zones` / `rooms`, or at an `at` target.
//   hideArt:  a hiding spot's art. A plain copy keeps 8 tiles from a hiding spot drawn with it (the decor
//             sitting on its own spot, within 1 tile, is that spot's picture). `onSpot`: only on a spot (or in `zones`).
// tools/decor-check.mjs names the targets. Kinds not listed are plain scenery. Part C adds per kind
// {realCm, h: [min, max], mount: 'floor' | 'wall'} and the 'scenery' / 'character' roles, for rules 1-4.
export const DECOR_KINDS = {
  hook: { role: 'mechanic', of: 'floss hook', self: true },
  cushion: { role: 'mechanic', of: 'spring', self: true },
  'steam-vent': { role: 'mechanic', of: 'steam lift', self: true },
  'mister-nozzle': { role: 'mechanic', of: 'mister lift', self: true },
  'thermostat-lock': { role: 'mechanic', of: 'thermostat', self: true },
  damper: { role: 'mechanic', of: 'damper gate', self: true },
  'save-crack': { role: 'mechanic', of: 'save crack', self: true },
  'sound-hole': { role: 'mechanic', of: 'sound hole', self: true },
  // an updraft lift draws its own vent; a decor vent pictures where a sound comes through
  'dryer-vent': { role: 'mechanic', of: 'vent', at: ['sound hole', 'decoy'] },
  'smoke-alarm-wall': { role: 'mechanic', of: 'smoke alarm', at: ['alarm decoy'] },
  'furnace-grate': { role: 'placed', zones: ['z09-basement', 'lair'], at: ['peeper decoy'] }, // the furnace's, or Peeper's floor register
  'mesh-lid': { role: 'placed', rooms: ['bed-dresser', 'bed-lair', 'dragon-lair'] },             // on the real tanks
  'faucet-handle': { role: 'placed', rooms: ['bath-sink', 'bath-steam', 'laun-sink', 'kit-sink'] }, // on taps, never the stove
  // a hiding spot's art (render.js hideArtOf: the default is hide-log)
  'hide-log': { role: 'hideArt', onSpot: true, zones: ['z00-tank'] }, // and the tank's own decor log
  'candy-wrapper': { role: 'hideArt', onSpot: true },                 // (the hoard's are in the lair: exempt)
  sock: { role: 'hideArt' }, 'bottle-cap': { role: 'hideArt' }, cork: { role: 'hideArt' }, pebble: { role: 'hideArt' },
  'banana-slice': { role: 'hideArt' }, 'hoard-coins': { role: 'hideArt' }, 'rug-corner': { role: 'hideArt' },
  'rug-fringe': { role: 'hideArt' }, magazine: { role: 'hideArt' },
};

// Placements that break a rule on purpose, each with its reason (matched by room, prop, x, y).
export const DECOR_EXEMPT = [
  { room: 'att-insulation', prop: 'dryer-vent', x: 8, y: 29, why: 'a 3-tile duct in the wall, not a floor vent: no lift reads from it (req28 audit row 26)' },
];

// Known breaks a later part of request 28 fixes: reported, not failed. decor-check fails if one no
// longer matches anything, so the list can't go stale. Part C removes these as it fixes them.
export const DECOR_PENDING = [
  { room: 'chim-top', prop: 'damper', x: 15.5, y: 53, part: 'B', why: 'doubles the damper gate mech-draw.js draws while closed, and stays after it opens: links.js / make-zone-d.mjs (the Hall helper\'s files)' },
  { room: 'laun-basket', prop: 'sock', x: 14, y: 25, part: 'C', why: 'dropped in part C (2 tiles from the sock hiding spot at 12,25)' },
  { room: 'laun-basket', prop: 'sock', x: 19, y: 25, part: 'C', why: 'dropped in part C (7 tiles from the sock hiding spot at 12,25)' },
];
