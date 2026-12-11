// [polish] look overlay: the Hall, the stairwell, the chimney, zone 10 (the Attic). Tile units, like the room grids.
// [issue #80] the main stair's boards (objpaint.js `stair`): face 1 = the nosing / the runner on the right, -1 left;
// far: flight A, behind (darker); rod: a brass stair rod at the tread's back
const stairTread = (x, y, w, face, far = false, h = 1, rod = true) => ({ obj: 'stair', part: 'tread', x, y, w, h, face, rod,
  color: far ? '#6A4630' : '#7A4E32', runner: far ? '#8A3E36' : '#A2402F', tone: far ? 0.22 : 0.12 });
const stairRiser = (x, y, h, face, far = false) => ({ obj: 'stair', part: 'riser', x, y, w: 1, h, face,
  color: far ? '#6A4630' : '#7A4E32', runner: far ? '#8A3E36' : '#A2402F', tone: far ? 0.22 : 0.12 });
// the newel post (newel-post: 3 x 21.8 T, its cap the top fifth, the base the bottom fifth) standing at x on floor row
// y, its shaft repeated up out of the room's top (the cap is above the frame: the post is 115 cm)
const newel = (x, y) => {
  const H = 3 * 1980 / 273, base = { pic: 'newel-post', x, y: y - 0.2 * H, w: 3, h: 0.2 * H, src: [0, 0.8, 1, 1] };
  const out = [base]; const sh = 0.55 * H; // a shaft piece: src rows 0.25-0.8
  for (let top = y - 0.2 * H - sh; top + sh > -1; top -= sh) {
    const t = Math.max(top, -1);
    out.push({ pic: 'newel-post', x, y: t, w: 3, h: top + sh - t, src: [0, 0.8 - 0.55 * (top + sh - t) / sh, 1, 0.8] });
  }
  return out;
};
const floorboards = (x, y, w, h, color = '#8E6A4E') => ({ obj: 'wood', x, y, w, h, color, grain: 'h', planks: 40 });
// the chimney shaft: sooty brick lips (cols 12-19) first, then the brick of the flue walls
const flue = (h) => [
  { obj: 'brick', x: 12, y: 0, w: 8, h, color: '#7A4A3A' },                                  // the soot-darkened lips
  { obj: 'brick', x: 0, y: 0, w: 32, h, color: '#9C4F3B' },                                  // the flue walls
];
// [issue #80] a repeatable vertical strip picture (21 rows a repeat: the Hall's door edge and coat-stand pole) from row y0
// to y1 at column x, w wide, starting g0 rows into the repeat; the pictures' clear border and drawn ends are left out of each
// piece so the repeats meet without a seam (the ink outline and soft ends: 20 px of 1264)
const hallStrip = (pic, x, w, y0, y1, g0, P = 21, e = 20 / 1264) => {
  const out = [];
  for (let y = y0; y < y1;) {
    const ph = (g0 + y - y0) % P, h = Math.min(y1 - y, P - ph);
    out.push({ pic, x, y, w, h, src: [0, e + (1 - 2 * e) * ph / P, 1, e + (1 - 2 * e) * (ph + h) / P] });
    y += h;
  }
  return out;
};
export default {
  // ---- the Hall ([issue #80] its own paintings, bg/hall: the attic hatch and frames up high, the runner below) ----
  // The bedroom door is the cut end wall, side-on (cols 0-6), drawn by one repeatable door-edge strip running on from
  // hall-top into hall-floor (global row g = hall-top row, or 18 + hall-floor row; hallStrip), a lamp-lit crack down its
  // latch edge; the coat stand's pole (cols 10-11) runs on down behind the dehumidifier.
  'hall-top': {
    bg: { folder: 'hall', v: 'b', x: 0.5, y: 0.2 },
    back: [
      { pic: 'coats-hanging', x: 3, y: 0, w: 16, h: 14, src: [0, 0.5, 1, 1] },                   // (its lower half: the room's top cuts it) coats, a scarf and a hat over the stand's top
      ...hallStrip('coat-stand-pole', 10, 2, 14, 18, 14),
      ...hallStrip('door-edge', 0, 7, 0, 10, 0), ...hallStrip('door-edge', 0, 7, 14, 18, 14),     // the door above and below the gap
      // the gap where the door stands ajar: the bedroom lamp's light spilling round its edge, soft at the ends
      { pic: 'door-crack-light', x: -1, y: 9.3, w: 8.5, h: 5.4 },
      { pic: 'door-crack-light', x: 5.5, y: 0, w: 2, h: 18 },                                   // the bedroom lamp's light down the latch edge
      // the loft hatch: shut (the frame and its flush panel) until the attic latch is pounded from above, then hanging open
      { pic: 'loft-hatch', x: 26, y: 0, w: 26, h: 0.5, src: [0, 0, 1, 0.1], unlessBroken: 'att-hatch' },
      { obj: 'wood', x: 27.4, y: 0.45, w: 23.2, h: 0.8, color: '#D8B07C', grain: 'h', haze: 0, unlessBroken: 'att-hatch' },
      { pic: 'loft-hatch', x: 26, y: 0, w: 26, h: 5, ifBroken: 'att-hatch' },
    ],
    paint: [
      { obj: 'wood', x: 0, y: 0, w: 7, h: 10, color: '#E6DCCB', grain: 'v', under: 'door-edge' },
      // where you arrive: the lever handle and latch plate on the door's edge, the lever's top on row 14 (95 cm up)
      { obj: 'wood', x: 0, y: 14, w: 7, h: 4, color: '#E6DCCB', grain: 'v', pic: 'lever-handle', picBox: [0, -0.25, 0, -1.98] },
      { obj: 'wood', x: 10, y: 10, w: 2, h: 8, color: '#6E4B33', grain: 'v', under: 'coat-stand-pole' }, // the pole's top, up in the coats (their picture draws its collar)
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
      ...hallStrip('coat-stand-pole', 10, 2, 0, 31, 18),                                         // on down behind the dehumidifier
      { pic: 'coat-stand-feet', x: 7, y: 30, w: 8, h: 4 },                                     // its feet on the runner, under the machine
      ...hallStrip('door-edge', 0, 7, 0, 34, 18),
      { pic: 'door-crack-light', x: 5.5, y: 0, w: 2, h: 34 },
      // a slatted pine shoe bench, its slats on rows 17, 23, 29: its legs whole, and between them everything above the
      // bottom shelf's front rail, which is left out (rows 31-32), so the vacuum and its dock asleep under it show whole
      { pic: 'shoe-bench', x: 16, y: 17, w: 2, h: 17, src: [0, 0, 2 / 28, 1] },
      { pic: 'shoe-bench', x: 42, y: 17, w: 2, h: 17, src: [26 / 28, 0, 1, 1] },
      { pic: 'shoe-bench', x: 18, y: 17, w: 24, h: 14.1, src: [2 / 28, 0, 26 / 28, 14.1 / 17] },
      // [issue #92] its two back legs, whole from that shelf down to their feet (only they show where the rail is left out)
      ...[[134, 203], [1482, 1547]].flatMap(([a, b]) => [
        { pic: 'shoe-bench', x: 16 + a / 60.14, y: 31.05, w: (b - a) / 60.14, h: 1.25, src: [a / 1684, 600 / 1024, b / 1684, 675 / 1024] },
        { pic: 'shoe-bench', x: 16 + a / 60.14, y: 32.28, w: (b - a) / 60.14, h: 34 / 60.2, src: [a / 1684, 920 / 1024, b / 1684, 954 / 1024] },
      ]),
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
  // ---- the stairwell ([issue #80] a real dog-leg stair; its own paintings, bg/stairwell far-b: the landing's window and banister) ----
  // Every tread and riser is a `stair` board (objpaint.js): the red runner over the tread's top and down the riser's face,
  // a rounded nosing at the tread's front, a brass rod where the riser above meets it. Flight A (the far flight) is
  // darker; flight B (the near flight) in full colour over its panelled side (under-stair-panelling). The things on
  // the steps are back pictures over hidden one-way rows (`bare`): each top is a ledge.
  'stair-landing': {
    bg: { folder: 'stairwell', v: 'c', x: 0.3, y: 0.2 },
    back: [
      // the newel post at the stair head (115 cm: its cap is out of frame above the room), the gate fixed to it
      ...newel(23, 34),
    ],
    // [review] the bookcase (its shelves the one-way rows, between two uprights) and the stair side's spindles and rails
    racks: [
      { x: 7, y: 12, w: 7, h: 22, color: '#7A5236', slat: '#9C6B45' },
      { x: 24, y: 12, w: 5, h: 22, color: '#8A5E3C', slat: '#A8784E' },
    ],
    paint: [
      { obj: 'glass', x: 22, y: 10, w: 1, h: 24, color: '#E6EEF0', pic: 'pet-gate', picBox: [-1, 0, 1, 0] }, // the 60-cm pet gate, edge-on
      stairTread(20, 34, 8, 1, false, 2, false),                                                // the top step (the runner starts on the landing)
      { obj: 'wood', x: 0, y: 34, w: 28, h: 2, color: '#9A6A44', grain: 'h', planks: 40 },    // the landing floor
      { obj: 'stone', x: 63, y: 0, w: 1, h: 36, color: '#C9B48E' },                           // the far wall (painted plaster)
    ],
  },
  'stair-flight': {
    bg: { folder: 'stairwell', v: 'c', x: 0.5, y: 0.5 },
    // the things on the steps: slippers and a hairbrush (A1), three hardbacks (A2), a plant pot on a paperback (the
    // half-landing), the toy train (B2's, its top two ledges here)
    bare: [
      { x: 28, y: 4, w: 3, h: 1 }, { x: 29, y: 2, w: 3, h: 1 }, { x: 28, y: 0, w: 3, h: 1 },
      { x: 37, y: 12, w: 4, h: 1 }, { x: 38, y: 10, w: 4, h: 1 }, { x: 37, y: 8, w: 4, h: 1 },
      { x: 44, y: 20, w: 3, h: 1 }, { x: 45, y: 18, w: 3, h: 1 }, { x: 44, y: 16, w: 4, h: 1 },
      { x: 32, y: 32, w: 4, h: 1 }, { x: 33, y: 34, w: 3, h: 1 },
    ],
    back: [
      { pic: 'landing-underside', x: 1, y: 7, w: 35, h: 28 },                                  // the space under the landing: its joists, the wall, a picture
      // [review] flight A's string, its foot a diagonal along the pitch, an apron under the half-landing; the half-landing
      // and B1 boxed in below, down to the hall floor (on in stair-foot)
      { pic: 'far-flight-string', x: 0, y: 0, w: 52, h: 26 },
      { pic: 'half-landing-panelling', x: 36, y: 25, w: 16, h: 11, src: [0, 0, 1, 11 / 45] },
      { pic: 'slippers-brush', x: 27, y: 0, w: 6, h: 6 },
      { pic: 'hardback-stack', x: 37, y: 8, w: 5, h: 6 },
      { pic: 'paperback-pair', x: 44, y: 20, w: 3.7, h: 2 }, { pic: 'glazed-pot', x: 44, y: 16, w: 4, h: 4 },
      { pic: 'toy-train-stack', x: 32, y: 32, w: 5, h: 4, src: [0, 0, 1, 4 / 6] },            // (its bottom block in stair-foot)
      // a coat hanger hooked on a spindle of A's balustrade (the spindle runs up out of frame to the handrail)
      { pic: 'spindle', x: 35.7, y: -1, w: 1.6, h: 7, src: [0, 0.18, 1, 0.68], haze: 0.25 },
      { pic: 'coat-hanger', x: 35, y: 2, w: 3, h: 1.85 },
    ],
    paint: [
      // the dressing gown hung over A2's edge: its side is the wall-jump's other wall (the Booties), its hem over B1
      { obj: 'fabric', x: 40, y: 15, w: 1, h: 13, color: '#8FA3C0', pattern: 'plaid', pic: 'dressing-gown', picBox: [-2, -1, 2, 0] },
      stairRiser(27, 0, 6, 1, true),                                                          // the top riser, under the landing's edge
      { obj: 'wood', x: 1, y: 0, w: 26, h: 1, color: '#8C5E3C', grain: 'h' },                 // the underside of the landing floor
      stairTread(28, 6, 9, 1, true), stairRiser(36, 7, 7, 1, true),                           // A1
      stairTread(36, 14, 8, 1, true),                                                         // A2 (its riser to the half-landing is drawn only)
      stairTread(44, 22, 8, -1, false, 1, false), stairRiser(44, 23, 7, -1),                       // the half-landing and flight B's top riser
      stairTread(36, 30, 9, -1), stairRiser(36, 31, 5, -1),                                   // B1
      { obj: 'wood', x: 63, y: 0, w: 1, h: 36, color: '#B08A62', grain: 'v' },                // the banister spindles
      { obj: 'stone', x: 0, y: 0, w: 1, h: 36, color: '#C9B48E' },                            // the stairwell wall (plaster)
    ],
  },
  'stair-foot': {
    bg: { folder: 'stairwell', v: 'c', x: 0.6, y: 0.8 },
    // shoes kicked off at the foot, folded towels, a spindle's collars, a stack of hardbacks, the toy train's tunnel
    bare: [
      { x: 2, y: 32, w: 3, h: 1 }, { x: 2, y: 30, w: 3, h: 1 }, { x: 2, y: 28, w: 3, h: 1 },
      { x: 8, y: 24, w: 4, h: 1 }, { x: 9, y: 22, w: 3, h: 1 }, { x: 8, y: 20, w: 4, h: 1 },
      { x: 18, y: 16, w: 2, h: 1 }, { x: 18, y: 14, w: 2, h: 1 }, { x: 18, y: 12, w: 2, h: 1 },
      { x: 24, y: 8, w: 4, h: 1 }, { x: 23, y: 6, w: 4, h: 1 }, { x: 24, y: 4, w: 4, h: 1 },
      { x: 33, y: 0, w: 3, h: 1 },
    ],
    back: [
      // flight B's closed side: panelling with the under-stair cupboard, its top stepped under each tread, from the
      // bottom step (col 4: [review] its left end cut so its board starts where B5 does) on under B1 and the half-landing
      { pic: 'half-landing-panelling', x: 36, y: 0, w: 16, h: 34, src: [0, 11 / 45, 1, 1] },
      { pic: 'under-stair-panelling', x: 4, y: 2, w: 33, h: 32, src: [4 / 37, 0, 1, 1] },
      ...newel(2.5, 34),                                                                       // the newel at the foot of the stairs
      { pic: 'ankle-boot', x: 2, y: 28, w: 3, h: 6 }, { pic: 'trainer', x: 2, y: 30, w: 3, h: 4 }, { pic: 'slipper', x: 2, y: 32, w: 3, h: 2 },
      { pic: 'towel-pile', x: 8, y: 20, w: 5, h: 6 },
      // a spindle of B's balustrade on B4: its collars on rows 12, 14, 16; [review] it runs on up out of frame to the
      // handrail (its flat cap cut off: it read as a step)
      { pic: 'spindle', x: 18, y: 6, w: 2, h: 12, src: [0, 2 / 14, 1, 1] },
      { pic: 'spindle', x: 18, y: -1, w: 2, h: 7, src: [0, 0.18, 1, 0.68] },
      { pic: 'hardback-stack', x: 23, y: 4, w: 5, h: 6, flip: true },                         // books 4 wide: ledges cols 24-27, 23-26, 24-27
      { pic: 'toy-train-stack', x: 32, y: 0, w: 5, h: 2, src: [0, 4 / 6, 1, 1] },             // the tunnel's bottom block (the train is in stair-flight)
    ],
    paint: [
      stairRiser(36, 0, 2, -1),                                                               // B1's riser (from stair-flight)
      stairTread(28, 2, 8, -1), stairRiser(28, 3, 7, -1),                                     // B2
      stairTread(20, 10, 8, -1), stairRiser(20, 11, 7, -1),                                   // B3
      stairTread(12, 18, 8, -1), stairRiser(12, 19, 7, -1),                                   // B4
      stairTread(4, 26, 8, -1),                                                               // B5 (its riser drawn by the panelling)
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
    // [#81] Nana's ledges (nana.js writes them on her toes, knee, forearm and head while she's still) are her drawing,
    // never planks; the bell's bar is its picture
    bare: [{ x: 12, y: 21, w: 7, h: 12 }, { x: 13, y: 15, w: 4, h: 1 }],
    back: [
      { pic: 'bell-hanger', x: 13, y: 0, w: 4, h: 16.4 },                                      // an iron bar on two chains, its top on row 15
    ],
    paint: [
      { obj: 'brick', x: 0, y: 0, w: 12, h: 36, color: '#A0523D' },                           // the chimney breast (Nana clings here)
      // the tea chests stacked to the roof that close her corner; battens under their ends leave the crawl (rows 30-33)
      { obj: 'wood', x: 38, y: 1, w: 4, h: 29, color: '#B08A5E', grain: 'v', pic: 'tea-chest-stack', picBox: [0, 0, 0, 4] },
      floorboards(12, 34, 84, 2),                                                             // the floorboards
    ],
  },
};
