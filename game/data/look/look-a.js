// [polish] look overlay: zones 0-3 (tank, bedroom, bathroom, kitchen). Tile units, like the room grids.
const pillow = (x, y, w, h, color, pattern = 'plain') => ({ obj: 'fabric', x, y, w, h, color, pattern });
export default {
  // ---- zone 0: the Tank ----
  'tank-cup': {
    paint: [
      { obj: 'stone', x: 2, y: 10, w: 20, h: 4, color: '#A89A86' },               // Duchess's basking rock, up to the glass (its foot is sand)
      { obj: 'metal', x: 2, y: 0, w: 30, h: 1, color: '#6F7782', axis: 'h', bands: 0 }, // the tank's top rim
    ],
  },
  'tank-sand': {
    paint: [
      { obj: 'metal', x: 0, y: 0, w: 64, h: 1, color: '#6F7782', axis: 'h', bands: 0 }, // the tank's top rim
    ],
  },
  'tank-decor': {
    paint: [
      { obj: 'wood', x: 6, y: 32, w: 8, h: 2, color: '#7A5A40', grain: 'h' },     // the hide log (bark)
      { obj: 'porcelain', x: 16, y: 30, w: 8, h: 4, color: '#8FB8B0' },           // the water dish
      { obj: 'wood', x: 18, y: 22, w: 6, h: 1, color: '#8A6A4C' },                // cork-bark ledge under the pebble
      { obj: 'wood', x: 24, y: 18, w: 6, h: 1, color: '#7E5E44' },                // cork-bark ledge (the pebble's edge)
    ],
  },
  'tank-lid': {
    paint: [
      { obj: 'wood', x: 16, y: 8, w: 8, h: 1, color: '#7E5E44' },                 // the top of the cork decor (under the gap)
    ],
  },
  // ---- zone 1: the Bedroom ----
  'bed-underbed': {
    paint: [
      { obj: 'wood', x: 1, y: 5, w: 62, h: 1, color: '#8A6444', grain: 'h' },     // the bed slats
      { obj: 'wood', x: 10, y: 6, w: 2, h: 1, color: '#7A5638' }, { obj: 'wood', x: 30, y: 6, w: 2, h: 1, color: '#7A5638' }, { obj: 'wood', x: 50, y: 6, w: 2, h: 1, color: '#7A5638' },
      { obj: 'paper', x: 20, y: 14, w: 5, h: 2, books: 'stack', spines: ['#C8564B', '#3B6A8A'] },  // a fallen picture book
      { obj: 'wood', x: 40, y: 14, w: 2, h: 2, color: '#C8564B' },                 // the block letter
    ],
  },
  'bed-rug': {
    bg: { v: 'c', x: 0.35, y: 0.75 },   // [final-G] its own painting (the rug, the shoe rack, the toy chest)
    // [issue #71] the plank ladder is a wooden clothes airer (was a shoe rack running up through the ceiling): its dowel
    // rails are the one-way rows (bare: the picture draws them), its uprights in the open on cols 9 and 22
    back: [{ pic: 'clothes-airer', x: 9, y: 0, w: 14, h: 16 }],
    bare: [0, 2, 4, 6, 8, 10, 12, 14].map((y) => ({ x: 10, y, w: 12, h: 1 })),
    // [request 28 #59] no cricket-sized socks on the rack: a sock is a 10-tile set piece now (on the floor, zone-01.js)
    paint: [
      { obj: 'wood', x: 30, y: 14, w: 3, h: 2, color: '#D9A441' },                 // toy blocks
      { obj: 'wood', x: 33, y: 12, w: 3, h: 4, color: '#5C8FB8' },
      { obj: 'wood', x: 36, y: 14, w: 3, h: 2, color: '#C8564B' },
    ],
  },
  'bed-desk': {
    paint: [
      { obj: 'wood', x: 10, y: 16, w: 16, h: 2, color: '#9A6A44', grain: 'h' },    // the desk top
      { obj: 'wood', x: 14, y: 18, w: 12, h: 30, color: '#8C5E3C', drawers: 5 },   // the desk body
      { obj: 'wood', x: 0, y: 14, w: 2, h: 1, color: '#9A6A44' },
      { obj: 'porcelain', x: 3, y: 32, w: 3, h: 4, color: '#7FA6C4' },             // the pencil cup
      { obj: 'paper', x: 3, y: 36, w: 8, h: 1, books: 'stack', spines: ['#C8564B', '#E2B65A', '#4F7F86'] }, // a picture book lying flat
      // [issue #71] the side "drawers": pegboard trays of crayons hung on the desk's side (the crayons stick up over the rim)
      ...[46, 42, 38, 34, 30, 26, 22].map((y, i) => ({ obj: 'paper', x: 11, y, w: 3, h: 1, books: 'stack', spines: [['#5A3F5E', '#3F5A6B', '#6E7A3F', '#A8823C'][i % 4]], pic: 'peg-tray', picBox: [0, -0.4, 0, 0] })),
    ],
    // [issue #71] the chair's two rungs: a schoolbag lying on the floor, its top the upper rung, its strap the lower
    back: [{ pic: 'schoolbag', x: 3, y: 48, w: 8, h: 4 }],
    bare: [{ x: 3, y: 48, w: 8, h: 1 }, { x: 4, y: 50, w: 6, h: 1 }],
  },
  'bed-closet': {
    bg: { v: 'closet', mirror: false, x: 0.2, y: 0.5 }, // [issue #75] inside the closet: coats and dresses hanging huge, shoes along the back (was the bedroom's painting)
    paint: [
      // shoe boxes stacked up to the bed side
      ...[[32, 32, 37], [30, 28, 31], [28, 24, 27], [26, 20, 23], [24, 16, 19], [22, 12, 15], [20, 8, 11], [18, 4, 7], [16, 0, 3]]
        .map(([r, a, b], i) => ({ obj: 'cardboard', x: a, y: r, w: b - a + 1, h: 34 - r, color: ['#C49A66', '#B4855A', '#CDA977', '#A8774E'][i % 4], marks: i % 3 === 0, label: i % 3 === 1, tape: false, pic: `closet-books-${34 - r}`, picBox: [0, 0, 0, 0] })), // [issue #71] stacks of paperbacks and comics, spine-on (were skinny box towers)
      { obj: 'wood', x: 4, y: 11, w: 4, h: 1, color: '#E6DCCB', pic: 'wall-shelf-short', picBox: [0, 0, 0, 1.94] }, // Hump's ledge: [issue #70] a plank shelf on iron brackets
      { obj: 'wood', x: 70, y: 2, w: 9, h: 1, color: '#E6DCCB', pic: 'wall-shelf', picBox: [0, 0, 0, 1.94] },      // the top shelf (its brackets hang 2 T under it)
      { obj: 'wood', x: 82, y: 14, w: 14, h: 1, color: '#B08A62' },                // the shelf to the desk
    ],
  },
  'bed-bedtop': {
    paint: [
      { obj: 'stone', x: 56, y: 0, w: 8, h: 8, color: '#9FA9C9' },                 // the painted wall round the window
      { obj: 'wood', x: 46, y: 8, w: 9, h: 1, color: '#EDE3D2', pic: 'wall-shelf', picBox: [0, 0, 0, 1.94] }, // the shelf under the window: [issue #70] a plank on iron brackets
      // [issue #71] the "pillows" (upright pillars) are a pile of soft toys against the headboard: a caterpillar, a chick,
      // a lop-eared bunny and a teddy leaning over it; the wardrobe on the mattress is the bed's pine headboard end
      { ...pillow(36, 24, 6, 2, '#E9D2C8', 'stripe'), pic: 'plush-caterpillar', picBox: [0, 0, 0, 0] },
      { ...pillow(42, 22, 4, 4, '#C9D6EC', 'dots'), pic: 'plush-chick', picBox: [0, 0, 0, 0] },
      { ...pillow(46, 20, 4, 6, '#E6C9A8'), pic: 'plush-bunny', picBox: [0, 0, 0, 0] },
      { ...pillow(50, 18, 4, 8, '#D7B4C8', 'stripe'), pic: 'plush-teddy', picBox: [-0.5, 0, 0, 0] },
      { obj: 'wood', x: 54, y: 16, w: 10, h: 10, color: '#8A6444', doors: 2, pic: 'bookcase-headboard', picBox: [0, 0, 0, 0] }, // the headboard
      { obj: 'fabric', x: 14, y: 22, w: 6, h: 4, color: '#C8564B', pattern: 'plaid', accent: '#F2C46D' }, // a folded quilt
      { obj: 'fabric', x: 12, y: 24, w: 2, h: 2, color: '#B7A6D3', pattern: 'dots', accent: '#F4EBDD' }, // a rolled sock
      { obj: 'fabric', x: 1, y: 26, w: 62, h: 10, color: '#8DA2D0', pattern: 'quilt', accent: '#F4EBDD' }, // the bedspread
    ],
  },
  'bed-lair': {
    // [issue #79] the tank stands on the plan chest: under its sand (row 16) the vivarium's black base frame (row 17, its
    // lower half is bed-dresser's row 0), a torn vent strip at the flap (cols 10-15: the way up from the crawl under it)
    back: [{ pic: 'tank-vent', x: 10, y: 16, w: 6, h: 1.27 }],
    bare: [{ x: 10, y: 16, w: 6, h: 1 }],
    paint: [
      { obj: 'metal', x: 59, y: 6, w: 1, h: 10, color: '#3E4550', axis: 'v' },        // the tank's frame (outside the right glass)
      // the base frame: one picture under the sand (its top half on row 17), left out over the vent (picSlices)
      { obj: 'metal', x: 0, y: 17, w: 10, h: 1, color: '#3E4550', axis: 'h', pic: 'tank-frame', picBox: [0, 0, 54, 1], picSlices: [[0, 10 / 64, 0, 10 / 64], [16 / 64, 1, 16 / 64, 1]] },
      { obj: 'metal', x: 16, y: 17, w: 48, h: 1, color: '#3E4550', axis: 'h', under: 'tank-frame' },
    ],
  },
  'bed-dresser': {
    // [issue #79] a 140 x 77 cm painted plan chest (two banks of 5 cm drawers) right under Duchess's tank: the face is
    // drawn behind (2..58, 3..34; its top board, row 3, and its right end, col 57, are the solids); the open drawer
    // (row 16), the plinth (row 32), the drawers left ajar on the face (rows 18-30, the banks in turn) and the heat
    // lamp's plug in the shaft (row 16) are the one-ways. Overhead (row 0) the tank's base frame and the torn vent strip
    // (the flap); a foot of the frame on the chest top at (9,2).
    back: [
      { pic: 'plan-chest-face', x: 2, y: 3, w: 56, h: 31 },
      // [issue #79 review] the ajar drawers, whole drawers pulled out: their papers and crayons above the front's lit top
      // edge (the ledge row r), a shadow under it, and its side standing out over the stile (left bank: 29.2-29.9,
      // flipped; right bank: 30.0-30.7)
      ...[30, 26, 22, 18].map((r) => ({ pic: 'drawer-lip-ajar', x: 30, w: 25.55, y: r - 0.8, h: 2.9 })),
      ...[28, 24, 20].map((r) => ({ pic: 'drawer-lip-ajar', flip: true, x: 4.33, w: 25.55, y: r - 0.8, h: 2.9 })),
      { pic: 'drawer-open', x: 38, y: 14, w: 19, h: 3 },
      { pic: 'plug-flex', x: 58, y: 1, w: 3, h: 17 },
      { pic: 'tank-vent', x: 10, y: 0, w: 6, h: 1.27 },
    ],
    bare: [
      { x: 10, y: 0, w: 6, h: 1 }, { x: 38, y: 16, w: 19, h: 1 }, { x: 58, y: 16, w: 3, h: 1 },
      { x: 3, y: 18, w: 54, h: 15 }, // the face climb: the ajar drawers and the plinth (drawn by the face and the lips)
    ],
    paint: [
      { obj: 'wood', x: 2, y: 3, w: 56, h: 1, color: '#6E6A92', under: 'plan-chest-face' },  // the top board
      { obj: 'wood', x: 57, y: 4, w: 1, h: 9, color: '#6E6A92', under: 'plan-chest-face' },  // the right end
      { obj: 'wood', x: 57, y: 16, w: 1, h: 17, color: '#6E6A92', under: 'plan-chest-face' },
      { obj: 'metal', x: 9, y: 2, w: 1, h: 1, color: '#2E3038', pic: 'tank-foot', picBox: [0, 0, 0, 0] }, // a foot of the base frame
      // the base frame (its bottom half on row 0), left out over the vent
      { obj: 'metal', x: 0, y: 0, w: 10, h: 1, color: '#3E4550', axis: 'h', pic: 'tank-frame', picBox: [0, -1, 54, 0], picSlices: [[0, 10 / 64, 0, 10 / 64], [16 / 64, 1, 16 / 64, 1]] },
      { obj: 'metal', x: 16, y: 0, w: 48, h: 1, color: '#3E4550', axis: 'h', under: 'tank-frame' },
    ],
  },
  // ---- zone 2: the Bathroom ----
  'bath-steam': {
    paint: [
      { obj: 'metal', x: 2, y: 24, w: 21, h: 1, color: '#B9C2C8', axis: 'h', bands: 40 }, // the radiator top and valve
      { obj: 'wood', x: 22, y: 14, w: 8, h: 1, color: '#B89270' },                // the ledge to the mirror shelf
    ],
  },
  'bath-toilet': {
    // [issue #77] a real toilet side-on (seat 40 cm, cistern lid 70 cm): one picture over the cistern, the seat, the
    // bowl and the pedestal (26..47, 6..34; the flush lever on the cistern's face is the one-way at row 8); the roll
    // holder's roll is the one-way at row 10; the left pillar is a towel on a high rail, the right one the boxed pipe
    back: [{ pic: 'toilet-roll-holder', x: 39, y: 10, w: 5, h: 2.5 }],
    bare: [{ x: 35, y: 8, w: 3, h: 1 }, { x: 39, y: 10, w: 5, h: 1 }],
    paint: [
      { obj: 'porcelain', x: 26, y: 6, w: 9, h: 12, color: '#E2E6E8', pic: 'toilet-side', picBox: [0, 0, 12, 16] }, // the cistern (and the picture)
      { obj: 'porcelain', x: 26, y: 18, w: 21, h: 1, color: '#E2E6E8', under: 'toilet-side' }, // the seat and lid
      { obj: 'porcelain', x: 26, y: 19, w: 20, h: 6, color: '#E2E6E8', under: 'toilet-side' }, // the bowl
      { obj: 'porcelain', x: 26, y: 25, w: 18, h: 9, color: '#DCE2E4', under: 'toilet-side' }, // the pedestal, its neck and its cracked foot (the Mote crack)
      { obj: 'fabric', x: 45, y: 12, w: 4, h: 2, color: '#F2EFE8', pic: 'toilet-roll', picBox: [0, 0, 0, 0] }, // a spare roll
      { obj: 'wood', x: 45, y: 14, w: 17, h: 1, color: '#B89270' },               // the vanity-side shelf
      { obj: 'porcelain', x: 2, y: 1, w: 16, h: 21, color: '#7FB3AE', seams: 2 }, // the tiled wall
      { obj: 'fabric', x: 18, y: 1, w: 3, h: 31, color: '#86B9B3', pic: 'towel-hanging', picBox: [0, -1, 0, 0] }, // the towel (its rail in row 0)
      { obj: 'porcelain', x: 24, y: 1, w: 2, h: 2, color: '#86B9B3', seams: 2 },  // the boxed-in pipe (top)
      { obj: 'porcelain', x: 24, y: 6, w: 2, h: 28, color: '#86B9B3', seams: 2 }, // the boxed-in pipe
    ],
  },
  'bath-cabinet': {
    paint: [
      // [issue #77] a round shaving mirror tilted back on a wall arm (its plate at col 5), its top the platform; the
      // glass follows the oval (rows 7 and 11 cols 9-13, rows 8-10 cols 8-15): the picture fills 5..16, 7..12
      { obj: 'glass', x: 8, y: 8, w: 8, h: 3, color: '#A9C4C4', pic: 'shaving-mirror', picBox: [-3, -1, 0, 1] },
      { obj: 'glass', x: 9, y: 7, w: 5, h: 1, color: '#A9C4C4', under: 'shaving-mirror' },
      { obj: 'glass', x: 9, y: 11, w: 5, h: 1, color: '#A9C4C4', under: 'shaving-mirror' },
      { obj: 'stone', x: 0, y: 1, w: 2, h: 9, color: '#9CC7C2' },                 // slick paint by the radiator
      { obj: 'fabric', x: 18, y: 15, w: 3, h: 3, color: '#86B9B3', pic: 'towel-rail-fold', picBox: [0, 0, 0, 0] }, // [issue #77] the towel's rail and fold
      // the two shelves under the mirror (row 15) are real glass: left as glass
    ],
  },
  'bath-sink': {
    paint: [
      { obj: 'porcelain', x: 5, y: 16, w: 19, h: 2, color: '#E2E6E8' },          // the countertop
      { obj: 'wood', x: 5, y: 18, w: 15, h: 32, color: '#9C7A5C', doors: 2 },            // the vanity
      { obj: 'porcelain', x: 22, y: 34, w: 8, h: 2, color: '#E0E6E6' },          // the tub-side ledge (the tub's rim)
      { obj: 'porcelain', x: 30, y: 0, w: 2, h: 8, color: '#86B9B3' },            // slick tiles by the tub
      { obj: 'porcelain', x: 30, y: 12, w: 2, h: 18, color: '#86B9B3' },
    ],
  },
  'bath-shelf': {
    paint: [
      { obj: 'fabric', x: 10, y: 10, w: 6, h: 2, color: '#E6B9A6', pattern: 'stripe', accent: '#F4EBDD' }, // folded towels
      { obj: 'wood', x: 0, y: 12, w: 24, h: 1, color: '#B89270' },                // the towel shelf
      { obj: 'fabric', x: 24, y: 14, w: 3, h: 2, color: '#8FB8C8', pic: 'loo-roll-tube', picBox: [0, 0, 0, 0] }, // [issue #70] an empty toilet-roll tube on its side (10 x 5 cm: true)
      { obj: 'porcelain', x: 40, y: 13, w: 20, h: 3, color: '#E2E6E8', pic: 'bath-scale', picBox: [0, 0, 0, 0] }, // [issue #70] a bathroom scale (was a grey glass slab)
    ],
  },
  'bath-lair': { // Chikchak's arena
    paint: [
      { obj: 'porcelain', x: 57, y: 9, w: 3, h: 1, color: '#D8B4B0' },           // the soap dish (Katy)
      { obj: 'porcelain', x: 2, y: 1, w: 2, h: 11, color: '#86B9B3' },           // slick tiles (left)
      { obj: 'porcelain', x: 60, y: 1, w: 2, h: 11, color: '#86B9B3' },          // slick tiles (right)
      { obj: 'metal', x: 38, y: 6, w: 4, h: 1, color: '#B9C2C8', axis: 'h' },    // the riser's top shelf (faucet 3)
      { obj: 'porcelain', x: 42, y: 6, w: 2, h: 8, color: '#7FB3AE', seams: 1 }, // the shower riser's tiled pillars
      { obj: 'porcelain', x: 47, y: 6, w: 3, h: 10, color: '#7FB3AE', seams: 1 },
    ],
  },
  'bath-tub': {
    bg: { v: 'tub', mirror: false, x: 0.2, y: 0.25 }, // [issue #75] inside the tub: its curved enamel wall rising (was the tub seen from outside)
    paint: [
      { kind: 'cereal', x: 46, y: 15, w: 4, h: 1 },                              // keep the hair-and-soap plug as it was
      { obj: 'wood', x: 28, y: 11, w: 4, h: 1, color: '#B89270' },               // the soap ledge
      { obj: 'porcelain', x: 62, y: 0, w: 2, h: 13, color: '#86B9B3' },          // tiled wall at the tub's end
      { obj: 'porcelain', x: 8, y: 13, w: 56, h: 5, color: '#E2E6E8' },          // the tub (rims, ridge, dry end, bottom)
    ],
  },
  // ---- zone 3: the Kitchen ----
  'kit-fridge': {
    paint: [
      { obj: 'metal', x: 38, y: 1, w: 6, h: 1, color: '#B07A52', axis: 'h' },   // the thermostat cubby on top
      { obj: 'appliance', x: 20, y: 2, w: 28, h: 48, color: '#E9E3CC', panel: false, pic: 'fridge-front', picBox: [0, 0, 0, 2] }, // [issue #93] the fridge: its doors are the block, its feet and kick-plate drawn behind the cricket down to the floor (rows 50-51 stay a crawl)
      { obj: 'wood', x: 51, y: 1, w: 13, h: 31, color: '#A86E44', doors: 2 },    // the wall cabinet
      { obj: 'wood', x: 51, y: 32, w: 3, h: 18, color: '#A86E44', grain: 'v' },  // the cabinet's side down to the floor
      { obj: 'wood', x: 0, y: 16, w: 6, h: 1, color: '#C9A06A' },                // the counter's end
      { obj: 'wood', x: 0, y: 34, w: 12, h: 1, color: '#C9A06A' },               // the stove-side counter edge
      { obj: 'metal', x: 4, y: 50, w: 12, h: 2, color: '#9AA3AA', axis: 'h' },   // the drip tray
    ],
  },
  'kit-stove': {
    // [issue #72] the oven drawer's bar handle is the row-25 ledge (x 14-47: bare, the picture draws it); past the
    // cooker's side the ledge carries on as a plank (x 48-51)
    bare: [{ x: 14, y: 25, w: 34, h: 1 }],
    paint: [
      // [issue #72] the range's oven under the hob (was an oven door hung on the wall): its control strip and door are the
      // block, the storage drawer and plinth below are drawn behind the cricket down to the floor (rows 22-33 stay open)
      { obj: 'appliance', x: 14, y: 6, w: 34, h: 16, color: '#E2D4AE', door: 'oven', dials: 4, pic: 'oven-front', picBox: [0, 0, 0, 12] },
      { obj: 'wood', x: 2, y: 6, w: 12, h: 24, color: '#A86E44', doors: 2 },     // the cabinet base (flush with the oven top)
      { obj: 'wood', x: 56, y: 16, w: 8, h: 1, color: '#C9A06A' },               // the counter from the fridge
    ],
  },
  'kit-counter': {
    hazard: 'burner',                                                             // the three '^' are hot rings
    paint: [
      { obj: 'appliance', x: 14, y: 16, w: 34, h: 2, color: '#E2D4AE', panel: false }, // the stovetop (top of the oven)
      { obj: 'wood', x: 0, y: 16, w: 14, h: 2, color: '#C9A06A', grain: 'h' },   // the countertop
      { obj: 'wood', x: 52, y: 16, w: 12, h: 2, color: '#C9A06A', grain: 'h' },
      { obj: 'metal', x: 54, y: 14, w: 5, h: 2, color: '#C27A45', axis: 'h', pic: 'butter-dish', picBox: [0, 0, 0, 0] }, // [issue #72] a butter dish (was a 13 cm "bread bin")
      { obj: 'wood', x: 4, y: 8, w: 20, h: 3, color: '#8EA67A', doors: 4, pic: 'cookbook-shelf', picBox: [0, 0, 0, 0] }, // [issue #72] a narrow wall shelf of cookbooks lying flat (were 7 cm "wall cabinets")
      { obj: 'appliance', x: 52, y: 9, w: 10, h: 2, color: '#C9C5BE', panel: false, vents: true, pic: 'kitchen-roll', picBox: [0, 0, 0, 1.54] }, // [issue #70] a wall kitchen-roll holder (its holder and roll the block, the sheet hanging 1.5 T under)
    ],
  },
  'kit-sink': { // Big Tok's arena
    paint: [
      { obj: 'metal', x: 24, y: 34, w: 14, h: 2, color: '#A3ACB3', axis: 'h' },  // the steel sink basin
      { obj: 'wood', x: 0, y: 30, w: 24, h: 1, color: '#C9A06A', grain: 'h' },   // the countertop (left)
      { obj: 'wood', x: 38, y: 30, w: 26, h: 1, color: '#C9A06A', grain: 'h' },  // the countertop (right)
      { obj: 'wood', x: 0, y: 31, w: 24, h: 5, color: '#8EA67A', doors: 3 },     // the cabinets under it
      { obj: 'wood', x: 38, y: 31, w: 26, h: 5, color: '#8EA67A', doors: 3 },
      { obj: 'wood', x: 0, y: 8, w: 6, h: 1, color: '#E0CFAE' },                 // the window sill
      ...[10, 18, 26].map((y) => ({ obj: 'wood', x: 2, y, w: 8, h: 1, color: '#B5774A' })), // the spice rack shelves
      { obj: 'wood', x: 54, y: 16, w: 10, h: 1, color: '#C9A06A' },              // the counter ledge
    ],
  },
  'kit-undersink': {
    bg: { v: 'undersink', mirror: false, x: 0.15, y: 0.75 }, // [issue #75] inside the under-sink cabinet (was the open kitchen with the fridge)
    paint: [
      { obj: 'metal', x: 18, y: 1, w: 3, h: 9, color: '#9AA3AA', axis: 'v' },    // the drain pipe
      { obj: 'metal', x: 18, y: 9, w: 10, h: 2, color: '#9AA3AA', axis: 'h' },   // the U-bend
      { obj: 'metal', x: 36, y: 1, w: 2, h: 6, color: '#B07A52', axis: 'v' },    // the copper supply pipe
      { obj: 'metal', x: 9, y: 14, w: 1, h: 2, color: '#9AA3AA', axis: 'v' },    // the pipe foot
    ],
  },
  'kit-window': {
    bg: { v: 'window', mirror: false, x: 0.2, y: 0.5 }, // [issue #75] the window wall, its painted sill on the row-10 plank (the window was painted far above its sill)
    paint: [
      { obj: 'wood', x: 30, y: 10, w: 54, h: 1, color: '#E0CFAE' },              // the window sill
      { obj: 'wood', x: 2, y: 10, w: 12, h: 1, color: '#E0CFAE' },               // the far end of the sill
      { obj: 'wood', x: 84, y: 8, w: 10, h: 1, color: '#C9A06A' },               // the ledge from the sink
      { obj: 'wood', x: 53, y: 3, w: 4, h: 1, color: '#D0614A', pic: 'sash-fastener', picBox: [0, 0, 0, 0] }, // [issue #70] the sash window's brass fastener on its meeting rail (10 x 2.5 cm; was a red slab)
    ],
  },
  'kit-table': {
    paint: [
      // [issue #72] a farmhouse kitchen bench (45 cm seat, its legs drawn down to the floor; was a legless table plank)
      { obj: 'wood', x: 4, y: 16, w: 42, h: 1, color: '#A86E44', grain: 'h', pic: 'kitchen-bench', picBox: [0, 0, 0, 17] },
      // [issue #72] a pedal bin (25 x 37 cm: true; was a toy-sized "dishwasher"), its two small feet in the beetles' lane
      { obj: 'appliance', x: 80, y: 18, w: 10, h: 15, color: '#D4D0C6', door: 'front', dials: 2, pic: 'pedal-bin', picBox: [0, 0, 0, 1] },
      { obj: 'stone', x: 94, y: 0, w: 2, h: 30, color: '#E2C98A' },              // the painted wall (slick)
    ],
  },
  'kit-pantrydoor': {
    bg: { v: 'backdoor', mirror: false, x: 0.9, y: 0.6 }, // [issue #75] the back door with its mat and boots (was the open kitchen with the fridge)
    paint: [
      { obj: 'wood', x: 48, y: 21, w: 12, h: 1, color: '#8C5E3C' },              // the boot shelf
    ],
  },
  // ---- zone 5: the Laundry (see look-b) ----
};
