# Scale pass (#65): the merged plan

Sources:
- `design/audit/scale-inventory.md`: from code and data, 255 entries.
- `design/audit/scale-rooms.md`: by eye, room by room, 152 findings, with shots in `.gamegen/scale-audit/<room>/`.

Where the two disagree, I checked the code and the shots. This plan was revised on 2026-11-29 after the owner answered the
questions (section 3). Nothing in the game was changed. Each fix area has a ready-to-file issue body in
`design/audit/issues/`, numbered in batch order.

## Ground rule

The owner, 2026-11-29: "This is still a game. We're not trying to force innane levels of precision, just trying to avoid
nonsense … want reasonable/fun/fitting over precise, but, true size when there's no reason not to."

And: "We want to feel like we're a cricket in a house. The house is scary because we're tiny. Things are huge. But, it's a
game, and has to work as a game, with creative license." And: "Memorable, stable, good game scenes beats strict too, but,
we want both where we can." New art is fine where it's needed.

- **The house is huge; the cricket is tiny.** The point of every fix is that feeling. A thing drawn too small (a 3 cm remote,
  a toy-sized armchair, a 5 cm stair) shrinks the house and spoils it. That is the first thing to fix.
- **Avoid nonsense, not imprecision.** Fix what a player would find odd: a toilet that isn't a toilet, a 3 cm TV remote, a
  table with no legs, a tank floating in the air, a room showing another room's background. Leave what is merely off by a
  bit.
- **Reasonable, fun and fitting beat precise.** Creatures stay readable. Fights stay fun. Routes stay about the length they
  are.
- **True size when there's no reason not to.** When something is redrawn anyway, draw it about true size. Nothing has to
  be measured to the centimetre.
- **A new picture or item where it fits; a real fix where it doesn't.** A swap that fits the existing space is the first
  choice. Resize, move or reshape only where no sensible thing fits, rather than accept nonsense.
- **Good game scenes come first, then accuracy; get both where possible.** Keep a memorable, stable, well-tuned scene
  rather than make it strict, but don't keep nonsense just to avoid new art.
- **Platformer conventions stay.** Floating ledges are fine (Q1). Distances between things can be shorter than real (Q0).

In this plan, **SWAP** means a new picture or item in the same space, with no level change. **REAL FIX** means a resize, a
move or a reshape.

---

## 1. Summary

**What the audits found.** The scenery, hiding spots, springs and popcorn sized in requests 28, 29 and 31 hold up. What's
left, keeping only what is nonsense or clearly off:

1. **Furniture that doesn't read as what it is.**
   - Gargy's sofa has a 5 cm seat and a back joined to nothing.
   - The armchair is a 12 cm toy sofa in front of a painted real armchair.
   - Duchess's tank floats over a dresser that hovers.
   - "The Toilet" has no toilet.
   - The "piano" is girders and a floating key strip.
   - The floor lamp is 60 cm with its pole stopping short of its base.
   - The kitchen table, the desk, the potting bench and the furnace have no legs, or hover.
   - The stairs are floating 5 cm blocks.
2. **Props drawn at about one tile, whatever they are.**
   - Gargy's TV remote is 3 cm, and his "coaster" is a cube.
   - Big Tok's "wooden spoon" is a quarter the size of the same spoon on the counter.
   - Lashes' jam jar is 3 cm, and Peridot's lamp shades are 4 cm.
   - Kite's leaf is smaller than the cricket hanging under it.
   - The damper plate doesn't cover its flue.
   - A misting head hangs in mid-air.
3. **Creatures that are nonsense against the cricket.**
   - Too big: Dot the ladybug, Rolo the pill bug, Page and Glim are each bigger than the cricket. Page is also twice the
     silverfish enemies.
   - Too small: Beep the smoke alarm, Soot the swift and the bats are a third of real size. You can't tell Beep is an alarm.
4. **Three bosses far over life size:** Chikchak (1.5x), Nana (about 2x) and Barty's head (about 4–5x). The other seven
   geckos are true to life.

**House-wide patterns:**

