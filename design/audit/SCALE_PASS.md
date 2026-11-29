# Scale pass (#65): the merged plan

Sources: `design/audit/scale-inventory.md` (from code and data: 255 entries, 12 proposed fix areas) and
`design/audit/scale-rooms.md` (by eye, room by room: 152 findings, shots in `.gamegen/scale-audit/<room>/`). Where the two
disagree I checked the code and the shots; the outcome is in "Where the audits disagree" below. Nothing in the game was
changed for this plan.

**The rule (#65):** 1 tile = 2.5 cm = one cricket. Everything drawn should be a sensible size next to that, and make sense
where it sits.

**The owner's guidance:** a new picture or a different item is often best, "especially if 'does this item make sense here?'
fails", as long as it fits the space. Where nothing sensible fits, do the better fix (resize, move or reshape): "we don't want
to just accept nonsense to avoid a better fix".

In this plan, **SWAP** means a new picture or item in the same space, with no level change. **REAL FIX** means a resize, a
move or a reshape.

---

## 1. Summary (one screen)

**What the audits found.** The scenery, hiding spots, springs and popcorn sized in requests 28, 29 and 31 hold up. What's
left falls into four groups:

1. **Furniture at a quarter to half its height.** Gargy's sofa has a 5 cm seat. The armchair is 12 cm tall. The dresser is
   45 cm tall with Duchess's tank floating over it. The kitchen table is 45 cm tall with no legs. Also the toilet, the
   floor lamp, the piano, the furnace, the workbench, the potting bench and the attic trunks.
2. **Props drawn about 1 tile tall, whatever they are.** Gargy's TV remote is 3.4 cm. The jam jar is 3 cm. Peridot's lamp
   shades are 3.75 cm. Also Nana's bell and glass, the thermostat locks, the chimney damper and the music box.
3. **Creatures drawn cricket-sized, whatever they are.** The aphid, weevil and ant are each 2.5 cm, the ladybug is 4 cm, and
   the dust mites are cartoon blobs. Beep the smoke alarm, Soot the swift and Velvet the bat are drawn *too small*.
4. **Three bosses far over life size.** Chikchak is 1.5x, Nana about 2x and Barty's head about 4–5x. The other seven geckos
   are true to life.

**Six house-wide patterns** (one fix each covers many rooms):

| Pattern | How much | Area |
|---|---|---|
| Floating ledges: thin bars on little brackets in mid-air, often stacked as ladders | ~45 rooms | A2 |
| Brick texture at about 1/7 of real size, next to painted bricks at true size | 12 rooms | A1 |
| Stairs drawn as diagonals of floating 5 cm blocks or slats | 5 rooms | A18 |
| Backgrounds borrowed from another room (the Hall shows the bedroom; the stairs show the Study) | ~12 rooms | A4 |
| Plain coloured slabs that are no object (the "toilet" is a grey glass box) | ~15 spots | A5 |
| Legs, posts and pipes that stop short, and heavy things that hover | ~10 spots | A3 |

**What passed.**
- Earlier passes: all the decor sizes, hiding spots, the coil spring, the popcorn and the card box.
- Seven of the ten geckos, at true length: Duchess, Big Tok, Lashes, Gargy, Kite, Ember and the practice gecko.
- Most crawling enemies: the cockroach, silverfish, wolf spider, house centipede, dust bunny and robot vacuum.
- The pickups.
- Most of the big kitchen and bathroom fittings: the counters, the range, the vanity, the tub and the bath radiator.
- Clean rooms: bed-carrier, bed-lair, pan-floor, stu-nook, stu-shelves (the best-scaled room in the house), bas-sump,
  lair-gap and att-hatch.

**The plan:** 18 fix areas. Twelve can be filed now. Six wait on one of 8 owner questions (section 3). The cheap,
render-only areas go first; the big reshapes (the dresser, the living-room furniture, the bosses, the Hall and stairs) go
last.

### Where the audits disagree (checked)

| Question | Inventory | Rooms | Checked | Right |
|---|---|---|---|---|
| Brick size | 46 x 20 px = 1.15 x 0.5 T (~1/7) | 0.6 x 0.3 T (~1/14) | `objpaint.js` brick default `course 20, brick 46`; chim-flue/s0-1 terrain bricks ~60 x 26 px at 53 px/T | **Inventory.** The rooms figure was probably taken off the half-scale sheet. The bricks are still far too small. |
| The chimney painting's bricks (inv. 7.14) | ~0.7 T, needs a 4x re-tile | painted bricks ~4 x 1.5 T, "the right size" | chim-flue/s0-1: the pale painted bricks are ~5.5 x 2.6 T | **Rooms.** The painting is about right and the terrain bricks should match it. Check `assets/bg` chimney far-a before re-tiling anything. |
| The dresser | 20 x 16 T (50 x 40 cm) on 2-T legs | 13 x 10 T (32 x 25 cm) | bed-dresser/sheet: about 20 x 16 T, bottom ~2 T above the floor with **no legs drawn** | **Inventory** on size. **Rooms** on how it reads: it hovers, and the nightstand painted behind it is bigger. |
| Kitchen table height | 18 T (45 cm) | 9 T (22 cm) | kit-table/sheet: the top sits ~17.5 T over the floor | **Inventory.** Still too low (a table is 30 T), with no legs. |
| Chikchak's length | 300 px = 7.5 T (18.75 cm) | 10 T (25 cm) | `chikchak.js:26` LEN 300; bath-lair/sheet ~7.5 T | **Inventory.** A real one is 5 T. |
| Barty's head | image 1000 px = 25 T wide | head ~16 T, eye 3 T | `barty.js:26`: the 25-T image includes the beard | **Both**: the head itself is ~16 T (40 cm), against a real 9 cm. |
| Gargy's sofa back | "back top 7 rows over the seat" | a separate bar floating 9 T above, joined to nothing | liv-lair/sheet: a bar ~6.5 T above the cushions, nothing joining it | **Both** on height. **Rooms** that it floats. |
| The toilet | bowl 12 x 8 T, cistern 16 x 12 T in look data | "no toilet": a grey glass box and teal slabs | bath-toilet/sheet: one grey porcelain block about 16 x 20 T, teal slabs hanging from the ceiling | **Rooms.** The look regions exist but don't read as a toilet on screen. |
| The piano | toy-piano SWAP fits the shape | "keys float, no piano; dark L girders" | liv-piano/sheet: dark L girders, a floating key strip and a framed box | **Both.** The toy-piano swap must paint a piano *body* over the girders. A key-face picture alone won't do. |
| bed-rug "rack" | shoe rack 12 x 16 T: SLIGHT | bunk-ladder rungs 5 cm apart, running into the ceiling | bed-rug/s0-0: 8 rungs 2 T apart, posts through the ceiling | **Rooms.** No shoe rack has 5 cm tiers. It should be a clothes airer. |
| Laundry basket | 17 x 12 T: OK | reads as a striped mattress | laun-basket/s0-1 | **Rooms** on how it reads (it needs a wicker repaint). **Inventory** on size. |
| Misting lift | brass nozzle on a feed pipe (true at the drawn size) | the whole spray bottle | sun-lair/s0-0: a trigger head in mid-air | **Inventory.** The pipe gives it support, keeps the size and works for every mister. |
| Closet steps | paperback stacks seen spine-on (fits) | shoeboxes 13 x 8 T (changes the level) | – | **Inventory.** It fits without a level change. |
| Attic box towers | 4 T wide: SLIGHT | skinny 8 x 40 cm towers: noticeable | att-boxes/sheet | **Rooms.** Use the same swap as the closet. |
| Ant size | 1 T worker, 1.35 T soldier (`enemies.js`) | 0.8 T, 1.5 T by eye | code | Use the code figures. |
| Recorded solution names | "zone-06-path" | – | `design/solutions/` | It is **zone-06-path-band** and **zone-06-path-glider**. |

**Found only by the rooms audit, all confirmed:**
- Barty's beard is cut off by a hard horizontal edge (dragon-lair/s2-1).
- A post and slab run through the Hall's dehumidifier (hall-floor/s0-1).
- Nana is locked to the screen: her x follows the camera centre (`nana.js:200-201`).
- The furnace hovers.
- The side-table legs in liv-rug stop above the floor.

---

## 2. Fix areas

Each area is one issue. **Decision?** names the owner question in section 3 that it waits on.

**Solutions** are the recorded runs in `design/solutions/`:
- "replay" means it should replay unchanged; run it as a check.
- "re-record" means the level or a hit box changes, so expect to record it again.
- `full-run` is always replayed at the end of a batch.

### A1. Bricks at real size (pattern)
- **Problem:** The brick painter draws bricks 1.15 x 0.5 T (2.9 x 1.25 cm). A real brick is 21.5 x 6.5 cm, about 8.6 x 2.6
  T. The cricket is the size of a brick, which makes every chimney and hearth look like a doll's house. It's worst in
  chim-flue/s0-1, where the flue's painted bricks (~5.5 x 2.6 T) sit beside the tiny terrain bricks. It also shows in
  chim-top, chim-ash, liv-hearth, liv-lamp, sun-glass, att-insulation, att-lair, bas-coal, bas-lair and bas-chimney.
- **Fix: SWAP** (render only).
  - Set the `brick` painter defaults to a course of ~104 px (2.6 T) and a brick of ~344 px (8.6 T), with mortar to match.
  - Brick shapes under 3 rows tall (ledges, rims, the 1 x 1 flue foot) get a single course of bricks laid on edge, so they
    still read as brick.
  - Match the colour and size of the painted chimney bricks.
- **Touches:** 12 rooms. Level: no. Solutions: replay link-chimney, fixer-chim-ash, zone-09-path, zone-09-boss and
  zone-10-boss. Art: none (code painter). **Small.**
- **Depends on:** nothing. The bas-lair brick bridge's swap to a steel beam is in A17.

### A2. Floating ledges get something to hang from (pattern)
- **Problem:** About 45 rooms have one-way planks drawn as thin dark bars with two tiny bracket feet, in mid-air. Often they
  are stacked six or more high as a ladder, or zig-zag up to something. Nothing in a house is screwed into thin air.
  Examples:
  - tank-decor/s0-0: the bars pass straight through the plant.
  - bed-dresser/s0-0: a zig-zag up to Duchess's tank.
  - bath-steam: "The Radiator" has a ladder of bars and no radiator.
  - kit-table: a ladder beside the dishwasher block.
  - Also laun-basket, stu-lair (a grid of shelves with no uprights), sun-canopy (128 tiles of them) and dragon-lair.
- **Fix: SWAP** (paint only; every one-way tile stays where it is). Each run of one-way tiles is drawn as something that
  can be there, chosen by place. This builds on `look.racks`, which already paints the bed-rug and liv-armchair slats as a
  rack between two uprights.
  - **Against a wall:** a wall shelf with a bracket screwed into a visible wall, skirting or cabinet side.
  - **Ladders of 4 or more:** one real climbable thing standing on the floor:
    - a bookcase side with shelf pins (stu-door, stu-lair, att-entry)
    - a ribbed radiator (bath-steam, bath-lair)
    - a towel rail or shower caddy (bath-door, bath-sink)
    - a clothes airer (bed-rug, laun-basket)
    - pegboard (bas-workbench, kit-pantrydoor)
    - a wire vegetable rack (kit-stove, kit-table)
    - the dryer vent hose (laun-dryer)
  - **In the tank:** suction-cup reptile ledges stuck to the glass, or cork bark slabs. Move them clear of the plant's
    leaves (this one is a 1-tile shift of decor, not of the ledges).
  - **In the Sunroom:** bamboo plant stakes and trellis slats, plant-stand tiers, hanging-pot saucers on chains, and leaves
    and stems of the painted plants.
  - **In the attic and basement:** short boards nailed across rafters or joists.
- **Touches:** ~45 rooms in every zone. Level: no. Solutions: replay all as a check. Art: a support painter with ~8 kinds,
  plus ~4 painted parts (radiator, airer, bookcase side, trellis). **Large** (wide, but repetitive).
- **Decision?** **Q1** (what floating ledges become). Bed-dresser's zig-zag goes with A11.

### A3. Legs, posts and pipes reach the floor; nothing hovers or passes through (pattern)
- **Problem:** Some heavy things hover and some supports stop in mid-air:
  - liv-rug/s0-0: the side table's legs come down from the ceiling and stop 2–3 T above the floor.
  - att-rafters/s2-1 and att-insulation/s2-1: planks hang from a rafter and end in the air.
  - bas-furnace/lit/s0-2: flue pipes and two upright pipes stop short of the floor.
  - bas-workbench/lit/s1-1: a ribbed metal box hovers over a strip of tacks.
  - att-boxes/s2-1 and s3-1: push-pins stuck into empty air.
  - hall-floor/s0-1: a dark post and a grey slab run straight through the painted dehumidifier.
- **Fix: SWAP and move decor.** No tiles change.
  - Extend the leg, post and pipe art to the floor. The attic planks become roof posts from rafter to floor.
  - Hang the metal box from a hook, or stand it on a tin.
  - Put the pins into a painted board or rafter.
  - Move the Hall's dehumidifier decor clear of the post and slab, which are the coat stand and the towel step.
- **Not here:** desks, benches, the kitchen table, the dresser, the furnace and the floor lamp hover too. Their fix comes
  with their swap or reshape (A11, A14, A16, A17).
- **Touches:** liv-rug, att-rafters, att-insulation, att-boxes, bas-furnace, bas-workbench and hall-floor. Level: no.
  Solutions: none. Art: paint only (~1 hook). **Small.**
- **Depends on:** nothing.

### A4. Every room gets its own background (pattern)
- **Problem:** About 12 rooms show a painting from somewhere else:
  - hall-top and hall-floor show the bedroom (rocket, kite, star lights).
  - The three stair rooms show the Study (globe, banker's lamp, maps).
  - kit-table, kit-pantrydoor and kit-undersink show the same fridge corner. "Under the sink" is an open kitchen and "The
    Back Door" has no door.
  - bed-closet is the bedroom painting tiled six times: six rockets, and no rail or clothes.
  - bas-storage, bas-workbench and bas-sump repeat one furnace, window and pipes on every screen.
  - bath-tub ("Inside the Tub") paints the whole tub from outside.
  - kit-window paints its window far above its sill.
- **Fix: SWAP.** New far paintings, or a re-mapping where one exists:
  - a closet (hanging rail, coats, shoe row)
  - an under-sink cabinet interior (back panel, cleaning bottles, the trap)
  - a back door (door, mat, boots)
  - the inside of a tub (curved enamel, the tap end, the plug chain)
  - a basement storage and coal corner, a second basement wall, and the kitchen window re-placed over its sill
  - **Later, after Q2:** a hallway (skirting, doors, runner, coat rack) and a stairwell. Their size depends on the Hall and
    stairs answer.
- **Touches:** ~12 rooms. Level: no. Solutions: none. Art: ~6 paintings now and 2 after Q2. **Medium.**
- **Depends on:** the hall and stairwell paintings wait on A18 (Q2). The rest is independent.

### A5. Plain slabs become real things (pattern)
- **Problem:** Solid blocks painted a flat colour, some with a glass sheen, read as nothing.
- **Fix: SWAP.** Each block gets an object painter at the same size:

| Room (shot) | Now | Becomes |
|---|---|---|
| bath-shelf/s1-0, s0-0 | grey glass block; blue floor box | bathroom scale (12 x 2 T); a toilet-roll stack |
| bath-lair/s1-0 | teal columns | the radiator body and a towel rail (with A2) |
| kit-counter/s1-0 | purple-grey box 10 x 2 T, floating | a kitchen-roll holder on the wall, roll on it (25–30 cm) |
| kit-window/s1-0 | red block by the pans | an oven glove on a hook |
| kit-fridge/s0-2 | water tray between grey posts | a pet water bowl on a mat |
| pan-jars | plain translucent rectangles (4 x 5 to 6 x 16 T) | jars with lids and contents: rice, lentils, flour, a spaghetti jar |
| pan-lair/s1-0 | a 4 x 6 T grey door on the top shelf | a tea caddy |
| laun-sink/s1-0 | grey box on two legs; purple arch with a knob | a step stool; a pet flap set in the skirting |
| laun-washer/s1-0 | a free-standing rectangle of water | a washing-up tub full of water |
| bed-closet/s0-0, s2-0 | floating grey slabs | a closet shelf on brackets; a hat box |
| bed-bedtop/s1-0 | floating grey slab | a wall shelf on brackets |
| sun-bench/s1-1 | open-ended frame box | a seed-tray rack |
| sun-lair/s0-1, s1-1 | dark-green mass with soil bands | a planter trough of soil (raised bed) |
| stu-globe/s1-0 | a 7 x 8 T "hutch" on two push-pins | a glass curio case on two cotton reels |
| bas-furnace/lit/s0-1 | a wooden doorway standing on a pipe | an inspection hatch on the duct |

  The toilet and the piano girders are slabs too, but they come with their furniture fix (A13, A16).
- **Touches:** ~14 rooms. Level: no. Solutions: none. Art: ~8 painted objects or painters. **Medium.**
- **Depends on:** nothing.

### A6. Props, fight art and mechanic art at house scale
- **Problem:** Fight props and mechanic pictures were drawn about 1 tile, whatever they are:
  - **Big Tok's decoys:** a 9 cm "wooden spoon" (the same picture is a 30 cm spoon on the counter) and a 3.8 cm sponge.
  - **Lashes:** a 3 cm jam jar and a 3.5 cm grape.
  - **Peridot's ceiling lights:** a 3.75 cm shade on an 11 cm chain.
  - **Gargy:** Jam's TV remote is 3.4 cm (a real one is 18 cm).
  - **Kite's leaf:** 3.5 cm, smaller than Digby hanging under it.
  - **Chikchak's taps:** 3.5 cm.
  - **Nana's fork, glass and bell:** 4 cm each (real: 10–15 cm).
  - **Mechanic art:**
    - the thermostat lock (2.75 cm; a wall thermostat is 8.5 cm)
    - a 3 cm damper plate on a 20 cm flue
    - 2 cm dryer outlets
    - a misting head floating in the air
    - Duo's 5 cm "SUDS" box (a real detergent box is 25 cm)
    - a 3.5 cm "music box"
  - **Textures:** the plaster rubble and the dragon's hoard both use the cereal-O texture.
  - **Barty's beard** is cut off by a hard straight edge (dragon-lair/s2-1). This is a drawing bug.
- **Fix:** mostly SWAP, some resize. Pictures only: **every hit box and kick box stays.**
  - **Big Tok:**
    - The spoon becomes a cinnamon stick (3.5 x 0.4 T).
    - The sponge becomes a garlic clove.
    - Each gets a new chew frame.
  - **Lashes:**
    - The jam jar becomes a single-serve jam portion cup.
    - The grape is drawn at 0.9 T.
  - **Peridot:** bare bulbs in porcelain pull-chain lampholders (4.5 T tall).
  - **Gargy:** the remote uses the existing `remote-side` picture (7 x 1.1 T), lying in front of the sofa arm with Jam in its
    battery slot.
  - **Kite's leaf:** ~3.5 T.
  - **Chikchak's taps:** 2–2.5 T.
  - **Nana's props:** the fork ~5.5 T, the glass ~4.5 T, the bell ~4.5 T (including the `music-stone-bell` decor).
  - **Mechanic art:**
    - Thermostat lock: ~3.3 T on the wall.
    - Damper: the plate drawn across the whole 8-T gate.
    - Updraft lifts: a 3-T dryer outlet in laun-dryer, and a floor-register slot between the joists in laun-lair.
    - Mister: a brass misting nozzle on a thin feed pipe.
    - Duo's box: a cube of Marseille soap. This also fixes the laun-shelf "SUDS" note.
    - Music box: a bare music-box movement (comb, drum and crank).
  - **Textures:** the plaster rubble becomes plaster chunks and dust. The hoard becomes coins, buttons and bottle caps.
  - **Barty:** find and remove the clip on his head and beard art.
- **Touches:** kit-sink, pan-lair, laun-lair, liv-lair, sun-lair, bath-lair, att-lair, dragon-lair, laun-dryer, laun-shelf,
  laun-washer, stu-globe, att-boxes, the chimney and every thermostat room. Level: no. Solutions: replay zone-02/03/04/05/
  06/08/10-boss, zone-lair-boss, fixer-laun-duo, fixer-stu-duet and fixer-att-duet. Art: ~11 (cinnamon stick, garlic,
  2 chew frames, jam cup, lampholder, nozzle, soap cube, movement, register, hoard texture), plus 4 resizes. **Medium.**
- **Depends on:** nothing. If Q3 later resizes Nana or Barty, their props are kept.

### A7. Friends and items drawn too small, or wrong
- **Problem:** Every friend is drawn 56 px (3.5 cm) tall, whatever it is:
  - Beep the smoke alarm is 3.5 x 5.6 cm (a real one is 13 cm across), so Hump sits under something that isn't clearly an
    alarm. The decor alarms are the same.
  - Soot the chimney swift is 3.5 cm (real: 12 cm).
  - Velvet and the roosting bats are 2–3.5 cm (real: 9 cm hanging).
  - Katy the katydid is drawn smaller than she is (real: 5 cm, 2.3x Pip).
  - Lumen, the "big" moth, is 4.5 cm.
  - Weft is a jumping spider that weaves, but jumping spiders don't weave webs.
  - Spare battery for Beep: the pickup is a coin cell, but smoke alarms take a 9 V.
  - The dryer-sheet glider is drawn 4.4 cm overhead, which is a scrap, not a sheet.
  - The cellophane cloak is a little small.
- **Fix:** RESIZE and SWAP, pictures only.
  - **Beep:** ~5.5 T across, on a ceiling plate where the room has a ceiling (laun-lair has the joists). Decor alarms the
    same (`smoke-alarm-wall`: cm 13, h 4.5–5.5).
  - **Soot:** ~4.5–5 T, clinging to the brick, not perched.
  - **Velvet and the roost decor:** ~3.5 T.
  - **Katy:** scale ~1.7. Her hit box stays the shared one.
  - **Lumen:** 3–4 T.
  - **Weft:** becomes a giant house spider (a real weaver; true at the drawn size).
  - **Battery:** a 9 V battery, 2 T tall.
  - **Glider:** keeps its name; the picture becomes a torn scrap of dryer sheet with frayed edges.
  - **Cloak:** wrapper drawn at 2 T.
- **Touches:** laun-lair, bas-chimney, att-entry, att-rafters, the hub, bath-tub (Katy), liv-lamp and bed-closet. Level:
  no. Solutions: none (talk and render). Art: 3 (Weft, 9 V battery, sheet scrap), plus resizes. **Small.**
- **Depends on:** nothing. The friends who are drawn too *big* are in A8.

### A8. Small creatures at true size
- **Problem:** Tiny creatures are drawn cricket-sized:

| Creature | Drawn | Real |
|---|---|---|
| Aphid | 2.5 cm | 3 mm |
| Weevil | 2.5 cm, rolling 9 mm "rice" | 3 mm |
| Booklouse | 1.7 cm | 1–2 mm |
| Dust mites | 8 mm cartoon blobs | invisible |
| Ants | 2.5–3.4 cm | up to 1.8 cm |
| Clothes moth, earwig, stink bug | about 2x real | – |

  - Friends too big: Dot the ladybug (4 cm vs 0.7 cm), Rolo the pill bug (4x), Page the silverfish (2x), Glim the firefly
    (3x) and Sgt. Crumb.
  - Stripe, Frost and Mote are 1.4–1.7x their species.
- **Fix:** where true size would vanish, **SWAP** to a creature that is the drawn size and belongs there. Otherwise
  **REAL FIX:** draw it smaller, and for ants and the weevil shrink the hit box too.
  - **Swaps:**
    - aphids become a plump green caterpillar (true at 2.5 cm)
    - dust mites become a slow cloud of fungus gnats
    - the booklouse becomes a crawling crowd of true-size specks
    - the darkling beetle is renamed the superworm beetle ("the superworms grew up")
  - **Resizes:**
    - ants to carpenter-ant size (~0.55 T; soldiers ~0.7 T), hit box too
    - the weevil becomes a 1 cm nut weevil rolling lentils or peppercorns, hit box too
    - moth ~0.6 T, earwig ~0.9 T, stink bug ~0.7 T; fruit flies repainted smaller and more of them
    - Dot, Rolo, Page, Glim and Sgt. Crumb to their real size; the dialogue portrait carries the detail
    - crickets' species scales: Stripe and Frost ~0.8, Mote ~0.55
  - **The floor:** any creature drawn under ~0.5 T gets a readability aid (a soft outline or glint), per Q6.
- **Touches:** zones 1, 4, 5, 6, 7, 8 and 10, plus the hub. Level: no. Hit boxes: ants and the weevil. Solutions:
  re-record where they diverge: zone-01-path, zone-04-path, zone-04-boss, zone-10-path, entities-6-walkers,
  entities-7-fliers and full-run. Art: ~5 (caterpillar, gnat cloud, speck crowd, nut weevil, lentil), plus resizes.
  **Medium.**
- **Decision?** **Q6** (how small is too small).

### A9. The geckos and the dragon at true size
- **Problem:**
  - **Chikchak** (a common house gecko) is 7.5 T (18.75 cm). A real one is 10–13 cm, about 5 T.
  - **Nana** is drawn about 1100 px tall (~27 T, 67 cm). The biggest real gecko is 36 cm. She is also locked to the
    screen: her x follows the camera (`nana.js:200`), so she sits in the same spot of every frame, ignoring the room.
  - **Barty** (a bearded dragon): his head is ~16 T (40 cm) with a 3-T eye, and his claw is 15 T. A whole real dragon is
    45–55 cm, with a 9 cm head (3.5 T).

  The other seven geckos are true to life, so these three stand out.
- **Fix: REAL FIX.**
  - **Chikchak:** `LEN` ~200. Her snout reach (`NOSE`) follows, so this changes the sim.
  - **Nana:** ~14–15 T (36 cm), placed in the attic on the chimney breast, not tied to the camera. Her tail sweeps then
    reach ~15 T, not the whole 83-tile attic, so the sweep pattern needs rework.
  - **Barty:** a whole dragon ~20 T long lying on his hoard. That is still 2/3 of a screen and 15 times the cricket. The
    gaze searchlight, the claw sweep and the wave are kept at that size, and his vivarium shrinks to match.
- **Touches:** bath-lair, att-lair and dragon-lair. Level: dragon-lair yes; att-lair maybe. Solutions: re-record
  zone-02-boss, zone-10-boss, zone-lair-boss, zone-lair-path and full-run. Art: Barty as a whole dragon (~3–4 pieces,
  re-cut from the head, eye and claw); Nana re-posed (~1–2). **Large.**
- **Decision?** **Q3** (true size or deliberately large) and **Q5** (Nana's screen lock).

### A10. The Cricket Carrier: outside and inside
- **Problem:** From the outside (bed-carrier decor `carrier-keeper`), the Carrier is a 15 x 10.5 cm critter keeper. Inside,
  the hub is a full screen, 32 T (80 cm) wide, holding 22 residents with a running track. The inside is five times the
  outside. The story calls it a "plastic cricket keeper"; the residents call it "a box" and "a whole town".
- **Fix** (Q4): make the outside match the inside. It becomes an old 20-gallon fish tank, or a big clear storage tub (76 cm,
  ~30 T wide), on the bedroom floor beside the nightstand. The story's words change with it.
- **Touches:** bed-carrier (decor and maybe layout), the hub shells and story text. Level: bed-carrier maybe. Solutions:
  zone-01-path starts in bed-carrier (replay); full-run. Art: 1 painting (the tub or tank outside), plus text. **Small to
  medium.**
- **Decision?** **Q4.**

### A11. Duchess's tank: the dresser under it, and the tank's height in the opening
- **Problem:**
  - **bed-dresser:** the chest of drawers is 20 x 16 T (50 x 40 cm). It hovers ~2 T above the floor with no legs, and the
    nightstand painted behind it is bigger than it.
  - **The tank** (bed-lair's floor is this room's ceiling) is 64 T (1.6 m) wide and 85 cm up. It floats over the dresser,
    and 36 T past its end, reached by a zig-zag of floating ledges. A leopard-gecko tank is 90 cm wide and sits *on* the
    dresser.
  - **The opening:** the same tank, from inside (tank-decor to tank-lid), is 46 T (115 cm) tall. The tank in bed-lair is
    14 T, and a real one is 40–45 cm.
  - The Bedroom's far painting (z01 far-a) already shows the right picture: the tank on a chest of drawers.
- **Fix: REAL FIX.**
  - **bed-dresser:** grow the dresser to stand under the tank, ~34 T tall and ~44 T wide, on short legs to the floor. The
    tank shrinks to ~36 T wide and sits on top. The climb is the dresser's drawer lips and pulls, plus one pulled-out drawer;
    the decor pulls are already there. This replaces the zig-zag ledges.
  - **The opening:** bring the climb from the tank floor to the mesh lid down to ~16–18 rows (one screen).
- **Touches:** bed-dresser, bed-lair (its door and floor position), tank-decor and tank-lid. Level: yes. Solutions:
  re-record zone-00-path, zone-01-path and zone-01-boss (if the lair door moves), and full-run. Run the route checks
  (`tools/check-world.mjs`, beacon paths). Art: dresser front as painted wood (painter), drawer lips; no paintings.
  **Large.**
- **Depends on:** A2 for the tank's in-glass ledges (suction-cup ledges). Q0 confirms "true sizes" for this.

### A12. Bedroom swaps
- **Problem:**
  - **bed-bedtop:** the "pillows" are upright 10 x 20 cm pillars standing on end (s1-1). There is a 15 x 10 cm "folded
    quilt", and a double-door wardrobe standing *on* the mattress.
  - **bed-rug:** the rack is a 30 cm ladder with rungs 5 cm apart, running into the ceiling.
  - **bed-desk:** the "chair" is two rungs 5 and 10 cm up. A plank ladder climbs open air. Knobbed "drawers" stick out of
    the drawer unit's *side*.
  - **bed-closet:** the steps are 10 cm-wide boxes like skinny towers.
  - **bed-underbed:** a "fallen picture book" is 5 cm thick, and there is a shelf plank under the bed.
- **Fix: SWAP**, all in the same space:
  - **bed-bedtop:**
    - pillows become a pile of soft toys against the headboard (a 20 cm plush bunny, a 15 cm teddy)
    - the quilt becomes folded pyjamas
    - the wardrobe becomes the bed's headboard panel
  - **bed-rug:** the rack becomes a wooden clothes airer (5 cm bars are real), running out of frame.
  - **bed-desk:**
    - the chair rungs become a schoolbag lying on the floor (the strap is the rung)
    - the plank ladder becomes a plastic craft-drawer tower beside the desk
    - the side "drawers" become pegboard trays hung on the desk side
  - **bed-closet:** the steps become stacks of paperbacks and comics, seen spine-on (2-row steps are true).
  - **bed-underbed:**
    - the picture book becomes a wooden toy truck
    - the plank becomes the lid of an under-bed storage box
    - the teal stack is called notebooks
- **Touches:** bed-bedtop, bed-rug, bed-desk, bed-closet and bed-underbed. Level: no. Solutions: none (replay zone-01-path).
  Art: ~4 (soft-toy pile, toy truck, drawer tower, airer), plus look paint. **Medium.**
- **Depends on:** A4 for the closet's own painting.

### A13. Bathroom and Laundry: a real toilet, and small swaps
- **Problem:**
  - **bath-toilet:** "The Toilet" has no toilet. It has one grey glass block about 16 x 20 T and teal slabs hanging from the
    ceiling. A real toilet seat is 40–45 cm up (16–18 T) and the cistern top is 75–80 cm (31 T); the room is 36 T tall. A
    spool sits on the bathroom shelf.
  - **bath-cabinet:** the "mirror cabinet" is 25 x 13 cm.
  - **bath-sink:** the basin tap is 4 cm.
  - **bath-shelf:** a "fallen towel" 8 x 5 cm.
  - **bath-tub:** a floating board.
  - **laun-sink:**
    - the "utility sink" is 23 x 8 cm, at 15 cm up
    - the "water heater" is 13 x 23 cm
    - detergent boxes, buckets and a crate are 5–10 cm
  - **laun-washer:** "socks" are 1-tile fabric squares, and the "laundry basket" is 13 x 8 cm.
  - **laun-basket:** the basket reads as a striped mattress.
- **Fix:**
  - **bath-toilet (REAL FIX):** raise the bowl to ~16 T and the cistern to ~31 T, painted as porcelain with a seat and lid.
    The teal slabs become a hanging towel and the cistern pipe; the spool becomes a toilet roll.
  - **Other bathroom SWAPs:**
    - bath-cabinet: a round shaving mirror and a toothbrush holder
    - bath-sink: the tap at ~6 T, with the soap dish on the splash-back ledge
    - bath-shelf: a dropped washcloth
    - bath-tub: the board becomes a bath caddy across the rim
  - **Laundry SWAPs:**
    - the utility sink becomes a plastic washing-up bowl on an upturned crate
    - the water heater becomes a small fan heater (it keeps the warm end for Frost's thermostat)
    - the small things become a single-load detergent box, shoe-polish tins, a pot of clothes pegs and a travel-size bottle
    - laun-washer: the socks become lint balls, and the "basket" becomes a balled pair of socks
    - laun-basket: repainted as wicker with clothes heaped on top
- **Touches:** bath-toilet, bath-cabinet, bath-sink, bath-shelf, bath-tub, laun-sink, laun-washer and laun-basket. Level:
  bath-toilet only. Solutions: zone-02-path (re-record if it crosses bath-toilet; check first), fixer-laun-shelf (replay)
  and full-run. Art: ~5 (toilet, fan heater, wash bowl, soap and polish tins, wicker), plus look paint. **Medium.**
- **Depends on:** A2 (the bath-steam radiator), A5 (bath-shelf and laun-sink slabs) and A6 (Duo's soap cube). laun-stairs
  is in A18.

### A14. Kitchen and Pantry: a real table, and small swaps
- **Problem:**
  - **kit-table:** a plank 17.5 T (45 cm) up with no legs (a table is 75 cm, 30 T), and a 25 x 38 cm "dishwasher".
  - **kit-counter:**
    - "glass-fronted wall cabinets" are 7 cm tall
    - a "bread bin" is 13 x 5 cm
    - a "range hood" is 5 cm, 17 cm over the hob
  - **kit-window:** the "pelmet" is 10 cm.
  - **kit-stove/s1-0:** the oven hangs mid-wall and reads as a microwave.
  - **kit-sink:** the tap is 4 cm (real: 25–30 cm).
  - **pan-door:** a 10 x 30 cm "door" with a knob.
  - **Pantry "crates":** 5–10 cm.
  - **pan-floor:** a 1-tile "spilled grain bag".
  - **pan-high:** loose cereal stands as a 6 x 6 T cube.
- **Fix:**
  - **kit-table (REAL FIX):** raise the top to ~30 T on four legs, with a chair beside it. The beetle sneak underneath only
    gains headroom. The dishwasher becomes a pedal bin (true at 25 x 40 cm).
  - **SWAPs:**
    - kit-counter: a narrow wall shelf (cookbook ledge), a butter dish, and the cooker's backguard with its dials
    - the hob rings stay, painted as the hob's enamel top
    - kit-window: a curtain-rod finial, with a pot for the herb
    - kit-stove: the mid-wall oven becomes a wall microwave over the hob
    - kit-sink: a tall gooseneck tap ~10 T
    - pan-door: a base-cupboard door
    - pantry crates: tins (tomatoes, tuna, stock cubes)
    - pan-floor: the grain bag becomes a dried chickpea
    - pan-high and stu-desk: the cereal cube becomes a torn cereal box spilling O's (its torn side is the breakable part)
- **Touches:** kit-table, kit-counter, kit-window, kit-stove, kit-sink, pan-door, pan-floor, pan-high and pan-lair. Level:
  kit-table only. Solutions: re-record fixer-kit-cloak (it is in kit-table), zone-03-path if it crosses kit-table, and
  full-run. Art: ~5 (pedal bin, tins, butter dish, cereal box, tap), plus look paint. **Medium.**
- **Depends on:** A4 (kitchen backgrounds) and A5 (kit-counter and pantry slabs).

### A15. Living Room: the armchair and Gargy's sofa
- **Problem:**
  - **liv-armchair:** the playable "armchair" is a little 40 x 15 cm sofa with 3 x 10 T arms on the floor, in front of a
    painted full-size armchair. A real armchair seat is 18 T up, the arms 25 T and the back 38 T; the room is 54 T tall, so
    a real one fits.
  - **liv-lair (Gargy's sofa):** 5 cm seat cushions and 10 x 8 cm arms. The backrest is a bar ~6.5 T above the seat, joined
    to nothing.
- **Fix:**
  - **Armchair (REAL FIX):** draw it at real size as the room's main climb: legs, seat cushion, arm, back. Move the super-jump
    and pelmet-glide landings to it.
  - **Sofa (Q7):**
    - **Recommended SWAP:** the dog's sofa bed. Pet sofas are 80–110 cm long with a 20–25 cm bolster back and 5–10 cm
      cushions: the arena's exact shape. Paint its back panel behind the play layer, so the bar becomes the bolster's top,
      joined to the seat.
    - **Alternative REAL FIX:** a true sofa in a 2-screen-tall arena.
- **Touches:** liv-armchair and liv-lair. Level: liv-armchair yes; liv-lair only with the sofa reshape. Solutions:
  re-record link-stairs-pelmet, link-stairs-glide, zone-06-path-band, zone-06-path-glider and full-run. Add zone-06-boss if
  the sofa is reshaped. Art: armchair as painted fabric (painter), the dog's-sofa back panel (1 painting). **Large.**
- **Decision?** **Q7**, for the sofa only. The armchair can go ahead.

### A16. Living Room swaps
- **Problem:**
  - **liv-piano:** the "piano" is dark L girders, a floating 27 cm key strip and a framed box with a knob. There is no piano
    body. The key pads use a side-view key picture, 5 cm a key. The book spines are 1 cm.
  - **liv-lamp:** a 60 cm "floor lamp". Its pole stops 2 T above its base and it has a flat disc for a shade.
  - **liv-hearth:** the fireplace is two 2-T brick columns, the mantel is 50 cm, and there is no firebox.
  - **liv-rug:** a coffee-table plank 15 cm up.
  - **liv-armchair:** a 5 cm "footstool" and a ladder leaning on the chair.
  - **liv-basket:** a 25-T pole.
  - **liv-lair:** a 1-tile "dropped coaster".
- **Fix: SWAP.**
  - **liv-piano:** the kid's toy piano (45–55 cm tall, keys at ~25 cm: the existing shape) and its stool, painted over the
    girders. The framed box becomes a picture frame on the wall, the key pads get front-view key faces (two keys a pad), and
    the books get real spine widths.
  - **liv-lamp:** a table lamp standing on a low stool. The stool fills the gap above the base and the disc becomes its
    shade.
  - **liv-hearth:** a fireplace surround with a firebox, its mantel shelf as the top platform, and the 50 cm ledge as the top
    rail of a folding fireguard. The bricks come from A1.
  - **liv-rug:** the coffee table becomes a raised dog-bowl stand (the vacuum still clears it).
  - **liv-armchair:** the footstool becomes a ball of yarn, and the ladder becomes a magazine rack.
  - **liv-basket:** a 14-T knitting needle, leaning.
  - **liv-lair:** the coaster becomes a wrapped toffee.
- **Touches:** liv-piano, liv-lamp, liv-hearth, liv-rug, liv-armchair and liv-lair. Level: no. Solutions: replay
  zone-06-path-band, zone-06-path-glider and fixer-chim-ash. Art: ~4 (toy piano, table lamp and stool, fireplace surround,
  key faces), plus look paint. **Medium.**
- **Depends on:** A1 (bricks) and A3 (the side-table legs).

### A17. Study, Sunroom, Basement and Attic swaps
- **Problem:**
  - **stu-desk:** a 100 cm desk 25 cm up with no legs, and a pedestal that stops 4 T short of the floor.
  - **stu-window:** a 12 cm radiator.
  - **stu-lair:** plants on stones on the floor.
  - **sun-bench:** a potting bench 25 cm up with no legs.
  - **sun-canopy:** hanging baskets 15 cm.
  - **bas-workbench:** 40 cm tall.
  - **bas-furnace:** a 42 x 45 cm furnace hovering 4 T off the floor (real: 120–150 cm).
  - **bas-coal:** the coal is a flat rectangle hanging off the wall 4 T up, with coal lumps floating in a diagonal.
  - **bas-storage:** 5 cm "storage boxes".
  - **bas-lair:** a 28-T brick bridge in mid-air.
  - **att-trunks:** 17 cm "trunks" in front of painted steamer trunks ten times bigger.
  - **att-boxes:** 10 cm-wide box towers up to 40 cm tall.
  - **att-insulation:** "The Attic Fan" has no fan.
- **Fix: SWAP.**
  - **Study:**
    - stu-desk: a low floor desk (a *zataku*, 25–35 cm) on short legs, with the pedestal run to the floor
    - stu-window: a skirting heater
    - stu-lair: potted plants
  - **Sunroom:**
    - sun-bench: upturned wooden crates under a plank
    - sun-canopy: hanging pots
  - **Basement:**
    - bas-workbench: an old door laid on stacked cinder blocks
    - bas-furnace: the block becomes the furnace's burner cabinet, its body rising out of the top of the room, standing on
      steel feet to the floor (if the 4-T gap is a route, it stays as the gap between the feet)
    - bas-coal: a heaped coal bin standing on the floor, with the lumps as coal stacked on the floor
    - bas-storage: paint tins and small parcels
    - bas-lair: a steel beam
  - **Attic:**
    - att-trunks: cigar boxes and old biscuit tins (the strap-loop hides become a luggage strap)
    - att-boxes: stacks of paperbacks and magazines, as in the closet
    - att-insulation: an attic fan painted at the vent
- **Touches:** stu-desk, stu-window, stu-lair, sun-bench, sun-canopy, bas-workbench, bas-furnace, bas-coal, bas-storage,
  bas-lair, att-trunks, att-boxes and att-insulation. Level: no. If the furnace must move down, that's 1 room (re-record
  zone-09-path). Solutions: replay zone-07/08/09/10-path, zone-09-boss and fixer-att-duet. Art: ~6 (floor desk, crates,
  door on blocks, furnace cabinet, cigar boxes and tins, coal bin), plus look paint. **Medium.**
- **Depends on:** A1, A2 (the stu-lair bookcase, sun-canopy stakes) and A5.

### A18. The Hall and the stairs
- **Problem:**
  - **The Hall** is 52 T (130 cm) floor to ceiling, against a real 240 cm. The bedroom door is 95 cm tall, picture ledges
    hang at 25 and 52 cm, and the attic hatch is 15 cm wide, next to a dehumidifier and vacuum already at true size.
  - **The stairs:** stair-flight and stair-foot are diagonals of floating 2 x 1 T blocks (5 cm treads; a 14-step flight
    rises 70 cm). bas-stairs has 3 x 0.4 T slats rising 1 T, in front of a painted real staircase. laun-stairs has crates
    stepping 2 T.
  - A real step rises 18 cm (7 T) and is 25 cm (10 T) deep. A cricket jumps 3 T (Hump 5, the super jump 8). Nothing at 5 cm
    reads as a staircase.
  - stair-landing's baby gate is 23 cm and its newel post 25 cm.
- **Fix** (Q0, Q2; recommended): **true-size steps, fewer of them.**
  - **Steps:** each step is a real 7 x 10 T step. A flight keeps roughly today's height (~28 T), so it has 4 true steps, not
    14 tiny ones, with a landing where the route needs one.
  - **Climbing a riser:** each one gets a house-like way up: the carpet runner's edge to cling to, the banister spindles, or
    something left on the step (a shoe, a book, a toy basket).
  - **Baby gate, newel post and banister:** at real size, running out of frame.
  - **bas-stairs and laun-stairs** follow the same rule. laun-stairs' 32 x 9 T "stair head" is already a true bottom step.
  - **The Hall:** keep its height (the compression is invisible once nothing in it is half-size):
    - the door runs up out of frame
    - the picture ledges become a hall bench (45 cm) and its shoe shelf
    - the "linen shelf" becomes a boot tray's rim
    - the attic hatch is painted as a 24-T hatch frame, with today's 6-T gap where the board is pushed aside
  - The hallway and stairwell paintings come from A4.
- **Touches:** hall-top, hall-floor, stair-landing, stair-flight, stair-foot, bas-stairs and laun-stairs. Level: yes, the
  largest change in the pass. Solutions: re-record link-hall, link-stairs, link-stairs-glide, link-stairs-pelmet,
  zone-06-path-band, zone-06-path-glider, zone-05-path, zone-09-path and full-run. Check fixer-stu-duet. Run the route checks
  (`tools/check-world.mjs`, beacon paths, the way back up). Art: stair treads and risers as painted wood and carpet, a newel
  and banister, a hall bench and 2 paintings (A4). **Large.**
- **Decision?** **Q0** and **Q2.**

### Area list

| # | Area | Size | Level change | Needs decision |
|---|---|---|---|---|
| A1 | Bricks at real size | small | no | no |
| A2 | Floating ledges get something to hang from | large | no | **Q1** |
| A3 | Legs and posts reach the floor; nothing hovers or passes through | small | no | no |
| A4 | Every room gets its own background | medium | no | no (hall and stairwell paintings wait on Q2) |
| A5 | Plain slabs become real things | medium | no | no |
| A6 | Props, fight art and mechanic art at house scale | medium | no | no |
| A7 | Friends and items drawn too small, or wrong | small | no | no |
| A8 | Small creatures at true size | medium | hit boxes | **Q6** |
| A9 | The geckos and the dragon at true size | large | yes | **Q3, Q5** |
| A10 | The Cricket Carrier: outside and inside | small–medium | maybe | **Q4** |
| A11 | Duchess's tank: the dresser under it, and the tank's height | large | yes | no |
| A12 | Bedroom swaps | medium | no | no |
| A13 | Bathroom and Laundry: a real toilet, and small swaps | medium | toilet | no |
| A14 | Kitchen and Pantry: a real table, and small swaps | medium | table | no |
| A15 | Living Room: the armchair and Gargy's sofa | large | yes | **Q7** (sofa only) |
| A16 | Living Room swaps | medium | no | no |
| A17 | Study, Sunroom, Basement and Attic swaps | medium | no | no |
| A18 | The Hall and the stairs | large | yes | **Q0, Q2** |

---

## 3. Owner decisions

**Q0. The ground rule for heights: compress distances, never sizes?**
- **a.** Every object is true size, but the gaps *between* things may be shorter than real where the player can't tell (the
  Hall's ceiling, a staircase's number of steps, the drop between floors).
- **b.** True size and true distances everywhere: the Hall is 96 T tall, a flight of stairs is 5 screens.
- **c.** Case by case.
- **Recommendation: a.** It's what the good rooms already do (the kitchen is true size; the house's floors are closer than
  real). It keeps the routes about the length they are.

**Q1. What do the ~45 floating ledges become?**
- **a.** Each becomes something real for its place:
  - a wall shelf on a bracket into a visible wall
  - a ladder of them becomes one climbable thing (bookcase side, radiator, airer, pegboard, trellis)
  - suction-cup ledges in the tank
- **b.** One house-wide stand-in, such as rulers or pencils wedged on pegs, or stacked books.
- **c.** Accept them as a platformer convention, and restyle the brackets to be lighter.
- **Recommendation: a.** It's more painting work, but it's the only option that passes "does this make sense here?". (b)
  repeats one odd thing 45 times, and (c) is the nonsense the owner asked not to accept.

**Q2. The stairs: how big, and how long is the climb?**
- **a.** True steps, true flight: 7 x 10 T steps, ~14 a flight. The stairwell grows to ~3–5 screens a flight, and each
  riser needs a helper.
- **b.** True steps, fewer of them: 7 x 10 T steps, with flights kept at today's height (~4 steps a flight), each riser
  climbed by the carpet edge, a spindle or a thing left on the step.
- **c.** Keep the geometry and swap the blocks for a different diagonal object (books stacked against the wall, a leaning
  shelf), with a true staircase painted behind. This loses "climbing the stairs".
- **Recommendation: b.** The steps read as stairs, a riser is a real obstacle for a cricket (which is good play), and the
  route stays about the same length. (a) adds many screens of repetitive climbing.

**Q3. Chikchak, Nana and Barty: true size, or deliberately large?**
- **a.** All three true size: Chikchak 5 T; Nana 14–15 T with her sweeps reworked; Barty a whole 20-T dragon on his
  hoard.
- **b.** Chikchak true size; Nana and Barty kept large, with the design saying why (the "two legends"); fix Barty's beard
  clip and Nana's screen lock only.
- **c.** Leave all three.
- **Recommendation: a**, done last (batch 5). Chikchak is a cheap fix. A whole 20-T Barty still dwarfs the cricket 15 times
  and reads better than a cropped head. Seven of the ten geckos are already true to life, so the big ones look like
  mistakes, not choices.

**Q4. The Cricket Carrier: the inside is 5x the outside.**
- **a.** Make the outside match the inside: an old fish tank or big clear storage tub (~30 T) on the bedroom floor, and
  change the story words.
- **b.** Shrink the inside to a real keeper (~6 T wide). This is unplayable as a hub.
- **c.** Keep it, and say so in the text ("bigger on the inside").
- **Recommendation: a.** It's cheap (one painting and text) and makes the story's "a whole town in a box" true.

**Q5. Nana's fixed screen spot.**
- **a.** She lives at one place in the attic (on the chimney breast or the trunks), and the camera finds her as it pans.
- **b.** Keep her camera-locked, but draw her as a near-layer presence (soft focus, close to the lens), so it reads as her
  looming over you.
- **c.** Leave it.
- **Recommendation: a**, with Q3 (a). A gecko that slides along the wall with the camera is the strangest thing in the
  attic.

**Q6. Bug sizes against readability.**
- **a.** True size for every creature, however small, with swaps where true size would vanish (mites, aphids, booklice).
- **b.** True size down to a floor of ~0.5 T (1.25 cm), drawn with a soft outline or glint. Anything really smaller than
  that is either swapped to a creature that is the drawn size, or drawn at the floor (ants ~1.4 cm, Dot ~1 cm: about 1.5–2x
  real).
- **c.** Keep them as they are (cricket-sized).
- **Recommendation: b.** The target player is on a desktop with a good screen, and 20 px reads there. Below that, a swap is
  better than an invisible speck.

**Q7. Gargy's sofa.**
- **a.** SWAP to the dog's sofa bed: the arena's exact shape. Paint its back panel behind the play layer so the bar is the
  bolster's top. Gargy the couch potato has taken the dog's sofa.
- **b.** REAL FIX: a true sofa (seat 16 T up, back 30+ T) in a 2-screen-tall arena. The fight constants change and
  zone-06-boss is re-recorded.
- **c.** A floor futon or floor cushions, with the bar as a curtain rod.
- **Recommendation: a.** Both audits found it fits with no level change, and it keeps the fight as tuned. (c) leaves a
  floating rod.

---

## 4. Suggested order (in batches)

Each batch: fix, verify each fix, review, replay the solutions named, publish. One issue per area.

1. **Batch 1: wide and cheap, render only.**
   - A1 Bricks
   - A3 Hovering and through-each-other
   - A6 Props and mechanic art
   - A7 Friends drawn too small
   - A5 Slabs

   No level changes; replays only.
2. **Batch 2: room swaps, no level change.**
   - A12 Bedroom
   - A16 Living Room swaps
   - A17 Study, Sunroom, Basement and Attic
   - A4 Backgrounds (all but the hall and stairwell)
3. **Batch 3: after Q1, Q4 and Q6.**
   - A2 Floating ledges (the widest visual win, but large)
   - A10 The Carrier
   - A8 Small creatures (hit boxes and re-records)
4. **Batch 4: single-room reshapes.**
   - A13 Bathroom and Laundry (the toilet)
   - A14 Kitchen and Pantry (the table)
   - A11 The dresser and the tank
   - A15 The armchair, and the sofa after Q7
5. **Batch 5: the big ones, last.**
   - A9 The geckos and the dragon (Q3, Q5)
   - A18 The Hall and the stairs (Q0, Q2), with the hallway and stairwell paintings from A4

---

## 5. Issue bodies

Each issue is part of #65.

**Ready to file:** A1, A3, A4, A5, A6, A7, A11, A12, A13, A14, A16, A17.

**Drafts with options:** A2, A8, A9, A10, A15, A18. Each becomes a normal issue once its question is answered.

### A1. Bricks are drawn at a seventh of real size

> The brick walls (the chimney, the hearth, the sunroom's back wall, the basement, the attic chimney) draw each brick about
> 3 x 1.25 cm: a real brick is about 21.5 x 6.5 cm. The cricket is the size of a brick, so every chimney looks like a doll's
> house. It's worst in the chimney flue, where the painted bricks behind are true size and the climbable bricks in front
> are a seventh of that, both in one frame.
>
> Planned change:
> - Draw bricks at real size: courses about 2.6 tiles tall and bricks about 8.6 tiles long, matching the painted chimney.
> - Thin brick shapes (ledges, rims, the flue's foot) show a single course of bricks laid on edge, so they still read as brick.
> - Picture only: no wall, ledge or route moves. Replay the chimney, basement and attic runs as a check.
>
> Part of #65.

### A3. Legs and posts stop in mid-air, and things hover or pass through each other

> A few things in the house don't touch what holds them up. The side table's legs in the Rug room come down from above and
> stop short of the floor. Planks in the attic hang from a rafter and end in the air. Pipes behind the furnace stop above
> the floor. A metal box over the workbench's tacks hovers. Push-pins in the attic boxes are stuck into nothing. In the
> Hall, a post and a slab run straight through the dehumidifier.
>
> Planned change:
> - Run the side table's legs, the attic posts and the basement pipes down to the floor.
> - Hang the workbench box from a hook, and put the attic pins into a board or rafter.
> - Move the Hall's dehumidifier clear of the coat stand and the step.
> - Pictures and scenery only: no ledge or route moves. (Desks, benches, the kitchen table, the dresser, the furnace and the
>   floor lamp also hover; they're fixed with their own issues.)
>
> Part of #65.

### A4. Some rooms show another room's background

> Several rooms borrow a painting from somewhere else:
> - The Hall shows the bedroom (the rocket, kite and star lights).
> - The stairs show the Study (the globe and the banker's lamp).
> - "Under the Sink" and "The Back Door" show the open kitchen with the fridge.
> - The closet is the bedroom tiled six times: six rockets, and no clothes.
> - "Inside the Tub" shows the whole tub from outside.
> - The kitchen window is painted far above its sill.
> - Three basement rooms repeat the same furnace on every screen.
>
> Planned change:
> - New backgrounds in the game's watercolour style:
>   - a closet (a hanging rail, coats, a row of shoes)
>   - the inside of an under-sink cabinet
>   - a back door with its mat and boots
>   - the inside of a tub
>   - a basement storage and coal corner
> - Re-place the kitchen window over its sill.
> - Paint the Hall and the stairwell once the stairs issue settles their size.
> - Pictures only: no level changes.
>
> Part of #65.

### A5. Plain coloured blocks that aren't anything

> Some blocks you climb are just flat-coloured slabs, a few with a glass sheen, that don't look like any object:
> - a grey glass block and a blue box in the bathroom
> - a floating purple-grey box and a red block in the kitchen
> - jars in the pantry that are plain coloured rectangles with no lids
> - a grey door standing on a pantry shelf
> - a box on legs and a purple arch in the laundry, and a rectangle of water with no container
> - grey slabs in the closet and over the bed
> - a dark-green mass in the sunroom
> - a glass cabinet standing on two push-pins in the study
> - a doorway standing on a pipe in the basement
>
> Planned change:
> - Paint each one as a real thing that size, where it sits:
>   - a bathroom scale and a toilet-roll stack
>   - a kitchen-roll holder and an oven glove on a hook
>   - real jars with lids and rice, lentils, flour and spaghetti in them
>   - a tea caddy
>   - a step stool, a pet flap and a washing-up tub
>   - closet and wall shelves on brackets, and a hat box
>   - a planter trough of soil
>   - a curio case on two cotton reels
>   - an inspection hatch on the duct
> - Keep every block's size and place, so no route changes.
>
> Part of #65.

### A6. Fight props and mechanic pictures drawn about one tile, whatever they are

> Fixing Gargy's pillows (#64) showed that the fights still draw their props at about one tile, whatever they are:
> - Big Tok's "wooden spoon" decoy is a quarter the size of the spoon on the counter, and his sponge is 4 cm.
> - Lashes' jam jar is 3 cm.
> - Peridot's ceiling lights have 4 cm shades.
> - Jam's TV remote is 3 cm.
> - Kite's leaf is smaller than Digby hanging under it.
> - Nana's tuning fork, glass and bell are 4 cm each.
> - The thermostat locks, the chimney damper, the dryer outlets, the misting head (floating in the air), Duo's "SUDS" box
>   and the music box are a quarter to a third of their real size.
>
> The breakable plaster and the dragon's hoard both use the cereal texture, and the dragon's beard is cut off by a hard
> straight edge.
>
> Planned change:
> - Big Tok: the spoon becomes a cinnamon stick and the sponge a garlic clove, each with its own chew frame.
> - Lashes: the jam jar becomes a single-serve jam portion cup, and the grape is drawn grape-sized.
> - Peridot's lights become bare bulbs in porcelain pull-chain lampholders.
> - Jam's remote uses the full-size remote picture, lying by the sofa arm, with Jam in its battery slot.
> - Kite's leaf is drawn big enough for Digby to hang under.
> - Chikchak's taps and Nana's fork, glass and bell are drawn at real size.
> - The mechanic pictures at real size:
>   - a wall thermostat
>   - a damper plate across the whole flue
>   - a full dryer outlet, and a floor register between the joists
>   - a brass misting nozzle on a thin feed pipe
>   - a cube of Marseille soap for Duo's push box
>   - a bare music-box movement
> - The plaster gets its own chunks-and-dust texture, and the hoard becomes coins, buttons and bottle caps.
> - Fix the clip on the dragon's beard.
> - Pictures only: every hit box, kick box and timing stays, so the fights play the same. Replay the boss runs as a check.
>
> Part of #65.

### A7. Some friends and items are drawn too small, or are the wrong thing

> Every friend is drawn the same height, about 3.5 cm, whatever they are:
> - Beep the smoke alarm is smaller than a real alarm's battery door, so Hump sits under something you can't tell is an
>   alarm.
> - Soot the swift is a third of a real swift.
> - Velvet and the roosting bats are a third of a real bat.
> - Katy the katydid is drawn smaller than she is, and Lumen, the "big" moth, is small.
>
> Weft is a jumping spider who weaves, but jumping spiders don't spin webs. The spare battery for Beep is a coin cell, but
> smoke alarms take a 9-volt. The dryer-sheet glider is drawn at a scrap's size, not a sheet's.
>
> Planned change:
> - Draw at real size:
>   - Beep, about 13 cm across, on a ceiling plate where the room has a ceiling (and the other smoke alarms the same)
>   - Soot, about 12 cm, clinging to the bricks
>   - Velvet and the roosting bats, about 9 cm
>   - Katy, a big, proud katydid
>   - Lumen, a big moth
> - Weft becomes a giant house spider: a real weaver, and true at his drawn size.
> - The battery becomes a 9-volt.
> - The glider is drawn as a torn scrap of dryer sheet with frayed edges; the cloak wrapper is drawn a little bigger.
> - Pictures and names only: no hit boxes or routes change.
>
> Part of #65.

### A11. Duchess's tank floats over a dresser half its size

> In the Bedroom, the chest of drawers is about 50 cm wide and 40 cm tall. It hovers above the floor with no legs, and the
> nightstand painted behind it is bigger. Duchess's tank above it is about 1.6 m wide and floats, 85 cm up, far past the
> dresser's end. You reach it by a zig-zag of ledges in the air. A real gecko tank is about 90 cm wide and sits on top of
> the dresser, which is how the Bedroom's background paints it. In the opening, the same tank is 115 cm tall from inside; a
> real one is 40–45 cm.
>
> Planned change:
> - Make the dresser real size (about 85 cm tall and 110 cm wide, on short legs to the floor), with the tank sitting on top
>   at about 90 cm wide.
> - The climb up becomes the dresser itself: drawer lips, pulls and one pulled-out drawer, in place of the floating
>   zig-zag.
> - In the opening, bring the climb from the tank floor to the lid down to about one screen.
> - This changes the level, so the opening and Bedroom runs are re-recorded and the route checks run.
>
> Part of #65.

### A12. Bedroom things that are the wrong size for what they are

> Round the bedroom, several climbable things are the wrong size for what they're called:
> - The "pillows" on the bed are upright pillars 10 x 20 cm, standing on end.
> - A "folded quilt" is the size of a T-shirt.
> - A wardrobe stands on the mattress.
> - The rug's rack has rungs 5 cm apart and runs through the ceiling.
> - The desk's "chair" is two rungs 5 and 10 cm off the floor.
> - A ladder of planks climbs open air beside the desk.
> - "Drawers" stick out of the side of the drawer unit.
> - The closet's steps are skinny 10 cm-wide towers.
> - A "picture book" under the bed is 5 cm thick.
>
> Planned change:
> - Bed: the pillows become a pile of soft toys against the headboard, the quilt becomes folded pyjamas, and the wardrobe
>   becomes the headboard.
> - Rug: the rack becomes a wooden clothes airer (its bars really are 5 cm apart).
> - Desk:
>   - the chair becomes a schoolbag lying on the floor, its strap the rung
>   - the plank ladder becomes a plastic craft-drawer tower
>   - the side drawers become pegboard trays hung on the desk side
> - Closet: the steps become stacks of paperbacks and comics, seen spine-on.
> - Under the bed: the book becomes a wooden toy truck, and the shelf plank becomes the lid of a storage box.
> - Same shapes and places: no route changes.
>
> Part of #65.

### A13. "The Toilet" has no toilet, and the laundry's sink and heater are toy-sized

> The Toilet's room has no toilet you'd recognise: just a grey glass block and teal slabs hanging from the ceiling. A real
> toilet seat is 40–45 cm up, and the room has the height for one. Round the bathroom:
> - The "mirror cabinet" is 25 x 13 cm.
> - The basin tap is 4 cm.
> - A board floats over the tub.
>
> In the laundry:
> - The "utility sink" is a 23 cm basin 15 cm off the floor.
> - The "water heater" is 13 x 23 cm.
> - The buckets and detergent boxes are 5–10 cm.
> - The "socks" are one-tile squares.
> - The laundry basket reads as a striped mattress.
>
> Planned change:
> - Build a real toilet: a porcelain bowl with its seat about 16 tiles up and the cistern about 31 tiles up. The teal slabs
>   become a hanging towel and the cistern pipe, and the spool on the shelf becomes a toilet roll.
> - Bathroom:
>   - a round shaving mirror and toothbrush holder
>   - a basin tap at real size
>   - a dropped washcloth
>   - a bath caddy across the tub rim
> - Laundry:
>   - a plastic washing-up bowl on an upturned crate
>   - a small fan heater (it keeps Frost's warm end)
>   - small true things: a single-load detergent box, shoe-polish tins, a pot of pegs
>   - lint balls for the socks
>   - a balled pair of socks for the small "basket"
>   - a wicker laundry basket
> - Only the toilet changes the level; the Bathroom run is re-recorded if it crosses that room.
>
> Part of #65.

### A14. The kitchen table has no legs and is knee-high; the kitchen's small things are doll-sized

> The kitchen table is a plank 45 cm off the floor with no legs: a table top is 75 cm up. Round the kitchen and pantry:
> - The "wall cabinets" are 7 cm tall.
> - The "bread bin" is 13 cm.
> - The "range hood" is 5 cm, just above the hob.
> - The oven hangs halfway up the wall.
> - The sink tap is 4 cm.
> - The pantry's "door" is 30 cm tall.
> - Its "crates" are 5–10 cm.
> - A "spilled grain bag" is one tile.
> - Loose cereal stands up as a cube.
>
> Planned change:
> - Raise the table to its real height on four legs, with a chair beside it (the beetle sneak underneath only gets more
>   room). The "dishwasher" becomes a pedal bin.
> - Kitchen:
>   - a narrow cookbook shelf
>   - a butter dish
>   - the cooker's backguard with its dials
>   - a wall microwave over the hob
>   - a curtain-rod finial
>   - a pot for the herb
>   - a tall gooseneck tap
> - Pantry:
>   - a base-cupboard door
>   - tins for the crates
>   - a dried chickpea for the grain bag
>   - a torn cereal box spilling O's for the cereal cube (also on the Study desk)
> - Only the table changes the level; the runs through that room are re-recorded.
>
> Part of #65.

### A16. The living room's piano, lamp and fireplace aren't what they claim

> The living room's "piano" is dark girders, a key strip floating in the air and an empty frame: no piano. The "floor lamp"
> is 60 cm tall, its pole stops above its base, and it has a flat disc for a shade. The fireplace is two thin brick
> columns, with no firebox or mantel. The coffee table is 15 cm off the rug. A "footstool" is 5 cm, a ladder leans on the
> chair, and Gargy's "coaster" is a one-tile cube.
>
> Planned change:
> - Piano: the kid's toy piano and its stool (a toy piano is this size), painted over the girders. Front-view keys, a picture
>   frame on the wall, and real book spines.
> - Lamp: a table lamp standing on a low stool, with a real shade.
> - Fireplace: a fireplace surround with a firebox and a mantel shelf; the low ledge becomes a folding fireguard's rail.
> - Coffee table: a raised dog-bowl stand (the vacuum still fits under it).
> - The footstool becomes a ball of yarn, the ladder a magazine rack, the tall pole a knitting needle, and the coaster a
>   wrapped toffee.
> - Same shapes and places: no route changes.
>
> Part of #65.

### A17. Study, sunroom, basement and attic furniture at the wrong size

> - Study: the desk is a metre-long plank 25 cm off the floor with no legs, and its drawers stop short of the floor. The
>   radiator is 12 cm tall.
> - Sunroom: the potting bench floats 25 cm up with no legs.
> - Basement:
>   - the workbench is 40 cm tall
>   - the furnace is a 45 cm box hovering above the floor
>   - the coal is a flat black rectangle hanging off the wall
>   - "storage boxes" are matchbox-sized
>   - a brick bridge spans the boss room in mid-air
> - Attic:
>   - the "trunks" are 17 cm boxes in front of painted trunks ten times their size
>   - the boxes are skinny towers
>   - "The Attic Fan" has no fan
>
> Planned change:
> - Study: a low floor desk on short legs, with its drawers to the floor; a skirting heater; potted plants.
> - Sunroom: upturned wooden crates under the bench plank; hanging pots.
> - Basement:
>   - an old door laid on cinder blocks for the workbench
>   - the furnace's burner cabinet standing on steel feet, its body rising out of the room
>   - a heaped coal bin on the floor
>   - paint tins and parcels for the storage boxes
>   - a steel beam for the bridge
> - Attic: cigar boxes and old biscuit tins (the strap-loop hiding spots become a luggage strap), stacks of paperbacks and
>   magazines, and an attic fan at the vent.
> - Same shapes and places: no route changes.
>
> Part of #65.

### A2 (draft, waits on Q1). Ledges floating in mid-air

> About 45 rooms have ledges drawn as thin bars on little brackets, hanging in mid-air: often stacked as a ladder, sometimes
> through a plant or across a gecko. Nothing in a house is screwed into thin air.
>
> Options:
> - **a. (recommended)** Each becomes something real for its place:
>   - a wall shelf on a bracket into a visible wall
>   - a ladder of them becomes one thing you climb (a bookcase side, a radiator, a clothes airer, pegboard, a trellis)
>   - suction-cup ledges stuck to the glass in the tank
> - **b.** One stand-in everywhere: rulers or pencils on pegs, or stacked books.
> - **c.** Keep them as a platformer convention, with lighter brackets.
>
> Planned change (with a):
> - Paint every floating ledge by its place, as above.
> - Keep every ledge exactly where it is, so no route changes.
>
> Part of #65.

### A8 (draft, waits on Q6). Tiny creatures drawn as big as the cricket

> Aphids, weevils and ants are drawn as big as the cricket (2.5 cm). A booklouse is 1.7 cm, and dust mites are cartoon
> blobs. Dot the ladybug is 4 cm, and Rolo the pill bug, Page the silverfish and Glim the firefly are 2–4 times their
> real size. Real ones are millimetres to a centimetre or so.
>
> Options:
> - **a.** Everything true size, however small.
> - **b. (recommended)** True size down to about half a tile (1.25 cm), with a soft outline or glint. Anything smaller is
>   swapped for a creature that really is the drawn size, or drawn at that floor.
> - **c.** Keep them as they are.
>
> Planned change (with b):
> - Swaps:
>   - the aphids become a plump green caterpillar
>   - the dust mites become a slow cloud of fungus gnats
>   - the booklouse becomes a crawling crowd of specks
>   - the darkling beetles become superworm beetles ("the superworms grew up")
> - Smaller:
>   - ants to carpenter-ant size, hit box too
>   - the weevil becomes a nut weevil rolling lentils, hit box too
>   - the moth, earwig, stink bug and fruit flies drawn smaller
>   - Dot, Rolo, Page, Glim and Sgt. Crumb at their real size; their dialogue portraits keep the detail
>   - Stripe, Frost and Mote closer to their species' size
> - The ant and weevil hit boxes change, so the runs through those rooms are re-recorded.
>
> Part of #65.

### A9 (draft, waits on Q3 and Q5). Three bosses far over life size

> Seven of the ten geckos are drawn true to life. Three are not:
> - Chikchak is half again a house gecko's size.
> - Nana is twice the size of the biggest gecko on Earth, and she slides along with the camera, so she's in the same spot of
>   every frame.
> - Barty the bearded dragon's head alone is 40 cm (a whole real dragon is 50 cm), and his beard is cut off by a hard edge.
>
> Options:
> - **a. (recommended)** All three true size:
>   - Chikchak about 12 cm (her strike reach shrinks with her)
>   - Nana about 36 cm, living on the attic chimney with her sweeps reworked
>   - Barty a whole 50 cm dragon lying on his hoard, still two-thirds of a screen long
> - **b.** Chikchak true size; Nana and Barty kept large on purpose, with the design saying so. Fix only the beard clip and
>   Nana's camera lock.
> - **c.** Leave them.
>
> With (a), the three fights are re-recorded and the dragon's lair is resized to match him.
>
> Part of #65.

### A10 (draft, waits on Q4). The Cricket Carrier is five times bigger inside

> From the bedroom floor, the Cricket Carrier is a 15 cm critter keeper. Inside, it's a whole screen, 80 cm wide, with 22
> crickets, a running track and a leaf hammock.
>
> Options:
> - **a. (recommended)** The outside matches the inside: an old fish tank or a big clear storage tub on the bedroom floor,
>   with the story's words to match.
> - **b.** Shrink the inside to a real keeper. Too small to be the hub.
> - **c.** Keep it, and own the joke in the text.
>
> Part of #65.

### A15 (draft; the armchair can go ahead, the sofa waits on Q7). The armchair and Gargy's sofa are a quarter size

> The living room's "armchair" is a 40 cm toy sofa on the floor, in front of a painted real armchair: a real seat is 45 cm
> up and its back is 95 cm. The room is tall enough for a real one. Gargy's sofa has 5 cm seat cushions, 10 cm arms, and a
> backrest floating above the seat, joined to nothing.
>
> Planned change:
> - The armchair at real size, as the room's main climb: legs, seat cushion, arm, back. The stair-foot super jump and the
>   pelmet glide land on it, and those runs are re-recorded.
> - Gargy's sofa, options:
>   - **a. (recommended)** The dog's sofa bed: pet sofas really are this size and shape. Its back panel is painted behind,
>     so the high bar is its bolster, joined to the seat. The fight is unchanged.
>   - **b.** A true sofa in a two-screen-tall arena, with the fight re-tuned.
>   - **c.** Floor cushions, with the bar as a curtain rod.
>
> Part of #65.

### A18 (draft, waits on Q0 and Q2). The stairs are floating blocks, and the Hall is half height

> The house's stairs are diagonals of floating blocks about 5 cm high and deep: nothing reads as a staircase. A real step
> is 18 cm high and 25 cm deep, which is seven tiles up and ten across for the cricket. The basement stairs are thin slats
> in front of a painted real staircase, and the laundry stairs are crates. The Hall is about half height: the bedroom door
> is 95 cm tall, the picture ledges hang at knee height, and the attic hatch is 15 cm wide, next to a dehumidifier and
> vacuum already at real size.
>
> Options for the stairs:
> - **a.** True steps and true flights: each flight becomes 3–5 screens of climbing.
> - **b. (recommended)** True steps, fewer of them. Each step is real size, and flights keep about today's height (about 4
>   steps a flight). Each riser is climbed by the carpet runner's edge, a banister spindle or something left on the step.
> - **c.** Keep the shape, and swap the blocks for something else (stacked books, a leaning shelf), with a real staircase
>   painted behind.
>
> Planned change (with b):
> - Real steps on the main stairs, the basement stairs and the laundry stairs. The baby gate, newel post and banister at
>   real size.
> - The Hall keeps its height, but nothing in it is half-size:
>   - the door runs up out of frame
>   - the picture ledges become a hall bench and its shoe shelf
>   - the attic hatch has a real-size frame
> - A hallway and a stairwell painting.
> - The level changes, so the stair, hall, laundry and basement runs are re-recorded, and the route checks run (including
>   the way back up).
>
> Part of #65.
