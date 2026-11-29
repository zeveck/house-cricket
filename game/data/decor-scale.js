// [request 28] What each decor prop kind is, for tools/decor-check.mjs (design/changes/req28-decor.md,
// GAME_DESIGN Art direction "Mechanic art is not decoration"). Tools only: the game never reads it.
//
// Part A (issue #57) fills in `role` for the kinds that rule 5 is about:
//   mechanic: the picture of a mechanic (`of` names it).
//             `self`: the game draws every one of that mechanic itself (render.js: floss hooks, save cracks, sound
//             holes; mech-draw.js: springs as steel coils, lift bases, thermostats, the closed damper), so the kind is
//             never decor: a copy doubles the drawn one or fakes one.
//             Otherwise decor is that mechanic's only picture, and it stands within 1.5 tiles of an `at` target.
//   placed:   scenery the audit keeps only in some places: in its `zones` / `rooms`, or at an `at` target.
//   hideArt:  a hiding spot's art. A plain copy keeps 8 tiles from a hiding spot drawn with it (the decor
//             sitting on its own spot, within 1 tile, is that spot's picture). `onSpot`: only on a spot (or in `zones`).
//             [issue #62] decor-check also checks the spots themselves against data/hide-art.js (hide rules 1-3).
// tools/decor-check.mjs names the targets. Kinds not listed are plain scenery.
//
// Part C (issue #59), DECOR_SCALE below: every decor kind's house scale (1 tile = 2.5 cm, a cricket's height), for
// rules 1-4: {cm: its real size (the dimension `h` draws), h: [min, max] drawn height in tiles, mount, ...}.
//   mount: 'floor' (stands on a top), 'wall' (fixed to a wall, door or fixture: rule 3 exempt), 'hang' (from above),
//          'air' (steam), 'any' (characters, Carrier pieces, the hoard: their own rules);
//   piece: a set piece (rule 2: back layer, hazed, on a surface, no flat top, clear of doors and markers, one per
//          16 x 18-tile area); the seven paintings of part C plus the Hall's two `behind` pieces;
//   flat:  a flat-topped floor prop: over 1.2 tiles it is a step at hop height (rule 3: back layer, light haze,
//          6+ tiles from anything standable); lying blocks (sponge, soap dish) stay at 1.2 or under;
//   retired: the kind is never decor now (what replaced it);
//   role 'standable': gameplay drawn as decor (the Hall's sleeping vacuum: its lid is a one-way row).
export const DECOR_KINDS = {
  hook: { role: 'mechanic', of: 'floss hook', self: true },
  // [issue #63] a free-standing spring is a steel coil (its painted end coils); a seat spring is its own seat cushion
  'coil-spring-bottom': { role: 'mechanic', of: 'spring', self: true },
  'coil-spring-top': { role: 'mechanic', of: 'spring', self: true },
  'steam-vent': { role: 'mechanic', of: 'steam lift', self: true },
  'mister-head': { role: 'mechanic', of: 'mister lift', self: true },   // [issue #68] a brass nozzle on its copper feed (was mister-nozzle)
  'thermostat-lock': { role: 'mechanic', of: 'thermostat', self: true },
  'damper-plate': { role: 'mechanic', of: 'damper gate', self: true }, // [issue #68] the plate the whole flue wide (was damper)
  'save-crack': { role: 'mechanic', of: 'save crack', self: true },
  'sound-hole': { role: 'mechanic', of: 'sound hole', self: true },
  // an updraft lift draws its own vent; a decor vent pictures where a sound comes through
  'dryer-vent': { role: 'mechanic', of: 'vent', at: ['sound hole', 'decoy'] },
  'smoke-alarm': { role: 'mechanic', of: 'smoke alarm', at: ['alarm decoy'] },     // [issue #69] 13 cm across
  'clock-radio': { role: 'mechanic', of: 'alarm decoy', at: ['alarm decoy'] },   // the Study's "Bip-bip" clock radio (cubby 2)
  'furnace-grate': { role: 'placed', zones: ['z09-basement', 'lair'], at: ['peeper decoy'] }, // the furnace's, or Peeper's floor register
  'mesh-lid': { role: 'placed', rooms: ['bed-dresser', 'bed-lair', 'dragon-lair'] },             // on the real tanks
  'faucet-handle': { role: 'placed', rooms: ['bath-sink', 'bath-steam', 'laun-sink'] }, // on taps, never the stove ([issue #72] kit-sink has a whole tap now)
  // a hiding spot's art (data/hide-art.js; render.js draws a spot with no art as a crack in code). [request 29, issue #62]
  // the hide kinds are never decor (`onSpot` with no zones): only the spot draws them. A decor copy sitting on its
  // spot doubled it (the Bedroom's logs over a sock), anywhere else it reads as a hiding spot
  'hide-log': { role: 'hideArt', onSpot: true, zones: ['z00-tank'] }, // the tank's own decor log (the spots: tank-sand, bed-lair)
  'rug-corner': { role: 'hideArt' }, 'rug-fringe': { role: 'hideArt' },
  ...Object.fromEntries(['sock-cuff', 'sock-cuff-b', 'jar-lid', 'jar-lid-b', 'paint-lid', 'pen-cup', 'paper-crumple', 'paper-crumple-b',
    'bread-crust', 'pasta-shell', 'coal-lumps', 'strap-loop', 'sheet-fold', 'coin-tent', 'rug-ruck'].map((k) => [k, { role: 'hideArt', onSpot: true }])),
  // (bottle caps, corks, pebbles, the banana slice, candy wrappers and hoard coins are plain true-scale scenery now)
};

