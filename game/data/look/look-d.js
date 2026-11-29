// [polish] look overlay: the Hall, the stairwell, the chimney, zone 10 (the Attic). Tile units, like the room grids.
const tread = (x, y, i) => ({ obj: 'wood', x, y, w: 2, h: 1, color: ['#9A6A44', '#8C5E3C', '#A47450'][i % 3], grain: 'h' });
const floorboards = (x, y, w, h, color = '#8E6A4E') => ({ obj: 'wood', x, y, w, h, color, grain: 'h', planks: 40 });
// the chimney shaft: sooty brick lips (cols 12-19) first, then the brick of the flue walls
const flue = (h) => [
  { obj: 'brick', x: 12, y: 0, w: 8, h, color: '#7A4A3A' },                                  // the soot-darkened lips
  { obj: 'brick', x: 0, y: 0, w: 32, h, color: '#9C4F3B' },                                  // the flue walls
];
export default {
  // ---- the Hall ([issue #80] its own paintings, bg/hall: the attic hatch and frames up high, the runner below) ----
  // The bedroom door is the cut end wall, side-on (cols 0-6), drawn by one repeatable door-edge strip running on from
  // hall-top into hall-floor (global row g = hall-top row, or 18 + hall-floor row; the strip repeats every 21 rows),
  // a lamp-lit crack down its latch edge; the coat stand's pole (cols 10-11) runs on down behind the dehumidifier.
  'hall-top': {
    bg: { folder: 'hall', v: 'b', x: 0.5, y: 0.2 },
    back: [
      { pic: 'coats-hanging', x: 3, y: 0, w: 16, h: 14, src: [0, 0.5, 1, 1] },                   // (its lower half: the room's top cuts it) coats, a scarf and a hat over the stand's top
      { pic: 'coat-stand-pole', x: 10, y: 14, w: 2, h: 4, src: [0, 0, 1, 4 / 21] },
      { pic: 'door-edge', x: 0, y: 0, w: 7, h: 10, src: [0, 0, 1, 10 / 21] },                   // the door above the gap
      { pic: 'door-edge', x: 0, y: 14, w: 7, h: 4, src: [0, 14 / 21, 1, 18 / 21] },             // and below it
      { pic: 'door-crack-light', x: 5.5, y: 0, w: 2, h: 18 },                                   // the bedroom lamp's light down the latch edge
      { pic: 'loft-hatch', x: 26, y: 0, w: 26, h: 5 },                                          // the frame on row 0, the panel hanging open
    ],
    paint: [
      { obj: 'wood', x: 0, y: 0, w: 7, h: 10, color: '#E6DCCB', grain: 'v', under: 'door-edge' },
      // where you arrive: the lever handle and latch plate on the door's edge, the lever's top on row 14 (95 cm up)
      { obj: 'wood', x: 0, y: 14, w: 7, h: 4, color: '#E6DCCB', grain: 'v', pic: 'lever-handle', picBox: [0, -0.25, 0, -1.98] },
      { obj: 'wood', x: 10, y: 14, w: 2, h: 4, color: '#6E4B33', grain: 'v', under: 'coat-stand-pole' }, // the pole's top (in the coats)
      { obj: 'wood', x: 26, y: 0, w: 10, h: 1, color: '#B08A62', grain: 'h', under: 'loft-hatch' },      // the attic hatch's frame
      { obj: 'wood', x: 42, y: 0, w: 10, h: 1, color: '#B08A62', grain: 'h', under: 'loft-hatch' },
      { obj: 'stone', x: 63, y: 0, w: 1, h: 18, color: '#7C98C4' },                           // the far wall (painted plaster)
    ],
  },
  'hall-floor': {
    bg: { folder: 'hall', v: 'a', x: 0.4, y: 0.6 },
    // the bench's slats (seat row 17, shelves 23 and 29) and its shoes, then [request 28 #58] the sleeping vacuum's lid
    // and its dock's tower top: one-way rows their pictures draw
    bare: [
      { x: 16, y: 17, w: 28, h: 1 }, { x: 17, y: 23, w: 26, h: 1 }, { x: 17, y: 29, w: 26, h: 1 },
      { x: 21, y: 19, w: 3, h: 1 }, { x: 24, y: 21, w: 3, h: 1 }, { x: 21, y: 25, w: 3, h: 1 }, { x: 24, y: 27, w: 3, h: 1 },
      { x: 28, y: 32, w: 7, h: 1 }, { x: 35, y: 31, w: 2, h: 1 },
    ],
    back: [
      { pic: 'coat-stand-pole', x: 10, y: 0, w: 2, h: 21 },                                    // on down behind the dehumidifier
      { pic: 'coat-stand-pole', x: 10, y: 21, w: 2, h: 10, src: [0, 0, 1, 10 / 21] },
      { pic: 'coat-stand-feet', x: 7, y: 30, w: 8, h: 4 },                                     // its feet on the runner, under the machine
      { pic: 'door-edge', x: 0, y: 0, w: 7, h: 3, src: [0, 18 / 21, 1, 1] },
      { pic: 'door-edge', x: 0, y: 3, w: 7, h: 21 },
      { pic: 'door-edge', x: 0, y: 24, w: 7, h: 10, src: [0, 0, 1, 10 / 21] },
      { pic: 'door-crack-light', x: 5.5, y: 0, w: 2, h: 34 },
      { pic: 'shoe-bench', x: 16, y: 17, w: 28, h: 17 },                                       // a slatted pine shoe bench, its slats on rows 17, 23, 29
      { pic: 'trainer', x: 21, y: 19, w: 3, h: 4 }, { pic: 'slipper', x: 24, y: 21, w: 3, h: 2 }, // its shoes, toe-on: the steps
      { pic: 'trainer', x: 21, y: 25, w: 3, h: 4 }, { pic: 'slipper', x: 24, y: 27, w: 3, h: 2 },
    ],
    paint: [
      { obj: 'wood', x: 0, y: 0, w: 7, h: 34, color: '#E6DCCB', grain: 'v', under: 'door-edge' }, // the bedroom door, side-on
      { obj: 'wood', x: 10, y: 0, w: 2, h: 14, color: '#6E4B33', grain: 'v', under: 'coat-stand-pole' }, // the coat-stand pole
      // the dehumidifier (45 cm, as before) against the door on its casters: the crawl under it is its loud intake
      { obj: 'appliance', x: 7, y: 16, w: 9, h: 16, color: '#E8E2D6', pic: 'dehumidifier-face', picBox: [0, 0, 0, 0] },
      { obj: 'fabric', x: 0, y: 34, w: 64, h: 2, color: '#C8564B', pattern: 'stripe', accent: '#F2C46D' }, // the runner rug
    ],
  },
  // ---- the stairwell (the Study's paintings) ----
  'stair-landing': {
    paint: [
      { obj: 'wood', x: 22, y: 25, w: 1, h: 9, color: '#E6DCCB', grain: 'v' },                // the baby gate (white-painted slats)
      { obj: 'wood', x: 23, y: 24, w: 2, h: 10, color: '#7A4E32', grain: 'v' },               // the newel post
      { obj: 'wood', x: 0, y: 34, w: 28, h: 2, color: '#9A6A44', grain: 'h', planks: 40 },    // the landing floor and the top step
      { obj: 'stone', x: 63, y: 0, w: 1, h: 36, color: '#C9B48E' },                           // the far wall (painted plaster)
    ],
  },
  'stair-flight': {
    paint: [
      ...Array.from({ length: 14 }, (_, k) => tread(28 + 2 * k, 2 * k, k)),                   // flight A treads
      ...Array.from({ length: 4 }, (_, j) => tread(52 - 2 * j, 28 + 2 * j, j + 1)),           // flight B treads
      { obj: 'wood', x: 1, y: 0, w: 27, h: 1, color: '#8C5E3C', grain: 'h' },                 // the underside of the landing floor
      { obj: 'wood', x: 63, y: 0, w: 1, h: 36, color: '#B08A62', grain: 'v' },                // the banister spindles
      { obj: 'stone', x: 0, y: 0, w: 1, h: 36, color: '#C9B48E' },                            // the stairwell wall (plaster)
    ],
  },
  'stair-foot': {
    paint: [
      ...Array.from({ length: 17 }, (_, i) => tread(44 - 2 * i, 2 * i, i + 2)),               // flight B treads down to the hall
      { obj: 'stone', x: 63, y: 0, w: 1, h: 34, color: '#C9B48E' },                           // the wall by the Living Room door (plaster)
    ],
  },
  // ---- the chimney ----
  'chim-flue': {
    paint: [
      { obj: 'brick', x: 7, y: 34, w: 7, h: 1, color: '#7A4A3A' },                            // the floor of Soot's lookout niche
      ...flue(72),
    ],
  },
  'chim-top': {
    paint: [
      { obj: 'wood', x: 0, y: 32, w: 14, h: 2, color: '#8E6A4E', grain: 'h' },                // the attic joist through the gap
      { obj: 'brick', x: 0, y: 0, w: 32, h: 1, color: '#A0523D' },                            // the chimney pot's rim
      ...flue(54),
    ],
  },
  'chim-ash': {
    paint: [
      { obj: 'brick', x: 12, y: 0, w: 8, h: 1, color: '#6A4236' },                            // the hearth floor's underside
      ...flue(36),
    ],
  },
  // ---- zone 10: the Attic ----
  'att-entry': {
    paint: [
      { obj: 'wood', x: 18, y: 2, w: 27, h: 10, color: '#7A5638', grain: 'h', planks: 50 },   // the roost rafter
      { obj: 'wood', x: 1, y: 14, w: 62, h: 4, color: '#8A6444', grain: 'h' },                // the beam
      floorboards(0, 34, 64, 2),                                                              // the floorboards
    ],
  },
  'att-rafters': {
    paint: [
      { obj: 'wood', x: 87, y: 14, w: 2, h: 16, color: '#7A5638', grain: 'v' },               // post A
      { obj: 'wood', x: 82, y: 14, w: 2, h: 19, color: '#6E4B33', grain: 'v' },               // post B
      { obj: 'wood', x: 56, y: 14, w: 26, h: 1, color: '#8A6444', grain: 'h' },               // the high beam
      { obj: 'wood', x: 30, y: 18, w: 22, h: 1, color: '#94704E', grain: 'h' },               // the second beam
      floorboards(108, 32, 19, 4, '#8A6444'),                                                  // the entry joists
      floorboards(82, 33, 16, 3, '#7E5E44'),                                                   // the landing joist
      floorboards(0, 32, 11, 4),                                                              // the ledge by the insulation
    ],
    back: [ // [issue #67] post A carries on down to the landing joist behind the cricket's path under it
      { obj: 'wood', x: 87, y: 30, w: 2, h: 3, color: '#7A5638', grain: 'v', join: 'top' },
    ],
  },
  'att-trunks': {
    paint: [
      // [issue #74] the toy-sized "trunks" are old cigar boxes and biscuit tins (true size)
      { obj: 'wood', x: 96, y: 12, w: 6, h: 4, color: '#7A4E3A', grain: 'h', planks: 40, knobs: [[3, 1]], pic: 'cigar-box-b', picBox: [0, 0, 0, 0] }, // a mahogany tobacco box
      { obj: 'wood', x: 70, y: 12, w: 7, h: 4, color: '#5E6F7A', grain: 'h', planks: 40, knobs: [[3.5, 1]], pic: 'biscuit-tin', picBox: [0, 0, 0, 0] }, // a blue biscuit tin
      { obj: 'wood', x: 44, y: 12, w: 7, h: 4, color: '#8E5A3C', grain: 'h', planks: 40, knobs: [[3.5, 1]], pic: 'biscuit-tin-b', picBox: [0, 0, 0, 0] }, // a red tartan biscuit tin
      { obj: 'wood', x: 18, y: 12, w: 6, h: 4, color: '#6E7A5A', grain: 'h', planks: 40, knobs: [[3, 1]], pic: 'cigar-box', picBox: [0, 0, 0, 0] }, // a cedar cigar box
      { obj: 'wood', x: 2, y: 8, w: 13, h: 1, color: '#9A6A44', grain: 'h' },                 // the high shelf
      floorboards(0, 16, 128, 2),                                                             // the floorboards
    ],
  },
  'att-insulation': {
    paint: [
      { obj: 'brick', x: 42, y: 16, w: 3, h: 20, color: '#9C4F3B' },                          // the chimney-brick wall
      { obj: 'wood', x: 87, y: 14, w: 2, h: 18, color: '#7A5638', grain: 'v' },               // post 2
      { obj: 'wood', x: 82, y: 15, w: 2, h: 21, color: '#6E4B33', grain: 'v' },               // post 1
      { obj: 'wood', x: 79, y: 14, w: 5, h: 1, color: '#8A6444', grain: 'h' },                // post 1's cap
      { obj: 'wood', x: 89, y: 14, w: 38, h: 2, color: '#8A6444', grain: 'h' },               // the upper joist
      { obj: 'wood', x: 46, y: 20, w: 27, h: 1, color: '#94704E', grain: 'h' },               // the joist the swing reaches
      { obj: 'fabric', x: 1, y: 2, w: 14, h: 28, color: '#E3A2A6', pattern: 'fluff' },        // the gable wall stuffed with pink insulation
      floorboards(84, 34, 43, 2),                                                             // the lower floor
      floorboards(0, 34, 42, 2, '#7E5E44'),                                                   // the floor by the fan
    ],
    back: [ // [issue #67] post 2 carries on down to the lower floor behind the cricket's path under it
      { obj: 'wood', x: 87, y: 32, w: 2, h: 2, color: '#7A5638', grain: 'v', join: 'top' },
    ],
  },
  'att-boxes': {
    paint: [
      { obj: 'cardboard', x: 100, y: 27, w: 6, h: 9, color: '#D2B48A', tape: true, label: true }, // box 1 (taped all over: smooth)
      { obj: 'cardboard', x: 74, y: 28, w: 16, h: 8, color: '#B4855A', flaps: true, marks: true }, // box 2
      { obj: 'cardboard', x: 50, y: 30, w: 7, h: 6, color: '#C49A66', tape: true },           // box 3
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ obj: 'cardboard', x: 46 - 4 * i, y: 28 - 2 * i, w: 4, h: 8 + 2 * i,
        color: ['#CDA977', '#A8774E', '#C49A66', '#B4855A', '#CDA977', '#A8774E'][i], tape: i % 2 === 0, label: i === 3,
        pic: `attic-books-${8 + 2 * i}`, picBox: [0, 0, 0, 0], picCut: true })), // the box steps: [issue #74] stacks of old paperbacks and magazines (the cache in the fourth shows as a hole)
      { obj: 'cardboard', x: 1, y: 16, w: 25, h: 2, color: '#BE925E', tape: true, label: true }, // the top box (a hole in its lid)
      floorboards(106, 34, 21, 2),                                                            // the floor by the door in
      floorboards(0, 34, 26, 2),                                                              // the floor under the top box
    ],
    back: [ // [issue #67] an old cork board stood on the floor behind box 1: the push pins and the hooks are in it
      { obj: 'wood', x: 91, y: 18, w: 10, h: 16, color: '#6E4B33', grain: 'v', haze: 0.2 },   // its frame
      { obj: 'stone', x: 91.7, y: 18.7, w: 8.6, h: 14.6, color: '#D2A872', tone: 0.05, haze: 0.2 }, // the cork
    ],
  },
  'att-hatch': {
    paint: [
      { obj: 'wood', x: 36, y: 16, w: 6, h: 2, color: '#B08A62', grain: 'h', knobs: [[3, 0.5]] }, // the hatch (its latch)
      floorboards(0, 16, 64, 2),                                                              // the floorboards
    ],
  },
  'att-lair': {
    paint: [
      { obj: 'brick', x: 0, y: 0, w: 12, h: 36, color: '#A0523D' },                           // the chimney breast (Nana clings here)
      floorboards(12, 34, 84, 2),                                                             // the floorboards
    ],
  },
};