| Pattern | What happens to it |
|---|---|
| Bricks drawn at about 1/7 size, beside painted bricks at true size | fixed (01) |
| Legs and posts that stop short; heavy things that hover or pass through each other | fixed (02) |
| Plain coloured slabs that are no object | fixed (05) |
| Backgrounds borrowed from another room | fixed (10) |
| Stairs drawn as diagonals of floating blocks | fixed (15) |
| Floating ledges (~45 rooms) | **kept**: a platformer convention (Q1). Optional, not an issue: lighter-looking brackets. |

**What passed:**
- The earlier passes.
- Seven of the ten geckos.
- The pickups.
- Most enemies: the cockroach, silverfish, wolf spider, centipede, dust bunny, robot vacuum and dust mites (kept per Q6).
- The big kitchen and bathroom fittings: the counters, the range, the vanity, the tub and the radiator.
- Clean rooms: bed-carrier, bed-lair, pan-floor, stu-nook, stu-shelves, bas-sump, lair-gap and att-hatch.

**Dropped since the first draft:**
- The floating-ledges area (Q1).
- The Cricket Carrier (Q4: kept for now).
- Swaps made only for precision: fungus gnats, caterpillar aphids, speck booklice, the superworm rename, the nut weevil,
  Weft as a house spider, the dryer-sheet scrap, the cinnamon stick in place of the sponge.
- Small size nudges: the grape, Chikchak's taps, the thermostat locks, the music box, the cricket species scales, the moth,
  the earwig and the stink bug.
- The opening's tank height.
- Precision items in the rooms: the washcloth, the knitting needle, book spine widths, the hanging pots and the Study's
  radiator.

**The plan:** 16 areas in 4 batches, all ready to file. Two carry a note:
- **15, the stairs:** the coordinator's call (Q2 wasn't answered). It follows the recommendation, in the softened spirit.
- **16, the bosses:** needs a design review round for the owner's idea of jumping on bosses, and for Nana's screen lock
  (Q5: pick the better fight).

### Where the audits disagree (checked)

| Question | Checked | Right |
|---|---|---|
| Brick size: inventory 1.15 x 0.5 T (~1/7); rooms 0.6 x 0.3 T (~1/14) | `objpaint.js` brick default `course 20, brick 46`; chim-flue/s0-1 | **Inventory.** The rooms figure was probably taken from the half-scale sheet. |
| The chimney painting's bricks: inventory says a 4x re-tile is needed | chim-flue/s0-1: the painted bricks are ~5.5 x 2.6 T | **Rooms.** The painting is about right; match the terrain bricks to it. |
| The dresser: inventory 20 x 16 T; rooms 13 x 10 T | bed-dresser/sheet | **Inventory** on size. **Rooms** that it hovers with no legs. |
| Kitchen table height: inventory 18 T; rooms 9 T | kit-table/sheet: ~17.5 T | **Inventory.** It has no legs. |
| Chikchak: inventory 7.5 T; rooms 10 T | `chikchak.js:26` LEN 300 | **Inventory.** |
| The toilet: inventory says bowl and cistern regions exist; rooms says "no toilet" | bath-toilet/sheet: one grey glass block and teal slabs | **Rooms.** It doesn't read as a toilet. |
| The piano: inventory says a toy-piano swap fits; rooms says "no piano, girders" | liv-piano/sheet | **Both.** The swap must paint a piano body over the girders. |
| The bed-rug rack: inventory says SLIGHT; rooms says it reads as a giant ladder into the ceiling | bed-rug/s0-0 | **Rooms.** |
| The laundry basket: inventory says OK; rooms says it reads as a mattress | laun-basket/s0-1 | **Rooms** on the reading. |
| The misting lift: inventory says a nozzle on a pipe; rooms says a whole spray bottle | sun-lair/s0-0 | **Inventory.** It keeps its size and gets support. |
| Recorded solution "zone-06-path" | `design/solutions/` | It is **zone-06-path-band** and **zone-06-path-glider**. |

**Found only by the rooms audit, all confirmed:**
- Barty's beard is cut off by a hard edge (dragon-lair/s2-1).
- A post and slab run through the Hall's dehumidifier (hall-floor/s0-1).
- Nana follows the camera (`nana.js:200-201`).
- The furnace hovers about 4 T above the floor.
- The side-table legs in liv-rug stop short of the floor.

