# Scale audit: every release room, by eye (issue #65)

A visual pass over all 87 release rooms (zones 00–10, the links, the Dragon's Lair; dev zones 98/99 skipped), done 2026-11-29 on the current main (af07b5c). Nothing was changed.

**The rule:** 1 tile = 2.5 cm, and the cricket is about 1.4 tiles long without antennae. At 1920x959 the game is 1705 px wide, so 1 tile is about 53 px in a full frame and about 27 px on a room sheet.

**How the shots were made:** I served game/ with caching off. For each room, the cricket was placed on a standable tile near the middle of every 32x18-tile screen. The game was frozen, the camera set to that screen, and a 1920x959 shot taken with the HUD on. That gives 291 frames: `.gamegen/scale-audit/<room>/s<col>-<row>.png`, where col and row count screens from the top left. Each room also has a stitched sheet at half scale, `.gamegen/scale-audit/<room>/sheet.png`.

Dark rooms were shot a second time with the darkness overlay turned off, so the art can be judged. These are in `<room>/lit/`: all of the Basement, lair-gap, stu-nook and chim-ash.

Zone contact sheets are `.gamegen/scale-audit/zone-<nn>-<name>.png` (15 of them).

**Severity:**
- **glaring**: a player who knows houses notices at once.
- **noticeable**: it looks off when you look at it.
- **minor**: a nitpick.

**Kinds of fix** (per the owner: "most things may just get a new graphic or item as long as it fits, but where it doesn't we don't want to just accept nonsense to avoid a better fix"):
- *swap*: a new picture or a different item that fits the space the block already takes.
- **REAL FIX**: no sensible thing fits that space, so resize, move or reshape the room instead.

Earlier passes (requests 28, 29 and 31: scenery decor, hiding spots and springs, Gargy's popcorn and card box) were not re-audited. They look right in these shots, except where a note below says otherwise.

---

## House-wide patterns (each counted once)

These repeat in many rooms. Fixing the pattern fixes most of the per-room notes that point back here.

1. **Floating ledges** (noticeable, about 45 rooms). Thin dark bars with two tiny bracket feet hang in mid-air, often stacked as a ladder or a zig-zag. They are not attached to any wall, shelf, plant or post. Examples:
   - tank-decor/s0-0 (through the plant's leaves)
   - bed-closet/s2-1
   - bath-door/s0-0
   - kit-pantrydoor/s1-1
   - stu-door/s0-1
   - sun-door/s0-0
   - bas-stairs/lit/s1-0
   - att-entry/s0-1

   A real house has no shelf brackets screwed into thin air. **Fix:** draw each one as something that can be there.
   - Against a wall: a wall shelf with visible screws or a bracket into the wall behind.
   - In the tank: suction-cup or magnetic reptile ledges, cork bark slabs or vine branches.
   - In the Sunroom: plant stakes, trellis slats, the stems or leaves of the painted plants, or hanging-basket saucers on chains.
   - Elsewhere: things hanging from something visible, such as a coat hook strap, a tape-measure tongue, a ruler wedged between two things, a coat-hanger bar, a pull-chain.

   Where a ladder of six or more bars climbs open air, the **REAL FIX** is a real climbable object there: a bookcase side with shelf pins, a ribbed radiator, pegboard, a wire rack, a mop-handle and broom pair, or a curtain the cricket clings to.
2. **Miniature brick texture** (glaring where it sits next to painted bricks). The solid "brick" terrain draws bricks about 0.6x0.3 tiles (1.5x0.7 cm), so the cricket is the size of two bricks. A real brick is 21.5x6.5 cm, or 8.6x2.6 tiles. The clearest case is chim-flue/s0-1: the flue's own painted bricks are about 4x1.5 tiles, so two sizes of brick sit in one frame. It also shows in:
   - chim-top, chim-ash
   - liv-hearth
   - liv-lamp/s0-1 (the hearth block)
   - sun-glass/s1-0
   - att-insulation/s1-1, att-lair/s0-0
   - bas-coal/lit, bas-lair/lit, bas-chimney/lit

   **Fix:** *swap* the brick tile art to bricks about 8x2.5 tiles. One texture change fixes every room.
3. **Stairs made of floating blocks** (glaring). A staircase is drawn as a diagonal of small floating blocks or slats, with no treads, risers or stringer:
   - stair-flight/s0-0 and s1-0: 2x1-tile blocks, 5x2.5 cm
   - stair-foot/s0-1
   - bas-stairs/lit/s0-1: slats rising 1 tile, 2.5 cm
   - laun-stairs/s0-0: crates rising 2 tiles

   A real step rises 18 cm (7 tiles) and is 25 cm deep (10 tiles). bas-stairs even paints a real staircase in the background behind the slats. **REAL FIX:** draw true steps, about 7 tiles high and 10 deep, and give the cricket a way up each riser that a house would have:
   - the carpet runner or stair-rod edge to cling to
   - things left on the stairs: a shoe, a book, a toy, a basket
   - the banister spindles as a climb

   The other route is to swap the blocks for a different object that is a diagonal of small ledges: a leaning bookshelf ladder, stacked books against the wall, a shoe rack. That loses the "stairs" though.
4. **Room backgrounds that belong to another room** (noticeable):
   - hall-top and hall-floor use the bedroom painting: rocket mobile, kite, star lights, bedroom window.
   - stair-landing, stair-flight and stair-foot use the Study painting: bookcase, banker's lamp, globe, framed maps.
   - kit-table, kit-pantrydoor and kit-undersink all show the same fridge corner.
   - bed-closet is the bedroom painting tiled six times, so the rocket appears six times in one room.
   - bas-storage, bas-workbench and bas-sump repeat the same furnace, window and pipes on every screen.

   **Fix:** *swap* in paintings made for these rooms: a hallway with skirting, doors, a runner and a coat rack; a stairwell; a closet with a hanging rail and clothes; an under-sink cabinet interior; a back door; a coal and storage corner. Or paint one wide background per room so it doesn't tile.
5. **Plain coloured slabs that read as nothing** (noticeable). Solid blocks painted in a flat colour, sometimes with a glass sheen, that are no object:
   - bath-toilet/s0-0 and s0-1: teal slabs hanging from the ceiling, a grey glass box. The room is "The Toilet" and has no toilet.
   - bath-shelf/s1-0, bath-lair/s1-0
   - kit-counter/s1-0: purple box
   - kit-window/s1-0: red block
   - pan-jars: plain coloured rectangles as jars
   - laun-sink/s1-0
   - sun-lair/s0-1: dark-green mass with soil bands
   - liv-piano/s0-0: L girders and an empty frame

   **Fix:** *swap* each one for a real object of that size. The suggestions are in the room entries below.
6. **Furniture parts that don't reach the floor** (glaring). Legs, posts and pipes stop in mid-air, or a heavy object hovers:
   - liv-rug/s0-0: furniture legs hang from the ceiling
   - liv-lamp/s0-1: the lamp pole stops above its base
   - bas-furnace/lit/s1-2: the furnace floats about 4 tiles up
   - att-rafters/s2-1 and att-insulation/s2-1: planks hang down and stop
   - stu-desk/s0-1: the desktop has no legs
   - kit-table: the table has no legs
   - sun-bench/s0-1: the bench has no legs

   **Fix:** extend the art to the floor, or *swap* to something that hangs from above or sits on the floor.

---

## Zone 00: The Tank

### tank-cup (`tank-cup/s0-0.png`)
- **minor**: The feeder cup is 6x2.5 tiles (15x6 cm); a real feeder or water dish in a gecko tank is 5–8 cm. *Swap* to a shallow jar-lid dish about 3 tiles wide, or keep it as a large water dish.
- Looks right: the stone ledge, the plant in its rock, the sand and the glass.

### tank-sand (`tank-sand/sheet.png`)
- **minor**: The sand is cut into square vertical steps (s1-0); loose sand can't hold a vertical edge. *Swap* the step edges to slumped slopes or half-buried rocks and slate.
- Looks right: Duchess at 8 tiles (20 cm, real 20–25 cm), the basking rock (15 cm), and the log hide (9 cm).

### tank-decor (`tank-decor/s0-0.png`, `s0-1`)
- **noticeable**: Floating dark metal ledges (pattern 1) pass straight through the plant's leaves (s0-0). *Swap* to suction-cup reptile ledges stuck to the glass, or cork bark pieces. Move them clear of the plant.
- Looks right: the water dish (10x5 cm), the plank, and the plant.

### tank-lid (`tank-lid/s0-0.png`)
- **noticeable**: Floating ledges (pattern 1). Same fix as tank-decor.
- Looks right: the mesh lid, the lid cup (6 cm), and the wooden block.

## Zone 01: Bedroom

### bed-carrier (`bed-carrier/s0-0.png`)
- Looks right: the carrier (15 cm), the night light, the floor items, the nightstand and the block behind.

### bed-underbed (`bed-underbed/sheet.png`)
- **noticeable**: A floating dark bar with a spool on it, under the bed (s1-0). *Swap* to a bed-slat crossbar with a support leg, or drop it for a storage box on the floor.
- **minor**: The teal book stack is 5x2 tiles (12x5 cm); real books are 15–23 cm wide. Widen it to about 7 tiles, or call it a stack of notebooks.
- Looks right: the bed-frame underside, the boot-and-sock hiding spot, the spools and the red book.

### bed-rug (`bed-rug/s0-0.png`, `s1-0`)
- **noticeable**: The bunk-bed ladder is 12 tiles wide (30 cm, right), but its rungs are 2 tiles (5 cm) apart. A real one has rungs 25–30 cm apart, so this reads as a giant toy or drying rack. It also runs through the ceiling. *Swap* the picture to a wooden clothes-drying rack or a slatted shoe rack, where 5 cm spacing is real. Or keep "bunk ladder" with rungs drawn thicker and the in-between bars drawn as a rope net.
- **noticeable**: The ant is 0.8 tiles (2 cm); a house ant is 3–10 mm. This is a creature: draw it at about 0.4 tiles, or keep it big for readability and note the choice.
- Looks right: the toy blocks (5x10 cm), the spools, the marbles, and the painted toy chest, car and nightlight.

### bed-desk (`bed-desk/sheet.png`)
- **noticeable**: Small coloured "drawers" with pairs of brass knobs stick out of the side of the drawer unit (s0-1, s0-2). Drawers open from the front, not the side. *Swap* to books jutting from a bookcase side, or pegboard trays hung on the desk's side.
- **noticeable**: A ladder of floating ledges next to the rocket mobile (pattern 1).
- Looks right: the drawer cabinet (30 cm wide), the spool, the tissue box, the open book.

### bed-closet (`bed-closet/sheet.png`)
- **noticeable**: Nothing in it looks like a closet. The bedroom painting tiles six times (pattern 4), and there is no hanging rail, hangers or clothes. *Swap* in a closet painting: a hanging rail, coats, a shoe row.
- **noticeable**: The cardboard-box staircase (s0-1) uses boxes 2–3 tiles wide and up to 11 tiles tall (5x28 cm), like tall skinny towers; real storage boxes are wider than tall. *Swap* to stacked shoeboxes (13x8 tiles each) or a shoe rack in steps.
- **noticeable**: Floating grey slabs (s0-0 and s2-0) and floating ledges (pattern 1). *Swap* the slabs to a closet shelf on brackets and a hat-box on a shelf.
- **minor**: The jumping spider is 1.5 tiles (4 cm); a real one is 0.5–1 cm.
- Looks right: the long striped sock (20 cm), the boot.

### bed-bedtop (`bed-bedtop/s1-1.png`, `sheet.png`)
- **glaring**: The pillows are upright pillar blocks: 6x2, 4x4, 4x6 and 4x8 tiles (up to 10x20 cm, standing on end) (s1-1). A real pillow is 50x70 cm and lies flat. *Swap* to things on a bed that are that size and stack like steps: folded T-shirts, a stack of picture books, a stuffed toy, a jewellery box. **REAL FIX** if they must stay pillows: one or two real pillows, 20x6 tiles each, lying flat as a soft hill.
- **noticeable**: A double-door wardrobe stands on the mattress at the right (s1-0, s1-1). *Swap* to the bed's headboard (wooden panel, no knobs), or a nightstand beside the bed rather than on it.
- **minor**: A floating grey slab (s1-0). *Swap* to a shelf on brackets on the wall.
- Looks right: the quilt mattress (45 cm, a tall bed but fine), the tent book, the plaid cushion as a cushion.

### bed-dresser (`bed-dresser/s1-1.png`, `s0-0`)
- **glaring**: The chest of drawers is 13x10 tiles (32x25 cm), with drawers 6 cm tall. A real dresser is 80–120 cm wide and 75–100 cm tall. The nightstand painted behind is bigger than it. The room is 36 tiles (90 cm) tall. *Swap* to a desktop drawer organiser or a jewellery chest, which really is about 30x25 cm, or **REAL FIX**: a full dresser about 30 tiles tall that the cricket climbs by its drawer pulls.
- **noticeable**: A staircase of floating ledges into the air (s0-0) (pattern 1).
- Looks right: the gecko tank on the painted nightstand, the floor spool, the ant (big, see bed-rug).

### bed-lair (`bed-lair/sheet.png`)
- Looks right: Duchess awake (22 cm), the tank, the cup holding Stripe (15 cm), the log hide, the grey post with ledges, the plant.

## Zone 02: Bathroom

### bath-door (`bath-door/s0-0.png`)
- **noticeable**: A ladder of floating ledges in front of the shower curtain (pattern 1). *Swap* to towel-rail bars on wall brackets, or shower-caddy shelves on a pole.
- Looks right: the board over the floor hole, the cup, the drain.

### bath-steam (`bath-steam/s0-1.png`)
- **noticeable**: The room is "The Radiator", but no radiator is drawn. *Swap* the floating-ledge ladder (s0-1) for a ribbed bathroom radiator, about 20x24 tiles (50x60 cm); its fins are the climb.
- **minor**: The tap lever on the tiled ledge is 4 tiles (10 cm), which is fine. Nothing else is wrong here.
- Looks right: the window, the tiled ledge, the wasp, the cistern pipe.

### bath-toilet (`bath-toilet/s0-1.png`, `s0-0`, `s1-1`)
- **glaring**: No toilet in "The Toilet". There are big flat teal slabs (8x10 tiles) hanging from the ceiling, teal posts, and a grey glass box 8x10 tiles (20x25 cm) (pattern 5). *Swap* the grey box to the toilet bowl and pedestal. A real toilet is 40 cm high (16 tiles); that would be a **REAL FIX** for the height, since the room is 36 tiles tall and has room. Swap the teal slabs to a hanging towel and the cistern.
- **minor**: A spool of thread on a bathroom shelf (s1-0) is odd. *Swap* to a soap pump, a toothbrush cup, or a toilet roll (11x10 cm, 4x4 tiles).
- **minor**: The silverfish is 1.2 tiles (3 cm); a real one is 1–2 cm.
- Looks right: the pipes, the shower curtain painting.

### bath-cabinet (`bath-cabinet/s0-0.png`)
- **noticeable**: The mirror cabinet is 10x5 tiles (25x12 cm); a real one is about 50x60 cm. *Swap* to a small toiletry box or a soap rack on the wall, or **REAL FIX**: a 20x24-tile mirror cabinet.
- Looks right: the hooks on the tiled wall, the soap dish, the towel rail painting.

### bath-sink (`bath-sink/sheet.png`)
- **noticeable**: The basin tap is 1.6 tiles (4 cm) tall; a real one is 15–20 cm (6–8 tiles) (s0-0). *Swap* to a bigger tap, about 6 tiles tall.
- **noticeable**: The soap dish and crumbs sit on floating ledges over the basin (pattern 1). *Swap* to a toothbrush holder and soap dish on the splash-back ledge.
- Looks right: the vanity cabinet (37x80 cm, a good size), the counter, the sponge, the silverfish.

### bath-shelf (`bath-shelf/sheet.png`)
- **noticeable**: A grey glass block (s1-0) and a blue box on the floor (s0-0) read as nothing (pattern 5). *Swap* to a bathroom scale (30x5 cm, 12x2 tiles) and a laundry hamper lid or a toilet-roll stack.
- **minor**: The striped "cushion" on the shelf (s0-0) works if read as a folded towel, but at 15x5 cm it is small; a folded towel is about 30x8 cm.
- Looks right: the plank shelf, the pipes.

### bath-lair (`bath-lair/sheet.png`)
- **noticeable**: Chikchak is 10 tiles (25 cm); a real house gecko is 10–12 cm. This is a creature: about 5–6 tiles would be true. Keep her large and note it, or scale her down.
- **noticeable**: The second screen (s1-0) has teal columns and a rung-ledge ladder that read as nothing (pattern 5). *Swap* to the radiator and towel rail.
- Looks right: the long plank shelf, the steam, the floor drains.

### bath-tub (`bath-tub/sheet.png`)
- **noticeable**: The room is "Inside the Tub", but the background paints a whole claw-foot tub from outside (s0-0, s1-0). *Swap* the background to the tub's inside: curved enamel wall, the tap end, the plug chain.
- **minor**: A floating wooden board with a soap dish at the right edge (s0-0). *Swap* to a bath caddy bridged across the tub rim.
- Looks right: the water depth, the snail, the sponge (12 cm).

## Zone 03: Kitchen

### kit-fridge (`kit-fridge/sheet.png`)
- **minor**: The fridge is 28x50 tiles (70x125 cm); a real one is about 70x170 cm. It is also a plain grey slab with no handles or door split.
- **noticeable**: The pill bug is 2 tiles (5 cm); a real one is 1–1.5 cm (creature).
- **minor**: A water tray between two grey posts (s0-2) reads as nothing. *Swap* to a pet water bowl or a drip tray.
- Looks right: the tall wood cabinets, the wall plank shelves, the windowsill items.

### kit-stove (`kit-stove/s0-0.png`, `s1-0`)
- **noticeable**: The "oven" is 17x8 tiles (42x20 cm), mounted mid-wall with an open gap below it. It reads as a microwave, and the room called "The Stove" has no hob or burners. *Swap* to a wall-mounted microwave over a range hood, or **REAL FIX**: put a real stove (60 cm wide, 90 cm tall: 24x36 tiles) on the floor with its hob as the top platform.
- **noticeable**: A ladder of floating ledges at the right (pattern 1).
- Looks right: the wooden spoon (30 cm), the roaches, the cabinet.

### kit-counter (`kit-counter/s0-0.png`, `s1-0`)
- **glaring**: The olive upper cabinet is 13x3 tiles (32x7 cm) with doors and knobs; real wall cabinets are 70 cm tall. *Swap* to a long wall shelf or a knife magnet strip, which can be 7 cm tall.
- **noticeable**: A purple-grey floating box (s1-0, 7x2 tiles) reads as nothing. *Swap* to a toaster (30x20 cm, 12x8 tiles) standing on the counter, or a bread bin.
- **minor**: Hob burner rings set into the counter floor (s0-0) are odd. Drop them or *swap* to drawer pulls.
- Looks right: the spice rack (6x4 tiles), the wooden box, the flies.

### kit-sink (`kit-sink/sheet.png`)
- **noticeable**: The kitchen tap is 1.5 tiles (4 cm) tall; a real one is 25–30 cm (10–12 tiles). *Swap* to a tall gooseneck tap that can be a perch.
- **minor**: The spice rack is 4x3 tiles (10x8 cm); a real one is 30 cm.
- **noticeable**: Floating shelf ledges (pattern 1).
- Looks right: the tokay gecko (30 cm, correct), the basin (25 cm), the cabinets, the jar trap.

### kit-undersink (`kit-undersink/sheet.png`)
- **noticeable**: The room is "under the sink", but the background is the open kitchen with the fridge (pattern 4). *Swap* in an under-sink cabinet interior: back panel, cleaning bottles, the trap.
- Looks right: the drain pipes (7 cm), the sponges, the roach.

### kit-window (`kit-window/sheet.png`)
- **noticeable**: The "window sill" is a plank in mid-wall, with the window painted far above it. *Swap* the background so the window sits right above the sill.
- **noticeable**: A red block floating by the pans (s1-0) reads as nothing. *Swap* to a hanging pot-holder or a trivet on a hook.
- **minor**: A potted herb drawn without its pot (s1-0, s2-0). Add the pot.
- Looks right: the hooks, the wooden spoon, the flies.

### kit-table (`kit-table/sheet.png`)
- **noticeable**: There is no table. A long plank sits 9 tiles (22 cm) above the floor with no legs (s0-0). A kitchen table top is 75 cm (30 tiles) up, and the room is 36 tiles tall. **REAL FIX**: raise the top to about 28–30 tiles and draw the table legs and a chair; or *swap* to a low bench or footstool (22 cm is right for a step stool) with legs.
- **noticeable**: The background is the fridge corner repeated six times (pattern 4).
- Looks right: the floor lids, the cloth tents, the beetles, the dishwasher-like block (s2-1).

### kit-pantrydoor (`kit-pantrydoor/sheet.png`)
- **noticeable**: The room is "The Back Door" but has no door; the background is the same fridge painting. *Swap* in a back-door background: door, mat, boots.
- **noticeable**: A ladder of floating ledges (s1-1) (pattern 1). *Swap* to a coat rack or a shoe rack.
- Looks right: the bottle cap, the water strips.

## The Hall

### hall-top (`hall-top/sheet.png`)
- **noticeable**: Bedroom background (pattern 4).
- Looks right: the plank, the post, the smoke alarm.

### hall-floor (`hall-floor/sheet.png`, `s0-1`)
- **glaring**: A dark brown post and a grey slab run straight through the painted dehumidifier (s0-1). Move the post and slab clear of it, or *swap* the post to the dehumidifier's own handle and side.
- **noticeable**: Bedroom background (pattern 4).
- **minor**: The robot vacuum is 9x2 tiles (22x5 cm); a real one is 33x9 cm (request 24 sized it; fine).
- Looks right: the dehumidifier (22x45 cm), the dock tower, the floor cushion.

## The Stairs

### stair-landing (`stair-landing/sheet.png`)
- **noticeable**: Study background (pattern 4), and a floating-ledge ladder (pattern 1).
- Looks right: the newel post with the tent book, the plant, the pin, the hooks.

### stair-flight (`stair-flight/s0-0.png`, `s1-0`, `sheet.png`)
- **glaring**: The stairs are floating 2x1-tile blocks (pattern 3).
- **noticeable**: Study background with a globe and maps (pattern 4).
- Looks right: the cork, the spool, the sock.

### stair-foot (`stair-foot/sheet.png`)
- **glaring**: Floating block stairs (pattern 3).
- **noticeable**: Study background (pattern 4).
- Looks right: the pillow on the floor (13x3 tiles), the boot.

## The Chimney

### chim-flue (`chim-flue/s0-1.png`, `sheet.png`)
- **glaring**: Miniature brick texture next to the flue's painted bricks (pattern 2).
- **minor**: A spool tower with a rope ladder and a nest in a chimney alcove (s0-1) is odd. If it is a mechanic, fine; otherwise *swap* to a soot-covered bird's nest on a ledge.
- Looks right: the flue width (20 cm), the jutting brick ledges.

### chim-top (`chim-top/sheet.png`)
- **noticeable**: Miniature brick texture (pattern 2).
- Looks right: the twig nest, the ledges.

### chim-ash (`chim-ash/sheet.png`)
- **noticeable**: Miniature brick texture (pattern 2).
- Looks right: the dark ash pit.

## Zone 04: Pantry

### pan-door (`pan-door/sheet.png`)
- **noticeable**: Floating ledges (s0-0) (pattern 1). *Swap* to pantry shelves fixed to the side wall.
- **minor**: A 4x14-tile (10x35 cm) wooden door with a knob (s0-1, right) is far too small for a door. *Swap* to the pantry door's edge running floor to ceiling, or a bread board leaning on the wall.
- Looks right: the wooden spoon (32 cm) on the shelf with its leg, the jars.

### pan-high (`pan-high/s0-0.png`)
- **noticeable**: Cereal stands as a 6x6-tile cube of loose O's; loose cereal can't hold a cube. *Swap* to a torn cereal box (6x10 tiles) spilling O's, with the breakable part being its torn side.
- **noticeable**: The ant is 1.5 tiles (4 cm); a real one is 0.5–1 cm (creature).
- Looks right: the paper bag, the clear box, the corks, the onion nets.

### pan-floor (`pan-floor/sheet.png`)
- Looks right: the spice rack, the pasta shells, the lids, the beetles, the cardboard box (37x17 cm), the bread loaves, the shelf.

### pan-shelves (`pan-shelves/sheet.png`)
- **minor**: The red ant is large (creature, see pan-high).
- Looks right: the big drawers and cabinets, the onion and potato nets, the spice rack, the tack strip.

### pan-jars (`pan-jars/s0-1.png`, `s1-1`)
- **noticeable**: The "jars" are plain coloured translucent rectangles: blue 4x5, yellow 5x6, lilac 6x7 and grey 6x16 tiles (up to 15x40 cm). They have no lids, necks or contents (pattern 5). *Swap* to real jars with lids and contents (rice, lentils, pasta, flour). Make the tall one a 30 cm spaghetti jar (12 tiles).
- Looks right: the background jars and bags, the shelf above.

### pan-lair (`pan-lair/sheet.png`)
- **noticeable**: A 4x6-tile grey door with a knob stands on the top shelf (s1-0). *Swap* to a tin canister or a tea caddy.
- Looks right: the crested gecko (22 cm), the jar with a cricket, the spice rack, the lids, the fly swarm.

## Zone 05: Laundry

### laun-stairs (`laun-stairs/s0-0.png`)
- **noticeable**: The "stairs" are 2–3-tile crates stepping up 2 tiles at a time to a 32x9-tile block (pattern 3).
- Looks right: the long sock (27 cm), the earwigs.

### laun-sink (`laun-sink/s0-0.png`, `s1-0`)
- **noticeable**: The utility sink is a grey basin 9x3 tiles (22x7 cm) set on a crate and two tins. A real one is 50–60 cm wide and stands on legs about 90 cm tall. **REAL FIX**: a big tub on legs (24 tiles wide, top about 30 tiles up), or *swap* to a plastic wash bowl (fits 22 cm) on an upturned crate.
- **noticeable**: A grey box on two grey legs and a purple arch "doorway" with a knob (s1-0) read as nothing. *Swap* to a step stool and a pet door.
- Looks right: the blue cardboard box, the mouse hole, the background socks.

### laun-dryer (`laun-dryer/sheet.png`)
- **noticeable**: Floating-ledge ladder at the right (pattern 1). *Swap* to the dryer vent hose.
- Looks right: the dryer (52x60 cm, a bit short but reads well), the drum cutaway, the socks, the spool, the boxes.

### laun-basket (`laun-basket/s0-1.png`)
- **noticeable**: The laundry basket is a blue-striped slab between two wooden posts (16x8 tiles, 40x20 cm). It reads as a mattress, not a wicker basket. *Swap* to a wicker basket picture with the clothes heaped on top.
- **minor**: A floating-ledge ladder and a plain grey slab at the left.
- Looks right: the cushions, the socks.

### laun-washer (`laun-washer/sheet.png`)
- **noticeable**: The "plaster rubble" breakable block (s1-0) is drawn with the cereal-O texture. *Swap* to plaster chunks and dust.
- **noticeable**: A free-standing rectangle of water with no container (s1-0, right). *Swap* to a washing-up tub or a puddle on the floor.
- Looks right: the cardboard boxes, the earwigs, the socks.

### laun-shelf (`laun-shelf/s0-0.png`)
- **noticeable**: The "SUDS" detergent box is 2x2 tiles (5 cm); a real one is 20–30 cm. *Swap* to a detergent pod tub or a stain-stick (5 cm is right for those), or scale the box up.
- **minor**: The plain yellow, blue and pink blocks would read better with labels (detergent, fabric softener).
- Looks right: the sponge, the shelves.

### laun-lair (`laun-lair/sheet.png`)
- **minor**: The smoke alarm sits on a wall plank (s2-0); smoke alarms go on ceilings.
- Looks right: the day gecko (22 cm), the ceiling duct, the coils.

## Zone 06: Living Room

### liv-armchair (`liv-armchair/s0-2.png`, `s0-0`)
- **glaring**: The playable "armchair" is a little red striped sofa, 16x6 tiles (40x15 cm) with 3x10-tile arms, on the floor. A painted armchair fills the background behind it. A real armchair is 80 cm wide, with the seat at 45 cm (18 tiles) and the arms at 65 cm (26 tiles). The room is 64x54 tiles (160x135 cm), so a real one fits. **REAL FIX**: draw the armchair at real size as the room's main climb: legs, then the seat cushion, then the arm, then the back.
- **noticeable**: A 4x8-tile wooden ladder leans on the sofa (s0-2). *Swap* to a footstool or a magazine rack.
- **noticeable**: A tent book on a floating ledge (s1-1) and a floating plank (pattern 1).
- Looks right: the wicker box, the plant, the fireplace and curtain paintings.

### liv-rug (`liv-rug/s0-0.png`, `lit/q1-0.png`)
- **glaring**: Two pairs of wooden furniture legs hang from the ceiling and stop 2–3 tiles above the floor, with nothing on top of them (s0-0) (pattern 6). *Swap* to table legs that reach the floor, with the tabletop as the ceiling. Or make them the fringe of a hanging throw.
- Looks right: the rug rucks and fringe (request 29), the robot vacuum (q1-0), the dust bunny.

### liv-basket (`liv-basket/sheet.png`)
- **minor**: A tall thin dark pole, 1x25 tiles, stands on the floor (s0-0). As a knitting needle (35 cm) it would be 14 tiles; draw it as one, leaning.
- Looks right: the sewing-basket compartments with felt, the spools (5 cm), the pin, the cracker strip.

### liv-piano (`liv-piano/s0-1.png`, `s0-0`)
- **glaring**: A strip of five piano keys, 11x1 tiles (27 cm), floats in mid-air with no piano; a real keyboard is 122 cm. **REAL FIX**: the piano itself (key bed 70 cm up, 28 tiles; 150 cm wide, 60 tiles), or *swap* to a toy xylophone or toy piano (27 cm is right) on the floor.
- **noticeable**: Big dark L-shaped girders and an empty square frame with a knob (s0-0, s0-1) read as nothing (pattern 5). *Swap* to the piano lid and music stand, and a picture frame on the wall.
- **noticeable**: The book stacks have books about 2.5x0.4 tiles (6x1 cm); real books are about 18x3 cm (7x1.2 tiles).
- Looks right: the TV remote on the floor (7x1 tiles, 17 cm: correct), the small two-drawer chest, the caterpillar.

### liv-lamp (`liv-lamp/s0-0.png`, `s0-1`)
- **glaring**: The playable floor lamp is a brass pole (2x19 tiles) with a flat 12-tile disc on top. The pole stops about 2 tiles above its base block (s0-1) (pattern 6), and there is no shade, although the painted lamp behind has a fringed one. Join the pole to the base and *swap* the disc to the lamp's shade, or its glass bowl.
- **noticeable**: The hearth brick block at the bottom right uses the miniature bricks (pattern 2).
- Looks right: the moth, the piano painting.

### liv-hearth (`liv-hearth/sheet.png`)
- **noticeable**: The fireplace is two 2-tile brick columns with brick ledges. There is no firebox opening, mantel or grate in the playable layer, and the bricks are miniature (pattern 2). *Swap* the columns to a fireplace surround with a mantel shelf as the top platform.
- **noticeable**: A floating-ledge ladder over the painted armchair (pattern 1).
- Looks right: the hearthstone block, the cork.

### liv-lair, Gargy's sofa (`liv-lair/sheet.png`)
- **glaring**: The sofa's seat cushions are 2 tiles high (5 cm), its arms 4x3 tiles (10x7 cm), and its backrest is a separate olive bar floating 9 tiles above with nothing joining it. A real sofa seat is 45 cm (18 tiles) up and the back is 85 cm (34 tiles). The painted armchair behind dwarfs it. **REAL FIX**: draw a whole sofa with the backrest joined to the seat. If the fight needs the low layout, *swap* to a floor futon or a pile of floor cushions (5 cm is right), and draw the high bar as a curtain rod or a picture rail.
- Already noted by the owner: the TV remote under the cricket is about 1 tile (Jam's perch), and the "coaster" is a 1x1-tile block (s1-0).
- Looks right: Gargy (20 cm), the popcorn and card box (request 31), the tents.

## Zone 07: Study

### stu-door (`stu-door/sheet.png`)
- **noticeable**: Zig-zag floating ledges (s0-1) (pattern 1). *Swap* to a bookcase side with shelf pins.
- Looks right: the door edge with its brass pull, the floor bits, the lamp.

### stu-desk (`stu-desk/s0-1.png`, `s1-1`)
- **noticeable**: The desktop is a 24-tile (60 cm) plank floating 9 tiles above the floor with no legs. The two-drawer pedestal under one end stops 4 tiles above the floor (pattern 6). **REAL FIX**: give the desk legs, or run the pedestal to the floor.
- **minor**: A 7x3-tile block of cereal on the desk. *Swap* to a crumbled biscuit or a cereal bowl.
- Looks right: the green box and books, the grey posts with ledges (they read as a shelf unit), the open book.

### stu-globe (`stu-globe/s1-0.png`)
- **noticeable**: The "hutch" is a glass-front cabinet 7x8 tiles (17x20 cm) standing on two blue push-pins as legs. A real hutch is 100+ cm, and pins aren't legs. *Swap* to a glass-fronted display box or a curio case (20 cm is right) standing on the floor, or on two cotton reels.
- Looks right: the upright books (7x25 cm), the book stack, the pen pots, the spider, the chest.

### stu-nook (`stu-nook/lit/sheet.png`)
- Looks right: the book stack, the ledges against the dark.

### stu-shelves (`stu-shelves/sheet.png`)
- Looks right: the book rows (books 2.5x25 cm, correct), the uprights and shelves, the pen pots, the hooks. This is the best-scaled room in the house.

### stu-window (`stu-window/s0-0.png`)
- **noticeable**: The ribbed radiator under the window is 12x5 tiles (30x12 cm); a real one is 50–60 cm tall. **REAL FIX**: make it about 20 tiles tall, or *swap* to a ribbed draught excluder or a skirting heater (12 cm is right).
- Looks right: the globe stand, the coat, the tent book.

### stu-lair (`stu-lair/sheet.png`)
- **noticeable**: Plank shelves 6–15 tiles wide float in a grid with no uprights or brackets. *Swap* to a bookcase (add its sides and back) or wall shelves on brackets.
- **minor**: Little plants on stones sit straight on the study floor. *Swap* to potted plants.
- Looks right: Mossy, the cage, the hooks, the corks.

## Zone 08: Sunroom

### sun-door (`sun-door/sheet.png`)
- **noticeable**: A ladder of floating green ledges (pattern 1). *Swap* to bamboo plant stakes and trellis.
- Looks right: the water saucer (10 cm), the aphids, the plant.

### sun-fern (`sun-fern/sheet.png`)
- **noticeable**: Floating green ledges in a staircase (s0-1) (pattern 1).
- Looks right: the plant on a shelf, the cracked shelf, the wasp.

### sun-canopy (`sun-canopy/sheet.png`)
- **noticeable**: The 128-tile room is all floating green ledges and rounded olive "log" bars in mid-air (pattern 1). *Swap* to leaves and stems of the painted plants, hanging-basket saucers on chains, and a plant-stand ladder.
- Looks right: the dead leaves on the bars, the soil floor, the wasps.

### sun-pots (`sun-pots/sheet.png`)
- **minor**: The floating ledge ladder at the right (s1-1).
- Looks right: the square terracotta planters (10–22 cm) with soil tops, the frog (4 cm), the saucer.

### sun-bench (`sun-bench/s0-1.png`, `s1-1`)
- **noticeable**: The potting bench is a long dark plank with a soil trough, floating 9 tiles up with no legs (s0-1) (pattern 6). Draw its legs, or **REAL FIX**: raise it to a real bench height of 36 tiles (90 cm) on legs.
- **noticeable**: An open-ended frame box (s1-1) reads as nothing. *Swap* to a seed-tray rack.
- Looks right: the seed trays, the saucer, the sound hole.

### sun-glass (`sun-glass/s1-0.png`)
- **noticeable**: A big brick wall block (16x9 tiles) with a steel pipe in a glass sunroom uses the miniature bricks (pattern 2). *Swap* the bricks; the house's back wall is fine there.
- **noticeable**: The ladybird is 1.5 tiles (4 cm); a real one is 0.7 cm (creature).
- Looks right: the long wooden beam, the plants.

### sun-lair (`sun-lair/s0-0.png`, crop `.gamegen/scale-audit/sun-lair/s0-0.png` lower left)
- **noticeable**: A spray-bottle trigger head floats in mid-air by a pot, misting, with no bottle under it (s0-0). The head is 1 tile; a real head is about 6 cm (2.5 tiles), and the bottle under it would be 25 cm. *Swap* to the whole spray bottle standing on the pot's rim or on the floor.
- **noticeable**: The lower half (s0-1, s1-1) is a plain dark-green mass with striped soil bands and a bars grate (pattern 5). *Swap* to a planter trough, or soil in a raised bed.
- Looks right: the flying gecko (15 cm), the leaves, the hooks.

## Zone 09: Basement

All shots are in `<room>/lit/`, with the darkness off for the audit.

### bas-stairs (`bas-stairs/lit/sheet.png`)
- **glaring**: The basement stairs are 3x0.4-tile floating slats rising 1 tile each, while a real staircase is painted behind (pattern 3).
- Looks right: the beam, the spool, the sock, the cap, the spiders, the pull-chain.

### bas-storage (`bas-storage/lit/sheet.png`)
- **noticeable**: The floor "storage boxes" are 2–3-tile cubes (5–7 cm, matchbox size) (s0-1, s1-1, s2-1). *Swap* to paint tins, jam jars, or small parcels (5–7 cm fits those).
- **noticeable**: The furnace background repeats identically on the three lower screens (pattern 4).
- Looks right: the upper row of cardboard boxes (27x10 cm) on the long shelf, the lid, the cork, the beetles.

### bas-workbench (`bas-workbench/lit/sheet.png`, crop of `lit/s1-1`)
- **noticeable**: A ribbed grey metal box hovers about half a tile above a strip of tacks with nothing under it (lit/s1-1). If it moves, fine; if not, stand it on something or hang it from a hook.
- **minor**: The firefly is 2 tiles (5 cm); a real one is 1–2 cm. The background repeats (pattern 4).
- Looks right: the underside of the benchtop with its joist stubs, the screw hooks, the paint tin.

### bas-sump (`bas-sump/lit/sheet.png`)
- Looks right: the water channel, the raft, the pipe stubs, the centipede (6 cm). The background repeats (pattern 4).

### bas-coal (`bas-coal/lit/sheet.png`)
- **noticeable**: The coal is a flat black 12x8-tile rectangle hanging off the brick wall, its bottom 4 tiles above the floor (lit/s0-1, s1-1). *Swap* to a heaped coal pile in a bin that reaches the floor.
- **noticeable**: Coal lumps are square black blocks floating in a diagonal (lit/s0-1). *Swap* to coal scuttles or bricks stacked on the floor.
- **noticeable**: The top half is a solid wall of miniature bricks (pattern 2).
- Looks right: the chute of grey pipe brackets, the grate.

### bas-furnace (`bas-furnace/lit/sheet.png`)
- **glaring**: The playable furnace (a dark steel box, 17x18 tiles = 42x45 cm, with a glowing grate) hangs with its bottom about 4 tiles above the floor (lit/s1-2) (pattern 6). A real furnace is 120–150 cm; the room is 135 cm tall. **REAL FIX**: stand it on the floor and make it taller.
- **noticeable**: Flue pipes and two vertical pipes stop in mid-air above the floor (lit/s0-2).
- **noticeable**: A 5x5-tile wooden doorway with a grey door stands on a pipe (lit/s0-1). *Swap* to an inspection hatch on the duct.
- Looks right: the thermostat dial, the spool, the background furnace.

### bas-chimney (`bas-chimney/lit/sheet.png`)
- **noticeable**: Miniature brick texture (pattern 2).
- **noticeable**: The chimney swift is about 2 tiles (5 cm); a real one is 12 cm long. It also perches upright on a duct, where swifts cling to walls.
- Looks right: the duct, the sound hole, the ledge ladder.

### bas-lair, Ember (`bas-lair/lit/sheet.png`)
- **noticeable**: A brick bridge 28 tiles long and 2 tiles thick spans the room in mid-air, in miniature bricks (lit/s0-0). *Swap* to a steel beam or a wooden joist.
- Looks right: Ember (20 cm), the stones, the grill.

## The Dragon's Lair (and the link)

### lair-gap (`lair-gap/lit/sheet.png`)
- Looks right: the furnace back, the pull-chain bulb, the grate, the coin pile, the brick side.

### dragon-lair (`dragon-lair/s2-1.png`, `s2-0.png`, `sheet.png`)
- **glaring**: The bearded dragon's beard picture is cut off by a hard straight horizontal edge across the middle of the screen (s2-1). This is a drawing bug: the sprite is clipped or the sheet is cropped.
- **glaring**: The dragon's head is about 16 tiles (40 cm) with a 3-tile eye, and the beard is 20+ tiles. A real bearded dragon is 45–55 cm long with a 9 cm head (3.5 tiles), so this is about 4x real. As a boss reveal it may be intended; if so, say so in the design. Otherwise draw a whole dragon about 20 tiles long lying on the hoard.
- **noticeable**: The hoard terrain is a cereal-O texture (pieces 1 cm, right for cereal), but the dragon says "Not one coin". *Swap* to a coin, button and bottle-cap texture.
- **noticeable**: Floating dark ledges in the air (s0-0) (pattern 1).
- **minor**: Buttons are 1.5 tiles (4 cm); real ones are 1–2.5 cm.
- Looks right: the coin stacks, the tents, the basement painting.

## Zone 10: Attic

### att-entry (`att-entry/sheet.png`)
- **noticeable**: The bats are about 1 tile (2.5 cm); a real small bat is 8–10 cm in body with a 20–25 cm wingspan (creature).
- **noticeable**: Floating-ledge ladder (s0-1) (pattern 1).
- Looks right: the big roof beam, the books, the spool, the window and trunk paintings.

### att-rafters (`att-rafters/sheet.png`)
- **noticeable**: A vertical plank hangs from the rafter and stops in mid-air (s2-1) (pattern 6). Run it to the floor as a roof post.
- Looks right: the dress form, the lantern, the rolled rug, the books, the steel coil (request 30), the wasp.

### att-trunks (`att-trunks/sheet.png`)
- **glaring**: The playable "trunks" are 7x5-tile boxes (17x12 cm) with big brass handles, standing in front of painted steamer trunks ten times their size. A real trunk is 90x50x50 cm (36x20 tiles). The room is only 18 tiles (45 cm) tall. *Swap* to tackle boxes, cigar boxes or a sewing box (17x12 cm fits), with a handle to match. The **REAL FIX** is a taller room with one real trunk as the climb.
- Looks right: the cloth tents and belts (request 29), the beetles, the ant.

### att-insulation (`att-insulation/sheet.png`)
- **noticeable**: A brick chimney column in miniature bricks (s1-1) (pattern 2).
- **noticeable**: A vertical plank hangs from a beam and ends in mid-air (s2-1) (pattern 6).
- **minor**: The room is "The Attic Fan", but no fan is drawn.
- Looks right: the insulation batt (27x55 cm), the vent duct, the spring.

### att-boxes (`att-boxes/sheet.png`)
- **noticeable**: The stepped cardboard boxes are 3–4 tiles wide and 8–16 tiles tall (8x40 cm), like skinny towers (s0-1, s1-1). *Swap* to a stack of shoeboxes and archive boxes, wider than tall, stepping up.
- **minor**: Push-pins stick into empty air (s2-1, s3-1). Put them into a rafter or a board.
- **minor**: Floating-ledge ladder (pattern 1).
- Looks right: the big box (13x5 tiles), the books, the spool, the cap.

### att-hatch (`att-hatch/sheet.png`)
- Looks right: the books, the spool, the cap, the cork, the remote, the floor hatch.

### att-lair, Nana (`att-lair/sheet.png`)
- **glaring**: Nana's head alone is about 12 tiles (30 cm), with 5-tile hands. She sits at the same screen spot in every camera position (a camera-locked backdrop). The largest real gecko (Leachianus) is about 36 cm nose to tail with a 7 cm head, so she is 4–5x real. If she is meant to loom, say so in the design. Otherwise draw her about 14 tiles long on the trunks.
- **noticeable**: The brick column is in miniature bricks (pattern 2), and floating ledges cross her body (pattern 1).
- **minor**: The glass tumbler is 1.5 tiles (4 cm); a real one is 10 cm.
- Looks right: the bell, the tuning fork, the trunks, the cork, the spool.

---

## Top 15 most glaring problems

1. **Stairs made of floating blocks** (pattern 3): stair-flight/s0-0, stair-foot/s0-1, bas-stairs/lit/s0-1, laun-stairs/s0-0. The house's staircases are not stairs. **REAL FIX**: true 7x10-tile steps with a carpet runner or banister to climb.
2. **Gargy's sofa** (liv-lair/sheet): 5 cm seat, 10 cm arms, a backrest floating with nothing joining it. **REAL FIX**: a whole sofa at real size, or a floor futon.
3. **The armchair** (liv-armchair/s0-2): a 40 cm toy sofa in front of a painted armchair. **REAL FIX**: the real armchair as the room's climb (the room is big enough).
4. **The chest of drawers** (bed-dresser/s1-1): 32x25 cm, with 6 cm drawers. *Swap* to a desktop drawer organiser, or **REAL FIX** a full dresser.
5. **The attic trunks** (att-trunks/sheet): 17 cm boxes in front of painted steamer trunks. *Swap* to tackle or cigar boxes.
6. **The furnace hovers 4 tiles off the floor** (bas-furnace/lit/s1-2), and at 42 cm is a third of real size. **REAL FIX**.
7. **The dragon's beard is cut off by a hard edge** (dragon-lair/s2-1): a drawing bug.
8. **Miniature brick texture** (pattern 2; chim-flue/s0-1 crop): bricks at 1/15 real size, next to painted bricks of a different size. One texture swap fixes every room.
9. **Furniture legs hanging from the ceiling** (liv-rug/s0-0).
10. **The floor lamp's pole floats above its base and has no shade** (liv-lamp/s0-1).
11. **Pillows as upright 10x20 cm pillars on the bed** (bed-bedtop/s1-1).
12. **A post and slab driven through the dehumidifier** (hall-floor/s0-1).
13. **"The Toilet" with no toilet**, only teal slabs and a glass box (bath-toilet/s0-1).
14. **Piano keys floating with no piano** (liv-piano/s0-1). **REAL FIX**: the piano, or *swap* to a toy piano on the floor.
15. **Boss scale: the bearded dragon's head (40 cm) and Nana's head (30 cm)** (dragon-lair/s2-0, att-lair/sheet) are 4–5x real. Decide whether this is intentional looming; if not, redraw.

Close runners-up:
- the 7 cm kitchen wall cabinets (kit-counter/s0-0)
- the floating-ledge pattern across about 45 rooms (pattern 1)
- the desk with no legs (stu-desk)
- the backgrounds borrowed from other rooms (hall, stairs, closet; pattern 4)

## Counts

These count findings in the room entries above. The six house-wide patterns are counted once each (patterns 2, 3 and 6 as glaring; 1, 4 and 5 as noticeable). The room entries that point back to a pattern are counted too, since each is a place to fix.

| Severity | Count |
|---|---|
| glaring | 22 (3 patterns + 19 room entries) |
| noticeable | 98 (3 patterns + 95 room entries) |
| minor | 32 |

Rooms with nothing wrong (looks right): bed-carrier, bed-lair, pan-floor, stu-nook, stu-shelves, bas-sump (except the background repeat), lair-gap, att-hatch. Nearly right: tank-cup, tank-sand, pan-shelves, laun-dryer, sun-pots, liv-basket.
