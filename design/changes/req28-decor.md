# Request 28: decor at house scale (#57, #58, #59)

One plan for three owner issues. Revised after one design review round (design/REVIEW_LOG.md, "Request 28 (#57-#59) design review"). **All three parts are built** (see their "Built" notes in section 5).

- **#57 "The hook here is confusing":** hooks are a mechanic (floss swings), so no hook is ever drawn as decoration. The same goes for any prop the game uses as the picture of a mechanic.
- **#58 "The Hall: a parked vacuum that does nothing, and a tiny dehumidifier making the noise":** you can stand on the parked vacuum's lid, and it is clearly asleep on its dock. The dehumidifier becomes a knee-high machine (18 tiles tall) whose intake grille is the loud zone, with its own hum, and the Earplugs messages name it.
- **#59 "Decorations are sized to the cricket, not to the house":** every decor prop kind (49) is audited against one house scale. Big things become background set pieces, small things stay, and things that don't fit are dropped or replaced by true-scale small things.

**The build comes in three parts, one commit each (section 5):**

| Part | Issue | What | New assets |
|---|---|---|---|
| A | #57 | Hook removal and the "mechanic art is not decoration" drops | none: data only |
| B | #58 | The Hall | dehumidifier painting and hum loop |
| C | #59 | Set pieces, resizing and `decor-check` | 7 paintings |

---

## 0. Facts this plan rests on (checked in the code)

