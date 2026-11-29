# Scale pass #65, batch 3: the plan (#76, #77, #78, #79, and the Living Room fireplace)

Written 2026-11-29 from the issues, `design/audit/SCALE_PASS.md` (areas 11-14), the two audits and their shots
(`.gamegen/scale-audit/<room>/`), the batch 2 art log (`.gamegen/scale/art-71-75.md`), the room data and generators, the
look overlays and `design/ENGINE_NOTES.md`. Nothing in the game was changed. 1 tile (T) = 2.5 cm. Coordinates are room
tiles `(x, y)`, columns and rows from the room's top left, as in `node tools/check-look.mjs --grid <room>`.

Built on top of batch 2 (#71-#75, being wired as this was written): where batch 2 art sits in a room changed here, it says
so.

**Which recorded runs cross which room** (found by replaying every solution headless and listing its rooms, not guessed):

| Room changed here | Solutions that pass through it |
|---|---|
| liv-armchair | link-stairs-pelmet (ends on the pelmet), zone-06-path-band, zone-06-path-glider, full-run |
| liv-lair | zone-06-boss, full-run |
| liv-hearth | fixer-chim-ash, link-chimney, full-run (several chapters: the Sunroom, the ash pit, the flue) |
| bed-dresser | zone-01-path, full-run (also its "Return to the Carrier" crack) |
| bed-lair | zone-01-path (enters by the flap), zone-01-boss, full-run |
| bath-toilet | zone-02-path, full-run |
| laun-* (pictures only) | zone-05-path, zone-05-boss, fixer-laun-duo, fixer-laun-shelf, full-run |
| ant / soldier / weevil rooms (#76) | zone-01-path (bed-rug, bed-dresser), zone-04-path (pan-door, pan-floor, pan-shelves), zone-10-path (att-insulation), entities-6-walkers, full-run |

SCALE_PASS listed link-stairs-glide for the armchair: it goes stair-landing > stu-door and never enters the Living Room, so
it is not affected.

## Summary

| Section | Level change | What the player sees | Re-record | Art (new) |
|---|---|---|---|---|
| #76 creatures | none (sim: hit boxes, `drawW` (read by `flee()`), the grain) | ants, soldiers, the weevil and its grains, Dot, Rolo, Page, Glim and Sgt. Crumb clearly smaller than the cricket | zone-04-path, zone-10-path, entities-6-walkers, full-run (zone-01-path is re-recorded for #79 anyway) | 0 |
| #77 toilet and laundry | bath-toilet only | a real toilet (seat 40 cm, cistern to 70 cm), a hanging towel, a shaving mirror, a real tap; laundry swaps | zone-02-path, full-run | ~15 |
| #78 armchair and pet bed | liv-armchair only | a real armchair (seat 45 cm, arms 65 cm, back 95 cm) as the room's climb; Gargy on a big bolster dog bed | zone-06-path-band, zone-06-path-glider, full-run | ~5 |
| #79 dresser and tank | bed-dresser only | a 140 x 77 cm plan chest of shallow drawers under the tank, climbed by its ajar drawers; the crack beside Duchess's door | zone-01-path, full-run | ~5 |
| Fireplace | none | a cast-iron fireplace in a tiled surround; logs stacked beside it | none (replays) | ~3 |

About **28 new pictures**, five of them large. Three rooms' grids change (liv-armchair, bed-dresser, bath-toilet), plus
the boxes of three enemy types. Two save cracks move (liv-armchair, bed-dresser): a load guard for old saves goes with
them (3a).

Revised 2026-11-29 after one design review round (`.gamegen/progress/review-batch3-plan.md`; the round and the action
on each finding are in `design/REVIEW_LOG.md`, "Scale pass batch 3 (#76-#79) design review"). Lines changed by it are
marked [review].

Build in four hand-off parts (section 9): **A** #76 creatures, **B** #77 toilet and laundry, **C** #79 dresser and tank,
**D** #78 armchair and dog bed, and the fireplace; then full-run once, last.

---

## 1. #76: bugs and friends drawn bigger than the cricket

No level change. The owner's call stands (Q6): the dust mites, aphids, booklice, moths, earwigs and stink bugs stay as they
are. Only these change, each to a readable size clearly smaller than the cricket (the cricket is ~1.4 T = 3.5 cm long).

### Enemies (`game/src/enemies.js` TYPES)

Today an enemy is drawn `drawW || w * 1.35` px wide, so its hit box sets its drawn size. The change sets `drawW` for the
picture and, where the old box would be unfair against the smaller picture, a smaller box.

[review] **`drawW` is not render-only:** the sim reads it in `flee()` (`enemies.js:346`, `m = (e.T.drawW || e.w * 1.35) / 2
+ 8`: how far off screen a fleeing enemy must be to count as gone). So any change to an ant's `drawW` or `w` changes when
a flipped ant comes back, and the runs that flip one change, with or without new boxes. The grain's spawn height
(`e.y + e.h - 10`, `enemies.js:177`) uses the grain's height and must follow the new 6-px grain (`e.y + e.h - 6`).
`tools/entity-test.mjs` places ants, soldiers and weevils at exact spots; expect some of its placements to need retuning
to the smaller boxes.

| Type | Drawn now | Drawn after | Hit box now -> after | Why the box changes |
|---|---|---|---|---|
| ant | 40 px = 1 T (2.5 cm) | `drawW: 30` = 0.75 T (1.9 cm) | 30 x 16 -> **24 x 12** | a 30-px box is the whole new picture, leg tips included: you'd be hurt by air |
| antsoldier | 54 px = 1.35 T | `drawW: 38` = 0.95 T (2.4 cm) | 40 x 22 -> **30 x 16** | the old box would be wider than the new picture |
| weevil | 40 px = 1 T | `drawW: 22` = 0.55 T (1.4 cm) | 30 x 18 -> **20 x 12** | the old box would be 1.4x the picture |
| weevil grain (`enemies.js:177`, `mech-draw.js` grain) | 14 x 10 px | 8 x 6 px (a grain about half the weevil's body) | 14 x 10 -> **8 x 6** | the projectile is its picture |

The sprites don't change (the same art, drawn smaller). The grain's launch point (`e.x - 14`) follows its new width.

**Difficulty:** a little easier: smaller ants and grains are easier to jump, and a soldier's charge is easier to hop.
No fight uses these types (Lashes' fight in pan-lair has none), so no boss changes. The ant rooms in zone 1 (bed-rug,
bed-hump, bed-dresser) teach the kick: a kick still flips them, but the kick meets a smaller box, so it
may need to be a little closer: check the kick lesson in bed-rug in the mock.

**Recommendation:** change the boxes (the issue's "likely the ants and the weevil", plus the soldier, whose box would
otherwise poke out of its picture). The runs to re-record are the same either way (see above): `drawW` is read by the
sim. The only way to change the pictures without re-recording is a new render-only width (e.g. `artW`, read by
`render.js` alone, with `flee()` still reading the old `drawW || w * 1.35`), which keeps the sim identical but leaves the
old boxes, now wider than the pictures.

### Friends (npc entities: `size` = drawn height in px; default 56 = 1.4 T)

| Friend (room) | Drawn now | After (`size`) | Drawn width | Real |
|---|---|---|---|---|
| Dot, ladybug (sun-pots, zone-08.js:379) | 56 tall, 1.5 T wide (3.8 cm) | **19** | 20 px = 0.5 T (1.3 cm) | 0.5-0.8 cm |
| Rolo, pill bug (kit-fridge, zone-03.js:163) | 56 tall, 2.6 T wide (6.4 cm) | **19** | 35 px = 0.9 T (2.2 cm) | 1-1.5 cm |
| Glim, firefly (bas-workbench, zone-09.js:228) | 56 tall, 1.9 T wide | **25** | 34 px = 0.85 T (2.1 cm) | 1-2 cm |
| Page, silverfish (stu-nook, zone-07.js:210) | 56 tall, 1.8 T wide | **36** | 46 px = 1.15 T: the silverfish enemies' drawn width | 2-3 cm with antennae |
| Sgt. Crumb, ant (pan-floor, zone-04.js:115) | 56 tall, 1.3 T wide | **38** (he carries his crumb) | 36 px = 0.9 T: a soldier's size | - |

Also the generators that write those rooms (`tools/make-zone-07.py`, `make-zone-08.py`, `make-zone-09.py`) so a re-run keeps
the size. The dialog portraits (and the Gallery's 170-px pictures) carry the detail, so a small friend in the room is fine.
Their talk spot (meta-run.js: within 56 px of the npc's tile) is the tile, not the picture: unchanged. The Carrier
(hub.js) keeps its own sizes: the Carrier is its own scale (Q4, kept for now).

Nobody else changes: Lumen, Shelly, Peeper, Weft, Beep, Soot and Velvet were sized in batch 1 or pass.

### Art
None. The same pictures, drawn smaller. (Optional, later: `asset-weight` may flag the ant and weevil sheets as stored much
larger than drawn; they are small files, so leave them.)

### Proof
- `node tools/replay-headless.mjs`: expect FAIL only in the runs that meet an ant, soldier or weevil (a touch, a kick,
  a flip, a grain): zone-01-path, zone-04-path, zone-10-path, entities-6-walkers (and full-run in the browser). A run
  that passes an ant room without meeting one may still replay. Re-record those with their scripts:
  `tools/solutions/zones-a.mjs` (zone-01-path), `zones-b.mjs` (zone-04-path), `zone-d.mjs` (zone-10-path),
  `entities.mjs` (entities-6-walkers). Any other FAIL is a surprise: stop and look.
- `node tools/entity-test.mjs ant` (and `weevil`, `soldier`): the patrol, flip, charge and grain checks pass; retune
  any placement that assumed the old 30/40-px boxes.
- check-world: no change expected (enemies aren't modelled).
- Screenshots: bed-rug with an ant beside the cricket; pan-floor with a weevil and a rolling grain; att-insulation with a
  soldier; each friend standing next to the cricket (sun-pots, kit-fridge, bas-workbench, stu-nook, pan-floor).

---

## 2. #77: a toilet that's a toilet; the bathroom and laundry swaps

Only bath-toilet's grid changes. Everything else here is a picture in the same box.

### 2a. bath-toilet (cell 11,4, 2x2 = 64 x 36 T): the reshape

**Now:** a "cistern" G block (26,14) 16x12 on a "bowl" G block (26,26) 12x8: a 50-cm-tall grey box, its top at row 14,
which is how you cross from the towel shaft to the vanity-side shelf and on to the sink. Teal tile "pillars" either side
of the shaft (cols 18-20 and 24-25), a gap in the right one at rows 10-13 onto the cistern top. A Mote crack behind the
bowl (38,26) 4x8 with 25 crumbs.

**After** (the toilet seen side-on, its back to the right pillar, facing right; floor row 34 = 0 cm):

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 #####################...########################################
   1 ##################TTT...pp....................................##
   2 ##################TTT...pp....................................##
   3 ##################TTT.........................................##
   4 ##################TTT.........................................##
   5 ##################TTT.........k...............................##
   6 ##################TTT...ppGGGGGGGGG...........................##
   7 ##################TTT...ppGGGGGGGGG...........................##
   8 ##################TTT...ppGGGGGGGGG===........................##
   9 ##################TTT...ppGGGGGGGGG...........................##
  10 ##################TTT...ppGGGGGGGGG....=====....................
  11 ##################TTT...ppGGGGGGGGG.............................
  12 ##################TTT...ppGGGGGGGGG..........rrrr...............
  13 ##################TTT...ppGGGGGGGGG..........rrrr...k...........
  14 ##################TTT...ppGGGGGGGGG..........###################
  15 ##################TTT...ppGGGGGGGGG...........................##
  16 ##################TTT...ppGGGGGGGGG...........................##
  17 ##################TTT...ppGGGGGGGGG...........................##
  18 ##################TTT...ppGGGGGGGGGGGGGGGGGGGGG...............##
  19 ##################TTT...ppGGGGGGGGGGGGGGGGGGGG................##
  20 ##################TTT...ppGGGGGGGGGGGGGGGGGGGG................##
  21 ##################TTT...ppGGGGGGGGGGGGGGGGGGGG................##
  22 ##................TTT...ppGGGGGGGGGGGGGGGGGGGG................##
  23 ##................TTT...ppGGGGGGGGGGGGGGGGGGGG................##
  24 ##................TTT...ppGGGGGGGGGGGGGGGGGGGG................##
  25 ##................TTT...ppGGGGGGGGGGGGGG......................##
  26 ##................TTT...ppGGGGGGGGGGGGGG......................##
  27 ##................TTT...ppGGGGGGGGGGGGGG......................##
  28 ##................TTT...ppGGGGGGGGGGGGGG%%%%..................##
  29 ##................TTT...ppGGGGGGGGGGGGGG%%%%..................##
  30 ..................TTT...ppGGGGGGGGGGGGGG%%%%....................
  31 ..................TTT...ppGGGGGGGGGGGGGG%%%%....................
  32 ........................ppGGGGGGGGGGGGGG%%%%....................
  33 ..........k.............ppGGGGGGGGGGGGGG%..%........k...........
  34 ################################################################
  35 ################################################################
```
`T` the hanging towel (was the left tile pillar), `p` the cistern's pipe, boxed in (was the right pillar), `G` porcelain,
`=` one-way, `r` a spare toilet roll, `%` the Mote crack, `k` crumbs.

| Block | Tiles | Is | Real size |
|---|---|---|---|
| seat (closed lid) | G (26,18) 21x1 | the toilet seat and lid, 40 cm up: "a great white cliff" | seat 40 cm: true (16 T) |
| bowl | G (26,19) 20x6 | the bowl's rim and belly under the seat | pan 52 cm deep from the wall (real 60-70: close) |
| pedestal | G (26,25) 14x9 | the foot and trapway, back to the wall | true |
| cistern | G (26,6) 9x12 | the close-coupled cistern on the back of the pan; its lid at row 6 | 22 x 30 cm; total height 70 cm: true |
| flush handle | = (35,8) 3x1 | the chrome lever on the cistern's front | 7.5 cm: true |
| toilet-roll holder | = (39,10) 5x1 | a roll on a wall holder | 12 cm roll, 60 cm up: true |
| spare roll | # (45,12) 4x2 | a spare roll standing on the shelf | 10 cm: about true |
| shelf | # (45,14) 19x1 | the vanity-side shelf (was cols 44-63) | 50 cm up |
| towel | # (18,1) 3x31 | a bath towel hanging doubled from a high rail; it stops 5 cm off the floor (you still crawl under it) | 75 cm drop: true |
| pipe | # (24,1) 2x2 and (24,6) 2x28 | the cistern's feed pipe, boxed in tiles; the gap is now rows 3-5 (was 10-13) | 5 cm boxing |
| Mote crack | % (40,28) 4x6, pocket (41,33) 2x1 | cracked tiles round the soil pipe at the pedestal's foot; 25 crumbs inside (was behind the bowl at 39,33) | - |

**What stays:** every exit (the door, left rows 30-33; the sink, right rows 10-13 and 30-33; the mirror ledge, top cols
21-23), the towel shaft (cols 21-23, the zone's first real wall-jump climb, its sign at 20,33), both silverfish and their
ranges, the crack hide (6,33), both crumb caches (moved onto the cistern lid (31,5) and into the new crack), the k marks
(the cistern one moves to (30,5)). The room still separates the left floor from the right floor (as today: the old bowl and
crack did it), so the way between them is still over the top.

**The route, before and after:** up the shaft, through the gap onto the toilet, across, down onto the shelf, out to the
sink. Today you step off the shaft onto the cistern top at row 14; after, onto the cistern lid at row 6: 8 rows more of
wall-jumping ([review] corrected: not 16), then a walk across the lid and down the flush handle, the roll holder and the
spare roll to the shelf. The return
is the same steps up (each 2 rows, gaps 1-3): the sink side can still reach the shaft, as it can today. The seat is a dead
end you drop off to the right floor (as the right floor is today).

**Difficulty:** the shaft climb is 8 rows longer before you step off. Zone 2 is where wall-jumping is taught, and the
climb to the mirror ledge already goes higher, so it fits. No fallback needed.

**Also moves with it** ([review]): the silverfish range `[42, 60]` to `[44, 60]` (clear of the new crack at cols 40-43);
the `steam-puff` decor (34, 12.5) is inside the new cistern: retire it (or put it over the seat, ~(36, 17)); the `spool`
decor (48, 13) would sit in the spare roll: retire it (a spool on a bathroom shelf was odd anyway; the spare roll replaces
it). In **bath-cabinet**, look-b paints (18,15) 3x3 as "the tile pillar coming up from the toilet": it now sits on the
towel, so paint it as the towel rail with the towel's fold over it.

### 2b. The bathroom swaps (pictures only)

| Room | Block / decor | Becomes | Box (T) | Real |
|---|---|---|---|---|
| bath-cabinet | the "mirror cabinet" G (6,7) 10x5 | a round shaving mirror on a wall arm, its top the platform (the song-seed stays on it) | 6..16, 7..12 (+arm to the wall) | 25 cm mirror: true |
| bath-sink | the soap dish and crumbs on floating ledges over the basin | a toothbrush holder (cup of toothbrushes) and the soap dish standing on the splash-back ledge | per ledge | 10 cm cup |
| bath-sink | `faucet-handle` decor, 1.6 T | a basin mixer tap, ~6.5 T tall, its spout over the basin | prop | 16 cm: true |

### 2c. The laundry swaps (pictures only; no level change)

| Room | Block | Becomes | Box (T) | Real |
|---|---|---|---|---|
| laun-sink | "utility sink" G (12,10) 9x3 | a plastic washing-up bowl (block face) | 12..21, 10..13 | 22 x 7 cm: a small bowl, true enough |
| laun-sink | the open rows 13-15 under it | an upturned crate under the bowl (back layer; reuse #74's `crate-upturned`, cut to 9 x 3) | 12..21, 13..16 | - |
| laun-sink | "buckets" (5,14) 3x2, (24,14) 3x2, the pail (11,14) 2x2 | shoe-polish tins, two colours (block face) | each its block | 7.5 x 3 cm tins: true |
| laun-sink | "detergent box" (21,12) 3x4, "crate" (8,12) 3x4 | a pot of clothes pegs; a stack of two polish tins | each its block | 10 cm pot |
| laun-sink | the "water heater": already the step stool (#70) | add a **small fan heater** as decor on the floor beside the stool, its grille glowing; the steam fx at (48,6) becomes the heater's warm shimmer | ~6 x 8 T at cols 51-57, floor row 16 (back layer; [review] clear of the "Climb the pipe" door at (58,15)) | 15 x 20 cm: a small one, true |
| laun-washer | the "socks" (19,15), (33,15) 1x1 | lint balls (fluffy grey) | 1 x 1 | 2.5 cm: true |
| laun-washer | "laundry basket" (14,13) 5x3 | a balled pair of socks | 14..19, 13..16 | 12 x 7.5 cm: a big sock ball |
| laun-basket | the striped "basket" (8,22) 17x12 (walls cols 8 and 24, towels inside, the towel heap 20,24) | a wicker laundry basket, clothes heaped on top (one picture over its two G walls and the inside; the walls stay G, so the picture gives them a smooth plastic rim and liner edge: wicker you could cling to would contradict the slick walls) | 8..25, 22..34 (+2 T of clothes heaped above) | 40 x 30 cm: true |

The fan heater is the issue's "keeps Frost's warm end": the room's `temp: { left: 58, right: 86 }` is unchanged; the heater
just shows where the warmth comes from. Batch 1 already turned the water heater block into a step stool; turning it back
would undo a finished picture, so the heater is added beside it (see the owner questions).

### Art (#77): ~15 new

1. `toilet-side` (block face, ~21 x 28 T over the seat, bowl, pedestal and cistern: one picture, the solids under it
   `under:`, made at ~3:4) **large**
2. `towel-hanging` (block face 3 x 31, made 1:4 and stretched; the rail at the top)
3. `toilet-roll-holder` (prop/block face 5 x ~2, the roll its top)
4. `toilet-roll` (block face 4 x 2: reuse #70's toilet-roll picture if it reads standing alone)
5. `shaving-mirror` (block face, round, on an arm)
6. `toothbrush-cup` (prop)
7. `basin-tap` (prop, chrome mixer)
8. `wash-bowl` (block face)
9. `polish-tin` (+ a recoloured variant)
10. `peg-pot`
11. `polish-tin-stack`
12. `fan-heater` (prop, glowing grille)
13. `lint-ball`
14. `sock-ball`
15. `wicker-basket-heaped` **large-ish**

The boxed pipe and the tiled wall stay on the code painters (porcelain, `seams`). The crack uses the room's crack art.

### Proof (#77)
- `node tools/check-world.mjs --zone 2` (weakest and strongest): Floss and the rescue reachable; no traps. The right floor
  and the seat must read as able to leave (to the sink by the floor).
- `node tools/check-cracks.mjs`: zone 2's cracks unchanged.
- Re-record **zone-02-path** (`tools/solutions/zones-a.mjs`): it crosses bath-toilet by the old gap. Update the brief
  line in `tools/gen-zone-briefs.mjs` (~68: "toilet tank G ... up to the tank lid") and house.js's bath-toilet brief. Replay zone-02-boss
  (bath-lair, untouched).
- Replay fixer-laun-duo, fixer-laun-shelf, zone-05-path, zone-05-boss: the laundry changes are pictures only, expect OK.
- Screenshots: bath-toilet whole room (overview) and the cricket on the seat's edge and on the cistern lid; bath-cabinet
  mirror; bath-sink tap; laun-sink (bowl, tins, heater), laun-washer, laun-basket.

---

## 3. #78: the armchair, and Gargy's dog bed

### 3a. liv-armchair (cell 18,6, 2x3 = 64 x 54 T): the reshape

**Now:** a "toy sofa" on the floor: the back G (3,43) 3x9, the seat (6,47) 15x5 with the bouncy cushion (spring cols
10-19, power 9), the arm G (21,44) 3x8, a magazine rack's slats (24-26, rows 46/48/50). The Band gate is the back: from
the stair foot (left, rows 48-51) you super-jump it off the yarn ball (1,50). The Glider way in lands on the curtain
pelmet (0,8) 7x1. A side table plank (26,36), a window sill (36,31) and a bookshelf (40,22) with 5 crumbs float above.

**The problem for a real chair:** a real armchair's back is ~38 T tall; nothing can super-jump it (super-jump rise 8). So
the chair can't be the Band wall. The gate needs a slick thing 7-9 T tall by the stair foot. **A glazed ceramic plant pot**
is exactly that (a 22-cm pot is ordinary; glaze is the house's "can't cling" porcelain), and the room's plant (today a
5-T decor plant in a rock) moves into it, its leaves rising behind the chair as in the room's own painting (far-a paints
a big plant in a pot right there).

**After** (the chair front-on, like the painting; rows 12-53; rows 0-11 are unchanged: the rod, the pelmet and the open
air above). [review] The chair stands 3 columns clear of the pot (cols 12-14 open): over the pot you drop to the floor.

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
  12 G..............................................................#
  13 G..............................................................#
  14 G................============================..................#
  15 G..............................................................#
  16 G............................=====..................k..........#
  17 G...............................................##########.....#
  18 G......................=====...................................#
  19 G..............................................................#
  20 G............................=====.............................#
  21 G..............................................................#
  22 G......................=====...................................#
  23 G..............................................................#
  24 G....................====================......................#
  25 G..............................................................#
  26 G..............######....................######................#
  27 G..............######....................######................#
  28 G..............######....................######...bbbb.........#
  29 G..............######....................######...bbbb.........#
  30 G..............######....................######...##########...#
  31 G..............######....................######...#............#
  32 G..............######....................######...#............#
  33 G..............######.PS.................######...#............#
  34 G..............###########ssssssssss###########...#............#
  35 G..............################################...#............#
  36 G..............################################...#............#
  37 G..............################################...#............#
  38 G..............################################...#............#
  39 G..............################################...#............#
  40 G..............################################...#............#
  41 G..............################################...#............#
  42 G..............################################...#............#
  43 G..GGGGGGGGG...################################...#............#
  44 G..GGGGGGGGG...################################...#............#
  45 G..GGGGGGGGG...################################...#............#
  46 G..GGGGGGGGG...################################===#............#
  47 G..GGGGGGGGG......................................#............#
  48 ...GGGGGGGGG...................................===..............
  49 ...GGGGGGGGG....................................................
  50 .##GGGGGGGGG...................................===..............
  51 .##GGGGGGGGG.....................c..............................
  52 ################################################################
  53 ################################################################
```
`G` slick, `#` solid (upholstery and wood are clingable), `=` one-way, `s` the seat cushion's spring, `b` books, `P`
start, `S` save crack, `c` checkpoints, `k` crumbs.

| Block | Tiles | Is | Real size |
|---|---|---|---|
| plant pot | G (3,43) 9x9 | a glazed ceramic pot (the Band wall), the room's plant growing out of it (decor, back) | 22 x 22 cm: true |
| the drop | open, cols 12-14, rows 43-51 | the floor between the pot and the chair: over the pot you land here | 7.5 cm |
| left arm | # (15,26) 6x21 | the arm and side panel, upholstered; open below row 46 | arm top 65 cm: true |
| right arm | # (41,26) 6x21 | the other arm | 65 cm |
| seat | # (21,34) 20x13; spring (26,34) w10 power 9 `seat: true` | the seat cushion between the arms, its middle the bouncy cushion | seat 45 cm: true (18 T) |
| back cushions | = (21,24) 20x1 | the loose back cushions' tops, leaning on the back (drawn behind) | 70 cm up |
| a throw's folds | = 5x1 at (23,22), (29,20), (23,18), (29,16) | a knitted throw draped down the back, its folds: 2 rows up and 1 column apart each | - |
| back | = (17,14) 28x1 | the chair back's top rail; the back itself is drawn behind | back 95 cm: true (38 T) |
| legs | (drawn behind) cols 15-16 and 45-46, rows 47-51 | short turned legs: you walk under the chair | 12 cm: true |
| magazine rack | = (47,50/48/46) 3x1 | batch 2's `magazine-rack`, moved from cols 24-26 into the gap by the right arm | - |
| side table | # top (50,30) 10x1, end panel (50,31) 1x17 (stops at row 47: walk under its apron) | a lamp table beside the chair | 55 cm: true |
| books | # (50,28) 4x2 | two books on the side table | 5 cm |
| wall shelf | # (48,17) 10x1, crumbs (52,16) n 5 | a picture ledge on the wall (was the bookshelf at 40,22) | 60 cm wide |

**The routes:**
- **Band (stair foot):** from the doorway, hop on the yarn ball (1,50), super-jump onto the pot (7 up: Band only; Hump's 5
  can't), drop off its far side into cols 12-14, walk under the chair, out to the rug (right, rows 48-51). The gate is
  the same height as today (9 T from the floor, 7 from the yarn ball).
- **Glider (stairs):** land on the pelmet as today (untouched: link-stairs-pelmet ends there), glide right onto the chair
  back's top rail (row 14) or the throw, down the folds and cushions to the seat, bounce out, down to the floor.
- **The climb, from the floor:** the magazine rack's slats, then wall-jump up the 3-wide gap (cols 47-49) between the right
  arm and the side table's end (Booties: every Living Room cricket has them), onto the table, the books, the right arm,
  the back cushions, the throw's folds, the back's top rail: the issue's "legs, seat cushion, arm, back". From the back,
  the shelf with the crumbs (3 across, 3 down).
- **The free way out to the stairs:** from the right arm along the back cushions to the left arm's top, drop onto the pot
  (3 across, 17 down), then into the doorway. (Today: drop off the back.)
- **The seat:** bounce (9) lands you on an arm top (8 up); a held down still lands still (the sign moves to the seat).
- **The song-seed on the rod** ([review] corrected): the back's top rail (row 14) is 12 rows below the rod, out of a
  super-jump's 8. It is reached as today: from the pelmet (6 up to the rod) with the Band, by a player who came in on
  the Glider (or from the stairs). From the rail the pelmet is 6 up and 11 across: out of every move, so
  `check-world --deny glider` must still show the pelmet unreachable from the room.

**What stays:** both entrances and the rug exit (exact spans), the pelmet and rod, the Band and Glider gates (check-world
`--deny band` and `--deny glider` must still shut the stair-foot way and the pelmet way), the bouncy seat (now a real
seat cushion, spring power 9), the save crack (moved onto the seat's left end (23,33); the zone start beside it (22,33)),
both checkpoints ((2,7) on the pelmet; (33,51) now under the chair), the crumbs, the song-seed, Gargy dozing on the seat
after his fight (decor `gargy` to ~(31,33)), the sign about cushions (to the seat, ~(27,33)), the yarn ball and the
marble (to the right arm's top). The room's job (start, save, the two ways in, free way out) and its difficulty: the main
path (stair foot or pelmet to the rug) stays short; the climb is for the save, the crumbs and the way back up.

**Save files** ([review] widened): a save made on the old crack holds tile (8,46), now inside the pot (save.js:102-107
starts you at the saved tile). The guard: when a saved crack's tile is no longer a save crack in that room, use the
room's crack. It must cover `d.crack` and `d.returnCrack` in `save.js` load (lines 99-108, both are used: the start and
`game.returnCrack`), and `meta.cracks` (the Post's list) and `meta.lairCrack` where they are read. bed-dresser's crack also
moves now (#79), so the guard covers both. Test: a headless check that loads a save at liv-armchair (8,46) and
bed-dresser (41,15) and finds the player on (23,33) and (14,2) (add it to `tools/pt-checks.mjs` or a small
`tools/save-crack-test.mjs`).

`data/house.js` / `zones.js`: the stair-foot gate text says "the armchair back: G, 9 tiles tall": change it to the pot and
re-run `tools/gen-zone-briefs.mjs` (design/zones/z06.md). Its hard-coded lines (`gen-zone-briefs.mjs` ~54 and ~68:
bed-dresser's "4-wide shaft up the dresser side to the top", bath-toilet's "toilet tank G ... up to the tank lid") are
updated with #79 and #77.

**Stale tool data to update with it:** `decor-scale.js` `SEAT_LOOK_EXEMPT` entry liv-armchair (6,48) (decor-check fails on
a stale entry: move it to the new seat base, e.g. (21,35)); `tools/spring-shots.mjs` lines 28-31 (the armchair-rest,
floor-sweep, bounce and standing shots at the old coordinates: to the new seat, ~x 30, y 33); look-b's liv-armchair
regions (the toy sofa, `racks` at 24-26).

**The far painting:** liv-armchair uses z06 `far-a` at x 0.3, which paints its own side-on armchair and a lit fireplace.
With a real chair in front, a second chair behind may show: check in the mock; if it does, re-crop (x so the painted
chair sits behind the real one) or switch the room to `far-b`.

### 3b. liv-lair (cell 22,8): Gargy's sofa becomes a big dog bed (SWAP, no level change)

The grid stays exactly as it is: the arms G (10,13) and (48,13) 4x3, the seat base (14,15) 34x1, the three cushion
springs on row 14, the high bar (14,7) 34x1, the card box (6,15), the toffee (52,15).

| Block | Becomes | Box (T) | Real |
|---|---|---|---|
| the arms (10,13) and (48,13) 4x3 | the bolster's two ends, rolled round the front (block face) | each its block, +0.5 T rounding | 10 cm bolster ends |
| the high bar (14,7) 34x1 | the top of the bolster back, a fat padded roll (block face, 1 T band) | 14..48, 7..8 | 22 cm up: a big bolster bed's back |
| (open rows 8-13 between) | the bolster's padded front face, drawn **behind** the cricket (`back`), joining the bar to the cushion: the bar is no longer joined to nothing | 10..52, 7..16 (one picture with the ends) | - |
| the three cushions (row 14) and base (row 15) | the bed's cushion, quilted, in three puffs (the `seat` painters stay: they show the springs squashing) | as now | 5 cm: true |

A big dog bed is ~105 x 70 cm with a 20-cm bolster: this one is 42 T = 105 cm. Gargy (20 cm) has taken the dog's bed. The
fight is unchanged: same cushions, popcorn, bar, remote, timing; no entity moves.

### Art (#78): ~5 new
1. `armchair-front` **large** (~32 x 38 T: the whole chair front-on, legs, arms, seat cushion, back cushions, the throw,
   the back; drawn behind, the solids on top unpainted, as #73's toy piano; made 3:4 or as two pieces (body + back) if a
   single take can't hold the 38-T height)
2. `glazed-pot` (block face 9 x 9) + `pot-plant` (back layer, ~14 x 28 T of leaves rising behind; or reuse far-a's plant
   by placing the pot under it, and skip this picture)
3. `side-table` (block face top + back layer legs/apron, 10 x 24 T)
4. `bolster-bed` **large-ish** (back layer + block faces for the ends and the top roll, ~42 x 9 T; made 3:1, the middle
   stretched)
Reused: `magazine-rack`, `book-pair` (cropped to 4 x 2), `wall-shelf`, `yarn-ball`, `seat` fabric painter for the cushion.
Retired: the look-b toy-sofa regions, `racks` at 24-26.

### Proof (#78)
- `node tools/check-world.mjs --zone 6 --items booties,floss,raft,band` and `--items booties,floss,raft,glider` (both
  minItems sets, weakest and strongest); `--deny band` from the stair foot: the room past the pot unreachable;
  `--deny glider`: the pelmet unreachable. No traps (the seat pit, the pot top, the yarn pocket, the table top).
- `node tools/check-cracks.mjs`: the armchair crack reaches the rug (onward) and the zone start.
- `node tools/gen-reach.mjs --check` (no physics change: expect unchanged).
- Re-record **zone-06-path-band** and **zone-06-path-glider** (`tools/solutions/zones-b.mjs`). Replay
  **link-stairs-pelmet** (the pelmet and the air it glides through are untouched: expect OK; if not, re-record it with
  `zone-d.mjs`). Replay **zone-06-boss** (dog bed: pictures only).
- Screenshots: liv-armchair overview; the cricket on the pot top; on the seat; on the back's top rail (the scale shot);
  under the chair; liv-lair during phase 1 (Gargy on the bolster).

---

## 4. #79: Duchess's tank on a dresser that holds it

### What the rooms are now
- **bed-dresser** (cell 6,4, 2x2 = 64 x 36 T, floor row 34): a 50 x 40 cm chest (38,16) 20x16 hovering 5 cm up with no
  legs; a 3-wide wall-jump shaft (cols 58-60) between it and the wall up to its top (the save crack at (41,15), Duchess's
  lair door at (52,15)); a zigzag of floating "picture frame" ledges from (34,14) up to (10,0), which leads through a flap
  in the tank's floor into bed-lair. The ant walks the floor (16-28).
- **bed-lair** (cell 6,3, 2x1, right above): the tank, glass at cols 2-3 and 58-59 (a 1.45 m tank), its floor at row 16
  = 87 cm above the Bedroom floor, the flap at cols 10-15. This is Duchess's arena.

### The plan: keep the tank, grow the dresser to hold it

**Recommended:** keep the tank as it is (the arena, its berms, rock, leaves, gate and the whole fight unchanged) and build
the dresser under it: a **wide chest of drawers 140 cm wide and 77 cm tall**, its top just under the tank's base frame,
its bun feet on the floor. The tank (1.45 m, a 5-foot vivarium: big, but real) sits on it, 2 T overhanging at the right.
The issue asked to narrow the tank too; that would narrow Duchess's arena, so it is an owner question, not part of this
plan.

**The dresser is a plan chest** ([review]): a wide chest of many shallow drawers (5 cm each), the kind used for maps,
drawings and a child's art things. Its drawers are exactly the 2-row steps a cricket climbs, so the face climb is the
drawers themselves (their lips and pulls, some left ajar), not a ladder of knobs on deep drawers. 140 x 77 cm is a true
plan-chest size.

**After** (bed-dresser; the dresser's face is a picture drawn behind the cricket, the play is on its edges, pulls and
ajar drawers):

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 ##########======################################################
   1 #............................................................###
   2 #........#..LLS..............................................###
   3 #.########################################################...###
   4 #........................................................#...###
   5 #........................................................#...###
   6 #........................................................#...###
   7 #........................................................#...###
   8 #........................................................#...###
   9 #........................................................#...###
  10 #........................................................#...###
  11 #........................................................#...###
  12 #........................................................#...###
  13 #............................................................###
  14 #............................................................###
  15 #.............................................k..............###
  16 #.....................................===================#===###
  17 #........................................................#...###
  18 #.............................................====.......#...###
  19 #........................................................#...###
  20 #.......................................====.............#...###
  21 #........................................................#...###
  22 #.............................................====.......#...###
  23 #........................................................#...###
  24 #.......................................====.............#...###
  25 #........................................................#...###
  26 #.............................................====.......#...###
  27 #........................................................#...###
  28 #.......................................====.............#...###
  29 #........................................................#...###
  30 ..............................................====.......#...###
  31 .........................................................#...###
  32 ........................................====.............#...###
  33 ........................................................?#...###
  34 ################################################################
  35 ################################################################
```
`#` solid, `=` one-way, `S` save crack (moved into the crawl), `L` Duchess's lair door, `k` crumbs, `?` the wall-jump
sign.

| Block | Tiles | Is | Real size |
|---|---|---|---|
| the tank's base | # row 0, except = (10,0) 6x1 | the vivarium's base frame overhead (the room's top row stays solid, so no new top exit); the one-way at cols 10-15 is today's, now the lip of a torn vent strip in the frame | - |
| the crawl under the tank | open, rows 1-2, cols 1-60 | the gap between the chest's top and the tank's base frame (the frame stands on short feet; a heat mat's corner shows) | 5 cm |
| a tank foot | # (9,2) 1x1 | one of the base frame's feet: the step up to the vent (2 rows below it) | 2.5 cm |
| Duchess's door, the crack | lair door (12,2) w2 h2; save crack (14,2) | under the vent: the Ready? card and the crack side by side | - |
| the chest's top | # (2,3) 56x1 | the top board; the tank stands over it | top 77 cm up: true |
| right end | # (57,3) 1x10 and (57,16) 1x18 | the chest's right end: the shaft's left wall; a gap at rows 13-15 beside the open drawer | - |
| the open drawer | = (38,16) 19x1 | a drawer pulled right out, paper and crayons heaped in it; the k (46,15) stays | 47 cm wide |
| the shaft rest | = (58,16) 3x1 | the heat lamp's plug in a wall socket, its flex running up the gap | 5 cm |
| the face climb | = 4x1 at rows 32, 30, ..., 18, alternating cols 40-43 / 46-49 | the plinth's toe moulding (32), then the lips of shallow drawers left ajar by different amounts and their brass pulls | 2 rows (5 cm) apart: one drawer each |
| the face | drawn behind, cols 2-57, rows 3-33 | a painted pine plan chest: rows of shallow drawers, two banks, bun feet at row 33 | 140 x 77 cm: true |

**The routes:**
- **Lower half, two ways:** the shaft from the floor to the plug rest (17 rows of wall-jumps, as today's 16) or the face
  climb up the ajar drawers (Jump 2 steps) to the open drawer: the issue's "the climb up becomes the dresser itself".
  Through the gap at rows 13-15 between the two.
- **Upper half: the wall-jump lesson.** From the open drawer (or the plug) up the shaft to the top (14 rows), into the
  crawl under the tank: no other way up the top half, so the lesson stays on the main path. The sign at (56,33) stays; a
  second at the open drawer ("keep going").
- **Into the tank:** along the crawl to the foot under the vent: Duchess's door and the crack are there; or up the foot
  (1 up) and through the vent (2 up) as zone-01-path does today (today it jumps 2 up from the last frame ledge at row 2).
- **Down:** drop down the shaft, or off the left end of the chest's top (col 1) to the floor.
- **Return to the Carrier** ([review]): "Return to the Carrier" and Continue now come back to the crack beside Duchess's
  door, not 14 rows of shaft and 40 tiles of crawl away. check-cracks still needs the way from the crack back to the zone
  start: along the crawl and off the left end (or down the shaft).

**What stays:** the doorway from the desk (left, rows 30-33), the floor and its ant (16-28), the spool, the shaft (same
columns, same wall), the crumbs, Duchess's door (moved, same target `bed-lair (6,15)`), the flap into the tank (today's
one-way at (10,0), and bed-lair's own flap rows). bed-lair: **no grid change**, only paint (the tank's base frame with its
feet and the vent strip at the flap, on rows 16-17; the frame post at col 59 as now). The zone's lesson (the wall-jump,
with Booties) and its difficulty (one shaft climb, about as long as today's, split by a rest) stay.

The save crack moves from (41,15) to (14,2): old saves and the Post's list are handled by the guard in 3a (it covers
both rooms).

Floating "picture frames" go away: everything you stand on is part of the chest, the tank or its power flex.

**The far painting:** bed-dresser uses z01 `far-a` at x 0.85, which paints Duchess's tank on a nightstand. Behind the
real tank-on-chest it may show a second tank: check in the mock; re-crop or switch to `far-b`/`far-c` if it does (the
Bedroom's `bgAfter` a-asleep rule only matters for far-a).

The opening (zone 0, tank-cup / tank-sand / tank-decor / tank-lid) is not changed: it plays inside the tank before the
escape, its size was dropped from the pass ("the opening's tank height"), and tank-sand's beats (the escape, the
pebble, the lid gap) stay exactly as they are.

### Art (#79): ~5 new
1. `plan-chest-face` **large** (back layer, 56 x 31 T: many shallow drawers in two banks, a few ajar; made 16:9 and fitted
   so a drawer lip lands on each ledge row, as #71's airer)
2. `drawer-open` (block face over the 19 x 1 lip: an open shallow drawer heaped with paper and crayons, rising ~2 T)
3. `drawer-lip-ajar` (block face 4 x 1: an ajar drawer's lip with its brass pull; used on the face-climb ledges, flipped
   and recoloured for variety; or slices of the face picture)
4. `tank-base` (paint/picture for bed-lair rows 16-17 and the crawl's ceiling: the vivarium's base frame, feet, the torn
   vent strip at the flap, a heat-mat corner)
5. `plug-flex` (the heat lamp's plug in a socket, its flex up the gap)
Reused: `sock-long`, `spool`. Retired: the `drawer-pull` decor, the `mesh-lid` decor in bed-dresser, look-a's
`wood drawers: 4` region.

### Proof (#79)
- `node tools/check-world.mjs --zone 1` (weakest and strongest): Booties, the rescue; no traps (the crawl, the open
  drawer, the face ledges, the foot); `--deny booties`: confirm what today's run says first, and keep it the same (the
  top half needs the shaft).
- `node tools/check-cracks.mjs`: the bed-dresser crack (14,2) reaches the zone start (crawl, left end) and the arena.
- The save-crack guard test (3a).
- Re-record **zone-01-path** (`zones-a.mjs`; it also meets the #76 ant). Replay **zone-01-boss** (bed-lair unchanged:
  expect OK).
- Screenshots: bed-dresser overview; the cricket in the crawl under the tank (the scale shot: Duchess's glass floor
  overhead); on the open drawer; mid-shaft.

---

## 5. The Living Room fireplace (liv-hearth, cell 24,7, 1x2 = 32 x 36 T)

### What it is now
Two brick columns, G, cols 10-11 and 20-21, rows 0-29; between them an 8-wide throat with brick lips (2 deep, 4 up and 4
across) up to the flue (top, cols 12-19, to chim-flue: the Attic). The smoke shelf (12,2). The "mantel" (0,14) 8x1 where
you arrive from the lamp (left, rows 8-13), and one-way "brick ledges" zigzagging back up to it (cols 2-7, rows 31-16).
The hearth floor row 34 with the ash-dump plug (14,34) 4x1 (to chim-ash, Glow Bead gate below), the hearth step (22,32)
4x2, plaster rubble (26,30) 6x4 into the Sunroom (right, rows 30-33). Batch 2 made `firebox-back` (the soot-dark throat
and fire basket, cols 12-19) and `mantel-shelf` (the end of a mantel on a corbel, at row 14).

### The fix: a surround drawn on the wall, no level change

Batch 2 judged a full surround would need a reshape because the opening is a 20-cm slot the height of the room. The
surround doesn't have to be solid, though: a fireplace surround is flat against the breast, so it is drawn **behind** the
cricket, like #67's legs. The play stays as it is; the pictures make it a fireplace at true size:

Schematic (the grid itself is unchanged; this shows what the pictures make of it):

```
     0         1         2         3
     01234567890123456789012345678901
  0  ##########GG........GG##########   mantel overhead: its underside and corbels at the top edge (cols 4-27)
  2  #.........GG##......GG.........#   the breast above the insert, cut open over the throat (the "dollhouse cut")
  8  ..........GG........GG.........#   <- in from the lamp (rows 8-13)
 12  #.....[==ARCH==GG========GG==]..#   the cast-iron insert's arched top (row 12), tiled slips either side
 14  LLLLLLLL..GG........GG.........#   L: the top of a log stack in the alcove (was the "mantel")
 16  #.....LLL.GG........GG.........#   the cheeks (cols 10-11, 20-21) drawn as the insert's splayed sides
 ..  #.LLL.LLL GG  lips  GG              the zigzag ledges: log ends sticking out of the stack
 29  #.LLL.....GG##......GG.........#
 30  #.........  fire basket  ...CCCCCC   the basket's bars across rows 29-31 (behind); rubble to the Sunroom
 32  ###.................kerb####CCCCCC   the hearth kerb (22,32) stone
 34  ##############CCCC##############     the hearth; the ash-dump plug in the firebox floor (real: ash dumps are there)
```

| Thing | Where (T) | Is | Real size |
|---|---|---|---|
| fireplace insert and surround | behind, cols 6..26, rows 10..34 | a Victorian cast-iron arched insert in a tiled surround: arch top at row 12, opening cols 10-21 | opening 30 x 55 cm, surround 50 cm wide: a small fireplace, true |
| the cheeks | the G columns, rows 12-29 | the insert's splayed iron sides (the `firebox-back` perspective already draws them); slick iron | - |
| the throat | cols 12-19, rows 0-12 | `firebox-back`'s upper part: the throat seen through the cut | 20 cm flue: true |
| fire basket | behind, cols 10-21, rows 29-32 | the basket at the bottom of `firebox-back`, its front bars | - |
| mantel | overhead, rows 0-1 on the frame | the mantel shelf's underside and corbels at the room's top edge (a real mantel is 110 cm up, above this 90-cm room) | true |
| log stack | the shelf (0,14) 8x1 and the ledges (cols 2-8, rows 31-16) | logs stacked in the alcove beside the fireplace: the top log is the shelf, the ledges are log ends | 50 cm stack, 8-10 cm logs: true |
| hearth kerb | (22,32) 4x2 | a stone kerb at the hearth's edge (painter: stone) | 5 cm: true |

**Level change:** none. The opening is the columns' gap widened only in the picture (the iron cheeks are drawn angled,
so the 20-cm fireback reads as the back of a 30-cm opening). If the mock reads too narrow, thin the columns to their inner
face (remove col 10 and col 21 for rows 12-29): the climb's walls (cols 11 and 20) don't move, so the flutter climb and
its runs should replay; check-world confirms.

**What stays:** every exit (lamp, flue, ash dump, Sunroom), the lips and the smoke shelf, the plug and the ash-door gate,
the rubble, the Mote crack (1,33), the secret, both checkpoints, the cork, the steam puff.

**Retired:** #73's `mantel-shelf` (a mantel at 50 cm would make the fireplace toy-sized); `firebox-back` is kept, drawn
over cols 10..22 (the cheeks included) instead of 12..20.

**The look-b brick region** ([review]): look-b paints `{ obj: 'brick', x: 10, y: 0, w: 12, h: 30 }` over the columns,
lips and smoke shelf. Split it: rows 0-11 stay brick (the throat's walls in the cut); rows 12-29 of the columns become the
insert's iron cheeks (a `pic` region, or a `metal` painter, dark iron); the lips inside the firebox stay firebrick.

**The far painting:** liv-hearth uses z06 `far-a` (mirrored, x 0.75), which paints a lit fireplace: behind the real one it
may read as a second fireplace. Check in the mock; switch to `far-b` if so.

### Art (fireplace): ~3 new
1. `fireplace-surround` (back layer, ~20 x 24 T: the cast-iron arched insert, tiled slips, slim pilasters; its middle
   transparent where `firebox-back` shows)
2. `log-stack` (back layer, ~9 x 20 T, split firewood logs of mixed sizes, 6-12 cm across, not kindling; the log ends
   that are ledges placed on the ledge rows; the top log the shelf's face)
3. `mantel-underside` (back layer strip, ~24 x 3 T, the corbels hanging down; cut over the throat)

### Proof (fireplace)
- No grid change: `node tools/replay-headless.mjs` must pass fixer-chim-ash and link-chimney unchanged; full-run's hearth
  chapters unchanged.
- `node tools/check-look.mjs` (the new back regions over open tiles; the paint regions over solids).
- Screenshots: liv-hearth overview; the cricket on the log stack's top; mid-throat (the cut must read as the inside of the
  chimney, not a hole in the wall).

---

## 6. Proof for the batch

1. Per fix (memory rule: verify per fix, replay per batch): its own check-world/check-cracks and the screenshots above, in
   a mock before the art is final.
2. `node tools/gen-reach.mjs --check` once (no physics change: expect no change).
3. `node tools/check-world.mjs` (all zones; zone 6 with both minItems sets, `--deny band`, `--deny glider`),
   `node tools/check-cracks.mjs`, `node tools/escape-test.mjs` on any candidate it reports, `node tools/check-look.mjs`,
   `node tools/sign-check.mjs`, `node tools/decor-check.mjs` (with the stale `SEAT_LOOK_EXEMPT` entry moved),
   the save-crack guard test (3a), `node tools/entity-test.mjs`.
4. Re-record order (each zone run before full-run, which plays them on their frames):
   1. zone-01-path (`zones-a.mjs`: #79 and the #76 ant)
   2. zone-02-path (`zones-a.mjs`: #77)
   3. zone-04-path (`zones-b.mjs`: #76), entities-6-walkers (`entities.mjs`: #76), zone-10-path (`zone-d.mjs`: #76)
   4. zone-06-path-band, zone-06-path-glider (`zones-b.mjs`: #78)
   5. **full-run** (`node tools/solutions/full-run.mjs`: the headless chain, then the browser part). Its hand-authored
      chapters that must be rewritten, not just re-run ([review]):
      - **The bedroom** (`full-run.mjs` ~90-107): it plays zone-01-path with `cut: 3541`, then `walkInto(2085, 2120)` (twice:
        before Duchess's door and after "back at the bed-dresser crack"). Both the cut frame and the walk are for the old
        dresser top: set the cut where the new zone-01-path reaches the crawl, and walk to the new door (12,2) from the new
        crack (14,2): a few tiles, no climb.
      - **The Living Room return** (`full-run.mjs` ~366-374): today a super-jump onto the glass arm, down onto the seat, a
        super-jump over the back to the stair foot: all gone. The new way back from the rug to the stair foot: the
        magazine rack's slats (47-49), wall-jump up the gap by the side table (cols 47-49), onto the table and the books,
        the right arm, along the back cushions (row 24) to the left arm, drop onto the pot, drop into the doorway. Its
        guards (`ty(a.g) > 44.5` "missed the arm") are rewritten with it.
      - The toilet (zone-02-path) and the creature runs come in through their zone solutions: no hand-written walk there.
5. Replay everything else: `node tools/replay-headless.mjs` all OK; then the browser replay of full-run
   (`tools/replay.mjs`).
6. Expected unchanged (replay): zone-00-path, zone-01-boss, zone-02-boss, zone-03-*, zone-04-boss, zone-05-*,
   zone-06-boss, zone-07/08/09-*, zone-10-boss, the lair runs, link-chimney, link-hall, link-stairs, link-stairs-glide,
   link-stairs-pelmet, fixer-*, sandbox-*, feel, entities-1..5 and -7. (If one of these meets an ant or a weevil, #76
   moves it to the re-record list: replay-headless says which.)

---

## 7. Risks and owner questions

**Owner questions** (each with a recommendation; the plan assumes the recommendation):

1. **Narrow Duchess's tank?** (#79 asks for it.) Narrowing it to a 120-cm tank (48 T) narrows her arena by 10 T and moves
   the berms, rock and leaves: a re-tuned fight and zone-01-boss re-recorded. **Recommend: keep the tank** (a 5-foot
   vivarium on a 140-cm plan chest is real) and grow the chest to it: the nonsense (a tank floating over a small chest) is
   gone and the fight is untouched.
2. **The Band wall by the stair foot becomes a glazed plant pot**, not the armchair's back. A real armchair's back (95
   cm) can't be super-jumped; the pot keeps the gate at today's height. The brief's gate text changes with it.
   **Recommend: yes.**
3. **The fireplace: draw the breast above the insert "cut open" over the throat**, so the climb up the chimney stays in
   view (the house is a dollhouse on the map; the dryer already shows its drum cut open), with the mantel overhead and
   the old "mantel" ledge as a log stack. The alternative, a solid breast with the climb hidden behind it, would need the
   flue route moved: a large reshape of the hearth and three runs. **Recommend: the cut.**
4. **The laundry's heater:** batch 1 (#70) already made the "water heater" block a child's step stool. **Recommend: keep
   the stool and add a small fan heater beside it** as decor (the warm end's source), rather than redrawing the block.
5. **#76 hit boxes:** **Recommend: shrink the ant, soldier and weevil boxes** (a box as wide as the new picture hurts
   from thin air). [review] Corrected alternative: drawing them smaller is **not** free either: the sim reads `drawW`
   (`flee()`), so the runs that flip an ant re-record whether or not the boxes shrink. The only no-re-record way is a new
   render-only width (`artW`) that leaves the old, now oversized boxes. Since the re-records happen anyway, shrink them.

**Risks:**
- **Old saves at the two moved cracks** (liv-armchair (8,46) is now inside the pot; bed-dresser (41,15) is now open air
  over the open drawer): the load guard in 3a (`d.crack`, `d.returnCrack`, the Post's `meta.cracks`, `meta.lairCrack`)
  and its headless test.
- **The big pictures** (armchair, plan chest, toilet, dog bed, basket) must line their solids up with the play rows. Do
  them as batch 2 did the airer and the piano: generate, cut and fit in PIL, mock before wiring.
- **The face climb in bed-dresser** offers a no-Booties way to the open drawer; the shaft's upper half keeps the
  wall-jump on the main path. Check `--deny booties` today first and keep its answer.
- **The vent into the tank** is a 1-up then 2-up hop for Pip in a 2-row crawl: check the jump has headroom in the mock
  (if not, make the foot the vent's full lip: the one-way at row 1 under the vent).
- **Glide onto the armchair back:** the glider route's landing moves from the seat to the back's top rail or the throw;
  link-stairs-pelmet ends on the pelmet and shouldn't change, but check zone-06-path-glider's glide in the mock.
- **Far paintings** (z06 far-a: a side-on armchair and a lit fireplace; z01 far-a: the tank on a nightstand) may show a
  second armchair, fireplace or tank behind the real ones: check each in its mock; re-crop or switch to far-b.
- **full-run** is long (106,725 frames) and every part touches it: re-author it once, last, with the browser free (the
  browser is shared: one at a time).

## 8. Art count and cost

| Part | New pictures | Large ones |
|---|---|---|
| A (#76) | 0 | - |
| B (#77) | ~15 | toilet-side, wicker-basket-heaped |
| C (#79) | ~5 | plan-chest-face |
| D (#78 + fireplace) | ~7 (armchair 4, dog bed 1, fireplace 3; less if the plant reuses far-a's) | armchair-front, bolster-bed |
| **Total** | **~28** | 5 |

Same styles as batch 2 (block face, back, prop; no new far paintings). About 60 percent of batch 2's art work: allow ~3
takes for each large picture and ~2 for the rest (~65 generations), and one fitting pass in PIL for the armchair, the
plan chest, the toilet, the dog bed and the basket. One art helper, then the builder.

## 9. Build parts (hand-off)

Each part: its own issue, fix, verify, review; the art for a part is made before its builder starts. The batch 2
builder must be finished with look-b.js and zone-0x.js before C and D start (they edit the same files).

| Part | Issue | Files | Art (part's list) | Re-record | Replay check |
|---|---|---|---|---|---|
| **A** creatures | #76 | `game/src/enemies.js` (ant, antsoldier, weevil `w/h/drawW`; grain size and spawn height), `mech-draw.js` grain, npc `size` in zone-03/04/07/08/09.js and `make-zone-07/08/09.py`, `tools/entity-test.mjs` placements | none | zone-04-path, zone-10-path, entities-6-walkers (zone-01-path waits for C) | every run that meets no ant |
| **B** toilet and laundry | #77 | zone-02.js `toilet()`, look-a bath-toilet/bath-cabinet/bath-sink, look-b laun-sink/laun-washer/laun-basket, zone-05.js decor (fan heater), house.js + gen-zone-briefs bath-toilet lines | toilet-side, towel-hanging, toilet-roll-holder, (toilet-roll reuse), shaving-mirror, toothbrush-cup, basin-tap, wash-bowl, polish-tin (+variant), peg-pot, polish-tin-stack, fan-heater, lint-ball, sock-ball, wicker-basket-heaped | zone-02-path | zone-02-boss, zone-05-*, fixer-laun-* |
| **C** dresser and tank | #79 | zone-01.js `dresser()`, look-a bed-dresser/bed-lair, save.js load guard + test (shared with D: whoever goes first), house.js + gen-zone-briefs bed-dresser lines | plan-chest-face, drawer-open, drawer-lip-ajar, tank-base, plug-flex | zone-01-path (after A) | zone-01-boss, zone-00-path |
| **D** armchair, dog bed, fireplace | #78 (+ the fireplace under #78 or its own issue) | zone-06.js `ac`, look-b liv-armchair/liv-lair/liv-hearth (split the brick region), decor-scale.js `SEAT_LOOK_EXEMPT`, spring-shots.mjs, house.js gate text + gen-zone-briefs, the save guard if C hasn't | armchair-front, glazed-pot (+pot-plant), side-table, bolster-bed, fireplace-surround, log-stack, mantel-underside | zone-06-path-band, zone-06-path-glider | link-stairs-pelmet, zone-06-boss, fixer-chim-ash, link-chimney |
| **full-run** | - | `tools/solutions/full-run.mjs` (the bedroom cut/walk and the Living Room return, section 6) | - | full-run | the browser replay |

Order: A, B, C, D, full-run. A first because its re-records are small and C's zone-01-path then records once for both.
