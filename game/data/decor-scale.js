// [request 28] What each decor prop kind is, for tools/decor-check.mjs (design/changes/req28-decor.md,
// GAME_DESIGN Art direction "Mechanic art is not decoration"). Tools only: the game never reads it.
//
// Part A (issue #57) fills in `role` for the kinds that rule 5 is about:
//   mechanic: the picture of a mechanic. It may stand only where that mechanic is (`of` names what it pictures;
//             decor-check knows the matching entity). Hooks are the floss mechanic, cushions the spring...
//             `self`: the game already draws every one of that mechanic, so the kind is never decor.
//   hideArt:  a hiding spot's art. A plain copy keeps 8 tiles from a hiding spot drawn with it (the
//             decor sitting on its own spot, within 1 tile, is that spot's picture).
// Kinds not listed are plain scenery. Part C adds per kind {realCm, h: [min, max], mount: 'floor' | 'wall'}
// and the 'scenery' / 'character' roles, for the house-scale rules (1-4).
export const DECOR_KINDS = {
  hook: { role: 'mechanic', of: 'floss hook', self: true },  // render.js draws every floss hook
  cushion: { role: 'mechanic', of: 'spring', self: true },   // mech-draw.js draws every spring as its cushion
  'steam-vent': { role: 'mechanic', of: 'steam lift' },
  'dryer-vent': { role: 'mechanic', of: 'updraft lift, sound hole or decoy' },
  'mister-nozzle': { role: 'mechanic', of: 'mister lift' },
  'thermostat-lock': { role: 'mechanic', of: 'thermostat' },
  damper: { role: 'mechanic', of: 'damper gate' },
  'smoke-alarm-wall': { role: 'mechanic', of: 'alarm decoy' },
  'save-crack': { role: 'mechanic', of: 'save crack' },
  'sound-hole': { role: 'mechanic', of: 'sound hole' },
  // a hiding spot's art (render.js hideArtOf: the default is hide-log); cushion is both (a spring is checked first)
  'hide-log': { role: 'hideArt' }, sock: { role: 'hideArt' }, 'bottle-cap': { role: 'hideArt' }, cork: { role: 'hideArt' },
  pebble: { role: 'hideArt' }, 'candy-wrapper': { role: 'hideArt' }, 'banana-slice': { role: 'hideArt' },
  'hoard-coins': { role: 'hideArt' }, 'rug-corner': { role: 'hideArt' }, 'rug-fringe': { role: 'hideArt' }, magazine: { role: 'hideArt' },
};

// Placements that break a rule on purpose, each with its reason (matched by room, prop, x, y).
export const DECOR_EXEMPT = [
  { room: 'att-insulation', prop: 'dryer-vent', x: 8, y: 29, why: 'a 3-tile duct in the wall, not a floor vent: no lift reads from it (req28 audit row 26)' },
];

// Known breaks a later part of request 28 fixes: reported, not failed. decor-check fails if one no
// longer matches anything, so the list can't go stale. Part C removes these as it fixes them.
export const DECOR_PENDING = [
  { room: 'laun-basket', prop: 'sock', x: 14, y: 25, part: 'C', why: 'dropped in part C (2 tiles from the sock hiding spot at 12,25)' },
  { room: 'laun-basket', prop: 'sock', x: 19, y: 25, part: 'C', why: 'dropped in part C (7 tiles from the sock hiding spot at 12,25)' },
];