---

## 2. Fix areas

Each area is one issue; the file is in `design/audit/issues/`.

**Solutions** are the recorded runs in `design/solutions/`:
- "replay" means it should replay unchanged; run it as a check.
- "re-record" means the level or a hit box changes, so expect to record it again.
- `full-run` is replayed at the end of every batch.

### 01. Bricks at a sensible size (batch 1)
- **Problem:** The brick painter draws bricks about 3 x 1.25 cm, so the cricket is the size of a brick. In chim-flue/s0-1 the
  painted bricks behind are about true size and the climbable ones in front are a seventh of that, in one frame. The same
  happens in 12 rooms: the chimney, the hearth, the sunroom wall, the basement and the attic chimney.
- **Fix: SWAP** (render only). Draw bricks about the size of the painted chimney's: a course of about 2.5 T and a brick
  about 8 T. Thin brick shapes show a single course.
- **Touches:** 12 rooms. Level: no. Solutions: replay link-chimney, fixer-chim-ash, zone-09-path, zone-09-boss and
  zone-10-boss. Art: none (code painter). **Small.**

### 02. Legs reach the floor; nothing hovers or passes through (batch 1)
- **Problem:**
  - liv-rug: the side-table legs stop 2–3 T short of the floor.
  - att-rafters and att-insulation: planks end in mid-air.
  - bas-furnace: pipes stop above the floor.
  - bas-workbench: a metal box hovers.
  - att-boxes: push-pins are stuck into empty air.
  - hall-floor: a post and a slab run through the dehumidifier.
- **Fix: SWAP and move decor.**
  - Extend the legs, posts and pipes to the floor.
  - Hang the box from a hook.
  - Put the pins into a board.
  - Move the dehumidifier decor clear of the post and slab.
- **Touches:** 7 rooms. Level: no. Solutions: none. Art: paint only. **Small.**
- **Note:** the furniture that hovers (the desk, the bench, the table, the dresser, the furnace, the floor lamp) is fixed
  with its own swap or reshape.

### 03. Fight props and mechanic pictures that make no sense at their size (batch 1)
- **Problem:**
  - Big Tok's "wooden spoon" decoy is 9 cm, while the same picture is a 30 cm spoon on the counter.
  - Lashes' jam jar is 3 cm.
  - Peridot's ceiling lights have 4 cm shades.
  - Jam's TV remote is 3 cm.
  - Kite's leaf is smaller than Digby hanging under it.
  - Nana's tuning fork, glass and bell are 4 cm each.
  - The damper is a 3 cm plate on a 20 cm flue.
  - The misting head hangs in mid-air.
  - Duo's push box is a 5 cm "SUDS" detergent box.
  - The plaster rubble and the dragon's coin hoard use the cereal texture.
  - Barty's beard is cut off by a hard straight edge.
- **Fix: SWAP** (pictures only; hit boxes and timing stay):
  - Big Tok's spoon becomes a cinnamon stick, with a chew frame.
  - The jam jar becomes a jam portion cup.
  - Peridot's lights become bare bulbs in pull-chain lampholders.
  - The remote uses the full-size `remote-side` picture by the sofa arm, with Jam in its battery slot.
  - Kite's leaf is drawn big enough for Digby.
  - Nana's fork, glass and bell are drawn at about real size.
  - The damper plate covers the whole gate.
  - The mister becomes a brass nozzle on a feed pipe.
  - Duo's box becomes a cube of soap.
  - Plaster gets a chunks-and-dust texture; the hoard becomes coins, buttons and bottle caps.
  - Fix the beard clip.
- **Touches:** kit-sink, pan-lair, laun-lair, liv-lair, sun-lair, att-lair, dragon-lair, the chimney gates, laun-shelf and
  laun-washer. Level: no. Solutions: replay zone-03/04/05/06/08/10-boss, zone-lair-boss and fixer-laun-duo. Art: ~7.
  **Medium.**

