// [polish] look overlay: zones 4-6 (pantry, laundry, living room). Tile units, like the room grids.
const shelf = (x, y, w, h = 1, color = '#A8794C') => ({ obj: 'wood', x, y, w, h, color, grain: 'h' });
export default {
  // ---- zone 4: the Pantry ----
  'pan-door': {
    paint: [
      shelf(13, 20, 12, 1, '#B08452'),                                              // shelf on top of the upright
      { obj: 'wood', x: 24, y: 21, w: 1, h: 11, color: '#9A6E44', grain: 'v' },     // the shelf upright
      // [issue #72] a base-cupboard door (was a 30 cm "door"): the open rows under it are its toe-kick
      { obj: 'wood', x: 28, y: 17, w: 3, h: 1, color: '#E2D2B4', under: 'cupboard-door' },
      { obj: 'wood', x: 28, y: 18, w: 4, h: 12, color: '#E2D2B4', grain: 'v', doors: 1, pic: 'cupboard-door', picBox: [0, -1, 0, 0] },
    ],
  },
  'pan-high': {
    paint: [
      { obj: 'wood', x: 7, y: 15, w: 2, h: 2, color: '#9A6E44', planks: 14, pic: 'tin-stock', picBox: [0, 0, 0, 0] }, // [issue #72] a stock-cube tin onto the cereal box
      // [issue #72] the cube of loose cereal: a small cereal box torn open, O's spilling (broken tiles show as holes)
      { obj: 'cardboard', x: 2, y: 12, w: 5, h: 5, color: '#D99A3E', pic: 'cereal-box-torn', picBox: [0, 0, 0, 0], picCut: true },
      { obj: 'glass', x: 26, y: 13, w: 5, h: 4, color: '#D99A3E' },                 // jars of preserves
    ],
  },
  'pan-floor': {
    paint: [
      { obj: 'cardboard', x: 49, y: 4, w: 14, h: 6, color: '#D99A3E', label: true, flaps: true }, // the cracker box (tunnel roof)
      { obj: 'cardboard', x: 49, y: 10, w: 8, h: 1, color: '#C98A34', tape: false },              // its bottom edge
      { obj: 'fabric', x: 30, y: 9, w: 6, h: 3, color: '#C9A57A', stitch: true },   // rice sack
      { obj: 'fabric', x: 44, y: 10, w: 5, h: 2, color: '#BC9868', stitch: true },  // rice sack
      { obj: 'fabric', x: 36, y: 11, w: 1, h: 1, color: '#C9A57A', stitch: true, pic: 'chickpea', picBox: [0, 0, 0, 0] }, // [issue #72] a dried chickpea (was a one-tile "grain bag")
      shelf(6, 0, 58, 4, '#8E6440'),                                                // the shelf board overhead
      shelf(15, 12, 48, 1, '#A8794C'),                                              // the low shelf over the sneak
      // [issue #72] tins for the toy-sized crates: steps up on the left
      { obj: 'wood', x: 6, y: 12, w: 4, h: 4, color: '#B58A58', planks: 16, pic: 'tin-tomatoes', picBox: [0, 0, 0, 0] },
      { obj: 'wood', x: 10, y: 14, w: 4, h: 2, color: '#9C7046', planks: 16, pic: 'tin-tuna', picBox: [0, 0, 0, 0] },
      { obj: 'wood', x: 4, y: 14, w: 2, h: 2, color: '#9C7046', planks: 16, pic: 'tin-stock', picBox: [0, 0, 0, 0] }, // a step back up from the jar wall
    ],
  },
  'pan-shelves': {
    paint: [
      shelf(21, 4, 25, 1, '#A8794C'),                                               // shelf D, the high shelf
      { obj: 'wood', x: 21, y: 13, w: 1, h: 3, color: '#8E6440', grain: 'v' },      // the upright (wood below the jar glass)
      shelf(44, 11, 7, 1, '#A8794C'),                                               // the jam-jar alcove floor
      { obj: 'wood', x: 51, y: 11, w: 12, h: 4, color: '#9A6E44', drawers: 2 },     // a shelf block under the alcove
      shelf(1, 16, 21, 1, '#B08452'),                                               // shelf C, the lair shelf
      { obj: 'wood', x: 0, y: 17, w: 22, h: 9, color: '#86603E', doors: 3 },        // the cupboard under it
      shelf(25, 15, 38, 1, '#B08452'),                                              // shelf B
      { obj: 'wood', x: 25, y: 16, w: 38, h: 12, color: '#7E5A3A', doors: 4 },      // the cupboards under shelf B
      shelf(6, 28, 57, 1, '#A8794C'),                                               // shelf A
      { obj: 'wood', x: 6, y: 29, w: 57, h: 7, color: '#8E6440', drawers: 2 },      // the drawers under shelf A
    ],
  },
  'pan-jars': {
    // [issue #70 review] the jars stand on low chrome wire stands, one row up off the floor: the crawl is under them
    back: [{ stand: [4, 8, 34, 35] }, { stand: [14, 19, 34, 35] }, { stand: [40, 52, 34, 35] }],
    paint: [
      shelf(0, 0, 64, 7, '#8E6440'),                                                // the deep shelf board overhead
      // [issue #70] real jars with lids and what's in them, each its block (their own proportions), standing on low wire
      // stands (look.back): the crawl row under them is under a stand
      { obj: 'glass', x: 4, y: 29, w: 4, h: 5, color: '#C9D6C8', pic: 'jar-lentils', picBox: [0, 0, 0, 0] },   // a jar of red lentils (Hump's ledge)
      { obj: 'glass', x: 14, y: 28, w: 5, h: 6, color: '#E0A43E', pic: 'jar-rice', picBox: [0, 0, 0, 0] },     // a clip-top jar of rice
      { obj: 'glass', x: 46, y: 19, w: 6, h: 15, color: '#D9C49A', pic: 'jar-spaghetti', picBox: [0, 0, 0, 0] }, // the tall spaghetti jar
      { obj: 'glass', x: 40, y: 27, w: 6, h: 7, color: '#C9B6D0', pic: 'jar-flour', picBox: [0, 0, 0, 0] },    // a jar of flour
      { obj: 'fabric', x: 54, y: 32, w: 6, h: 2, color: '#E6DCC6', stitch: true },  // flour sacks
    ],
  },
  'pan-lair': {
    gatePics: { 'lashes-stairs': 'tea-caddy' }, // [issue #70] the "jar of pickles" door on the top shelf: a tin tea caddy
    paint: [
      shelf(1, 5, 58, 1, '#A8794C'),                                                // the top shelf
      shelf(1, 11, 55, 1, '#B08452'),                                               // the middle shelf
      { obj: 'wood', x: 56, y: 12, w: 4, h: 4, color: '#9C7046', planks: 16, pic: 'tin-beans', picBox: [0, 0, 0, 0] }, // [issue #72] tins up from the floor (were crates)
      { obj: 'wood', x: 60, y: 14, w: 3, h: 2, color: '#B58A58', planks: 16, pic: 'tin-tuna', picBox: [0, 0, 0, 0] },
    ],
  },

  // ---- zone 5: the Laundry ----
  'laun-stairs': {
    // [issue #80] pictures only (no grid change): the stair head is the bottom step of the stair down from the Kitchen's
    // hatch (pine boards under a nosing; the step above it is the Kitchen floor itself, so no flight is drawn behind:
    // laun-flight-back's 3-cm steps would sit on a 27-cm step); laundry things lined up against it, each 5 cm taller
    // (a pot of pegs, fabric softener, bleach, spray starch); the hatch's knotted pull-rope hangs where the one-way
    // rungs are, a knot on each; the stair's newel post stands on the step's open end
    bare: [{ x: 18, y: 0, w: 2, h: 1 }, { x: 18, y: 2, w: 2, h: 1 }, { x: 18, y: 4, w: 2, h: 1 }, { x: 18, y: 6, w: 2, h: 1 }],
    back: [
      { pic: 'knotted-rope', x: 18, y: 0, w: 2, h: 7.5 },                                     // the hatch's pull-rope
      // the stair's newel post on its bottom step, at the open end under the hatch (newel-post: 3 x 21.8 T, its base
      // the bottom fifth; the shaft runs up out of the room's top, the post is 115 cm), so the step reads as a stair's
      { pic: 'newel-post', x: 21, y: 2.65, w: 3, h: 4.35, src: [0, 0.8, 1, 1] },
      { pic: 'newel-post', x: 21, y: 0, w: 3, h: 2.65, src: [0, 0.678, 1, 0.8] },
    ],
    paint: [
      { obj: 'metal', x: 1, y: 10, w: 2, h: 8, color: '#CFCAC0', axis: 'v', bands: 60 },     // the sink room's waste pipe beside the shaft
      { obj: 'cardboard', x: 13, y: 14, w: 2, h: 4, color: '#C46A44', pic: 'peg-pot', picW: 1.25 }, // a pot of pegs
      { obj: 'porcelain', x: 15, y: 12, w: 2, h: 6, color: '#B9C2E0', pic: 'softener-bottle', picBox: [0, 0, 0, 0] }, // fabric softener
      { obj: 'porcelain', x: 17, y: 10, w: 2, h: 8, color: '#E8EAE4', pic: 'bleach-bottle', picBox: [0, 0, 0, 0] },  // bleach
      { obj: 'metal', x: 19, y: 8, w: 2, h: 10, color: '#C8C6DA', axis: 'v', pic: 'starch-can', picBox: [0, 0, 0, 0] }, // a can of spray starch
      { obj: 'wood', x: 21, y: 7, w: 32, h: 11, color: '#8C6A4E', grain: 'h', planks: 40, pic: 'landing-face', picBox: [0, 0, 0, 0] }, // the stair's bottom landing
      { obj: 'stone', x: 63, y: 0, w: 1, h: 16, color: '#B7A6D3' },                 // the painted wall by the lair door
    ],
  },
  'laun-sink': {
    back: [{ pic: 'crate-low', x: 12, y: 13, w: 9, h: 3 }], // [issue #77] the low crate under the washing-up bowl
    gatePics: { 'laun-thermo-door': '@flap' }, // [issue #70] the pet flap's hinged flap (mech-draw.js drawGatePic)
    paint: [
      // [issue #77] a plastic washing-up bowl on a low upturned crate (was a toy-sized utility sink), shoe-polish tins,
      // a pot of clothes pegs and a stack of two tins (were 5-cm buckets and boxes)
      { obj: 'porcelain', x: 12, y: 10, w: 9, h: 3, pic: 'wash-bowl', picBox: [0, 0, 0, 0] },
      { obj: 'cardboard', x: 21, y: 12, w: 3, h: 4, color: '#C46A44', pic: 'peg-pot', picBox: [0, 0, 0, 0] },
      { obj: 'metal', x: 24, y: 14, w: 3, h: 2, color: '#7A3438', axis: 'v', bands: 34, pic: 'polish-tin-b', picBox: [0, 0, 0, 0] },
      { obj: 'metal', x: 5, y: 14, w: 3, h: 2, color: '#2E2C30', axis: 'v', bands: 34, pic: 'polish-tin', picBox: [0, 0, 0, 0] },
      { obj: 'wood', x: 8, y: 12, w: 3, h: 4, color: '#2E2C30', planks: 16, pic: 'polish-tin-stack', picBox: [0, 0, 0, 0] },
      { obj: 'metal', x: 11, y: 14, w: 2, h: 2, color: '#2E2C30', axis: 'v', bands: 34, pic: 'polish-tin-small', picBox: [0, 0, 0, 0] },
      // [issue #70] a child's wooden step stool (was a box on two legs): the picture is the box and its legs, open between
      { obj: 'appliance', x: 46, y: 7, w: 5, h: 6, color: '#C9C3CC', panel: false, seams: 2, pic: 'step-stool', picBox: [0, 0, 0, 3] },
      { obj: 'metal', x: 46, y: 13, w: 5, h: 3, color: '#6F7487', axis: 'v', under: 'step-stool' }, // its legs
      // [issue #70] the thermostat cubby: a board with a pet flap (the flap is the gate: gatePics)
      { obj: 'wood', x: 35, y: 12, w: 4, h: 1, color: '#9A8FB0', pic: 'pet-flap', picBox: [0, 0, 0, 3] },
      { obj: 'wood', x: 38, y: 13, w: 1, h: 3, color: '#9A8FB0', under: 'pet-flap' }, // the board's right post
      { obj: 'appliance', x: 39, y: 14, w: 2, h: 2, color: '#7FA6C8', panel: false }, // a detergent jug beside it
    ],
  },
  'laun-dryer': {
    paint: [
      { obj: 'appliance', x: 30, y: 9, w: 21, h: 24, color: '#D9D3E6', dials: 3, ring: [40.5, 26, 7.6], inside: 'drum', holes: [[33, 21, 15, 10], [30, 26, 3, 5]] },
      { obj: 'cardboard', x: 22, y: 32, w: 3, h: 2, color: '#C8A06A' },
      { obj: 'cardboard', x: 25, y: 30, w: 3, h: 4, color: '#B98C5A' },
      { obj: 'wood', x: 1, y: 12, w: 13, h: 1 },
      { obj: 'wood', x: 52, y: 5, w: 6, h: 1 },
    ],
  },
  'laun-basket': {
    paint: [
      // [issue #77] a wicker laundry basket with a smooth plastic rim and liner (its slick walls: nothing to cling to),
      // the clothes in it to row 26 and a folded shirt heaped on them (was a striped box). The picture runs up to the
      // rim at row 22 (its walls, cols 8 and 24, rows 22-33): the liner's back behind the clothes you walk on
      { obj: 'fabric', x: 20, y: 24, w: 4, h: 2, color: '#A9C8E0', under: 'wicker-basket' }, // the folded shirt (clothes-heap, in the basket's picture)
      { obj: 'fabric', x: 9, y: 26, w: 15, h: 8, color: '#C9A46A', pic: 'wicker-basket', picBox: [-1, -4, 1, 0] },
      { obj: 'porcelain', x: 8, y: 22, w: 1, h: 12, color: '#EDE3CF', under: 'wicker-basket' }, // its walls (in the picture)
      { obj: 'porcelain', x: 24, y: 22, w: 1, h: 12, color: '#EDE3CF', under: 'wicker-basket' },
      { obj: 'fabric', x: 27, y: 31, w: 4, h: 3, color: '#B7A6D3', pattern: 'dots', accent: '#F4EBDD' }, // a sock pile
      { obj: 'wood', x: 1, y: 26, w: 2, h: 6, color: '#D8D0DC' },                   // the baseboard
    ],
  },
  'laun-washer': {
    terrainKinds: { C: 'rubble' }, // [issue #68] the plaster rubble over the basement stairs: its own chunks and dust (was cereal)
    // [issue #70] the water stands in a washing-up tub: its back behind the water, its front (a see-through wall, the
    // rim solid) over the water and the cricket; the tub runs on past the room's edge, where the water goes
    decor: [
      { prop: 'wash-tub-back', x: 56.6, y: 15, h: 4.3, layer: 'back' },
      { prop: 'wash-tub-front', x: 56.6, y: 15, h: 4.3, layer: 'front' },
    ],
    paint: [
      { obj: 'fabric', x: 14, y: 13, w: 5, h: 3, color: '#9A9AB8', pic: 'sock-ball', picBox: [0, 0, 0, 0] }, // [issue #77] a balled pair of socks (was a 13-cm basket)
      { obj: 'cardboard', x: 30, y: 13, w: 3, h: 3, color: '#C49A66', tape: true }, // a box
      { obj: 'fabric', x: 19, y: 15, w: 1, h: 1, color: '#A8A6AE', pattern: 'fluff', pic: 'lint-ball', picBox: [0, 0, 0, 0] }, // [issue #77] lint balls (were one-tile socks)
      { obj: 'fabric', x: 33, y: 15, w: 1, h: 1, color: '#A8A6AE', pattern: 'fluff', pic: 'lint-ball', picBox: [0, 0, 0, 0] },
    ],
  },
  'laun-shelf': {
    paint: [
      shelf(1, 3, 11, 1, '#A2805E'),                                                // the top shelf
      shelf(1, 11, 3, 1, '#A2805E'),                                                // the short shelf over the doorway (issue #19)
      { obj: 'wood', x: 1, y: 1, w: 1, h: 10, color: '#D8D0DC', grain: 'v' },       // painted shelf uprights (the left one ends on the doorway's shelf: issue #19)
      { obj: 'wood', x: 30, y: 1, w: 1, h: 12, color: '#D8D0DC', grain: 'v' },
      { obj: 'appliance', x: 6, y: 12, w: 5, h: 4, color: '#7FA6C8', panel: false }, // detergent jugs (plastic)
      { obj: 'appliance', x: 4, y: 14, w: 2, h: 2, color: '#E8C24A', panel: false }, // small bottles: steps up to the jugs (issue #19)
      { obj: 'appliance', x: 11, y: 14, w: 2, h: 2, color: '#E8B4A8', panel: false },
      shelf(26, 13, 5, 1, '#A2805E'),                                               // the cubby's shelf
    ],
  },
  'laun-lair': {
    paint: [
      { obj: 'metal', x: 1, y: 2, w: 94, h: 2, color: '#A3A9B8', axis: 'h', bands: 160, rivets: true }, // the dryer exhaust duct
      { obj: 'wood', x: 1, y: 10, w: 6, h: 6, color: '#8C6A4E', planks: 20 },       // the landing by the door
      { obj: 'wood', x: 89, y: 13, w: 6, h: 1, color: '#A2805E' },                  // Beep's wall plate
      { obj: 'wood', x: 1, y: 16, w: 94, h: 2, color: '#86684E', grain: 'h' },      // the joists
    ],
  },

  // ---- zone 6: the Living room ----
  'liv-armchair': {
    // [issue #78] a real armchair front-on (15..47, 13..52), drawn behind: its arms, seat and back are the solids and
    // one-ways on top (left unpainted: the picture is them): the back's top rail row 14, the back cushions row 24, the
    // arm tops row 26, the seat row 34, the arms' outer sides on cols 15 and 46, the legs under it to the floor. The
    // knitted throw's folds (the one-ways at rows 16-22) are drawn in the picture, rolls of the throw itself. A glazed
    // plant pot by the door (the Band wall), its fig behind it; a lamp table, its books and a picture ledge to the right.
    // [issue #73] the magazine rack's slats are the one-way rows by the right arm
    back: [
      { pic: 'pot-plant', x: 1, y: 14, w: 14, h: 29 },
      { pic: 'armchair-front', x: 15, y: 13, w: 32, h: 39 },
      { pic: 'side-table', x: 50, y: 30, w: 10, h: 22 },
      { pic: 'magazine-rack', x: 45.5, y: 43, w: 5, h: 9 },
    ],
    bare: [
      { x: 17, y: 14, w: 28, h: 1 }, { x: 21, y: 24, w: 20, h: 1 },                    // the back's rail and cushions
      ...[[23, 22], [29, 20], [23, 18], [29, 16]].map(([x, y]) => ({ x, y, w: 5, h: 1 })), // the throw's folds
      ...[46, 48, 50].map((y) => ({ x: 47, y, w: 3, h: 1 })),                          // the rack's slats
    ],
    paint: [
      { obj: 'fabric', x: 1, y: 50, w: 2, h: 2, color: '#E8964A', pattern: 'knit', pic: 'yarn-ball', picBox: [0, 0, 0, 0] }, // [issue #73] a ball of wool, needles stuck in (was a 5 cm "footstool")
      { obj: 'porcelain', x: 3, y: 43, w: 9, h: 9, color: '#2E7A6E', pic: 'glazed-pot', picBox: [0, 0, 0, 0] }, // the glazed pot
      // [issue #63] the bouncy cushion, exactly over its spring (cols 24-39, row 34): drawn by the chair's picture
      { obj: 'fabric', x: 24, y: 34, w: 16, h: 1, color: '#D48A8A', pattern: 'stripe', accent: '#F2D2B8', seat: true, radius: 18, under: 'armchair-front' },
      { obj: 'fabric', x: 15, y: 26, w: 6, h: 21, color: '#C87A78', pattern: 'plain', under: 'armchair-front' }, // the left arm
      { obj: 'fabric', x: 41, y: 26, w: 6, h: 21, color: '#C87A78', pattern: 'plain', under: 'armchair-front' }, // the right arm
      { obj: 'fabric', x: 21, y: 34, w: 20, h: 13, color: '#C87A78', pattern: 'plain', under: 'armchair-front' }, // the seat
      { obj: 'wood', x: 50, y: 30, w: 10, h: 1, color: '#C98E6A', under: 'side-table' },  // the lamp table's top
      { obj: 'wood', x: 50, y: 31, w: 1, h: 17, color: '#C98E6A', grain: 'v', under: 'side-table' }, // its end (the leg)
      // a stack of books on the table, level with the arm (two pairs; each picture's two ends: the books, shorter)
      { obj: 'paper', x: 50, y: 26, w: 4, h: 2, books: 'stack', spines: ['#8C8F55', '#E8964A'], pic: 'book-pair', picBox: [0, 0, 0, 0], picSlices: [[0.8, 1, 0, 0.5], [0, 0.2, 0.5, 1]] },
      { obj: 'paper', x: 50, y: 28, w: 4, h: 2, books: 'stack', spines: ['#6E4A5E', '#8C8F55'], pic: 'book-pair', picBox: [0, 0, 0, 0], picSlices: [[0, 0.2, 0, 0.5], [0.8, 1, 0.5, 1]] },
      { obj: 'wood', x: 48, y: 17, w: 10, h: 1, color: '#EDE3D2', pic: 'wall-shelf', picBox: [0, 0, 0, 2.27] }, // a picture ledge on iron brackets
      { obj: 'wood', x: 0, y: 8, w: 7, h: 1, color: '#7A5A4A' },                    // the curtain pelmet
      { obj: 'stone', x: 0, y: 0, w: 1, h: 48, color: '#C99A9A' },                  // the papered wall by the stairs
    ],
  },
  'liv-rug': {
    bare: [{ x: 26, y: 10, w: 11, h: 1 }], // [issue #73] the coffee-table plank is the dog-bowl stand's top (its picture, back)
    paint: [
      { obj: 'wood', x: 4, y: 1, w: 1, h: 13, color: '#8A5E44', grain: 'v' },       // the side table's legs
      { obj: 'wood', x: 8, y: 1, w: 1, h: 13, color: '#8A5E44', grain: 'v' },
      { obj: 'cardboard', x: 20, y: 1, w: 5, h: 9, color: '#C49A66', tape: false }, // the cracker chute (a cardboard tube)
    ],
    back: [ // [issue #67] the side table's legs carry on down to the floor behind the cricket's path under the table
      { obj: 'wood', x: 4, y: 14, w: 1, h: 2, color: '#8A5E44', grain: 'v', join: 'top' },
      { obj: 'wood', x: 8, y: 14, w: 1, h: 2, color: '#8A5E44', grain: 'v', join: 'top' },
      // [issue #73] a raised dog-bowl stand (was a coffee table 15 cm off the rug): open under it for the vacuum
      { pic: 'dog-bowl-stand', x: 26, y: 10, w: 11, h: 6 },
    ],
  },
  'liv-basket': {
    paint: [
      { obj: 'wood', x: 9, y: 14, w: 10, h: 1, color: '#C9A46A' },                  // the sewing basket's rim
      { obj: 'fabric', x: 19, y: 18, w: 2, h: 2, color: '#D48A8A', pattern: 'knit', accent: '#F2D2B8' }, // a ball of yarn
      { obj: 'cardboard', x: 20, y: 21, w: 5, h: 14, color: '#C49A66', tape: false }, // the cracker chute (a cardboard tube)
      shelf(8, 20, 13, 1, '#8A5E44'), shelf(24, 20, 7, 1, '#8A5E44'),               // the table top
      { obj: 'fabric', x: 9, y: 21, w: 11, h: 14, color: '#8C8F55', pattern: 'knit', accent: '#E8964A' }, // shelves of yarn
      { obj: 'fabric', x: 25, y: 21, w: 6, h: 14, color: '#D48A8A', pattern: 'knit', accent: '#F2D2B8' },
      { obj: 'wood', x: 4, y: 12, w: 1, h: 23, color: '#7A5240', grain: 'v' },      // the table legs
      { obj: 'wood', x: 8, y: 15, w: 1, h: 20, color: '#7A5240', grain: 'v' },
      shelf(21, 16, 10, 1, '#9A6A4C'),                                              // the shelf to the piano
      { obj: 'stone', x: 1, y: 5, w: 1, h: 11, color: '#C99A9A' },                  // the papered wall
    ],
  },
  'liv-piano': {
    // [issue #73] the kid's toy piano and its stool (a toy piano really is this size), painted behind the girders it
    // was: its lid, top board and side are those solids (drawn by the picture, lightly hazed so the cabinet doesn't
    // read as a wall); the cricket moves in front of it in the open rows; the key pads are its jutting key bed
    back: [{ pic: 'toy-piano', x: 12, y: 4, w: 39, h: 30, haze: 0.15 }],
    paint: [
      { obj: 'paper', x: 55, y: 29, w: 2, h: 5, books: 'stack', spines: ['#6E4A5E', '#8C8F55', '#E8964A', '#D48A8A'] }, // music books
      { obj: 'paper', x: 57, y: 30, w: 2, h: 4, books: 'stack', spines: ['#8C8F55', '#D48A8A', '#6E4A5E'] },            // [cracks] shorter piles
      { obj: 'paper', x: 59, y: 32, w: 2, h: 2, books: 'stack', spines: ['#E8964A', '#6E4A5E'] },
      { obj: 'wood', x: 6, y: 28, w: 6, h: 6, color: '#4E3438', drawers: 1, pic: 'piano-stool', picBox: [0, 0, 0, 0] }, // the toy piano's stool
      // the cubby beside the keys: a small photo frame on the piano front (its middle clear: the crumbs show in it); its
      // left side is the lid gate (drawn as a gate while shut, left out of the picture once open: picGap)
      { obj: 'wood', x: 24, y: 20, w: 5, h: 5, color: '#5A3C40', pic: 'photo-frame', picBox: [0, 0, 0, 0], picGap: [24, 21, 1, 3], picHole: [25, 21, 3, 3] },
      { obj: 'wood', x: 23, y: 4, w: 13, h: 4, color: '#4E3438', grain: 'h', under: 'toy-piano' },      // the open top (lid and props)
      { obj: 'wood', x: 19, y: 8, w: 32, h: 1, color: '#4E3438', grain: 'h', under: 'toy-piano' },      // the piano top
      { obj: 'wood', x: 50, y: 9, w: 1, h: 21, color: '#4E3438', grain: 'v', under: 'toy-piano' },      // the piano's side
      shelf(1, 16, 9, 1, '#8A5E44'),                                                // the ledge from the basket
    ],
  },
  'liv-lamp': {
    // [issue #73] a table lamp (55 cm, a pleated drum shade) standing on two big art books: the shade's top rim and the
    // pole are the solids, its tripod foot stands on the books (the cricket passes between the legs)
    back: [{ pic: 'table-lamp', x: 8, y: 10, w: 12, h: 22 }],
    paint: [
      { obj: 'fabric', x: 8, y: 10, w: 12, h: 1, color: '#E8C48A', pattern: 'plain', under: 'table-lamp' }, // the lampshade
      { obj: 'metal', x: 13, y: 11, w: 2, h: 18, color: '#B08A4E', axis: 'v', under: 'table-lamp' },     // the pole (brass)
      { obj: 'metal', x: 9, y: 32, w: 10, h: 2, color: '#9A7A48', axis: 'h', pic: 'book-pair', picBox: [0, 0, 0, 0] }, // two hardbacks lying flat (was a brass "base")
      { obj: 'brick', x: 24, y: 32, w: 8, h: 2, color: '#A85A44' },                 // the hearth step up to the mantel
    ],
  },
  'liv-hearth': {
    // [issue #78 / #65] a small cast-iron fireplace at true size, drawn on the wall behind the play: the arched insert in
    // a tiled surround (6..26, 4..34: an open round arch, its crown on row 8) over the firebox (the soot-dark throat and
    // fire basket, cols 10..22), the chimney breast above it cut open over the throat (cols 10-21, down to the crown) (the climb stays in view), the
    // mantel's underside and corbels overhead; the brick columns' rows 12-29 are the insert's iron cheeks. Beside it, a
    // stack of logs in the alcove: the top log is the shelf from the lamp, the ledges are log ends sticking out
    back: [
      { pic: 'firebox-back', x: 10, y: 0, w: 12, h: 34 },
      { pic: 'fireplace-surround', x: 6, y: 4, w: 20, h: 30 },
      { pic: 'breast-cut', x: 10, y: 0, w: 12, h: 8, src: [0.125, 0, 0.875, 8 / 12] }, // the cut's brick and flue only, down to the arch's crown
      { pic: 'mantel-underside', x: 4, y: 0, w: 24, h: 3 },
      { pic: 'log-stack', x: 0, y: 15, w: 9, h: 19 },
      ...[[6, 16], [2, 17], [5, 19], [2, 21], [5, 23], [2, 25], [5, 27], [2, 29], [5, 31]].map(([x, y], i) => ({ pic: i % 2 ? 'log-end' : 'log-end-b', x, y: y - 0.1, w: 3, h: 1.2 })),
    ],
    bare: [{ x: 6, y: 16, w: 3, h: 1 }, ...[17, 19, 21, 23, 25, 27, 29, 31].map((y) => ({ x: y % 4 === 1 ? 2 : 5, y, w: 3, h: 1 }))], // the log ends
    paint: [
      { obj: 'wood', x: 0, y: 14, w: 8, h: 1, color: '#A0703E', grain: 'h', pic: 'log-top', picBox: [0, 0, 0, 0.4] }, // the top log ([cracks] 8 wide)
      { obj: 'metal', x: 10, y: 12, w: 2, h: 18, color: '#33302E', axis: 'v', pic: 'iron-cheek', picBox: [0, 0, 0, 0] }, // the insert's iron cheeks
      { obj: 'metal', x: 20, y: 12, w: 2, h: 18, color: '#33302E', axis: 'v', pic: 'iron-cheek', picBox: [0, 0, 0, 0], picFlip: true },
      { obj: 'brick', x: 10, y: 0, w: 12, h: 30, color: '#9C4F3B' },                // the throat's walls in the cut, the smoke shelf, the firebrick lips
      { obj: 'stone', x: 22, y: 32, w: 4, h: 2, color: '#B8AE9E' },                 // the hearth kerb
    ],
  },
  'liv-lair': {
    // [issue #78] Gargy's "sofa" is a big bolster dog bed (105 cm): the bolster back painted behind, its top the high bar
    // (row 7), its padded front joining the bar to the cushion, the ends rolled round to the front (the arms). The
    // couch potato has taken the dog's bed
    back: [{ pic: 'bolster-bed', x: 10, y: 7, w: 42, h: 9 }],
    paint: [
      { obj: 'cardboard', x: 6, y: 15, w: 3, h: 1, color: '#B0413E', label: true, tape: false, pic: 'card-box', picH: 1.1, picW: 1.05 }, // [issue #64] a box of playing cards lying flat (was a pouf)
      { obj: 'fabric', x: 10, y: 13, w: 4, h: 3, color: '#7E8150', under: 'bolster-bed' }, // the bolster's left end
      { obj: 'fabric', x: 48, y: 13, w: 4, h: 3, color: '#7E8150', under: 'bolster-bed' }, // the right end
      { obj: 'wood', x: 52, y: 15, w: 1, h: 1, color: '#9C7046', pic: 'toffee', picBox: [-0.25, 0.25, 0.25, 0] }, // [issue #73] a wrapped toffee, the couch potato's snack (was a cube "coaster")
      // [issue #63] three cushion puffs, each over its spring and the bed's base below it (their own springs): drawn by the
      // bed's picture (its puffs' tops on row 14); the seat painters stay as the stand-ins and for decor-check (the
      // dents are mech-draw's)
      ...[15, 26, 37].map((x) => ({ obj: 'fabric', x, y: 14, w: 10, h: 2, color: '#A3A66B', pattern: 'quilt', accent: '#D48A8A', seat: true, radius: 20, under: 'bolster-bed' })),
      { obj: 'fabric', x: 14, y: 15, w: 34, h: 1, color: '#8C8F55', pattern: 'plain', under: 'bolster-bed' }, // the bed's base
      { obj: 'fabric', x: 14, y: 7, w: 34, h: 1, color: '#8C8F55', under: 'bolster-bed' }, // the bolster's top
    ],
  },
};