| Fact | Value | Where |
|---|---|---|
| Tile | 40 px; a screen is 32 x 18 tiles (1280 x 720) | data/movement.js `TILE`, `SCREEN_W/H` |
| The cricket | sprite drawn 64 x 40 px (1.6 x 1 tiles); hitbox 30 x 24 px | GAME_DESIGN Art direction; movement.js `hitbox` |
| Jumps | 2.5-4 tiles normally. **Rubber Band super-jump rises 8** | movement.js `MOVES.superJump.rise` |
| Decor entry | `{prop, x, y, h (tiles tall, default 1.5), layer, alpha, flip, rot, light}`. `x` is the centre column and `y` the row it stands in: feet at `(y+1)*40`, width = `h * imgW/imgH` | render.js `drawDecor`, `drawProp` |
| Layers, back to front | far painting (parallax, baked) → **`back` decor** (room space, no parallax) → platform canvases → water, entities, loud-zone arcs → **`mid` decor** → enemies → mech → cricket → **`front` decor** → near silhouettes (parallax 1.25, blurred, 38%) | render.js `draw()` |
| Decor that also draws a mechanic | mech-draw.js `mechArt()`: spring = `cushion`; lift bases = `steam-vent` / `dryer-vent` (updraft) / `mister-nozzle`, plus `steam-puff`; thermostat = `thermostat-lock`; chain switch = `pull-chain`; damper gate = `damper`; floss hooks (grid `H`) = `props/hook.webp` drawn in render.js. Hiding spots use `art`: `bottle-cap` 17, `sock` 9, `cushion` 8, `hoard-coins` 5, `cork` 4, `candy-wrapper` 3, plus `pebble`, `banana-slice`, the rug pieces and `hide-log` (the default) | mech-draw.js, render.js, room entities |
| Loud zones | `{type:'loud', x, y, w, h}`. The renderer draws red arcs from its centre and an 8% red fill; on a daze, game.js:77 toasts the fixed text `'Too loud! Your legs ring. (Cotton Earplugs)'` | game.js, render.js:975 |
| The Earplugs sign | `TEXT.signs.earplugs` is **shared by 3 signs** (hall-floor 18,33; att-entry 46,13; att-insulation 16,33, via make-zone-d.mjs 124/341/450), and the same words are typed into sun-glass's sign (make-zone-08.py:230) | data/text.js:77 |
| Room loops | `loops` / `loopDb` per room, room-wide and constant. The Hall plays `dryer-hum` at 14 dB | audio.js `setLoops` |
| Prop art | sources in `art/props/*.png` are only about 240-560 px (built to WebP at 2x their drawn size by `art/max-size.json`). **Nothing can grow 3x or more without new art** | art/, tools/build-art.py |
| imagegen2 sizes | long edge to short edge at most **3:1**, total 655,360 to 8,294,400 px | generate.cjs `validateSize` |
| Marker avoidance | note markers keep off decor boxes under 4 tiles tall | notes.js `markerObstacles` |
| Floating-prop check (#40) | `node tools/sign-check.mjs --floats`; its `SPOT` list names `hall-floor sprites/enemies/vacuum/0.webp@31,32.75` and `vacuum-dock@34.45,32.75` | tools/sign-check.mjs:218-223 |
| Generators | the Hall comes from `tools/make-zone-d.mjs` (its vacuum y is 32.75, but links.js says 33.17: they have already drifted), Study/Sunroom/Basement from `tools/make-zone-0{7,8,9}.py`, the lair from `make-lair.py`. Edit the generator as well as the data | tools/ |
| Hall planks (one-way, from the grid) | row 3: 14-19; row 8: 21-26; **row 13: 15-18** (the "coat hook"); row 18: 23-28; **row 24: 30-35**; row 32: towel step 16-18, **shoe rack 40-46** | links.js hall-floor |
| Who passes through hall-floor | headless: only `link-hall.json` (1459 frames, on the floor or the shelf, **no frame over cols 27.5-35.5 above row 32**). In the browser: `full-run.json` (enters by the shaft at col 8, walks the floor right to the Bathroom) | traced with tools/sim.mjs |
| Item order | Booties are the Bedroom's item (zone 1, the first); the Rubber Band is the Pantry's (zone 4) | data/house.js |
| The vacuum dock's art | 556 x 512; its tower is the **right** half (opaque x 259-549 in the upper half) and its base plate runs left. The vacuum art faces left, so its rear is its right end: the dock needs **no flip** | art/props/vacuum-dock.png |

### The house scale

**1 tile ≈ 2.5 cm ≈ one cricket height.** That is the owner's own yardstick: a knee-high dehumidifier is "about 20 times a cricket's height". It makes a screen 80 x 45 cm and the Hall 1.6 x 0.9 m. The cricket's sprite is drawn about 1.6x a real house cricket, as game heroes are. Gameplay objects (platforms, the Rug's vacuum, hiding spots, springs) may stay compressed for play. The Rug vacuum, for instance, is 9 tiles (22 cm) against a real 34 cm. **Scenery is drawn at house scale.**

---

## 1. The rules (also in GAME_DESIGN.md Art direction)

1. **House scale (#59).** Scenery is sized to the house: 1 tile ≈ 2.5 cm. What is about a tile in real life stays small: marbles, pins, bottle caps, the cork, pebbles, a grape, coins and buttons. What is big becomes a **set piece**: a sock lies like a fallen sleeping bag (about 10 tiles long), books stand like towers (about 9 tiles), a pillow is a hill (12-15 tiles wide). If it can't sit at real size without crowding the room, it is dropped, and the spot is re-dressed with true-scale small things.
2. **Set pieces** (scenery 2.5 tiles or taller):
   - only on the `back` layer, so the cricket, enemies and platforms are always drawn over them;
   - washed toward the zone's paper colour with the new `haze` (default 0.25; vertical gradients allowed), so they stay lighter than the platforms, which "are always the darkest values";
   - no parallax: they stand on something;
   - stand on a floor, shelf or plank across at least 80% of their width (#40), or hang on a wall from a visible fixing;
   - no solid tile inside the body (beyond the bottom 0.3 tile), and no one-way plank through the body;
   - **no flat top that reads as a ledge.** Tops are rounded, lumpy, peaked or uneven, or they touch the plank above (books filling a shelf gap);
   - never over a doorway, a save crack, a sign's note, a checkpoint flag, an item, or a hiding spot of the same art.

   A piece flagged **`behind: true`** is drawn deliberately behind terrain or behind another prop. It is exempt from the solid, plank, sign and doorway rules and must be signed off by screenshot. Only two pieces have it, both in the Hall: the dehumidifier and the vacuum dock.
3. **Mid-size floor props** (scenery 1.2 to under 2.5 tiles that stands on a floor or shelf with a flat top: the spool, the faucet) look like a step at hop height. They go on the `back` layer with `haze` 0.15, and never within 6 tiles of a standable prop like the Hall's vacuum. Wall- or fixture-mounted props (drawer pulls, spice racks) are exempt. Props that would otherwise be lying, flat-topped blocks stay at 1.2 tiles or under (sponge, soap dish).
4. **Density and coverage:**
   - at most one set piece per 16 x 18-tile area (a half-screen), and one per shelf bay in a bookcase;
   - **every screen that had dressing keeps at least one cluster.** Where set pieces drop out, refill with true-scale small kinds: marble, pin, cork, bottle cap, pebble-chip, coins and buttons, grape, leaf.
5. **Mechanic art is not decoration (#57).** A prop the game uses to draw a mechanic only appears as decor where that mechanic is, as its picture. These are the floss hook, spring cushion, lift vents and mister nozzles, thermostat lock, damper, decoy smoke alarm, save crack and sound hole. A plain-decor copy of a **hiding spot's art** must be at least 8 tiles from a hiding spot with that art (the dragon's hoard is exempt: it is a hoard).
6. **Nothing hovers (#40, unchanged).**

`tools/decor-check.mjs` enforces rules 1-5 (part C).

---

## 2. Audit: every decor prop kind

Counts are for the release zones (zone-99 sandbox uses: 2 spools and 1 cushion, ignored), about 410 placements in all, 2 of them from `data/look`. "Fit" is a first pass I ran on the grid (body clear of solid tiles and planks, at least 80% support); `decor-check --report` reruns it exactly. "Part" is the build part that makes the change.

Verdict totals over the 49 kinds:

| Verdict | Kinds |
|---|---|
| Keep | 26 (a few heights normalised) |
| Keep, but drop the placements that look like a mechanic | 9 |
| Grow with the existing art | 3 |
| Grow into a set piece with a new painting | 6 |
| Replace (#58) | 3 |
| Drop entirely | 2 |

| # | Prop kind | Where (placements) | h now (tiles) | Real size → tiles at house scale | Verdict | Part | New art? |
|---|---|---|---|---|---|---|---|
| 1 | book-spine | 59: Study 41, Stairs 5, Attic 5, Bedroom 4, Living 2, Hall-top 1, Chimney 1 | 0.9-3.2 | hardback 23 cm → **9 tall** | **Grow to set piece.** `book-row` (4 upright books, uneven tops, one leaning) at h 8.5-9.5 where a shelf bay fits it (fits at 19 placements: Study 11, Attic 5, Bedroom closet, Living armchair, Stairs flight); its top meets the plank above or stays uneven. `book-tent` (an open book lying face-down, a peaked roof, 9 x 3) on clear floor where a row doesn't fit. Adjacent pairs merge; one piece per shelf bay. **About 15-20 book pieces; about 40 placements removed**, including the Landing's 3 "step" books and the Hall-top book on its side. Bays left bare get a marble, a pin or a cork (rule 4). | C | yes |
| 2 | fake-plant | 40: Sunroom 29, Tank 3, Kitchen 2, Study 2, Stairs 2, Bedroom 1, Living 1 | 1.4-11 | aquarium plant 10-28 cm / seedlings 4-12 cm | **Keep.** Believable as tank plants and sunroom seedlings. | - | no |
| 3 | spool | 30: Attic 8, Basement 7, Bedroom 7, others 8 | 0.9-2.2 | thread spool 5.5 cm → **2.2** | **Grow to h 2.2, `back` layer, haze 0.15** (rule 3; 28 of 30 fit). bas-storage@16,31 → h 1.8. **hall-floor@13,33 dropped** (the nook is the dehumidifier's, and the standable vacuum is nearby). | C | no (raise its max-size cap) |
| 4 | marble | 22 | 0.6-0.9 | 1.6 cm → 0.65 | **Keep** (owner); h normalised to 0.65. Also a refill kind. | C | no |
| 5 | drawer-pull | 20: Bedroom 9, Study 4, Attic 4, Bath 2, Hall 1 | 0.8-1.2 | bail pull 9 x 4 cm → 1.5 tall | **Grow to h 1.5** on its drawer or door face (wall-mounted: rule 3 exempt). | C (Hall's in B) | no (raise its cap) |
| 6 | sock | 18: Bedroom 7, Laundry 6, Basement 2, Hall 2, Stairs 1 | 0.8-1.4 | 25 cm sock lying → **10.5 long x 2.75 tall** | **Grow to set piece** `sock-long` (h 2.2-2.75). The 3 on hiding spots (bed-closet@58.5, bed-underbed@31, stair-foot@58) stay as they are (interactive). laun-basket@14,25 and @19,25 are dropped (2-7 tiles from the sock hiding spot at 12,25). Of the rest, it fits at laun-stairs@30,6, laun-dryer@8,11 and laun-washer@27,9. The others move to the nearest clear 11-tile floor in their room or are dropped. The Hall's two (on the hook ledge; in the nook) are dropped in part B. **About 4-6 big socks.** laun-basket is re-dressed with small true-scale things (a button, a cork, pebble-chips: rule 4). | C | yes |
| 7 | cork | 13 | 0.8-1.2 | 4.5 x 2.4 cm → 1-1.25 | **Keep** (owner). | - | no |
| 8 | leaf-glider | 13 (Sunroom) | 1-1.4 | leaf 5-8 cm | **Keep.** | - | no |
| 9 | pin | 12 | 0.5-1.6 | push pin 2.3 cm → 0.5 tall | **Keep** (owner); cap h at 0.6. | C | no |
| 10 | bottle-cap | 12 | 0.6-1.1 | 2.7 x 0.7 cm → 0.7 | **Keep** (owner); cap h at 0.75. | C | no |
| 11 | pebble | 11 | 0.7-1.3 | 1-3 cm | **Keep.** | - | no |
| 12 | spice-rack | 10: Pantry 6, Kitchen 4 | 1.6-3.2 | 18 x 12 cm → **5 tall, 7 wide** | **Grow to set piece** h 5, wall-hung or on a shelf (rule 3 exempt as wall-mounted). Fits at 5 Pantry spots. Kitchen: keep kit-counter at h 3.5 if it fits; the kit-sink trio becomes 1 rack at their old size plus refill. | C | yes (hi-res) |
| 13 | save-crack | 8 | 1-1.6 | n/a | **Keep**: the save points' art. | - | no |
| 14 | throw-pillow | 8: Bedroom 5, Hall 1, Stairs 1, Living 1 | 1.2-2.2 | 45 cm pillow, slumped → **12-15 wide, 3.5-5 tall** | **Grow to set piece** `pillow-hill` (h 3.5-5). Fits at hall-floor@56,33 (part B) and stair-foot@22,33. Bed-top: one hill on the mattress if a clear stretch exists. Drop bed-underbed, bed-closet and liv-armchair, refilling each screen per rule 4. | B (Hall), C | yes |
| 15 | furnace-grate | 7 | 0.7-3.2 | grate 10-30 cm | **Keep** in the Basement and lair. **Drop** stu-desk@30,34 (sunk in a Study wall). | A | no |
| 16 | **hook** | 7: Attic 4, Sunroom 2, Hall 1 | 0.9-1.4 | n/a | **Drop all (#57).** The Attic 4 sit on real floss hooks (grid `H` at att-rafters 55,10 / 49,11 and att-insulation 76,10 / 70,11), so each hook was drawn twice, offset. The Sunroom 2 float under the glass roof. The Hall one stands on the row-13 "coat hook" plank, which becomes a plain plank. | A | no |
| 17 | sponge | 7 | 0.6-1 | 11 x 7 x 4 cm | **Keep, h capped at 1.2** (rule 3: a lying, flat-topped block). | C | no |
| 18 | pull-chain | 7 | 2.6-6 | 30-60 cm bead chain | **Keep.** Thin, hangs from a fixture; no chain switch exists in a release room. | - | no |
| 19 | pebble-chip | 7 | 0.5-0.8 | grit | **Keep.** Also a refill kind. | - | no |
| 20 | faucet-handle | 7: Kitchen 4, Bath 2, Laundry 1 | 1-1.6 | lever 10 cm → 2.5 | **Grow to h 2.5, `back` layer, haze 0.15** on taps (bath-sink, bath-steam, laun-sink; kit-sink stays, no room). **Drop** the 3 on the stove (kit-stove 22/30/38,5). | A (stove drops), C | no (raise its cap) |
| 21 | water-dish | 6 | 0.8-2 | reptile dish 15 cm / saucer 10 cm | **Keep**; Sunroom saucers to h 1.2. | C | no |
| 22-24 | hoard-coins / hoard-pile / hoard-buttons | 6 / 6 / 2 (lair) | 1-4 | a coin 2.4 cm ≈ 1 tile | **Keep.** Coins and buttons are also refill kinds. | - | no |
| 25 | npcs/velvet | 6 (Attic) | 0.8-1.1 | bats | **Keep.** | - | no |
| 26 | dryer-vent | 5 | 1.2-3.2 | duct 10 cm | **Keep** laun-dryer@50,8 (the sound hole's art) and att-insulation@8,29 (a duct in the wall). **Drop** stu-desk@58,20, stu-shelves@26.5,24 and laun-lair@4,4 (each looks like an updraft lift base with no lift). | A | no |
| 27 | mister-nozzle | 5 | 1-1.2 | spray bottle | **Keep** the 4 on mister lift bases. **Drop** sun-fern@6,3 (no lift). | A | no |
| 28 | sand-berm | 5 | 1.6-2.2 | tank sand | **Keep.** | - | no |
| 29 | smoke-alarm-wall | 4 | 1-1.6 | 13 cm | **Keep** hall-top@22,2 (the decoy's) and laun-lair@92,12 (the alarm Hump answers). **Drop** laun-stairs@61,2 and stu-shelves@15.5,24. | A | no |
| 30 | mesh-lid | 4 | 0.5-1.6 | tank lid | **Keep** the 3 on real tanks. **Drop** stu-window@24,8. | A | no |
| 31 | steam-puff | 4 | 1.2-2 | an effect | **Keep** (scale-free haze). | - | no |
| 32 | hide-log | 4 | 1-2.2 | hiding log | **Keep** the 2 on `h` spots and tank-decor's. **Drop** bas-storage@88,33. | A | no |
| 33 | steam-vent | 4 | 1.2-2.4 | floor vent | **Keep** bas-furnace@32,29 and bath-steam@20,23 (lift bases). **Drop** bath-door@8,15 and bas-sump@86,31. | A | no |
| 34 | candy-wrapper | 4 | 0.7-0.8 | 6 x 3 cm | **Keep** the 3 in the hoard. **Drop** liv-hearth@6,13 (reads as the Cloak or a hiding spot). | A | no |
| 35 | soap-dish | 4 (Bath) | 0.9-1.2 | 12 x 3.5 cm | **Keep, h capped at 1.2** (rule 3). | C | no |
| 36 | jam-blob | 4 | 0.5-0.8 | a splat | **Keep.** | - | no |
| 37 | thermostat-lock | 3 | 1.2-1.4 | thermostat art | **Keep** the 2 on thermostats. **Drop** kit-fridge@49.5,47.5 (a second lock 3.5 tiles above the real one at 50,51). | A | no |
| 38 | wooden-spoon | 3 | 1.4-3.4 | 30 cm → **12 long** | **Repaint sharper** at pan-door@19,33 (already 11.7 long); kit-stove@44,5 and kit-window@46,9 grow as far as their planks allow. | C | yes (hi-res) |
| 39 | cushion | 3: Living 2, Attic 1 | 1-1.4 | n/a | **Drop all (#57 rule).** The cushion is the spring's art. liv-armchair@13,46 and att-insulation@28,33 sit on springs (drawn twice); liv-rug@58,15 is a fake spring. | A | no |
| 40 | tv-remote | 2 (liv-piano, att-hatch) | 0.7-1 | 18 x 5 x 2 cm → **7 long x 1.2 tall** | **Grow to set piece** with new art `remote-side`, lying side-on (both fit), `back`, haze 0.15. | C | yes |
| 41-46 | carrier-keeper, carrier/lookout-tower, grape, banana-slice, damper, music-stone-bell | 1 each | - | - | **Keep** (Carrier pieces, true-scale food, mechanic art on its mechanic). | - | no |
| 47 | dehumidifier | 1 (Hall) | 1.9 | knee-high, 45 x 30 cm → **18 x 12** | **Replace:** `dehumidifier-big` (section 3); the old prop file is retired. | B | yes |
| 48 | enemies/vacuum/0 | 1 (Hall) | 1.9 | play scale 8.6 tiles | **Replace:** the same art as a solid, sleeping vacuum (section 3). | B | no |
| 49 | vacuum-dock | 1 (Hall) | 2.3 | dock 12 cm → 3 | **Replace:** h 3.0, behind the vacuum, its light kept. | B | no |

**Placements removed** (about 90 of about 410):

| What | Removed |
|---|---|
| Hooks | 7 |
| Cushions | 3 |
| Mechanic lookalikes (rows 15, 26, 27, 29, 30, 32, 33, 34, 37) | 13 |
| Stove faucets | 3 |
| Books (merged or no room) | about 40 |
| Socks | about 12 |
| Pillows | about 5 |
| Spice racks | about 3 |
| Hall spool | 1 |

**Placements that change size:** about 100.

**Refills** (true-scale small props) go wherever a screen would otherwise be left with no dressing (rule 4). These rooms come out barest and get refills first:
- laun-basket (would be 0);
- bed-bedtop;
- bed-closet;
- kit-sink;
- stair-landing (marble, pin and plant left);
- liv-armchair.

**Near-layer silhouettes** (`NEAR` lists) are left alone: they are already drawn 3-5x, blurred, dark and in the foreground.

**Known follow-up** (for the owner, as a separate issue if wanted): the **17 cricket-sized hiding spots** drawn as a sock (9) or a cushion (8) stay at play size, so a 1-tile sock you can hide in now sits in the same game as 10-tile scenery socks. This plan keeps them, since they are interactive and the Rug's #44 hiding spots were chosen to be rolled over. A later change could repaint them as house-scale pieces you crawl under (a sock's cuff, a cushion's corner).

---

## 3. #58, the Hall (hall-floor)

### The layout today (grid, 64 x 36)
- Cols 0-6, rows 0-31: the bedroom door. Cols 10-11, rows 0-27: the coat-stand pole. Between them, cols 7-9, is the wall-jump shaft (its sign at 7,29, w 4).
- Rows 30-31, cols 0-15: the linen shelf. It is the ceiling of the **nook** (rows 32-33, cols 1-15), where the song-seed is at (2,33) and the loud zone at x 6-12, rows 32-33.
- Planks as in section 0.
- Floor: row 34. Checkpoints at 22 and 48 (row 33); the zone start `P` at 30,33; the Bathroom door is the open right edge, rows 30-33.

### The parked vacuum becomes something you stand on
- **Collision: one hidden one-way row.** Add `=` at **row 32, cols 28-34** (7 tiles) in `tools/make-zone-d.mjs hallFloor()` (`g.box(28, 32, 7, 1, '=')`, with the comment "the sleeping vacuum's lid") and regenerate links.js. The lid surface is then 80 px above the floor. You walk past it on the floor (it's on the back layer: you pass in front), jump onto it, and Down+Jump drops back through. It never blocks the walkway: the traced link-hall run never crosses that row there (section 0).
  - It is not a solid block: a block would stop the floor walk in link-hall and the full run, and `P` (30,33) would be inside it.
  - It is not an entity: the physics is tile-based.
- **Reach (simulated, tools/sim.mjs):**
  - A normal jump from the lid reaches nothing new. The row-24 plank (cols 30-35) is 8 tiles up.
  - **A Rubber Band super-jump from the lid does land on the row-24 plank** (apex exactly row 24; landed with a short hold at cols 30-34, for Pip, Hump and Jam). From the plain floor it peaks at row 26 and doesn't. From the row-24 plank, super-jumps reach the planks above (rows 18, 13, 8, 3), and from there hall-top, without the wall-jump shaft.
  - **Accepted, not a sequence break.** hall-top → hall-floor is noted "going back up needs Booties". The Booties are the first zone's item and the Band the fourth's, so a cricket with the Band always has the Booties and can already climb the shaft. It is a fun alternative way up for Band owners.
  - `tools/check-world.mjs` and `gen-reach.mjs` must agree (no gate open before its item). If they object, move the vacuum and lid right, so the lid is clear of cols 26-39 and outside the super-jump's sideways reach of the row-24 plank. The shoe rack (40-46) and the pillow hill set the limits there.
- **Hide the plank:** a new look field for hall-floor, `bare: [{x: 28, y: 32, w: 7, h: 1}]`. paintScreen skips `paintPlank` for one-way tiles inside it, as it already does for `look.racks`.
- **Art:** the existing `sprites/enemies/vacuum/0.webp` (1024 x 237, side-on, facing left). Decor at **x 31, y 33 (feet on the floor; drop the 33.17 / 32.75 lift), h 2.0** (a lid at 80 px; 8.6 tiles long, body about 27.9-35.1), **alpha 1**, layer `back`. The builder measures the art's top edge and fine-tunes h so the lid line is at y 1280 ± 2 px.
  - A soft code-drawn **contact shadow** under it (an ellipse, 10% darker than the runner) so it sits on the floor.
  - A slightly darker lid edge line, so the standable top reads.
- **The dock:** `vacuum-dock`, h **3.0**, listed **before** the vacuum (drawn behind it), **no flip** (its tower is the art's right half, the base plate runs left under the vacuum's rear), `behind: true` (the lid row crosses its plate). x is tuned so the tower rises behind the vacuum's right end; about 35.3. Not standable (owner decision under --no-confirm: open question 4, default kept). The green charge light keeps blinking (decor `light`, 2.5 s; re-measure its fraction if the dock's size changes).
- **Clearly asleep:**
  1. The vacuum's blue ring line on top **breathes**: a slow glow that rises and falls every 4 s (new decor field `breathe: [y-frac, x0-frac, x1-frac, '#7FD6E8', 240]`, drawn like `drawDecorLight`).
  2. **Landing on it** dips the lid art **1 px** for 6 frames, the cricket's drawing dipped with it (render offset only, so it never hovers), and the ring brightens for 1 s with a soft, sleepy two-note "bloop" (two descending sine notes synthesised in audio.js, quiet; no asset). This runs from the renderer and MetaRun, not the sim: no `emit`, so recordings don't change.
  3. No hum, no movement, no daze.
- **sign-check `SPOT` list:** replace the two request 24 entries (`vacuum/0.webp@31,32.75`, `vacuum-dock@34.45,32.75`) with the new positions, or remove them if the floats check passes without them (the vacuum now stands on the floor).

### The dehumidifier at true size
- **Size and place:** knee-high, **18 tiles (45 cm) tall and about 12 wide** (the 1536 x 2304 painting's 2:3). It stands on the hall floor (feet on row 34). Decor `dehumidifier-big` at **x 10.5 (centre col 11), y 33, h 18**, layer `back`, `behind: true`. Body about cols 5-17, rows 16-33. It stands behind the door, the pole and the linen shelf (the play plane), so it is seen in parts:
  - the **wall-jump shaft** (cols 7-9) shows a 3-wide strip of it, rows 16-29;
  - **right of the pole** (cols 12-17) shows its side rising from the shelf top to row 16;
  - in the **nook** (rows 32-33) you see its bottom at cricket level: the **intake grille** and casters;
  - its lower right corner stands on the floor beside the towel step (drawn in front).

  It covers the wall-jump sign's note at 7,29 from behind, which `behind` allows. The note is drawn over it, on a pale wash; check the screenshot. h is 18 (the first draft had 19) so its top sits 3 rows under the row-13 plank and doesn't look like that plank rests on its corner.
- **Haze as a vertical gradient** (new `hazeTop`): 0.1 at the grille, so the noise source reads clearly, rising to **0.45 above the shelf top (row 29)**. Where you climb the shaft and the ledges, it is a pale wall of plastic, never a dark slab with an edge.
- **Not a ledge:**
  - The painting gives it **rounded shoulders, a raised carry-handle hump and louvres** across its top, so whatever crosses the shaft at row 16 is a curved shoulder, not a flat edge. The builder nudges x (±0.5) so the hump, not a corner, is over cols 7-9.
  - 2-3 faint wavy "air" lines rise from the louvres (alpha 0.2): it breathes out.
  - Screenshot mid-climb in the shaft with the Booties (proof plan).
- **Grille at cricket level:** a wide slatted intake grille low on the front, left of centre (about 8-58% of the width, bottom 3 tiles), so at x 10.5 it spans **cols 6-12, exactly the loud zone**. The builder nudges x by screenshot so they line up. The **loud zone stays where it is** (x 6, y 32, w 6, h 2): it still guards the song-seed, and no route walks into it.
- **The visible loud zone:** keep today's red arcs and fill (centred on col 9, row 33: the grille). Add **lint fluffs**: 3 grey tufts in the zone that quiver (±1 px) and creep toward the grille, plus faint rattle strokes on the floor under it. Render only.
- **The hum** (audio):
  - a new loop **`dehumidifier-hum`** (audiogen, part B) replaces `dryer-hum` in the Hall's `loops`. It is **mid-range so it carries on laptop speakers**: a fan whoosh (300 Hz-1 kHz) and a plastic rattle and buzz (1-2 kHz) over a low compressor hum;
  - it plays **positionally** through a new room field `loopAt: {'dehumidifier-hum': {x: 9, y: 33, near: 18, far: 4, r: 30}}`: the gain eases from `near` dB within 4 tiles of the grille to `far` dB at 30 tiles, following the cricket (audio.js, per frame);
  - **with the Earplugs**: a 500 Hz low-pass plus **-12 to -14 dB**, so the rattle and whoosh clearly drop away;
  - tuned by ear against the Bedroom music **on laptop speakers as well as headphones**, then measured like the other loops (LUFS in Chromium, ASSETS.md).
- **The messages name what's loud:**
  - Loud zones get an optional `what`. The daze toast becomes `TEXT` `loud` with a `{what}` slot: **"The dehumidifier is too loud! Your legs ring. (Cotton Earplugs)"**. With no `what`, the old text stays.
  - Every loud zone gets one (text only, no route effect): "The dryer drum" (zone-05), "The piano's hammers" (zone-06), "The downpipe" (zone-08), "The bats" (att-entry), "The attic fan" (att-insulation).
  - **The Hall's sign gets its own key**, `TEXT.signs.earplugsHall`: **"That dehumidifier is so loud your legs ring. Cotton Earplugs keep you steady."** (77 characters; must pass `sign-check --wrap`). It is set in make-zone-d.mjs at the hall-floor sign only. `TEXT.signs.earplugs` stays as it is for the Attic's two signs, and the Sunroom's typed copy is untouched.
  - The room brief (data/house.js `hall-floor`) and the generator's comments say the same.
- **Retire the old prop:** `art/props/dehumidifier.png`, its WebP and its line in data/assets.js (the Hall was its only use). Run `list-assets` and `build-art --check`.

### The Hall's other decor

| Decor | Change |
|---|---|
| hook @16,12 | drop (part A) |
| sock @17,12 | drop |
| sock @4,33 (in the nook) | drop |
| spool @13,33 | drop (rule 3: no step-height props within 6 tiles of the standable vacuum) |
| bottle-cap on the shoe rack | keep |
| drawer-pull (the door knob) | h 1.5 |
| throw-pillow @56,33 | becomes a `pillow-hill` at about x 55, h 4.5 (about 13.5 wide), `back`, haze 0.3, behind the checkpoint flag at 48 and clear of the doorway (rows 30-33 at col 63) |

The pillow hill is painted in part C and placed in part B once it exists; until then the old pillow stays. The brief's "picture frames and a coat hook" becomes "picture-frame ledges".

---

## 4. Shared code (built in the part that first needs it)

1. **Decor `haze`** (render.js `drawProp`), and `hazeTop` for a vertical gradient: mix the prop toward the zone's paper colour, baked once per (prop, zone, haze, hazeTop) into a canvas **at the largest size the room draws it** x render scale, never the source size. (B)
2. **Cull** decor whose box is off screen before `drawImage`. (B)
3. **`behind: true`** decor flag, meaning only for the checks (B); **`bare`** look regions (B); **`breathe`** (B); **`loopAt`** (B); loud **`what`** (B).
4. **`tools/decor-check.mjs`** (C), run in the build checks. Its table lives in `game/data/decor-scale.js`: per kind, `{realCm, h: [min, max], role: 'scenery' | 'mechanic' | 'hideArt' | 'character', mount: 'floor' | 'wall'}`. It fails on:
   - a scenery prop outside its h range;
   - a mechanic prop more than 1.5 tiles from its entity or marker (hook ↔ `H`; cushion ↔ spring; steam-vent / dryer-vent / mister-nozzle ↔ the lift base of that kind; thermostat-lock ↔ thermostat; damper ↔ damper gate; smoke-alarm-wall ↔ an alarm decoy or the alarm npc; save-crack ↔ `S`);
   - a hideArt prop within 8 tiles of a hiding spot with that art (the dragon lair exempt);
   - a set piece breaking rule 2 (unless `behind`);
   - a 1.2-2.5-tile floor prop not on `back`, or within 6 tiles of a standable prop (rule 3);
   - rule 4 density.

   `--report` prints the fit table and **per-room and per-screen before/after counts**, flagging any screen that had dressing and now has none.

   Part A's checks (mechanic art, hide art) can land in A as a small first version, so A is enforced from the start.

---

## 5. The build, in three parts

### Part A: #57, hooks and mechanic-art drops (data only, cheap)
- **Remove:**
  - the 7 hooks (Attic 4, Sunroom 2, Hall 1);
  - the 3 cushions;
  - the 13 mechanic lookalikes: stu-desk furnace-grate; stu-desk, stu-shelves and laun-lair dryer-vents; sun-fern mister-nozzle; laun-stairs and stu-shelves smoke alarms; stu-window mesh-lid; bas-storage hide-log; bath-door and bas-sump steam-vents; liv-hearth candy-wrapper; kit-fridge thermostat-lock;
  - the 3 stove faucet handles.
- Put each removal in the room's generator when it has one (make-zone-d.mjs, make-zone-07/08/09.py, make-lair.py), regenerate, and diff. Use refills (rule 4) where a screen goes bare.
- Hall: the "coat hook" plank stays a plain plank; update the brief's wording.
- **First version of `decor-check`** (the mechanic and hide-art rules).
- **Proof:** `replay-headless` (49, no sim change expected), `sign-check` and `--floats`, `decor-check`. Screenshots: att-rafters and att-insulation (each floss hook drawn once), sun-canopy, liv-armchair and att-insulation (springs drawn once), liv-rug.
- **Assets: none. $0.**
- **Built (2026-11-27).** 24 placements removed: the 7 hooks, the 3 cushions, 11 of the 13 lookalikes, the 3 stove faucets, in the generators (make-zone-d.mjs, make-zone-07/08/09.py) and the hand-written zones (02, 03, 05, 06), regenerated and diffed.
  - **Kept, against the audit:** the stu-shelves clock radio (`smoke-alarm-wall`@15.5,24) and vent (`dryer-vent`@26.5,24). They are the pictures of the room's own alarm and peeper decoys (room `decoys`, which the audit missed), and their signs name them ("A clock radio", "from down the vent"). That is rule 5's "where that mechanic is". The stu-desk vent and grate are dropped as planned: the grate was sunk in the floor, and the vent read as a floating duct.
  - **Refills (rule 4)** on the 6 screens left with no decor: kit-stove (a grape and a bottle cap), laun-stairs (a marble), laun-lair (a cork and a pebble chip), liv-rug (a marble), liv-hearth (a cork), att-insulation (a marble).
  - **Generator drift fixed:** make-zone-d.mjs now has the vacuum's and the dock's y from links.js (33.17 / 33.06). The regenerated Hall takes the wall-jump sign's issue #50 wording from `TEXT.signs.wallJump`; links.js still had the old text.
  - **`tools/decor-check.mjs` v1** with `game/data/decor-scale.js`. The table gives each kind a `role` and `of`. `self` (hook, cushion) means the game draws every one itself, so that kind is never decor. `DECOR_EXEMPT` lists the attic wall duct. `DECOR_PENDING` lists the two laun-basket socks part C drops; the tool fails once an entry goes stale. It checks room decor plus data/look decor. `--compare FILE` (counts written by `--screens FILE`) fails on a screen that had decor and now has none. Part C adds rules 1-4 on the same loop and the `--report` table.
  - **After review:**
    - stu-desk gets its decoys' pictures back, placed properly. The alarm decoy moves to 62,20: an air-vent duct comes out of the right wall there. Peeper's floor register (`furnace-grate`) sits at the floor's edge at 30,33.4, visible this time.
    - Decor that doubled mechanic art the game already draws is removed: 8 save cracks (render.js draws every save), the bath-steam and bas-furnace steam vents and the 4 Sunroom misters (mech-draw.js draws each lift's base), and the bas-furnace and laun-sink thermostat locks.
    - The chim-top damper (links.js) is left for part B: it is a `DECOR_PENDING` entry.
    - decor-check now marks every kind the game draws itself as `self`. `placed` kinds are allowed only in their zones or rooms, or at an `at` target: furnace-grate, mesh-lid, faucet-handle. `onSpot` kinds (hide-log, candy-wrapper) are allowed only on a hiding spot. Lift distances are measured to the lift's base.
    - The Basement wall-jump sign reads `TEXT.signs.wallJump` (make-zone-09.py `sign_text`).

### Part B: #58, the Hall
- Grid row 32 cols 28-34 `=`, look `bare`, the vacuum and dock decor (section 3), contact shadow, `breathe`, the landing dip and bloop, the SPOT update.
- The dehumidifier: decor, `hazeTop`, air lines, lint and rattle, `loopAt` and the Earplugs muffle, loud `what` for all six zones, `TEXT.signs.earplugsHall`, the brief, the retired old prop.
- Hall decor: drop the two socks and the spool; drawer-pull h 1.5.
- **Assets for part B:**

| ID | File | Tool, size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| dehumidifier-big | art/props/dehumidifier-big.png | imagegen2 2.6-flare high, 1536x2304 (2:3), native alpha; refs: old dehumidifier.png (subject) + the Bedroom far painting crop (style, since the Hall uses it) | a tall cream plastic home dehumidifier **in front view, turned slightly (3/4 front)**, rounded shoulders, a raised carry-handle hump and louvres on top, a wide slatted intake grille low on the front left of centre, four small casters, a water-tank window, a tiny green power light. A **background piece**: thin light sepia ink, loose wet wash, softer and less saturated than a foreground prop; no text | 3 | $0.90 |
| dehumidifier-hum | game/assets/audio/sfx/dehumidifier-hum.mp3 | audiogen sfx 6 s `--loop` | a home dehumidifier running: a steady fan whoosh (mid-range) and a faint plastic rattle and buzz over a low compressor hum, no clicks, seamless loop | 2 | $0.24 |
| (reserve) | | | one re-roll | 1 | $0.30 |

Part B total: **about $1.45**.

- **Proof:**
  - headless: `replay-headless` (**link-hall must pass unchanged**), `check-world`, `gen-reach` (the super-jump shortcut must not open anything early), `sign-check` (+ `--floats`, + `--wrap` for the new sign), `decor-check`;
  - browser: full-run replayed twice with 0 console errors, and link-hall in the browser.
  - Hall screenshots at 1280x720 and 1920x1080:
    1. the cricket at the nook (dehumidifier, grille, arcs, lint);
    2. the daze toast;
    3. the cricket on the lid (dock light, ring, shadow);
    4. **mid-climb in the shaft with the Booties** and from the shelf top (does any edge read as a ledge?);
    5. on the row-13 plank;
    6. with the Earplugs in the zone;
    7. at 844x390 (phone zoom).
  - The hum on laptop speakers and headphones.

- **Built (2026-11-28).** As planned, with these measured values and changes:
  - **The vacuum:** x 31, h 2.21, y 33.145 (its wheels on the runner, the brush tips in its pile; the art's top edge lands on y 1280, the lid row's top). The lid row is cols 28-34 as planned; the cricket stands on it, walks under it, and Down+Jump drops through (sim and browser). The dock: h 3.0, x 34.7, `behind`, no flip, the light at the same fraction (0.497, 0.181). Contact shadow, lid edge and the breathing ring (`breathe` [0.103, 0.26, 0.875], 4 s) as planned; the landing dip and bloop read the sim from render.js and audio.js `tick` (no `emit`).
  - **The super-jump from the lid** lands on the row-24 frame from cols 30-34 (Pip, Hump and Jam, simulated), not from col 29. check-world and gen-reach agree (reach.js unchanged); the route plan's hall-top link note now names it.
  - **The dehumidifier:** x 10.4, h 18, y 33.3. The painting's grille runs from 5% to about a third of its height (not 5-20%), so under the linen shelf only its lowest slats show; sinking it 0.3 tile into the runner (rule 2 allows 0.3) shows two slats and the casters in the nook. The rest of the grille and the tank window show above the shelf, pale under the 0.45 haze. Haze `hazeTop: [0.45, 0.12, 0.22]`, `air` lines from the louvres.
  - **The hum:** `loopAt` near 16 dB, far 4 dB, r 30 (dehumidifier-hum is 3.4 dB hotter than dryer-hum, which played at 14 room-wide); with the Earplugs 500 Hz low-pass and -13 dB. Not yet tuned by ear on laptop speakers (no speakers here): the coordinator's listening pass.
  - **Loud zones' `what`:** "The dehumidifier", "The dryer drum", "The piano's hammering", "The downpipe", "The bats' squeaking", "The attic fan" (singular nouns, for "... is too loud!").
  - **decor-check** gains part B's rules: `behind` only on the two signed-off Hall pieces, every decor picture exists, haze in range, a lid has its one-way row and a `bare` region and no 1.2-2.5-tile floor prop within 6 tiles, every loud zone has a `what`.
  - The chim-top decor damper goes (mech-draw.js draws the closed damper gate itself; the decor copy doubled it and stayed after it opened), and its DECOR_PENDING entry with it.
  - **Review follow-ups:** the dock's tower top is a one-way row too (decision 4); only the sleeper (a lid with `breathe`) dips and bloops, and the dip ends as soon as you leave it; decor-check also checks a lid row lies on its picture's top (0.15 tile) and within its width, and fails any floor prop standing mostly on breakable terrain (the liv-basket spool and the att-hatch cork moved).
  - The pillow hill stays for part C (the old pillow is in place). The full run (browser) walks the floor under the lid: its headless chain to the Bathroom is identical before and after.

### Part C: #59, set pieces, resizing and `decor-check`
- The full `decor-check` (section 4) and `data/decor-scale.js`.
- Per zone, in the generators:
  - resizing: spool, drawer-pull, faucet, pins, caps, marbles, sponge, soap-dish, saucers;
  - set pieces: book rows and tents, long socks, pillow hills (including the Hall's, at x 55), spice racks, remote, spoon;
  - drops where they don't fit, and refills.
- **The Bedroom (zone-01.js) pass waits for the other helper's cup commit** and starts from it.
- Raise `art/max-size.json` caps for the props that grow with their own art (spool, drawer-pull, faucet-handle: their 335-466 px sources cover about 2x the new drawn size) and rebuild them from `art/props/`. New paintings are capped at **1.5x** their largest drawn size at 1920x1080.
- **Art direction for every painting:**
  - imagegen2 2.6-flare, native alpha, at most 3:1;
  - **style refs:** the kind's old prop (subject) **plus a crop of the zone's far painting** (the soft background look);
  - the prompt asks for a **background piece**: thin light sepia ink, loose wet-on-wet wash, less saturation and contrast than the foreground props, side view at floor level, no text;
  - **pilot first:** `sock-long` at **medium and at high**, placed in laun-stairs with haze, and screenshotted. Pick the quality and prompt wording there before the batch, and log the real `usage` cost into ASSETS.md after that first painting.
- **Assets for part C:**

| ID | File | Tool, size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| sock-long (pilot) | art/props/sock-long.png | 2304x768 (3:1); refs sock.png + Laundry far crop | the same striped wool sock lying on its side, slumped long and flat like a fallen sleeping bag, cuff at the left, a lumpy rounded top | 1 medium + 2 high | $0.55 |
| pillow-hill | art/props/pillow-hill.png | 2304x896; refs throw-pillow.png + Bedroom far crop | the same dusty-pink tasselled throw pillow lying on the floor, slumped into a soft rounded hill | 3 | $0.75 |
| book-row | art/props/book-row.png | 1536x2304; refs book-spine.png + Study far crop | four hardback books standing upright in a row, uneven heights, the last leaning, spines toward us, muted cloth colours, no titles | 3 | $0.90 |
| book-tent | art/props/book-tent.png | 2304x768; refs book-spine.png + Study far crop | an open hardback lying face-down on the floor like a peaked tent | 2 | $0.50 |
| spice-rack (hi-res) | art/props/spice-rack.png (replaces) | 1536x1152; refs spice-rack.png + Pantry far crop | the same wooden two-tier spice rack with glass jars, front-on | 2 | $0.50 |
| remote-side | art/props/remote-side.png | **2304x768, then cropped** to the remote (about 6:1); refs tv-remote.png + Living far crop | the same dark TV remote lying flat, seen side-on at floor level, buttons as small bumps on top, small in the middle of the frame | 2 | $0.45 |
| wooden-spoon (hi-res) | art/props/wooden-spoon.png (replaces) | **2304x768, then cropped** (about 3.4:1); refs wooden-spoon.png + Kitchen far crop | the same wooden spoon, long, side-on | 2 | $0.45 |
| (reserve) | | | re-rolls (a flat top, the wrong angle, text) | about 5 | $1.25 |

Part C total: **about $5.35**.

- **Proof:**
  - headless as in A plus `decor-check --report` (no screen that had dressing left bare);
  - screenshots and before/after contact sheets:
    - socks: laun-stairs, laun-dryer, laun-washer, laun-basket (refill);
    - pillow-hill: stair-foot, hall-floor;
    - book rows: stu-shelves, stu-globe, stu-window, stu-nook, stu-lair and the Attic rooms with book rows;
    - remote: liv-piano, att-hatch;
    - spice racks: pan-door, pan-high, pan-shelves, pan-lair;
    - spoon: pan-door;
    - bare-risk rooms: bed-bedtop, bed-closet, kit-sink, stair-landing, liv-armchair;
    - **the cricket standing beside a grown spool** (does it read as a step?);
    - 1920x1080 in one Study room for sharpness; 844x390 for one Study room;
  - frame time (`perf`) on the Study's busiest screen.

- **Built (2026-11-28).** As planned, with these measured values and changes:
  - **The scale table** is `game/data/decor-scale.js` `DECOR_SCALE`: every decor kind has its real size and drawn-height range, and flags for `piece` (rule 2), `flat` (rule 3) and `retired` (book-spine, throw-pillow and tv-remote are gone: each became its set piece or a small thing). Marbles are all 0.65, pins 0.5-0.6, bottle caps 0.6-0.75, drawer pulls 1.5 (re-centred on their fronts), spools 2.2 (bas-storage's 1.8), faucets 2.5 on the taps (kit-sink's stays 1.6: no room), Sunroom saucers 1.2. Every grown spool and tap is on the back layer at haze 0.15. Plain socks stay only on hiding spots.
  - **Set pieces placed: 38.** 10 book rows (h 9), 7 book tents (2.6), 7 long socks (2.1, 10.8 long), 7 spice racks (5; 4.2 at kit-counter and kit-sink), 3 wooden spoons (2.96, 12 long, lying flat), 2 pillow hills (Hall x 54.75 h 3.0; stair-foot x 40.5 h 3.2) and 2 remotes (1.08). Haze 0.25 (pillows 0.3, remotes 0.15). **Book rows fade toward the top** (`haze` 0.3, `hazeTop` [0.5, 0.4, 0.95]): at 0.25 their flat-ish tops read too crisp beside the Study's book-spine terrain.
  - **Where they differ from the audit:**
    - **Boss arenas get no new set pieces.** Mossy's shelves (stu-lair): a book tower behind a camouflaged gecko changes the fight, so its 12 books became 6 small things clear of his hiding places. The Attic den's book is a cork. The pantry den's spice rack and kit-sink's one rack (the plan's) do stand in their arenas, as before.
    - **The Study's cubby bays, door rails and hutch are too short** for a 9-tile book (planks every 2-4 rows), so books stand on the open ledges, desk and floor instead: stu-desk (a row on the cubby top, a tent under the desk), stu-globe (a row by the mirror), stu-shelves (a tent on the top floor and three rows), stu-nook and stu-window (tents). stu-door has none (its floor runs under the rails); a pebble chip and its marble and cork dress it.
    - **Socks:** laun-stairs, laun-washer, laun-dryer (two: on the shelf and on the floor), bed-rug (in place of its second spool), bed-closet (on the closet shelf, away from the sock hiding spot), bas-stairs (the floor). bed-bedtop's sock and its 3 pillows: no clear 13-tile stretch on the stepped mattress, so an open book (tent) lies on the bed and three small things dress the pillows' spots.
    - **Spice racks** stand on a top (shelf, jar, cabinet, counter). pan-high's goes on the jar, not the cereal box (breakable: it would hang in the air after a pound). pan-door's moves up to the shelf (its old spot is under the sign's note); its second rack sat under the doorway up and is a grape now.
    - **Spoons** lie flat: kit-window's moves from the sill (a plank 1 row over it) to the table; kit-stove's lies on the stove top.
    - **The Hall's pillow hill** (h 3.0, 13.3 wide) has the checkpoint flag at 48 in front of its left tassel, as the Hall table says (decor-scale `DECOR_EXEMPT`, for that rule only), and stays 1.6 tiles clear of the Bathroom door.
  - **Refills:** every screen that had decor keeps some (decor-check compares against `tools/decor-before.json`, the counts at the start of part C): laun-basket (a pebble chip and a cork), bed-bedtop, bed-closet, bed-underbed, kit-sink, stair-foot, liv-armchair, liv-piano, the Study rooms, chim-top, hall-top, bas-stairs and bas-storage.
  - **`tools/decor-check.mjs`** adds rules 1-4: h in range (and no unknown or retired kind); set pieces on back, hazed, on a non-breakable top across 80% of their width, nothing solid above their bottom 0.3 tile, no plank through them, clear of doorways (2 tiles in), save cracks, sign notes, flags, items, hiding spots, floss hooks, sound holes, den doors and talking crickets; flat props over 1.2 tiles on back at haze 0.1-0.3 with nothing through them; one set piece per 16 x 18 area; no screen left bare. `--report` prints the fit table and per-room / per-screen before -> now counts; `--fit ROOM PROP H` lists every spot a piece fits (how these were placed).
  - **Art:** caps raised for drawer-pull (354 px) and faucet-handle (406); the spool's source already covers 2.2 tiles at 1080p.
  - **Weight:** the seven paintings are 434 KB to download and 7.8 MB decoded (14 MB with the dehumidifier, the pulls and the taps), well under the 45 MB estimate. Draw time at 1920x959 (Chromium, software canvas): median 0.6-0.7 ms, p95 under 1.2 ms in stu-shelves, hall-floor, att-boxes and pan-floor; the haze cache bakes one entry per piece size. 0 console errors over every changed room.
  - **After the part C review (2026-11-28):** 33 set pieces now: 6 book rows, 9 book tents, 6 long socks, 5 spice racks, 3 spoons, 2 pillow hills, 2 remotes.
    - **Spoons** use the re-painted side profile (aspect 6.43): h 1.8 (11.6 long) on the stove top (kit-stove x 16.5) and the table (kit-window x 62), h 1.6 on pan-door's upper shelf (x 20.5). pan-door's floor had no clean 12-tile stretch (sign, save, ant), and one piece per 16 x 18 area leaves room for the spoon only, so its spice rack goes. pan-high's rack goes too (its only spot was on crumbs); pan-floor's moves left of the crates (x 19).
    - **Study books:** no standing row beside the book-spine terrain any more. stu-desk has one open book on the desk; stu-shelves has two open books on the top floor and one row on the plain floor by the den; stu-globe's row stays on the floor. Every row is hazed 0.4 fading to 0.6 at its top (`hazeTop` [0.6, 0.2, 0.9]).
    - **Spools and taps** are hazed 0.3 (rule 3's range is now 0.25-0.35). bed-desk's spool moves off the Tape Booties and the sign (x 24.5). Spools also move off creatures' start points, crumbs and signs: bed-underbed, bed-dresser, stair-flight, liv-basket and att-trunks; bas-storage's spool no longer overhangs its block. laun-stairs' spool sat on the start: it's a cork now. bed-rug gets its spool back in place of the long sock (an ant starts under it). laun-dryer's shelf sock moves onto the dryer top (crumbs on the shelf).
    - **Remotes** are hazed 0.3; liv-piano's moves to x 27, 9 tiles from the stinkbug's start. liv-armchair's row becomes an open book on the plank (crumbs on its shelf); att-entry's row moves to x 45.
    - **Drawer pulls** run 0.9-1.5: 0.9 where one stands for the stu-shelves door hinge or the laundry-chute door's knob (bath-door); stu-door's hinge sits on the frame's face, not its top. Faucets: bath-sink x 7.8 h 1.6 (clear of the flag), bath-steam x 12.75 (clear of the sign).
    - **decor-check:** set pieces and rule-3 props keep off every door, switch, lift, spring, gate, secret, thermostat, cage, push box and light (0.5 tile), crumbs and creatures' start points (a tile). Density is by distance (no two middles within 16 across and 18 down). Spice racks stand on a top like any floor piece. A `hazeTop` gradient no longer excuses an unhazed foot. More than a quarter of a floor prop's support breaking now fails. stair-foot's pillow hill is excused from the silverfish's start point (`DECOR_EXEMPT`, that rule only): it is the only stretch of floor long enough, and the silverfish patrols all of it. Rule 3's "6+ tiles from anything standable" is enforced for standable decor (the Hall's vacuum lid) only; for terrain, the haze is what keeps a spool from reading as a step.
    - `sign-check --floats` fails a decor prop standing on a cereal or crack top.
    - Shots: `.gamegen/req28c/fix/` (1920x959 and 844x390, contact sheets `sheet-1920-*.jpg`, `sheet-844-*.jpg`).
  - **Proof:** before/after shots at 1920x959 and 844x390 of every set piece (cricket beside it), the bare-risk rooms and the grown taps, plus the cricket beside a grown spool (stu-globe, att-entry); whole-room before/after overviews; in `.gamegen/req28c/` (not committed).

### All parts
- **Total: about $6.80** (B $1.45 + C $5.35), against the $20 budget.
- **Weight:**
  - **Download:** 8 new WebPs at about 150-350 KB, so about +2 MB.
  - **Decoded memory:** about 45 MB if every one is visited, plus the haze bakes at drawn size (a few MB). Fine for the desktop target player; checked with `tools/asset-weight.mjs`.
- **For each screenshot, a fresh reviewer answers:**
  1. Can you tell what's solid?
  2. Does any set piece or grown prop look like a ledge or a step?
  3. Is the cricket always over the scenery?
  4. Is anything crowded, bare or hovering?

---

## 6. Risks

- **Set pieces and grown props read as terrain** (the biggest risk). Mitigations: back layer, haze (gradient on the dehumidifier), no flat tops, platforms darkest, rule 3. Fallback per piece: more haze, or drop it.
- **Style clash:** crisp, saturated, inked props blown up 5-10x would out-contrast the soft far paintings. Mitigations: the background-piece prompt, the far painting as reference, the medium/high pilot, haze.
- **Bare rooms:** rule 4 and the `--report` counts.
- **The Hall dehumidifier seen in pieces** behind the door and pole may look fragmented. Fallback: shift it right (x up to about 12.5) to show more of its side; the grille then sits off the zone's left end, and the zone stays.
- **The super-jump shortcut** from the lid: accepted (section 3); check-world decides.
- **Memory and performance:** 1.5x storage, cull, baked haze at drawn size.
- **Marker placement shifts** where props grow from under 4 tiles: render only; `sign-check --shots` catches a marker on a prop.
- **Generator drift** (make-zone-d.mjs and links.js already disagree on the vacuum's y): edit both, regenerate, diff.
- **The concurrent zone-01.js edit:** part C's Bedroom pass waits for it.

---

## 7. Decisions on the open questions (--no-confirm: defaults kept)

1. The 17 sock and cushion **hiding spots stay at play size**. This is a known follow-up (section 2); the coordinator tells the owner and offers a separate issue.
2. **The decor pull-chains stay** (no chain switch ships in a release room). If chain switches ever ship, the decor chains go.
3. **The dragon's hoard is exempt** from the hiding-art distance rule.
4. **The vacuum's dock is not standable.** It is drawn behind the vacuum, `behind: true`. **Changed after the part B review:** its tower top, a tile above the lid right beside it, read as a step players would try, so it is one: a hidden one-way row (row 31, cols 35-36, look `bare`). A Band charge from it peaks at row 23 and lands only on the row-24 frame, as from the lid (simulated for Pip, Hump, Jam, Duo, Katy); check-world agrees.