// Placements that break a rule on purpose, each with its reason (matched by room, prop, x, y). `only`: excused just
// for the part C errors containing that text.
export const DECOR_EXEMPT = [
  { room: 'att-insulation', prop: 'dryer-vent', x: 8, y: 29, why: 'a 3-tile duct in the wall, not a floor vent: no lift reads from it (req28 audit row 26)' },
  { room: 'hall-floor', prop: 'pillow-hill', x: 54.75, y: 33, only: 'the checkpoint flag', why: 'the plan\'s Hall table: the hill sits between the flag at 48 (in front of its left tassel) and the Bathroom door' },
  { room: 'stair-foot', prop: 'pillow-hill', x: 40.5, y: 33, only: 'silverfish', why: 'the only 14-tile stretch of floor clear of the sign, save and flags; the silverfish patrols that whole floor in front of it' },
  { room: 'stu-globe', prop: 'spool', x: 40.3, y: 15, only: 'house scale', why: '[issue #70] a small 2.5 cm cotton reel as a foot of the curio case (the crawl under it is 1 tile)' },
  { room: 'stu-globe', prop: 'spool', x: 44.7, y: 15, only: 'house scale', why: '[issue #70] the curio case\'s other foot, a small cotton reel' },
  { room: 'tank-decor', prop: 'water-dish', x: 19.5, y: 33.4, why: 'the picture of the water dish block itself (solid tiles 16-23, rows 30-33): drawn over its own terrain' },
];

// Known breaks a later part of request 28 fixes: reported, not failed. decor-check fails if one no
// longer matches anything, so the list can't go stale. Part C removes these as it fixes them.
export const DECOR_PENDING = [
  // (none: part C dropped the two laun-basket socks)
];