### 04. Friends drawn too small to read (batch 1)
- **Problem:** Every friend is drawn about 3.5 cm tall, whatever it is.
  - Beep the smoke alarm is so small that Hump sits under something you can't tell is an alarm. The decor alarms are the
    same.
  - Soot the swift and Velvet and the roosting bats are a third of their real size: smaller than many bugs.
  - Katy the katydid is drawn no bigger than Pip, though katydids are big.
  - Beep's spare battery is a coin cell, but smoke alarms take a 9-volt.
- **Fix: RESIZE and SWAP** (pictures only):
  - Beep about 13 cm across, on a ceiling plate where there's a ceiling. The decor alarms the same.
  - Soot about 12 cm, clinging to the bricks.
  - The bats about 9 cm.
  - Katy noticeably bigger than Pip (her hit box stays).
  - The battery becomes a 9-volt.
- **Touches:** laun-lair, bas-chimney, att-entry, att-rafters, the hub and the decor alarms. Level: no. Solutions: none.
  Art: 1 (the 9 V battery), plus resizes. **Small.**

### 05. Plain slabs become real things (batch 1)
- **Problem:** Blocks painted a flat colour read as nothing:
  - bath-shelf: a grey glass block and a blue box
  - kit-counter: a floating purple-grey box
  - kit-window: a red block
  - pan-jars: plain rectangles as jars
  - pan-lair: a grey door on a shelf
  - laun-sink: a box on legs and a purple arch
  - laun-washer: a rectangle of water with no container
  - bed-closet and bed-bedtop: grey slabs
  - sun-lair: a dark-green mass
  - sun-bench: a frame box
  - stu-globe: a "hutch" on two push-pins
  - bas-furnace: a doorway standing on a pipe
- **Fix: SWAP.** Each becomes a real thing that size:
  - a bathroom scale and a toilet-roll stack
  - a kitchen-roll holder and an oven glove on a hook
  - jars with lids and contents, and a tea caddy
  - a step stool, a pet flap and a washing-up tub
  - shelves on brackets and a hat box
  - a planter trough and a seed-tray rack
  - a curio case on cotton reels
  - an inspection hatch on the duct

  The toilet and the piano slabs come with their own areas (12, 08).
- **Touches:** ~14 rooms. Level: no. Solutions: none. Art: ~8 painted objects or painters. **Medium.**

### 06. Bedroom things that make no sense (batch 2)
- **Problem:**
  - bed-bedtop: the "pillows" are upright pillars standing on end, and a wardrobe stands on the mattress.
  - bed-rug: the rack is a 30 cm ladder with rungs 5 cm apart, running into the ceiling.
  - bed-desk: the "chair" is two rungs, and knobbed "drawers" stick out of the drawer unit's side.
  - bed-closet: the steps are skinny 10 cm-wide towers.
- **Fix: SWAP:**
  - The pillows become a pile of soft toys, and the wardrobe the bed's headboard.
  - The rack becomes a wooden clothes airer.
  - The chair becomes a schoolbag on the floor, and the side drawers pegboard trays hung on the desk side.
  - The closet steps become stacks of paperbacks and comics.
- **Touches:** bed-bedtop, bed-rug, bed-desk and bed-closet. Level: no. Solutions: replay zone-01-path. Art: ~3 (soft
  toys, airer, schoolbag). **Medium.**

### 07. Kitchen and Pantry things that make no sense (batch 2)
- **Problem:**
  - kit-table: a plank 45 cm up with no legs, and a 25 x 38 cm "dishwasher".
  - kit-counter: the "wall cabinets" are 7 cm tall, the "bread bin" 13 cm, and the "range hood" 5 cm, just above the hob.
  - kit-stove/s1-0: the oven hangs mid-wall.
  - kit-sink: the tap is 4 cm.
  - kit-window: the "pelmet" is 10 cm.
  - pan-door: a 30 cm "door".
  - The pantry's "crates" are 5–10 cm.
  - pan-floor: a one-tile "grain bag".
  - pan-high and stu-desk: loose cereal stands as a cube.
