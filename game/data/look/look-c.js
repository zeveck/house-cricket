// [polish] look overlay: zones 7-9 (study, sunroom, basement) + the Dragon's Lair. Tile units, like the room grids.
// Soil ('s'), cereal/plaster ('C') and crack ('%') tiles are kept out of every box (regions would repaint them).
const books = (x, y, w, h, kind, spines) => ({ obj: 'paper', x, y, w, h, books: kind, spines });
const SP = ['#8A3B32', '#4E7A55', '#3F5A6B', '#A8823C', '#6B4A6E', '#7C4A3A', '#C0A070'];
const pot = (x, y, w, h, color, rim = 10) => ({ obj: 'terracotta', x, y, w, h, color, rim });
const basket = (x, y, w, color = '#B8925E') => ({ obj: 'fabric', x, y, w, h: 1, color, pattern: 'knit' });
const box = (x, y, w, h, color, more = {}) => ({ obj: 'cardboard', x, y, w, h, color, ...more });

export default {
  // ---- zone 7: the Study ----
  'stu-door': {
    paint: [
      { obj: 'wood', x: 0, y: 12, w: 8, h: 2, color: '#8C5E3C', grain: 'h' },          // the door-frame ledge
    ],
  },
  'stu-desk': {
    paint: [
      // [issue #72] the cereal block: a mini cereal box on its side, its torn end spilling O's (broken tiles: holes)
      { obj: 'cardboard', x: 42, y: 20, w: 6, h: 2, color: '#D99A3E', pic: 'cereal-box-side', picBox: [0, 0, 0, 0], picCut: true },
      { obj: 'appliance', x: 13, y: 21, w: 9, h: 3, color: '#5E7F6A', panel: false, seams: 2 }, // the typewriter
      { obj: 'wood', x: 42, y: 22, w: 8, h: 2, color: '#7A4E3A' },                       // the pin box round the plaster patch
      books(33, 21, 6, 1, 'stack', ['#8A3B32']),                                         // the cracked book (crack stays)
      books(33, 22, 1, 2, 'stack', ['#8A3B32']),
      books(35, 22, 4, 2, 'stack', ['#8A3B32']),
      // [issue #74] a low floor desk on short legs (was a legless plank 25 cm up): the desktop is its picture, the
      // pedestal's drawers run down to the floor behind the cricket (rows 30-33 stay open)
      { obj: 'wood', x: 40, y: 26, w: 10, h: 4, color: '#8A5A3A', drawers: 2, under: 'floor-desk' }, // the drawer pedestal
      { obj: 'wood', x: 10, y: 24, w: 40, h: 2, color: '#A07850', grain: 'h', pic: 'floor-desk', picBox: [0, 0, 0, 8] }, // the desktop
    ],
  },
  'stu-globe': {
    paint: [
      { obj: 'wood', x: 40, y: 8, w: 6, h: 7, color: '#7A4A30', grain: 'v', pic: 'curio-case', picBox: [0, 0, 0, 0] }, // [issue #70] a glass-fronted curio case on two cotton reels (a crawl under it)
      books(8, 13, 4, 3, 'stack', ['#4E7A55', '#8A3B32', '#A8823C']),                    // a stack of books
    ],
  },
  'stu-nook': {
    paint: [
      books(4, 12, 9, 4, 'stack', ['#6B3A32', '#4E3A5E']),                               // the big dictionary
    ],
  },
  'stu-shelves': {
    paint: [
      // shelf boards and uprights of the bookcase
      { obj: 'wood', x: 4, y: 7, w: 46, h: 1, color: '#9A6A44', grain: 'h' },            // the top shelf
      { obj: 'wood', x: 0, y: 18, w: 39, h: 1, color: '#9A6A44', grain: 'h' },           // the second shelf's board
      { obj: 'wood', x: 11, y: 19, w: 1, h: 11, color: '#8A5A3A', grain: 'v' },          // cubby dividers
      { obj: 'wood', x: 22, y: 19, w: 1, h: 11, color: '#8A5A3A', grain: 'v' },
      { obj: 'wood', x: 34, y: 19, w: 1, h: 13, color: '#8A5A3A', grain: 'v' },
      { obj: 'wood', x: 0, y: 34, w: 64, h: 2, color: '#A07850', grain: 'h' },           // the bottom shelf board
      // the solid books (glass walls stay glass)
      books(41, 8, 12, 8, 'row', SP),
      books(39, 16, 7, 18, 'row', [SP[2], SP[0], SP[4], SP[3], SP[1]]),
      books(47, 16, 6, 18, 'row', [SP[3], SP[5], SP[1], SP[6], SP[0]]),
      books(57, 14, 7, 16, 'row', [SP[1], SP[0], SP[3], SP[2]]),
      books(0, 16, 5, 2, 'stack', [SP[0], SP[3]]),
      books(8, 50, 5, 2, 'stack', [SP[2], SP[6]]),                                       // P1: a short stack
      books(20, 45, 8, 7, 'row', [SP[4], SP[1], SP[3], SP[0]]),                          // P2 and its step
      books(36, 40, 6, 12, 'row', [SP[0], SP[2], SP[5], SP[3]]),                         // P3 and its step
    ],
  },
  'stu-window': {
    paint: [
      { obj: 'metal', x: 18, y: 9, w: 12, h: 5, color: '#A9A49A', axis: 'h', bands: 20, rivets: false }, // the radiator under the window
    ],
  },
  'stu-lair': {
    paint: [
      { obj: 'wood', x: 0, y: 16, w: 9, h: 2, color: '#9A6A44', grain: 'h' },           // the entry ledge
      { obj: 'wood', x: 9, y: 10, w: 14, h: 23, color: '#8C5E3C', grain: 'h' },          // the middle shelves
      { obj: 'wood', x: 1, y: 10, w: 30, h: 23, color: '#A07850', grain: 'h' },          // the side shelves
    ],
  },

  // ---- zone 8: the Sunroom ----
  'sun-fern': {
    paint: [
      { obj: 'wood', x: 1, y: 26, w: 9, h: 1, color: '#9A6A44', grain: 'h' },           // the fern stand's lower shelf
      { obj: 'wood', x: 1, y: 21, w: 3, h: 1, color: '#9A6A44', grain: 'h' },           // its back post's cap
      { obj: 'wood', x: 22, y: 16, w: 10, h: 2, color: '#B9C8B2', grain: 'h' },          // the painted window ledge out to the canopy
    ],
  },
  'sun-canopy': {
    paint: [
      { obj: 'wood', x: 0, y: 16, w: 8, h: 1, color: '#B9C8B2', grain: 'h' },            // A: the painted entry ledge
      basket(16, 16, 6), basket(30, 17, 6, '#A8814E'), basket(44, 18, 6),                // B, C, D: hanging baskets
      { obj: 'fabric', x: 54, y: 20, w: 13, h: 1, color: '#D2BE98', pattern: 'knit' },   // E: the macrame tray
      basket(96, 22, 6, '#A8814E'), basket(113, 22, 6), basket(91, 23, 5, '#C09A64'),    // F, the far basket, the chain basket
    ],
  },
  'sun-pots': {
    paint: [
      pot(8, 33, 5, 1, '#C77B56'),                                                       // a little pot (soil tops stay)
      pot(16, 31, 8, 3, '#BF6A47', 14),                                                  // a big pot
      pot(27, 31, 9, 3, '#D08A62', 14),                                                  // Peeper's pot
      pot(37, 29, 3, 5, '#B05E3E', 12),                                                  // the tall narrow one
      pot(40, 29, 4, 5, '#C47250', 12), pot(47, 29, 3, 5, '#C47250', 12),                // the deep pot (either side of its soil)
      pot(50, 31, 2, 3, '#BA6A4A'),                                                      // a slim pot
      pot(53, 33, 5, 1, '#D08A62'),                                                      // a low pot
    ],
  },
  'sun-bench': {
    // [issue #74] the potting bench's plank stands on two upturned slatted fruit crates (it floated 25 cm up)
    // (hazed: the floor lane runs in front of them, rows 26-33)
    back: [{ pic: 'crate-upturned', x: 2, y: 26, w: 16, h: 8, haze: 0.35 }, { pic: 'crate-upturned', x: 26, y: 26, w: 16, h: 8, flip: true, haze: 0.35 }],
    paint: [
      // [issue #70] a slatted seed-tray rack (was an open frame box): its top rail (cols 32-42; the gap at 30-31 stays
      // open), the seed tray on it, the end post and bottom shelf (drawn by the picture). The picture is 17 tiles long:
      // its open left tile and its right 10 tiles are drawn (unsquashed), the middle 6 left out
      { obj: 'wood', x: 32, y: 20, w: 11, h: 1, color: '#9A6A44', grain: 'h', pic: 'seed-tray-rack', picBox: [0, -1.73, 0, 4.34], picSlices: [[0, 1 / 17, 0, 1 / 11], [7 / 17, 1, 1 / 11, 1]] },
      { obj: 'wood', x: 32, y: 21, w: 11, h: 4, color: '#9A6A44', grain: 'h', under: 'seed-tray-rack' },
      { obj: 'wood', x: 24, y: 20, w: 19, h: 5, color: '#9A6A44', grain: 'h' },          // the thermostat cubby + bench top (left)
      { obj: 'wood', x: 2, y: 24, w: 2, h: 1, color: '#9A6A44', grain: 'h' },            // bench top (left of the seed tray)
      { obj: 'wood', x: 2, y: 25, w: 40, h: 1, color: '#7E5636', grain: 'h' },           // the bench's front rail
      { obj: 'wood', x: 0, y: 1, w: 1, h: 29, color: '#B9C8B2', grain: 'v' },            // the painted wall board by the bench
      { obj: 'wood', x: 44, y: 1, w: 19, h: 1, color: '#B9C8B2', grain: 'h' },           // the glass wall's painted frame
      pot(10, 33, 4, 1, '#C77B56'), pot(48, 33, 5, 1, '#BF6A47'),                         // floor pots (soil tops stay)
    ],
  },
  'sun-glass': {
    paint: [
      { obj: 'metal', x: 52, y: 1, w: 3, h: 17, color: '#8A9298', axis: 'v', bands: 120 }, // the downpipe
      { obj: 'brick', x: 24, y: 1, w: 39, h: 17, color: '#A85E48' },                     // the house wall housing the downpipe
      { obj: 'wood', x: 6, y: 3, w: 18, h: 1, color: '#B9C8B2', grain: 'h' },            // the painted lair ledge
      { obj: 'wood', x: 1, y: 21, w: 62, h: 2, color: '#8E6440', grain: 'h' },           // the long plant shelf
    ],
  },
  'sun-lair': {
    paint: [
      basket(8, 26, 6), basket(50, 26, 6, '#A8814E'),                                    // the low baskets
      basket(3, 15, 6, '#C09A64'), basket(55, 15, 6, '#C09A64'),                          // the high baskets
      // [issue #70] the soil bed: a long terracotta trough full of soil (its soil line at the row-34 surface; a tile
      // dug out shows as a hole: picCut)
      { obj: 'wood', x: 26, y: 34, w: 15, h: 2, color: '#B5643E', pic: 'planter-trough', picBox: [0, -0.25, 0, 1.91], picCut: true },
    ],
  },

  // ---- zone 9: the Basement (foundation walls stay stone) ----
  'bas-stairs': {
    // [issue #80] an open-tread cellar stair at true size: pine plank treads (T1, T2, T3) and two landings on notched
    // stringers (one cut board per flight), the landings on posts, and
    // on each step the way up: things stored on the stairs, stacked three high (their tops the one-way rows)
    bare: [
      ...[[23, 10], [24, 8], [23, 6], [33, 18], [34, 16], [33, 14], [30, 26], [29, 24], [30, 22],
        [17, 34], [16, 32], [17, 30], [21, 42], [22, 40], [21, 38], [33, 50], [34, 48], [33, 46]].map(([x, y]) => ({ x, y, w: 3, h: 1 })),
    ],
    back: [
      // the stringers: one cut (notched) board per flight, seen side-on and hazed back (lighter than the solids): its top is
      // notched to the treads it carries (a tooth under the tread above, a riser cut, the tread, a riser cut), its
      // underside a straight diagonal 1.5 rows under the inner corners, the foot against the landing or on the floor
      { obj: 'wood', poly: [[21, 4], [23, 4], [23, 12], [33, 12], [33, 21.5], [21, 11.9]], color: '#8C6C4E', grain: 'h', planks: 22, haze: 0.3 },      // flight 1: the head -> T1 -> landing 1
      { obj: 'wood', poly: [[35, 20], [33, 20], [33, 28], [21, 28], [21, 37.5], [35, 28.17]], color: '#8C6C4E', grain: 'h', planks: 22, haze: 0.3 }, // flight 2: landing 1 -> T2 -> landing 2
      { obj: 'wood', poly: [[19, 36], [21, 36], [21, 44], [33, 44], [33, 52], [30.75, 52], [19, 44.17]], color: '#8C6C4E', grain: 'h', planks: 22, haze: 0.3 }, // flight 3: landing 2 -> T3 -> the floor
      { obj: 'wood', x: 54, y: 22, w: 1, h: 30, color: '#6E5038', grain: 'v', join: 'top' }, // landing 1's post
      { obj: 'wood', x: 15, y: 38, w: 1, h: 14, color: '#6E5038', grain: 'v', join: 'top' }, // landing 2's post
      // the ways up, bottom first: a crate of empty bottles, a box of bulbs, a broom head and a jar of nails (T1 -> head)
      { pic: 'bottle-crate', x: 23, y: 10, w: 3, h: 2 }, { pic: 'bulb-box', x: 24, y: 8, w: 3, h: 2 }, { pic: 'broom-head', x: 23, y: 6, w: 3, h: 2 },
      // tins of paint (landing 1 -> T1)
      { pic: 'paint-pot-b', x: 33.3, y: 18, w: 2.4, h: 2 }, { pic: 'paint-pot', x: 34.3, y: 16, w: 2.4, h: 2 }, { pic: 'paint-pot-b', x: 33.3, y: 14, w: 2.4, h: 2, flip: true },
      // a box of light bulbs and a coil of rope (T2 -> landing 1)
      { pic: 'bulb-box', x: 30, y: 26, w: 3, h: 2 }, { pic: 'rope-coil', x: 29, y: 24, w: 3, h: 2 }, { pic: 'bulb-box', x: 30, y: 22, w: 3, h: 2, flip: true },
      // crates of empty bottles and a jar (landing 2 -> T2)
      { pic: 'bottle-crate', x: 17, y: 34, w: 3, h: 2 }, { pic: 'bottle-crate', x: 16, y: 32, w: 3, h: 2, flip: true }, { pic: 'jar-preserves', x: 17, y: 30, w: 3, h: 2 },
      // jars of preserves (T3 -> landing 2)
      { pic: 'jar-preserves', x: 21, y: 42, w: 3, h: 2 }, { pic: 'jar-preserves', x: 22, y: 40, w: 3, h: 2, flip: true }, { pic: 'jar-preserves', x: 21, y: 38, w: 3, h: 2 },
      // tins of paint (the floor -> T3)
      { pic: 'paint-pot', x: 33.3, y: 50, w: 2.4, h: 2 }, { pic: 'paint-pot-b', x: 34.3, y: 48, w: 2.4, h: 2 }, { pic: 'paint-pot', x: 33.3, y: 46, w: 2.4, h: 2, flip: true },
    ],
    paint: [
      { obj: 'wood', x: 1, y: 4, w: 22, h: 2, color: '#8A6A4A', grain: 'h' },            // the stair head
      { obj: 'wood', x: 23, y: 12, w: 10, h: 1, color: '#A07C56', grain: 'h', tread: true, nails: [28] },  // T1
      { obj: 'wood', x: 33, y: 20, w: 30, h: 2, color: '#7E5E40', grain: 'h', tread: true, nails: [42] },  // landing 1
      { obj: 'wood', x: 21, y: 28, w: 12, h: 1, color: '#A07C56', grain: 'h', tread: true, nails: [21.6] }, // T2
      { obj: 'wood', x: 1, y: 36, w: 20, h: 2, color: '#7E5E40', grain: 'h', tread: true, nails: [11] },   // landing 2
      { obj: 'wood', x: 21, y: 44, w: 12, h: 1, color: '#A07C56', grain: 'h', tread: true, nails: [32.4] }, // T3
    ],
  },
  'bas-storage': {
    bg: { v: 'storage', mirror: false, x: 0.5, y: 0.5 }, // [issue #75] metal shelving, paint tins and a coal corner (was the furnace again)
    paint: [
      // the tops of the stacked storage boxes over the beetle corridor
      box(8, 11, 10, 4, '#B4855A', { label: true }), box(18, 11, 12, 4, '#C49A66', { marks: true }),
      box(30, 11, 9, 4, '#A8774E'), box(39, 11, 11, 4, '#BE925E', { label: true }),
      box(50, 11, 14, 4, '#B08050', { marks: true }), box(64, 11, 10, 4, '#C8A070'),
      box(74, 11, 10, 4, '#A8774E', { label: true }),
      { obj: 'wood', x: 8, y: 15, w: 76, h: 2, color: '#7E5E40', grain: 'h' },           // the plank the corridor runs on
      box(92, 11, 3, 5, '#BE925E'),                                                      // a box on the wire shelving
      // [issue #74] sample paint pots and small parcels (were matchbox-sized "storage boxes")
      { ...box(15, 32, 2, 2, '#C49A66'), pic: 'paint-pot', picBox: [0, 0, 0, 0] }, { ...box(37, 32, 3, 2, '#B4855A', { tape: false }), pic: 'parcel', picBox: [0, 0, 0, 0] },
      { ...box(61, 32, 2, 2, '#A8774E'), pic: 'paint-pot-b', picBox: [0, 0, 0, 0] }, { ...box(76, 32, 3, 2, '#C8A070'), pic: 'parcel', picBox: [0, 0, 0, 0], picFlip: true },
    ],
  },
  'bas-workbench': {
    bg: { v: 'workbench', mirror: false, x: 0.6, y: 0.5 }, // [issue #75] a pegboard of tools and a high cellar window (was the furnace again)
    paint: [
      { obj: 'metal', x: 27, y: 32, w: 3, h: 2, color: '#8E969E', axis: 'v', bands: 0 }, // the tin
      { obj: 'metal', x: 46, y: 30, w: 3, h: 3, color: '#5E6A7A', axis: 'v', bands: 20 }, // the vise
      // [issue #74] the workbench is an old door laid flat (was a 40 cm bench), wall-mounted on a cast-iron knee bracket
      // under each end: the door is the top, the 2x8 solids at its ends the brackets' vertical arms (drawn by the
      // brackets, behind); nothing stands on the floor, so the lane under them stays open
      { obj: 'wood', x: 19, y: 18, w: 65, h: 2, color: '#9A6A44', grain: 'h', pic: 'door-bench', picBox: [-1, 0, 0, 0] },
      { obj: 'wood', x: 18, y: 18, w: 1, h: 8, color: '#9A6A44', grain: 'h', under: 'door-bench' },
      { obj: 'metal', x: 19, y: 20, w: 1, h: 6, color: '#2E3036', axis: 'v', under: 'wall-bracket' },
      { obj: 'metal', x: 82, y: 20, w: 2, h: 6, color: '#2E3036', axis: 'v', under: 'wall-bracket' },
      { obj: 'wood', x: 42, y: 13, w: 7, h: 1, color: '#7E5E40', grain: 'h' },           // the high joist
      { obj: 'wood', x: 1, y: 1, w: 94, h: 6, color: '#7E5E40', grain: 'h' },            // the floor joists (ceiling) and their ends
      { obj: 'stone', x: 0, y: 1, w: 1, h: 29, color: '#56606E' },                       // the damp cellar wall (not glass)
    ],
    back: [ // [issue #67] the ribbed tin over the tacks hangs by its wire handle from a chain on a screw eye under the bench
      { chain: [47.5, 20, 29.2] }, { bail: [46.35, 48.65, 30] },
      // [issue #74] the door's ends are held by cast-iron knee brackets screwed to the wall: the vertical arm is the 2x8
      // solid (cols 18-19 / 82-83, rows 18-25), the top arm and the brace under the bench (rows 20-26)
      { pic: 'wall-bracket', x: 18, y: 18, w: 10, h: 8 }, { pic: 'wall-bracket', x: 74, y: 18, w: 10, h: 8, flip: true },
    ],
  },
  'bas-sump': {
    bg: { v: 'sump', mirror: false, x: 0.3, y: 0.7 }, // [issue #75] the sump pit, a water heater and dripping pipes (was the furnace again)
    paint: [
      ...[[20, 2], [33, 1], [47, 3], [60, 1], [71, 2]].map(([x, h]) => ({ obj: 'metal', x, y: 19, w: 2, h, color: '#8A7A6A', axis: 'v', bands: 0 })), // dripping pipe stubs
      { obj: 'appliance', x: 85, y: 32, w: 4, h: 2, color: '#6A8270', panel: false },     // the sump pump (crack stays)
      { obj: 'appliance', x: 84, y: 32, w: 1, h: 1, color: '#6A8270', panel: false },
    ],
  },
  'bas-coal': {
    // [issue #74 review] the lumps are steps up a coal heap: its slope behind them (hazed: the floor runs in front)
    back: [{ pic: 'coal-slope', x: 14, y: 19, w: 14, h: 15, haze: 0.35 }],
    paint: [
      { obj: 'metal', x: 43, y: 0, w: 9, h: 17, color: '#5A5E66', axis: 'v', bands: 80 }, // the sheet-iron coal chute and its lips
      { obj: 'metal', x: 51, y: 17, w: 1, h: 11, color: '#5A5E66', axis: 'v', bands: 80 }, // ... its right wall's foot
      { obj: 'brick', x: 1, y: 1, w: 42, h: 14, color: '#9A5A44' },                      // brick over the heap
      { obj: 'brick', x: 52, y: 1, w: 43, h: 17, color: '#8E5240' },                     // brick (right)
      // [issue #74] a plank coal bin heaped level with coal, on stout feet over the path (was a flat black slab on the
      // wall), and the lumps stacked up to it
      { obj: 'stone', x: 28, y: 18, w: 19, h: 12, color: '#3E4250', pic: 'coal-bin', picBox: [0, 0, 0, 4] },
      ...[[26, 20], [24, 22], [22, 24], [20, 26], [18, 28], [16, 30], [14, 32]].map(([x, y], i) => ({ obj: 'stone', x, y, w: 2, h: 1, color: '#3E4250', pic: i % 2 ? 'coal-lump-b' : 'coal-lump-a', picBox: [0, -0.3, 0, 0] })),
    ],
  },
  'bas-furnace': {
    gatePics: { 'bas-thermo-door': 'duct-hatch-door' }, // [issue #70] the hatch's hinged door
    paint: [
      // [issue #74] the furnace's burner cabinet on four steel feet (was a box hovering 1 cm off the floor); its huge
      // riveted body rises out of the top of the room behind (back)
      { obj: 'appliance', x: 30, y: 30, w: 17, h: 18, color: '#4E5560', panel: false, door: 'front', vents: true, pic: 'furnace-burner', picBox: [0, -1.25, 0, 4] }, // its flue collar stands 1.25 T over the lid (the block's top)
      { obj: 'metal', x: 40, y: 16, w: 3, h: 14, color: '#6A6E76', axis: 'v' },          // the flue riser
      { obj: 'metal', x: 36, y: 14, w: 27, h: 2, color: '#6A6E76', axis: 'h' },          // the flue-pipe walkway
      { obj: 'metal', x: 1, y: 31, w: 29, h: 1, color: '#8A939E', axis: 'h', bands: 120 }, // the duct ledges
      { obj: 'metal', x: 11, y: 32, w: 1, h: 18, color: '#8A939E', axis: 'v', bands: 120 }, // the cold-air return walls
      { obj: 'metal', x: 16, y: 32, w: 1, h: 18, color: '#8A939E', axis: 'v', bands: 120 },
      // [issue #70] the song-seed cubby: a galvanised inspection hatch on the duct (its door is the gate: gatePics)
      { obj: 'wood', x: 1, y: 26, w: 4, h: 1, color: '#7E5E40', pic: 'duct-hatch', picBox: [0, 0, 1, 4] },
      { obj: 'wood', x: 1, y: 27, w: 1, h: 4, color: '#7E5E40', under: 'duct-hatch' },
      { obj: 'metal', x: 54, y: 48, w: 9, h: 1, color: '#8A939E', axis: 'h', bands: 120 }, // a duct over the crawl gap
    ],
    back: [ // [issue #67] the cold-air return's two pipes run on down to the floor behind the cricket's path
      { pic: 'furnace-body', x: 30, y: 4, w: 17, h: 26, haze: 0.3 }, // [issue #74] the old furnace's tall riveted body standing on the burner cabinet, up out of the room (a set piece)
      { obj: 'metal', x: 11, y: 50, w: 1, h: 2, color: '#8A939E', axis: 'v', bands: 0, join: 'top' },
      { obj: 'metal', x: 16, y: 50, w: 1, h: 2, color: '#8A939E', axis: 'v', bands: 0, join: 'top' },
    ],
  },
  'bas-chimney': {
    paint: [
      { obj: 'metal', x: 0, y: 14, w: 12, h: 2, color: '#6A6E76', axis: 'h' },           // the flue-pipe walkway
      { obj: 'brick', x: 1, y: 1, w: 31, h: 11, color: '#9A5A44' },                      // the chimney base and its flue
      { obj: 'brick', x: 11, y: 12, w: 1, h: 1, color: '#9A5A44' },                      // the flue wall's foot
      { obj: 'brick', x: 12, y: 16, w: 4, h: 1, color: '#8E5240' },                      // the ash ledge
    ],
  },
  'bas-lair': {
    paint: [
      { obj: 'brick', x: 48, y: 9, w: 47, h: 7, color: '#8E5240' },                      // the den floor's brick bulk
      { obj: 'brick', x: 6, y: 9, w: 42, h: 2, color: '#9A5A44', pic: 'steel-beam', picBox: [0, 0, 0, 0] }, // the den floor over the coal tunnel: [issue #74] a riveted steel beam (was a brick bridge in mid-air)
    ],
  },

  // ---- the Dragon's Lair (the hoard and the glass vivarium stay as they are) ----
  'lair-gap': {
    paint: [
      { obj: 'metal', x: 0, y: 0, w: 32, h: 3, color: '#7E8690', axis: 'h', bands: 160 }, // the dusty duct ceiling
      { obj: 'appliance', x: 0, y: 3, w: 16, h: 10, color: '#4E5560', panel: false, vents: true }, // the furnace's back
      { obj: 'wood', x: 24, y: 3, w: 8, h: 6, color: '#7E5E40', grain: 'h' },            // the lintel over the vivarium door
    ],
  },
};