// [request 28 part C, issue #59] Each kind at house scale (design/changes/req28-decor.md section 2, the audit table).
// Kinds the audit keeps are pinned to the heights they are drawn at, so a new placement can't drift off scale.
export const DECOR_SCALE = {
  // set pieces: the part C paintings (art/props; real proportions in design/ASSETS.md) and the Hall's (part B)
  'sock-long': { cm: 6.5, h: [2, 2.75], mount: 'floor', piece: true },        // a 25 cm sock lying slumped: 10-14 tiles long
  'pillow-hill': { cm: 8, h: [3, 3.4], mount: 'floor', piece: true },         // a 45 cm pillow slumped: 13-15 wide
  'book-row': { cm: 23, h: [8.5, 9.5], mount: 'floor', piece: true },         // four hardbacks standing: towers
  'book-tent': { cm: 7, h: [2.5, 3], mount: 'floor', piece: true },           // an open hardback face-down: 9-10.5 wide
  'spice-rack': { cm: 12, h: [3.5, 5], mount: 'floor', piece: true },         // 18 x 12 cm, standing on a shelf, jar or counter
  'remote-side': { cm: 2.7, h: [1, 1.2], mount: 'floor', piece: true },       // 18 cm long, side-on: 7 long
  'wooden-spoon': { cm: 4.5, h: [1.6, 1.9], mount: 'floor', piece: true, noFight: 'cinnamon-stick (Big Tok\'s 9 cm decoy; this is the counter\'s 30 cm spoon)' },   // 30 cm long, lying side-on: 12 long at h 1.87
  'hat-box': { cm: 15, h: [5.8, 6.2], mount: 'floor', piece: true },         // [issue #70] a 20 x 15 cm hat box
  'basin-tap': { cm: 16, h: [6, 7], mount: 'floor' },                        // [issue #77] a basin mixer on the bathroom counter (was faucet-handle)
  'toothbrush-cup': { cm: 9, h: [3.2, 3.8], mount: 'floor' },                // [issue #77] a cup of toothbrushes on the splash-back ledge
  'fan-heater': { cm: 16.5, h: [6.2, 7], mount: 'floor' },                   // [issue #77] a small fan heater on the laundry floor (the warm end)
  'kitchen-tap': { cm: 30, h: [11.5, 12.5], mount: 'floor' },                // [issue #72] a tall gooseneck mixer tap on the sink's counter (was faucet-handle)
  'wash-tub-back': { cm: 10.7, h: [4.2, 4.4], mount: 'any' },                 // [issue #70] the washing-up tub round laun-washer's water (its own rule: it holds
  'wash-tub-front': { cm: 10.7, h: [4.2, 4.4], mount: 'any' },                //   the water, back behind it and front over it)
  'dehumidifier-big': { cm: 45, h: [18, 18], mount: 'floor', piece: true },   // part B (behind)
  'vacuum-dock': { cm: 7.5, h: [3, 3], mount: 'floor', piece: true },         // part B (behind)
  'sprites/enemies/vacuum/0.webp': { role: 'standable', h: [2, 2.3], mount: 'floor' }, // part B: the sleeping vacuum
  // grown with their own art (rule 3 for the flat-topped floor ones)
  spool: { cm: 5.5, h: [1.8, 2.2], mount: 'floor', flat: true },
  'drawer-pull': { cm: 4, h: [0.9, 1.5], mount: 'wall' },                    // 1.5 on drawer fronts; 0.9 as a hinge or a small door's knob
  'faucet-handle': { cm: 6, h: [1.6, 2.5], mount: 'wall', flat: true },       // on taps
  // kept: true-scale small things (also the refill kinds) and the rest of the audit's keeps
  marble: { cm: 1.6, h: [0.65, 0.65], mount: 'floor' },
  pin: { cm: 1.4, h: [0.5, 0.6], mount: 'wall' },
  'bottle-cap': { cm: 1.8, h: [0.6, 0.75], mount: 'floor' },
  cork: { cm: 2.4, h: [0.8, 1.25], mount: 'floor' },
  pebble: { cm: 2, h: [0.7, 1.3], mount: 'floor' },
  'pebble-chip': { cm: 1.5, h: [0.5, 0.8], mount: 'floor' },
  grape: { cm: 2, h: [0.75, 0.9], mount: 'floor' },
  'banana-slice': { cm: 2, h: [0.8, 0.8], mount: 'floor' },
  'jam-blob': { cm: 1.5, h: [0.5, 0.8], mount: 'floor' },
  'candy-wrapper': { cm: 2, h: [0.7, 0.8], mount: 'floor' },
  'leaf-glider': { cm: 3, h: [1, 1.4], mount: 'floor' },
  sponge: { cm: 3, h: [0.6, 1.2], mount: 'floor', flat: true },
  'soap-dish': { cm: 3, h: [0.9, 1.2], mount: 'floor', flat: true },
  'water-dish': { cm: 3, h: [0.8, 2], mount: 'floor', flat: true },           // saucers 1.2; the tank's dish is its block's picture
  'fake-plant': { cm: 25, h: [1.4, 11], mount: 'floor' },                     // tank plants and seedlings
  'sand-berm': { cm: 5, h: [1.6, 2.2], mount: 'floor' },
  'hide-log': { cm: 5, h: [1.6, 2.2], mount: 'floor' },
  'mesh-lid': { cm: 3, h: [0.9, 1.6], mount: 'hang' },
  'pull-chain': { cm: 10, h: [2.6, 6], mount: 'hang' },
  'sprites/npcs/velvet.webp': { role: 'character', h: [1.1, 3.8], mount: 'hang' }, // [issue #69] 9 cm bats on the roof boards, 3 cm pipistrelles in the 2-tile crawl
  'steam-puff': { cm: 4, h: [1.2, 2], mount: 'air' },
  'furnace-grate': { cm: 8, h: [1, 3.2], mount: 'wall' },
  'dryer-vent': { cm: 8, h: [1.2, 3.2], mount: 'wall' },
  'smoke-alarm': { cm: 7.4, h: [3, 3.2], mount: 'wall' },                    // [issue #69] 13 cm across (drawn 7.4 cm tall), on a ceiling or its wall plate
  'clock-radio': { cm: 6, h: [2.3, 2.5], mount: 'floor' },                   // 12.5 x 6 cm, on its cubby's plank
  'smoke-alarm-wall': { retired: 'smoke-alarm (13 cm across), or the Study\'s clock-radio' },
  'hoard-coins': { cm: 2.4, h: [1, 3.5], mount: 'any' },                      // the dragon's hoard (heaps of coins)
  'hoard-pile': { cm: 8, h: [2, 4], mount: 'any' },
  'hoard-buttons': { cm: 4, h: [1.6, 1.8], mount: 'any' },
  'carrier-keeper': { role: 'character', h: [4.2, 4.2], mount: 'any' },
  'carrier/lookout-tower.webp': { role: 'character', h: [2.6, 2.6], mount: 'any' },
  'music-stone-bell': { cm: 3, h: [1.2, 1.2], mount: 'floor' },
  // retired by part C: the kind is now one of the set pieces, or dropped
  'book-spine': { retired: 'book-row / book-tent (books at house scale), or a true-scale small thing' },
  // [issue #64] nor drawn by a fight: Gargy's fight bonks with popcorn (only the Bedroom's blurred near-layer silhouette)
  'throw-pillow': { retired: 'pillow-hill (scenery); Gargy\'s fight draws popcorn', noFight: true },
  'tv-remote': { retired: 'remote-side (scenery); Gargy\'s fight draws remote-open, 18 cm', noFight: true },
  // [issue #68] replaced: the mister lift draws mister-head, the damper gate damper-plate
  'mister-nozzle': { retired: 'mister-head (the mister lift\'s nozzle on its feed pipe)', noFight: true },
  damper: { retired: 'damper-plate (the damper gate, the whole flue wide)', noFight: true },
  // [request 29, issue #63] never a spring, a hiding spot or decor (only the Living Room's blurred near-layer silhouette)
  // [request 29, issue #62] a cricket-sized whole sock / magazine: a hiding spot draws a sock's cuff, the Rug a ruck
  sock: { retired: 'sock-long (scenery) or a sock-cuff hiding spot' },
  magazine: { retired: 'rug-ruck (a hiding spot): a 28 cm magazine is 11 tiles' },
  cushion: { retired: 'nothing: a seat spring is its own painted seat cushion, a free-standing spring a coil' },
};