- **Fix: SWAP** (no level change):
  - The table plank becomes a kitchen bench on legs (45 cm is a bench's height).
  - The dishwasher becomes a pedal bin.
  - kit-counter: a cookbook shelf, a butter dish, and the cooker's backguard with dials.
  - kit-stove: a wall microwave over the hob.
  - kit-sink: a tall tap.
  - kit-window: a curtain-rod finial.
  - pan-door: a cupboard door.
  - The crates become tins, and the grain bag a chickpea.
  - The cereal cube becomes a torn cereal box spilling O's.
- **Touches:** kit-table, kit-counter, kit-stove, kit-sink, kit-window, pan-door, pan-floor, pan-high, pan-lair and
  stu-desk. Level: no. Solutions: replay fixer-kit-cloak and zone-03/04-path. Art: ~5. **Medium.**

### 08. Living Room: the piano, lamp and fireplace (batch 2)
- **Problem:**
  - liv-piano: no piano, just dark girders, a key strip floating in the air and an empty frame with a knob.
  - liv-lamp: a 60 cm "floor lamp" with its pole stopping above its base and a flat disc for a shade.
  - liv-hearth: the fireplace is two thin brick columns, with no firebox or mantel.
  - liv-rug: a coffee table 15 cm off the rug.
  - liv-armchair: a 5 cm "footstool" and a ladder leaning on the chair.
  - liv-lair: a one-tile "coaster".
- **Fix: SWAP:**
  - The kid's toy piano and its stool painted over the girders, with front-view keys and a picture frame on the wall.
  - A table lamp on a low stool, with a real shade.
  - A fireplace surround with a firebox and mantel shelf.
  - A raised dog-bowl stand for the coffee table.
  - A ball of yarn for the footstool, and a magazine rack for the ladder.
  - A wrapped toffee for the coaster.
- **Touches:** liv-piano, liv-lamp, liv-hearth, liv-rug, liv-armchair and liv-lair. Level: no. Solutions: replay
  zone-06-path-band, zone-06-path-glider and fixer-chim-ash. Art: ~4. **Medium.**

### 09. Study, Sunroom, Basement and Attic furniture (batch 2)
- **Problem:**
  - stu-desk: a metre-long desk 25 cm up with no legs, its drawers stopping short of the floor.
  - sun-bench: the potting bench floats 25 cm up with no legs.
  - bas-workbench: 40 cm tall.
  - bas-furnace: a 45 cm box hovering 4 T off the floor.
  - bas-coal: the coal is a flat rectangle hanging off the wall, with the lumps floating in a diagonal.
  - bas-storage: matchbox "storage boxes".
  - bas-lair: a brick bridge in mid-air.
  - att-trunks: 17 cm "trunks" in front of painted trunks ten times bigger.
  - att-boxes: skinny box towers.
- **Fix: SWAP:**
  - A low floor desk on short legs, with its drawers to the floor.
  - Upturned crates under the bench plank.
  - An old door on cinder blocks for the workbench.
  - The furnace's burner cabinet on steel feet, its body rising out of the room.
  - A heaped coal bin on the floor, with the lumps stacked.
  - Paint tins for the storage boxes.
  - A steel beam for the bridge.
  - Cigar boxes and biscuit tins for the trunks (the strap-loop hides become a luggage strap).
  - Stacks of paperbacks and magazines for the box towers.
- **Touches:** stu-desk, sun-bench, bas-workbench, bas-furnace, bas-coal, bas-storage, bas-lair, att-trunks and att-boxes.
  Level: no. Solutions: replay zone-07/08/09/10-path, zone-09-boss and fixer-att-duet. Art: ~6. **Medium.**

### 10. Rooms that show another room's background (batch 2)
- **Problem:**
  - hall-top and hall-floor show the bedroom; the stairs show the Study.
  - kit-undersink ("Under the Sink") and kit-pantrydoor ("The Back Door") show the open kitchen.
  - bed-closet is the bedroom tiled six times: six rockets, no clothes.
  - bath-tub ("Inside the Tub") shows the tub from outside.
  - kit-window: the window is painted far above its sill.
  - Three basement rooms repeat one furnace on every screen.
- **Fix: SWAP.** New backgrounds:
  - a closet
  - an under-sink cabinet
  - a back door
  - the inside of a tub
  - a basement storage corner
  - the kitchen window re-placed over its sill

  The hallway and stairwell paintings come with 15.
- **Touches:** ~10 rooms. Level: no. Solutions: none. Art: ~6 paintings. **Medium.**

### 11. Bugs and friends drawn bigger than the cricket (batch 3)
- **Problem:** Some creatures are nonsense next to the cricket:
  - Dot the ladybug is 4 cm, bigger than the cricket.
  - Rolo the pill bug and Page the silverfish are 5.6 cm, and Page is twice the size of the silverfish enemies.
  - Glim the firefly is 5 cm.
  - The ants are as big as the cricket, and the soldier ants bigger.
  - The weevil is cricket-sized and rolls rice grains as big as its head.
- **Fix: RESIZE**, to a readable size that's clearly smaller than the cricket:
  - Dot about 0.6 T.
  - Rolo and Glim about 0.8 T.
  - Page the same size as the silverfish enemies.
  - Ants about 0.7 T, soldiers about 0.9 T, with Sgt. Crumb to match.
  - The weevil about 0.6 T, with smaller grains.
- **Kept on purpose (Q6):** the dust mites, the aphid springs, the booklouse, the moths, earwigs and stink bugs, and the
  crickets' species sizes. They're readable, and close enough.
- **Hit boxes:** they follow the drawing only where the old box would feel unfair (likely the ants and the weevil). If they
  change, re-record zone-01-path, zone-04-path, zone-04-boss, zone-10-path, entities-6-walkers and full-run.
- **Touches:** zones 1, 3, 4, 7, 8, 9 and 10. Level: no. Art: resizes only. **Small to medium.**

### 12. Bathroom and Laundry: a toilet that's a toilet (batch 3)
- **Problem:**
  - bath-toilet: no toilet you'd recognise, just a grey glass block about 20 cm tall and teal slabs hanging from the
    ceiling. It stands next to a true-size 80 cm vanity and tub.
  - bath-cabinet: the "mirror cabinet" is 25 x 13 cm.
  - bath-sink: the basin tap is 4 cm.
  - laun-sink: the "utility sink" is a 23 cm basin 15 cm up, the "water heater" is 13 x 23 cm, and the buckets and boxes are
    5 cm.
  - laun-washer: the "socks" are one-tile squares, and the "laundry basket" is 13 cm.
  - laun-basket: the basket reads as a mattress.
- **Fix:**
  - **REAL FIX for the toilet:** a porcelain toilet with its seat about 16 T up and the cistern above. The teal slabs become
    a hanging towel and the cistern pipe.
  - **SWAP the rest:**
    - a shaving mirror and toothbrush holder
    - a basin tap at about real size
    - a washing-up bowl on an upturned crate
    - a small fan heater (it keeps Frost's warm end)
    - shoe-polish tins and a pot of pegs
    - lint balls for the socks
    - a balled pair of socks for the small basket
    - a wicker basket
- **Touches:** bath-toilet, bath-cabinet, bath-sink, laun-sink, laun-washer and laun-basket. Level: bath-toilet only.
  Solutions: zone-02-path (re-record if it crosses bath-toilet), replay fixer-laun-shelf. Art: ~5. **Medium.**

### 13. Living Room: the armchair, and Gargy's sofa as a pet bed (batch 3)
- **Problem:**
  - liv-armchair: the playable "armchair" is a 40 x 15 cm toy sofa on the floor, in front of a painted real armchair. The
    room is tall enough for a real one.
  - liv-lair: Gargy's "sofa" has 5 cm seat cushions, 10 cm arms and a backrest bar floating above, joined to nothing.
- **Fix:**
  - **REAL FIX for the armchair:** an armchair at about real size as the room's main climb: legs, seat cushion, arm, back.
  - **SWAP for the sofa (Q7):** a big dog's or cat's bed. A bolster bed is this size and shape. Its bolster back is painted
    behind the play layer so the bar is its top, joined to the seat. Gargy has taken the dog's bed. The fight is unchanged.
- **Touches:** liv-armchair and liv-lair. Level: liv-armchair only. Solutions: re-record link-stairs-pelmet,
  link-stairs-glide, zone-06-path-band, zone-06-path-glider and full-run; replay zone-06-boss. Art: the armchair (painter
  or painting), the pet bed's back. **Large.**

### 14. Duchess's tank floats over a dresser half its size (batch 3)
- **Problem:** bed-dresser's chest of drawers is about 50 x 40 cm and hovers above the floor with no legs. The nightstand
  painted behind it is bigger. Duchess's tank above is about 1.6 m wide and floats 85 cm up, far past the dresser's end.
  The Bedroom's own background paints it the sensible way: the tank sitting on a chest of drawers.
- **Fix: REAL FIX.**
  - Grow the dresser to stand under the tank, on short legs to the floor.
  - Narrow the tank so it sits on the dresser.
  - The climb becomes the dresser's drawer lips and pulls. The floating ledges up to it can stay or go, whichever plays
    better.
- **Touches:** bed-dresser and bed-lair. Level: yes. Solutions: re-record zone-01-path, zone-01-boss (if the lair door
  moves) and full-run; run the route checks. Art: dresser front (painter). **Large.**

### 15. The stairs, and the Hall's half-size things (batch 4; coordinator's call on Q2)
- **Problem:**
  - stair-flight and stair-foot: the stairs are diagonals of floating 5 cm blocks.
  - bas-stairs: thin slats in front of a painted real staircase.
  - laun-stairs: crates.
  - Nothing reads as a staircase.
  - The Hall: the bedroom door is 95 cm tall, the picture ledges hang at knee height, and the attic hatch is 15 cm, next to
    a dehumidifier and vacuum already at real size.
  - The Hall and stairs show other rooms' backgrounds.
- **Fix: REAL FIX**, softened:
  - **Steps:** fewer, bigger steps that read as real stairs, near real size (about 7 T up, 10 T deep). Flights keep about
    today's height, so a flight has a handful of steps, not 14 tiny ones.
  - **Getting up a riser:** a house-like aid: the carpet runner's edge, a banister spindle, or something left on the step.
  - **Main stairs:** the baby gate, newel and banister at about real size.
  - **bas-stairs and laun-stairs** follow the same rule.
  - **The Hall** keeps its height:
    - the door runs out of frame
    - the picture ledges become a hall bench and shoe shelf
    - the hatch gets a real-size frame
  - Hallway and stairwell backgrounds.
- **Touches:** hall-top, hall-floor, stair-landing, stair-flight, stair-foot, bas-stairs and laun-stairs. Level: yes.
  Solutions: re-record link-hall, link-stairs, link-stairs-glide, link-stairs-pelmet, zone-06-path-band,
  zone-06-path-glider, zone-05-path, zone-09-path and full-run; check fixer-stu-duet; route checks including the way back
  up. Art: stair painter, bench, 2 paintings. **Large.**

### 16. Bosses properly sized, and a leap off their backs (batch 4, last; design review first)
- **Problem:**
  - Chikchak (a house gecko) is half again her real size.
  - Nana is about twice the biggest gecko on Earth, and slides along with the camera.
  - Barty the bearded dragon's head alone is 40 cm (a whole real one is about 50 cm).
  - The other seven geckos are true to life, so these three stand out.
- **Fix: REAL FIX, as long as it's fun and works (Q3):**
  - Chikchak about 5 T.
  - Nana about 15 T.
  - Barty a whole dragon about 20 T lying on his hoard, still two-thirds of a screen and many times the cricket.
  - **The owner's idea:** the cricket can land on top of a boss and leap off it, as a springboard, in the fights where it
    fits. A properly sized gecko is a body you can land on.
  - Each fight gets a design review round first: what the smaller size does to the strikes, sweeps, gaze and claw, and where
    a leap off the boss adds to the fight.
- **Touches:** bath-lair, att-lair, dragon-lair, and others if the leap is added there. Level: dragon-lair yes, att-lair
  maybe. Solutions: re-record each boss fight changed, zone-lair-path and full-run. Art: Barty as a whole dragon (~3–4),
  Nana re-posed (~1–2). **Large.**
- **Nana's screen lock (Q5):** she is drawn tied to the camera and slides along with it. The review picks the better fight.
  The starting point is that she stays at one place (the chimney breast), so she can be landed on.

### Area list

| File | Title | Size | Batch |
|---|---|---|---|
| issues/01-bricks.md | Bricks are drawn at a seventh of their size | small | 1 |
| issues/02-hovering.md | Legs and posts stop in mid-air, and things hover or pass through each other | small | 1 |
| issues/03-fight-props.md | Fight props and mechanic pictures that make no sense at their size | medium | 1 |
| issues/04-friends-too-small.md | Beep, Soot and the bats are too small to read | small | 1 |
| issues/05-plain-slabs.md | Plain coloured blocks that aren't anything | medium | 1 |
| issues/06-bedroom.md | Bedroom things that make no sense | medium | 2 |
| issues/07-kitchen-pantry.md | Kitchen and pantry things that make no sense | medium | 2 |
| issues/08-living-room.md | The living room's piano, lamp and fireplace aren't what they claim | medium | 2 |
| issues/09-study-sun-basement-attic.md | Study, sunroom, basement and attic furniture that floats or is toy-sized | medium | 2 |
| issues/10-backgrounds.md | Some rooms show another room's background | medium | 2 |
| issues/11-creatures-too-big.md | Bugs and friends drawn bigger than the cricket | small–medium | 3 |
| issues/12-toilet-laundry.md | "The Toilet" has no toilet, and the laundry's sink and heater are toy-sized | medium | 3 |
| issues/13-armchair-pet-bed.md | The armchair is a toy, and Gargy's sofa becomes a pet bed | large | 3 |
| issues/14-tank-dresser.md | Duchess's tank floats over a dresser half its size | large | 3 |
| issues/15-stairs-hall.md | The stairs are floating blocks, and the Hall has half-size things | large | 4 |
| issues/16-bosses.md | Bosses properly sized, with a leap off their backs | large | 4 (last) |

---

## 3. Owner decisions (answered 2026-11-29)

| Q | Question | Answer |
|---|---|---|
| Q0 | Must everything be true size? | No. Avoid nonsense, not imprecision; true size when there's no reason not to. Applied throughout: see the Ground rule and the "dropped" list. |
| Q1 | What do the floating ledges become? | Nothing: "floating ledges are fine. It's a game." The area is dropped. Optional, not an issue: lighter brackets. |
| Q2 | How big are the stairs, and how long is the climb? | Unanswered. **Coordinator's call:** fewer, bigger steps that read as real stairs, flights about today's height (15). |
| Q3 | Bosses: true size, or deliberately large? | "Properly sized as long as it's fun and works", plus the owner's idea: the cricket can jump on a boss and leap off (16). Done last. |
| Q4 | The Carrier is five times bigger inside than out. | Kept for now. |
| Q5 | Nana's fixed screen spot. | No preference: "pick the better fight". Folded into 16. The fight's design review chooses; the starting point is that she stays at one place in the attic (on the chimney breast), since a properly sized Nana you can land on needs a fixed body. |
| Q6 | Bug sizes against readability. | Keep the dust mites and the others readable; "reasonable/fun/fitting over precise". Shrink only what's clearly nonsense (11). No fungus gnats; no swaps for precision. |
| Q7 | Gargy's sofa. | "A dog's/cat's bed is probably fine" (13). The fight is unchanged. |

---

## 4. Order (in batches)

Each batch: fix, verify each fix, review, replay the solutions named, publish. One issue per area.

1. **Batch 1: picture-only, wide and cheap.** 01 Bricks, 02 Hovering, 03 Fight props, 04 Friends too small, 05 Slabs. No
   level changes; replays only.
2. **Batch 2: room swaps, no level change.** 06 Bedroom, 07 Kitchen and Pantry, 08 Living Room, 09 Study, Sunroom,
   Basement and Attic, 10 Backgrounds.
3. **Batch 3: sizes and single-room reshapes.** 11 Creatures too big, 12 Toilet and Laundry, 13 Armchair and pet bed, 14
   Tank and dresser.
4. **Batch 4: the big ones, last.** 15 Stairs and Hall, then 16 Bosses (after its design review round).

---

## 5. Issue bodies

Ready-to-file bodies, one per area, are in `design/audit/issues/01-…16-…md`. The first line of each is `# <title>`, then the
body in the house style of #59–#65. Issue 16 includes a design review step, which also settles Nana's screen lock.