// [request 29, issue #63] look fabric that may be plump in a seat cushion's pattern (quilt, stripe) without being a seat
// spring's cushion (decor-check spring rule 4), each with its reason (matched by room, x, y)
export const SEAT_LOOK_EXEMPT = [
  { room: 'bed-bedtop', x: 1, y: 26, why: 'the bed\'s bedspread: 62 x 10 tiles, a bed at house scale, nothing like a seat cushion' },
  { room: 'bed-bedtop', x: 36, y: 24, why: 'a bed pillow among the pillows on the bed (no spring in the Bedroom; the pillows are climbed, not bounced)' },
  { room: 'bed-bedtop', x: 50, y: 18, why: 'a bed pillow standing against the headboard (as above)' },
  { room: 'liv-armchair', x: 6, y: 48, why: 'the armchair seat\'s own base, under its cushion: the same seat; the cushion above it is the spring' },
  { room: 'bath-shelf', x: 10, y: 10, why: 'folded towels on a shelf: towel stripes, flat folds' },
  { room: 'hall-floor', x: 0, y: 34, why: 'the Hall\'s runner rug: the floor itself, 64 x 2' },
];

// [request 29, issue #62] hiding spots that break a hide rule (decor-check hide rules 1-3) on purpose, with the reason (room, x, y)
export const HIDE_EXEMPT = [
  { room: 'liv-rug', x: 41, y: 15, why: 'kept from #44 as it was: the flat end of the lifted rug corner lies at the foot of the checkpoint flag at 40' },
];
