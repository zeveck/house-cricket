# Scale inventory (issue #65): everything drawn, against a 2.5 cm cricket

Audit only: nothing in the game was changed. Sources are the code and data (file:line or room id); no browser was used, so
**placement items marked "check on screen" need the room screenshots** another helper is taking.

**The rule (#65):** 1 tile = 40 px at 1280x720 = 2.5 cm = one cricket. Sizes below are drawn sizes in tiles (T) and cm, against
the real thing. "Ratio" is drawn / real.

**The owner's guidance for verdicts (2026-11-29):** "most things may just get a new graphic or item as long as it fits, but
where it doesn't we don't want to just accept nonsense to avoid a better fix." So a swap is proposed where something real
fits the existing space; where nothing sensible fits, the verdict is the real fix (**RESIZE** or **RESHAPE**), marked
**[real fix]**. "Deliberately compressed" is used only where the compression is invisible in play.

Verdict codes:

| Code | Meaning |
|---|---|
| OK | sensible as drawn |
| SLIGHT | slightly off; leave (or fold into a nearby fix) |
| SWAP | wrong scale or wrong thing: swap the picture to the named thing, which fits the existing space (no level change) |
| REPLACE | doesn't make sense here: replace with the named thing |
| RESIZE | wrong scale: draw it (and, where said, its hit box) at the given size |
| RESHAPE | wrong scale: reshape the room / arena geometry |
| COMPRESSED | deliberately compressed for play, and it reads OK |

## Summary

| Verdict | Count |
|---|---|
| OK | 108 |
| SLIGHT | 51 |
| SWAP | 43 |
| REPLACE | 11 |
| RESIZE | 32 |
| RESHAPE | 9 |
| COMPRESSED | 1 |
| **Total entries** | **255** |

(Counted by each row's first verdict, sections 0-7; section 0 re-checks earlier passes. Rows marked **[real fix]** are where nothing sensible fits the existing space: 15 of them. 4 swaps also name a reshape as the alternative.)

**Pattern.** Things that were re-sized in requests 28, 29 and 31 (decor, hiding spots, springs, popcorn) hold up. What is
left falls into four families:

1. **Furniture drawn at 1/4 to 1/2 height** in the rooms built from tiles: the Living Room (sofa, armchair, piano, floor
   lamp, mantel, coffee table), the Hall (door, picture rails, ceiling hatch), the stairs (5 cm treads), the Study desk,
   the Sunroom potting bench, the Basement workbench and furnace, the Bedroom dresser under the tank, the Laundry's sink,
   water heater and stair steps. Some fit a smaller real thing in the same space (a toy piano, a dog's sofa, a floor desk,
   upturned crates); the stairs, the Hall, the armchair and the dresser don't, and need reshaping.
2. **Fight props and mechanic art at about 1 tile whatever they are:** Big Tok's spoon and sponge, the jam jar, Peridot's
   lamps, Gargy's TV remote, Nana's music stones, the thermostat locks, the damper, the updraft vents, the mister nozzle,
   the music box. Mostly render-only: swap or resize the picture, keep the hit box.
3. **Bugs and characters drawn cricket-sized whatever they are:** a 2.5 cm aphid, weevil and ant, a 1.7 cm booklouse, a
   cluster of 8 mm dust mites, a 4 cm ladybug, a 3.5 cm bat, chimney swift and smoke alarm.
4. **Two geckos and the dragon far over life size** (Nana ~2x, Barty's head ~8x), and Chikchak at ~1.5x. The other
   seven geckos are drawn at their real length (Duchess 22.5 cm, Big Tok 35 cm...), which is good news: the design's
   "nearly a screen long" was never built.

## 0. Spot-check of the earlier passes (requests 28, 29, 31)

| # | Where | What | Drawn | Real | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 0.1 | data/decor-scale.js | pillow-hill, book-row, book-tent, sock-long, spice-rack, remote-side, wooden-spoon, dehumidifier-big, spool, drawer-pull, faucet-handle, marble, pin, bottle-cap, cork, pebble, grape, coins, buttons | as table | as table | ~1 | OK (checked each `cm` against its `h` range and picture aspect: e.g. remote-side 1.08 T x 6.49 = 7 T = 17.5 cm; book-row 9 T = 22.5 cm; dehumidifier 18 T = 45 cm) |
| 0.2 | decor-scale.js `smoke-alarm-wall` (cm 4, h 1.2-1.6) | the picture is a 3/4 front view of the disc (175x224), so `h` draws its 13 cm diameter, not its 4 cm depth | 1.2-1.6 T = 3-4 cm | 12-15 cm across | 0.25-0.3 | RESIZE to ~5 T (fix `cm` to 13 and `h` to [4.5, 5.5]); goes with Beep (4.10) |
| 0.3 | decor-scale.js `music-stone-bell` (cm 3, h 1.2) | a wooden-handled hand bell | 1.2 T = 3 cm | hand bell 10-15 cm | 0.25 | RESIZE (with Nana's stones, 1.30) |
| 0.4 | decor-scale.js `sprites/npcs/velvet.webp` (h 0.8-1.1) | the bats roosting in att-entry | 2-2.75 cm | little brown bat hanging 8-9 cm | 0.3 | RESIZE (with Velvet, 4.13) |
| 0.5 | decor-scale.js `sponge` (cm 3, h 0.6-1.2) | the sponge picture is 1.7:1 | 1.2 T tall -> 2 T = 5 cm long | kitchen sponge 11 x 7 x 3 cm | 0.45 long | SLIGHT (reads as a cut piece of sponge) |
| 0.6 | look-b.js:114-115 laun-washer; decor-scale SEAT_LOOK_EXEMPT note | two "socks" painted as 1x1 fabric tiles (look paint, so req28's decor audit never saw them) | 2.5 cm | sock 25 cm | 0.1 | REPLACE: lint balls (a 2.5 cm fluff ball is real) |
| 0.7 | bosses/gargy.js:150 | req28 retired `tv-remote` from decor, but Gargy's fight still draws it as Jam's perch | see 1.25 | | | RESIZE (1.25) |
| 0.8 | data/hide-art.js, req29 | hiding spots (jar lids, sock cuffs, pen cups, coal, coin tents, rug ruck...) and the coil spring | true size | | ~1 | OK (spot-checked jar-lid 2.67:1, sock-cuff, coil 2x1 T = 5 x 2.5 cm) |
| 0.9 | bosses/gargy.js:26-29, look-b.js:207 | req31 popcorn 0.75-0.85 T; card box 3 x 1 T | 1.9-2.1 cm; 7.5 x 2.5 cm | popcorn 2 cm; card box 9 x 6.5 x 2 cm | ~1 | OK |

## 1. Fights and bosses

### 1a. The geckos and the dragon (drawn length vs species length)

The design text says each gecko is "nearly a screen long", but the built lengths (`LEN` in each fight) are mostly true to
life. Only Chikchak, Nana and Barty are over.

| # | Where | Who | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 1.1 | bosses/duchess.js:23 | Duchess, leopard gecko | 360 px = 9 T = 22.5 cm nose to tail | 20-25 cm (*Eublepharis macularius* adult) | 1.0 | OK |
| 1.2 | bosses/tank.js:132 | Duchess in the opening | 400 px = 25 cm | 20-25 cm | 1.1 | OK |
| 1.3 | bosses/chikchak.js:26 | Chikchak, common house gecko | 300 px = 18.75 cm | 10-13 cm (*Hemidactylus frenatus*, max ~15) | 1.5-1.9 | RESIZE to ~200 px (12.5 cm) **[real fix]**: `LEN` also sets her snout reach (NOSE), so it is a sim change: re-record zone-02-boss |
| 1.4 | bosses/bigtok.js:21 | Big Tok, tokay | 560 px tall frame = 35 cm with tail | 30-35 cm (*Gekko gecko*) | 1.0 | OK |
| 1.5 | bosses/lashes.js:24 | Lashes, crested gecko | 320 px = 20 cm | 20-23 cm (*Correlophus ciliatus*) | 0.95 | OK |
| 1.6 | bosses/peridot.js:24 | Peridot, giant day gecko | 320 px = 20 cm | 25-30 cm (*Phelsuma grandis*) | 0.7 | SLIGHT |
| 1.7 | bosses/gargy.js:21 | Gargy, gargoyle gecko | 360 px = 22.5 cm | 20-23 cm (*Rhacodactylus auriculatus*) | 1.0 | OK (but his sofa is 1/4 scale: 5.40) |
| 1.8 | bosses/mossy.js:21 | Mossy, mossy leaf-tailed gecko | 190 px = 12 cm | 15-18 cm (*Uroplatus sikorae*) | 0.75 | SLIGHT |
| 1.9 | bosses/kite.js:38 | Kite, flying gecko | 230 px = 14 cm | 15-20 cm (*Ptychozoon kuhli*) | 0.8 | OK |
| 1.10 | bosses/ember.js:41 | Ember, cave gecko | 300 px = 19 cm | 15-20 cm (*Goniurosaurus*) | 1.0 | OK |
| 1.11 | bosses/nana.js:199 | Nana, New Caledonian giant gecko | min(1100, 1.5 x view height) = ~1080 px tall = 27 T = 67 cm | 30-36 cm (*Rhacodactylus leachianus*, the biggest gecko) | ~2 | RESIZE **[real fix]** to ~14-15 T (36 cm, Big Tok's frame size). She stays the biggest gecko in the game. Her tail sweeps then can't cross the whole 83-tile attic (2 m), so the sweeps need a rethink (from her perch, ~15 T reach): owner's call, the biggest fight change in this audit |
| 1.12 | bosses/barty.js:26-27, 177-197 | Sir Bartholomew, bearded dragon: head 1000 px wide, eye 520 px, claw 420-620 px | head 25 T = 62 cm; eye 13 T = 32 cm; claw 15 T = 39 cm | whole dragon 45-55 cm; head 8-9 cm; eye ~1 cm (2 cm with its scales); foot 4-5 cm | head ~7x, claw ~8x | RESIZE **[real fix]**: at true size (body 20 T, head 3.5 T, foot 2 T) he is still 2/3 of a screen and dwarfs a cricket 15 times over; the gaze searchlight, claw sweep and wave all work at that size. "Too big for the screen" goes (and the design text with it); his vivarium (5.84) shrinks to match |
| 1.13 | bosses/practice.js:13 | the practice gecko | 300 px = 19 cm | (a generic gecko) | ~1 | OK |

### 1b. Props the fights draw

| # | Where | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 1.14 | bosses/tank.js:45, duchess.js:255 | the feeder cup (Pip's and Stripe's tub) | 6.2 T wide x ~2.8 T = 15.5 x 7 cm | pet-store cricket tub 9-11 x 6 cm | 1.4 | SLIGHT |
| 1.15 | duchess.js:276 | the cup's pull tabs | 1.1 T = 2.75 cm | lid tab 2-3 cm | 1 | OK |
| 1.16 | tank.js:109 | the feeding tongs | 11 T = 27.5 cm | 25-30 cm | 1 | OK |
| 1.17 | tank.js:744 | the store cup on the lid | 2.8 T tall = 7 cm | paper cricket cup 8-10 cm | 0.8 | OK |
| 1.18 | tank.js:511, 678 | the pebble Pip kicks, Duchess's rock edge | 1.35 T = 3.4 cm | pebble 2-4 cm | 1 | OK |
| 1.19 | chikchak.js:216 | the three faucet handles | 1.4 T wide = 3.5 cm | cross/lever handle 5-6 cm (decor-scale's own minimum is 1.6 T) | 0.6 | RESIZE to 2-2.5 T (render only; the kick box stays) |
| 1.20 | chikchak.js:31, look-a.js bath-lair | Katy's soap dish | 5 x 2.2 T = 12.5 x 5.5 cm | 12 x 9 x 3 cm | 1 | OK |
| 1.21 | chikchak.js:204 | steam clouds | 6-9 T wide | a steam cloud | - | OK |
| 1.22 | bigtok.js:29 | decoy 1: the cork | 0.9 x 1.3 T = 2.25 x 3.2 cm | wine cork 2.4 x 4.4 cm | 0.8 | OK |
| 1.23 | bigtok.js:30 | decoy 2: the wooden spoon, h 0.55 T | 3.5 T long = 9 cm | the same picture is a 30 cm spoon (12 T) on the Kitchen's counters | 0.3 | SWAP to a **cinnamon stick** (8-10 cm x 1 cm: 3.5 x 0.4 T, exactly the space) that rolls off the spice rack; new `chew-cinnamon` jaw frame |
| 1.24 | bigtok.js:31 | decoy 3: the sponge, h 0.9 T | 1.5 x 0.9 T = 3.8 x 2.25 cm | kitchen sponge 11 x 7 x 3 cm | 0.35 | SWAP to a **garlic clove** (3-3.5 x 2 cm) or a wrapped **stock cube** (2.5 cm), both spice-rack things; new jaw frame |
| 1.25 | gargy.js:150 | the TV remote Jam is stuck in (0.9 T tall, rot -0.15) | 1.35 x 0.9 T = 3.4 x 2.25 cm | TV remote 18 x 5 x 2.5 cm | 0.2 | RESIZE: use `remote-side` (7 T long, 1.1 T tall, already painted) lying on the floor in front of the sofa's right arm (x 52-59), Jam peeping from its open battery slot. (With a true-scale sofa it lies on the arm.) |
| 1.26 | lashes.js:34, 167 | phase 1: the grape | 1.4 T tall = 3.5 cm | grape 2-2.5 cm (the decor grapes are 0.75-0.9 T) | 1.5 | RESIZE the picture to 0.9 T (render only; the 40x56 hit box stays) |
| 1.27 | lashes.js:36 | phase 3: the banana slice | 0.75 x 1 T = 1.9 x 2.5 cm | 3 cm across, 1 cm thick | 0.9 | OK |
| 1.28 | lashes.js:35, 172 | phase 2: the jam jar (drawn in code) | 1.1 x 1.3 T = 2.75 x 3.25 cm | jam jar 7 x 9 cm | 0.35 | SWAP to a **single-serve jam portion cup** (4 x 2.5 cm, foil lid peeled): the same box |
| 1.29 | lashes.js:25 | Frost's jar on the top shelf | 2.2 x 2.4 T = 5.5 x 6 cm | baby-food / spice jar 5-6 cm | 1 | OK |
| 1.30 | nana.js:31-33, 304 | the three "music stones": tuning fork, glass, hand bell, all 1.6 T | 4 cm each | fork on its stand 12-15 cm; tumbler 10-12 cm; hand bell 10-15 cm | 0.3 | RESIZE to fork ~5.5 T, glass ~4.5 T, bell ~4.5 T (kick boxes unchanged; they stand on floor and rafters with room to spare) |
| 1.31 | peridot.js:173-182 | the Laundry's three ceiling lights: a 60 px shade, a 9 px bulb, 14-bead chain, pull 0.9 T | shade 1.5 T = 3.75 cm; chain 4.5 T = 11 cm | pendant shade 25-35 cm; chain 10-20 cm | shade 0.12 | SWAP to **bare bulbs in porcelain pull-chain lampholders** (socket + bulb ~11 cm = 4.5 T tall, 2.5 T wide), the real laundry fitting; the chain stays |
| 1.32 | peridot.js:28 | Hump under Beep's wall plate | - | - | - | OK (Beep's own size: 4.10) |
| 1.33 | mossy.js:159 | Rin's hanging bamboo cage | 72 px = 1.8 T = 4.5 cm | Japanese cricket cage (mushikago) 6-15 cm | 0.6 | SLIGHT |
| 1.34 | kite.js:172 | the leaf Kite glides off with, Digby clinging under it | 56 px = 1.4 T = 3.5 cm | a fallen houseplant leaf 8-15 cm; Digby himself is 3.8 cm | 0.3 | RESIZE to ~3.5 T (9 cm) so Digby fits under it (render only) |
| 1.35 | ember.js:21 | Mote's crack | 1.6 x 3 T | a crack | - | OK |
| 1.36 | barty.js / dragon-lair decor | the hoard (coins, buttons, piles, jar lids, coin tents) | req28/29 sizes | | ~1 | OK |

## 2. Items and pickups

Pickups are drawn fitted to 40 px (1 T = 2.5 cm) with a glow (render.js:1394); crumbs 24 px, seed-hearts and song-seeds
32 px (main.js:592). The raft is drawn under a floating cricket at 66 px x species scale (render.js:1608).

| # | Where | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 2.1 | items/tape-booties | Tape Booties (two tape boots) | 2.5 cm | cricket-made booties of tape | 1 | OK |
| 2.2 | items/floss-line | Floss Line (a coil of floss) | 2.5 cm | a pulled-off coil | 1 | OK |
| 2.3 | items/bottle-cap-raft; render.js:1608 | Bottle-Cap Raft: pickup / afloat | 2.5 cm / 66 px = 4.1 cm (Duo 5 cm) | bottle cap 3 cm | 0.8 / 1.4 | SLIGHT (afloat it must hold the cricket: a 3 cm cap is a snug, true fit; could shrink to 50 px) |
| 2.4 | items/rubber-band | Rubber Band | 2.5 cm | loop 4-8 cm | 0.5 | SLIGHT |
| 2.5 | items/dryer-sheet; cricket-art.js:155 | Dryer-Sheet Glider: pickup / held overhead | 2.5 cm / 70 px = 4.4 cm | a dryer sheet 23 x 28 cm | 0.15 | SWAP to **a torn scrap of dryer sheet** (4-5 cm, frayed edges): the drawn size is right for a scrap; the item keeps its name |
| 2.6 | items/thimble-helmet | Thimble Helmet | 2.5 cm | thimble 1.8 x 1.6 cm | 1.4 | OK |
| 2.7 | items/glow-bead | Glow Bead | 2.5 cm | glow bead 1-1.5 cm | 2 | SLIGHT |
| 2.8 | items/cotton-earplugs | Cotton Earplugs | 2.5 cm | two plugs ~2 cm | 1 | OK |
| 2.9 | items/swift-feather | Swift Feather | 2.5 cm | swift body feather 2-5 cm | 1 | OK |
| 2.10 | items/cellophane-cloak | Cellophane Cloak (a twist-wrapped sweet) | 2.5 cm | a twist wrapper 6-8 cm with ends | 0.4 | SLIGHT (draw at 2 T) |
| 2.11 | items/battery | Spare Battery for Beep: a coin cell | 2.5 cm | coin cell 2 cm (true), but smoke alarms take a 9 V or AA | 1 | REPLACE with a **9 V battery** (4.8 x 2.6 cm: draw 2 T tall) |
| 2.12 | main.js:592 | crumb cache | 24 px = 1.5 cm | a cracker crumb chunk | 1 | OK |
| 2.13 | main.js:592 | seed-heart, song-seed | 32 px = 2 cm | a seed 1-2 cm | 1 | OK |

## 3. Enemies and critters

Drawn width = `drawW` or `w x 1.35` (enemies.js:19-43, render.js:1483), so most are 40-60 px (2.5-4 cm), close to the
cricket's own 48 px painted body. That is right for cockroaches, silverfish, spiders and the centipede and wrong for
the tiny ones.

| # | Where | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 3.1 | enemies.js:22 | Ant (worker), zones 1, 4 | 40 px = 1 T = 2.5 cm | worker 0.3-1.3 cm (carpenter ant the biggest) | 2-8 | RESIZE **[real fix]** to carpenter-ant size, ~0.55 T (1.4 cm), hit box to match; re-record ant rooms |
| 3.2 | enemies.js:29 | Ant soldier, zones 4, 10 | 54 px = 1.35 T = 3.4 cm | carpenter-ant major 1.5-1.8 cm | 2 | RESIZE to ~0.7 T (with 3.1) |
| 3.3 | enemies.js:23 | Dust mite cluster (5 cartoon mites ~8 mm each) | 38 px cloud = 2.4 cm | dust mites 0.3 mm: invisible | 25 | REPLACE with **fungus gnats** (2-3 mm flies that drift in a loose, slow cloud near houseplants): true-size specks in the same 2.4 cm cloud; chirp still scatters them |
| 3.4 | enemies.js:24 | Silverfish | 46 px = 2.9 cm with antennae and tails | body 1.2-1.9 cm, ~3 cm with appendages | 1 | OK |
| 3.5 | enemies.js:25 | Mosquito | 38 px = 2.4 cm | body 0.6 cm, 1.5-2 cm with legs | 1.3 | SLIGHT |
| 3.6 | enemies.js:26 | Cockroach | 54 px = 3.4 cm | American cockroach 3-4 cm | 1 | OK |
| 3.7 | enemies.js:27 | Fruit-fly swarm | cloud 110 px = 7 cm, each fly ~0.9 cm | fruit fly 3 mm | 3 (each) | SLIGHT (repaint with more, smaller flies) |
| 3.8 | enemies.js:28 | Weevil rolling rice grains (grain 14 x 10 px) | 40 px = 2.5 cm; grain 9 x 6 mm | rice weevil 3 mm; rice grain 7 x 2 mm | 8 | REPLACE **[real fix]**: a 2.5 cm weevil can't be made sensible at this size. Make it a **nut weevil** (~1 cm with its snout) drawn at ~0.45 T, rolling **dried lentils / peppercorns** (5 mm); hit boxes shrink; re-record the pantry floor |
| 3.9 | enemies.js:30 | Clothes moth | 46 px = 2.9 cm span | 1-1.5 cm span | 2 | RESIZE drawing to ~0.6 T (render only) |
| 3.10 | enemies.js:31 | Earwig | 59 px = 3.7 cm | 1.5-2.5 cm with forceps | 1.8 | RESIZE drawing to ~0.9 T |
| 3.11 | enemies.js:32 | Dust bunny (grows) | 40 px = 2.5 cm and up | any size | - | OK |
| 3.12 | enemies.js:33 | Stink bug | 49 px = 3 cm | brown marmorated 1.7 cm | 1.8 | RESIZE drawing to ~0.7 T |
| 3.13 | enemies.js:34 | Booklouse | 27 px = 1.7 cm (one louse) | booklouse 1-2 mm | 10 | REPLACE the single louse with a **crowd of true-size specks** (a pale crawling smear) in the same hit box |
| 3.14 | enemies.js:35 | Wolf spider | 59 px = 3.7 cm | body 1-3.5 cm, 5-8 cm with legs | 0.7 | OK |
| 3.15 | enemies.js:36 | Wasp | 49 px = 3 cm | 1.5-2.5 cm | 1.3 | SLIGHT |
| 3.16 | enemies.js:37 | Aphids (springs in the Sunroom): one aphid | 40 px = 2.5 cm | aphid 2-4 mm | 8 | SWAP to a **plump green caterpillar** (cabbage-white larva, 2.5-3 cm): same size, slow, soft and bouncy, belongs on houseplants; hit box unchanged |
| 3.17 | enemies.js:38 | House centipede | 81 px = 5 cm | body 2.5-3.5 cm, 7-10 cm with legs | 0.7 | OK |
| 3.18 | enemies.js:39 | Cellar spider | 46 px = 2.9 cm span | 5-7 cm leg span | 0.5 | SLIGHT |
| 3.19 | enemies.js:40 | Darkling beetle ("the mealworms grew up") | 67 px = 4.2 cm | mealworm beetle 1.2-1.8 cm | 2.5 | SWAP the name, keep the picture: a **superworm beetle** (*Zophobas morio*, 2.5-3.5 cm), also gecko food, so the joke survives ("the superworms grew up") |
| 3.20 | enemies.js:43 | Robot vacuum (the Rug) | 430 x 96 px = 27 x 6 cm | robot vacuum 34 x 9 cm | 0.8 / 0.65 | SLIGHT |
| 3.21 | links.js hall-floor decor | the Hall's sleeping vacuum and dock | 2.21 T tall; dock 3 T | as above; dock 10-12 cm | 0.6-1 | OK (req28) |

## 4. The cast

### 4a. The eleven crickets (data/crickets.js `scale`; painted body 192 of 256 canvas px = 48 px = 1.2 T = 3 cm with legs at scale 1)

| # | Who | Species | Drawn (scale, cm) | Real body length | Ratio to true (Pip = 1) | Verdict |
|---|---|---|---|---|---|---|
| 4.1 | Pip, Chip | house cricket | 1.0, 3 cm with legs | 1.6-2.2 cm (+ legs) | the anchor | OK |
| 4.2 | Stripe | banded cricket | 1.0 | 1.2-1.5 cm (0.7 of Pip) | 1.4 | SLIGHT (0.8 would be truer) |
| 4.3 | Katy | true katydid | 1.05 | 4.5-5.5 cm (2.3 of Pip) | 0.45 | RESIZE drawing to ~1.6-1.8 (render only; the hit box stays the shared one). A big, proud katydid reads well |
| 4.4 | Duo | two-spotted cricket | 1.2 | 2.5-3 cm (1.3) | 0.9 | OK |
| 4.5 | Frost | snowy tree cricket | 0.95 | 1.3-1.5 cm, slender (0.7) | 1.35 | SLIGHT |
| 4.6 | Hump | camel cricket | 1.1 | 1.3-3.3 cm, long legs | ~1 | OK |
| 4.7 | Jam | Jamaican field cricket | 1.0 | 2-2.5 cm (1.15) | 0.9 | OK |
| 4.8 | Rin | bell cricket | 0.95 | 1.7-2.5 cm | 1 | OK |
| 4.9 | Digby | mole cricket | 1.1 (61 px = 3.8 cm) | 3-5 cm | 1 | OK |
| 4.10a | Mote | ground cricket | 0.7 (2 cm) | 0.6-1 cm (0.4) | 1.7 | COMPRESSED (his "tiny" perk reads; at 0.4 he'd be 19 px. 0.55 would be truer and still readable) |

### 4b. Friends and recruits (render.js:1514 `drawNPC`: every one 56 px tall = 1.4 T = 3.5 cm, width by aspect; the Carrier uses 46-60 px)

| # | Where | Who | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 4.10 | laun-lair npc, decor-scale smoke-alarm-wall | Beep, the smoke alarm (front view) | 56 px tall x ~90 px = 3.5 x 5.6 cm | 12-15 cm disc, 4-5 cm deep | 0.4 | RESIZE **[real fix]** to ~5.5 T across (13 cm) on its wall plate, with the decor alarms (0.2); Hump then sits under something that is clearly a smoke alarm |
| 4.11 | zone-09 bas-chimney | Soot, chimney swift | 56 px = 3.5 cm | adult 12-14 cm (a chick 6-8 cm) | 0.3 | RESIZE to ~4.5-5 T (11-12 cm) |
| 4.12 | zone-08 sun-pots | Peeper, spring peeper | 3.5 cm tall with vocal sac | 2-3.5 cm | 1 | OK |
| 4.13 | zone-10 att-rafters; att-entry decor; hub.js:322 | Velvet, bat (hanging) | 56 px / 0.8-1.1 T decor / 60 px = 2-3.5 cm | little brown bat 8-9 cm hanging | 0.3-0.4 | RESIZE to ~3.5 T (9 cm), roost decor too |
| 4.14 | zone-02 bath-tub | Shelly, garden snail | ~4 x 3.5 cm | shell 2.5-4 cm, 5-7 cm long | 0.8 | OK |
| 4.15 | zone-03 kit-fridge | Rolo, pill bug | ~5.6 x 3.5 cm | 1-1.5 cm | 4 | RESIZE to ~0.6 T (1.5 cm) |
| 4.16 | zone-07 stu-nook | Page, silverfish | ~5.6 cm with antennae | ~3 cm with antennae | 1.9 | RESIZE to ~0.55 of now |
| 4.17 | zone-06 liv-lamp | Lumen, big fuzzy moth | ~4.5 cm span | a big silk moth 10-15 cm | 0.4 | SLIGHT (could grow to 3-4 T; "big" is his point) |
| 4.18 | zone-08 sun-pots | Dot, ladybug | ~4 cm | 0.5-0.8 cm | 6 | RESIZE **[real fix]** to ~0.35 T (the dialog portrait carries the detail) |
| 4.19 | zone-01 bed-closet | Weft, jumping spider (he weaves) | ~5 x 3.5 cm | jumping spider 0.5-1.5 cm (and they don't weave webs) | 4 | SWAP to a **giant house spider** (*Eratigena*: 1.5 cm body, 5-7 cm with legs): the drawn size is true for one, and it is a weaver |
| 4.20 | zone-04 pan-floor | Sgt. Crumb, ant | ~3.5 cm with his cracker crumb | 1-1.3 cm | 3 | RESIZE with the ants (3.1) |
| 4.21 | zone-09 bas-workbench | Glim, firefly | ~5 cm | 1-2 cm | 3 | RESIZE to ~0.6 T |
| 4.22 | geckos dozing round the house (render.js) | each gecko's sleep pose | as their fights | | | OK (follows 1.x) |
| 4.23 | bed-carrier decor `carrier-keeper` h 4.2 vs the hub (hub.js, bg/carrier shells) | the Carrier: outside a 15 x 10.5 cm keeper; inside, a full screen (32 T = 80 cm wide) holding 22 residents | 6 T outside / 32 T inside | small critter keeper 18 x 12 x 14 cm | inside 5x outside | REPLACE (owner's call): make the outside match the inside, an **old 20-gallon aquarium or a big clear storage tub** (76 cm = 30 T wide) on the Bedroom floor beside Duchess's tank. The story text calls it a "plastic cricket keeper", so the words change too |

## 5. Level geometry that stands for furniture and objects

Heights are measured to the floor shown in the same room (rooms that stack vertically are added up: the Hall, the stairs,
the Bedroom dresser). Every look `obj` region and named grid block was listed (scratch dump: room-by-room tiles and cm);
the table keeps the named objects.

### Tank (zone 0) and Bedroom (zone 1)

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.1 | tank-cup, tank-sand | tank top rim, sand, berms 3 x 2 T | 7.5 x 5 cm berms | sand mounds | 1 | OK |
| 5.2 | tank-cup look | Duchess's basking rock 20 x 4-6 T | 50 x 10-15 cm | basking slate 20-30 cm | 2 | SLIGHT |
| 5.3 | tank-decor | hide log 8 x 2 T; water dish 8 x 4 T; cork ledges; fake-plant leaves | 20 x 5; 20 x 10 cm | log 20 cm; dish 12-15 x 4 cm | 1; 2.5 tall | SLIGHT (dish deep) |
| 5.4 | tank-decor + tank-lid | the tank's height: decor floor (row 32) to the mesh lid (tank-lid row 6) | 46 T = 115 cm | leopard gecko vivarium 40-45 cm tall (the same tank in bed-lair is 14 T = 35 cm) | 2.6 | RESHAPE **[real fix]**: bring the climb to the lid down to ~16-18 rows (one screen), or call it a different, taller terrarium (still 2x). Opening only (zone-00-path) |
| 5.5 | bed-underbed | slats 11 T above the floor | 27 cm clearance | 15-30 cm | 1 | OK |
| 5.6 | bed-underbed | slipper toe 6 T at 3 T up | 15 x 7.5 cm | slipper 25 x 8 cm | 1 | OK |
| 5.7 | bed-underbed:24 | "a fallen picture book" 5 x 2 T | 13 x 5 cm, lying | picture book 25 x 25 x 1 cm | thickness 5 | SWAP to a **wooden toy truck** (13 x 5 cm; far-c paints one) or two stacked board books |
| 5.8 | bed-underbed:25 | the block letter 2 x 2 T | 5 cm | alphabet block 3-5 cm | 1 | OK |
| 5.9 | bed-underbed:26 | "a toy shelf plank" under the bed at 4 T up | 13 cm plank | (no shelves under a bed) | - | REPLACE with the lid of an **under-bed storage box** (15 cm tall) |
| 5.10 | bed-rug | toy blocks 3 x 2 / 3 x 4 T | 7.5 x 5-10 cm | unit blocks 14 x 7 x 3.5 cm | 1 | OK |
| 5.11 | bed-rug look racks | the shoe rack 12 x 16 T | 30 x 40 cm | 60-80 x 40-50 cm | 0.5 wide | SLIGHT |
| 5.12 | bed-desk:49-50 | desk top 16 x 2 T at 32 T up; drawer body 12 x 30 T | 80 cm tall | kid's desk 60-75 cm | 1.1 | OK |
| 5.13 | bed-desk:54 | "chair rung, chair seat" at 2 and 4 T up | 5 and 10 cm | kid's chair seat 30-35 cm | 0.3 | SWAP to a **schoolbag lying on the floor** (12 cm, its strap the rung) |
| 5.14 | bed-desk:55-59, look-a bed-desk | the climb up the desk's left: 6-wide one-way planks every 4 rows in open air, and 3 x 1 "book stacks" jutting from the desk's side | 15 cm planks 10 cm apart, floating; books 7.5 x 2.5 cm | - | - | SWAP: the planks as the drawers of a **plastic craft-drawer tower** (drawers ~10 cm: true) standing beside the desk; the jutting stacks as the **desk pedestal's drawers pulled open** (check on screen) |
| 5.15 | bed-desk:57 | pencil cup 3 x 4 T; ruler; picture book lying flat 8 x 1 T | 7.5 x 10 cm; 20 x 2.5 cm | pencil cup 8 x 10 cm | 1 | OK |
| 5.16 | bed-closet look | shoe-box steps: columns 4 T wide rising 2 T a step | boxes 10 cm wide, 5 cm steps | shoebox end 18-20 x 10-12 cm | 0.5 | SWAP to **stacks of paperbacks / comics seen spine-on** (11 cm wide, 2-cm books: the 2-row steps are true) |
| 5.17 | bed-closet | clothes rail ~42 T above the floor; top shelf; shelf to the desk; Hump's ledge | 105 cm rail | kid's closet rail 110-130 cm | 0.9 | OK |
| 5.18 | bed-bedtop look | the "pillow mountain": pillows 4 T wide, 4-8 T tall | 10 cm wide | bed pillow 50 x 70 x 15 cm | 0.2 | SWAP to a **pile of soft toys** against the headboard (a plush bunny 20 cm, a teddy 15 cm: 4-8 T tall, 10 cm wide side-on is true) |
| 5.19 | bed-bedtop:96 | "a folded quilt" 6 x 4 T | 15 x 10 cm | folded quilt 50 x 15 cm | 0.3 | SWAP to **folded pyjamas / a folded jumper** (15-25 x 8-10 cm) |
| 5.20 | bed-bedtop | bedspread 62 x 10 T (the mattress top, 26 T over the floor below), headboard, sill, rolled sock 2 x 2 T | 155 cm; 5 cm sock | single bed 190 cm; sock pair 5-7 cm | 0.8 | OK |
| 5.21 | bed-dresser:107, bed-lair | the dresser 20 x 16 T on 2-T legs, and Duchess's tank above it: the tank's floor is the room's ceiling row, 34 T (85 cm) up and 64 T wide, with a diagonal stair of floating planks up to its lid gap | dresser 50 x 45 cm; tank 135 x 35 cm floating 40 cm over the dresser and 36 T past its end | dresser 75-90 cm tall, 100-120 wide; leopard-gecko tank 90 x 45 x 45 cm on top of it | dresser 0.5; tank width 1.5 | RESHAPE **[real fix]**: grow the dresser to stand under the tank (~34 T tall, ~44 T wide), the tank to ~36 T wide; the climb becomes the dresser's drawer lips and pulls (the decor pulls are already there). Bedroom far-a already paints the tank on a chest of drawers |
| 5.22 | bed-lair | the tank inside: rock 8 x 4 T, berms 3 x 2, leaves | 20 x 10 cm rock | | 1 | OK |
| 5.23 | bed-carrier | floorboards, baseboard crack, the Carrier | | | | OK (the Carrier's inside: 4.23) |

### The Hall and the stairwell (links.js, tools/make-zone-d.mjs)

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.24 | hall-floor + hall-top | floor to ceiling (the attic hatch) | 52 T = 130 cm | 240 cm | 0.55 | RESHAPE **[real fix]** (with 5.25-5.28): the knee-high dehumidifier (45 cm) and the vacuum are already true size, so the half-height door and hatch now look odd next to them |
| 5.25 | hall-floor:95, hall-top:65 | the bedroom door and frame, 7 T wide | ~38 T = 95 cm tall, 18 cm wide | door 200 x 80 cm | 0.47 | RESHAPE (5.24); until then paint the door so it runs up out of frame |
| 5.26 | hall-floor ledges | the picture-frame ledges at 10 and 21 T up | 25 and 52 cm | pictures hang at 140-160 cm | 0.2-0.35 | REPLACE with a **hall bench** (seat 45 cm) and its **shoe shelf** (20-25 cm): true at those heights |
| 5.27 | hall-floor:97-99 | linen shelf 9 x 2 T as the nook's 5 cm roof; folded-towel step; low shoe rack 7 x 1 T at 5 cm | 5 cm shelf | linen shelf at 30+ cm | - | REPLACE the "linen shelf" with a **boot tray's raised rim / a low shoe shelf** (5 cm); the towel step OK |
| 5.28 | hall-top:64 | the attic hatch opening 6 T | 15 cm | loft hatch 55-70 cm | 0.25 | RESIZE (in 5.24's reshape) |
| 5.29 | hall-floor:96 | coat-stand pole 2 T wide | 5 cm | 4-5 cm | 1 | OK |
| 5.30 | stair-flight, stair-foot (A_STEPS, B_STEPS) | stair treads: 2 T wide, 2 rows apart, 35 of them | 5 cm tread, 5 cm riser; a 14-step flight rises 70 cm | tread 25-28 cm, riser 18-20 cm; a 14-step flight rises 250 cm | 0.2-0.28 | RESHAPE **[real fix]**: nothing at 5 cm reads as a staircase. True steps are 10-11 T deep and 7-8 T tall: a cricket drops down them (fine) and climbs them only by wall-jump or the Band, so the stairwell becomes ~3 screens per flight and the way back up needs a route check. Biggest geometry change in the audit |
| 5.31 | stair-landing:161-163 | baby gate 9 T; newel post 2 x 10 T; banister rungs | 23 cm gate; 25 cm post | baby gate 75 cm; newel 110 cm | 0.3 | RESHAPE (with 5.30) |
| 5.32 | stair-landing:164 | picture ledge out over the void | 45 cm ledge | | | SLIGHT (a picture ledge at landing height is odd; a **banister handrail** would make sense) |

### The Bathroom (zone 2)

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.33 | bath-toilet look | toilet: bowl 12 x 8 T (seat 8 T up), cistern 16 x 12 T (top 20 T up) | seat 20 cm, cistern top 50 cm | seat 40-45 cm, cistern top 75-80 cm | 0.5-0.65 | RESHAPE **[real fix]**: raise the bowl to ~16 T and the cistern to ~31 T (the room is 36 tall) |
| 5.34 | bath-toilet | tiled wall, tile pillars, the vanity-side shelf | | | | OK (tile seams `seams: 2` = 5 cm: SLIGHT, real tiles 10-15 cm) |
| 5.35 | bath-cabinet look | the mirror (medicine) cabinet 10 x 5 T | 25 x 13 cm | 50 x 65 cm | 0.3 | SWAP to a **small round shaving mirror** and a **toothbrush holder** (25 x 13 cm is a wall shelf/holder) |
| 5.36 | bath-sink look | vanity 15 x 32 T, countertop 36 T up | 38 x 80 cm; 90 cm | vanity 80-90 cm | 1 | OK |
| 5.37 | bath-lair, bath-tub | the tub rim 18 T over the floor; tub 56 T long | 45 cm; 140 cm | tub 50-55 cm, 150-170 cm | 0.9 | OK |
| 5.38 | bath-lair look | shower riser pillars 2-3 T; riser shelf 4 T | 5-8 cm | | | OK |
| 5.39 | bath-shelf look | folded towels 6 x 2 T; "a fallen towel" 3 x 2 T | 15 x 5; 8 x 5 cm | folded hand towel 25 x 8; a towel 50+ cm | 0.3-0.6 | SWAP the fallen towel to a **dropped washcloth** (folded: 8 x 5 cm is true); folded towels SLIGHT |
| 5.40 | bath-steam look | radiator top 21 T long, 28 T up | 53 cm at 70 cm | radiator 60-70 cm tall | 1 | OK |

### The Kitchen (zone 3) and the Pantry (zone 4)

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.41 | kit-fridge look | fridge 28 x 48 T | 70 x 120 cm | 70 x 170 cm | 0.7 | SLIGHT |
| 5.42 | kit-fridge look | wall cabinet 13 x 31 T, drip tray | 33 x 78 cm | | 1 | OK |
| 5.43 | kit-stove, kit-counter | the counter / stovetop 36 T over the kitchen floor; oven 34 x 16 T | 90 cm; oven 85 x 40 | counter 90 cm; range 76 x 90 | 1 | OK |
| 5.44 | kit-counter look | "the bread bin (copper)" 5 x 2 T | 13 x 5 cm | bread bin 35 x 20 cm | 0.3 | SWAP to a **butter dish** (13 x 5 cm, true) |
| 5.45 | kit-counter look | "the glass-fronted cabinets" 20 x 3 T, doors: 4 | 50 x 8 cm | wall cabinets 70 cm tall | 0.1 | SWAP to a **narrow wall shelf / cookbook ledge** (8 cm) |
| 5.46 | kit-counter look | "the range hood" 10 x 2 T, 7 T over the hob | 25 x 5 cm at 17 cm | hood 60-90 cm wide, 65-75 cm over the hob | 0.3 | SWAP to the **cooker's backguard with its dials** (a 5-10 cm panel right behind the hob: true where it is) |
| 5.47 | kit-sink look | sink basin 14 T; counters; cabinets | 35 cm basin | 35-50 cm | 1 | OK |
| 5.48 | kit-sink | the spice rack: shelves 8 T wide, 8 rows apart, 3 tiers | 20 cm wide, 60 cm tall | wall spice rack 30-50 cm, tiers 10-12 cm apart | ~1.5 tall | SLIGHT |
| 5.49 | kit-undersink look | drain 3 T wide, U-bend 10 x 2, copper pipe | 7.5 cm drain | 4-5 cm | 1.6 | SLIGHT |
| 5.50 | kit-window look | sill 54 T; "the curtain pelmet above the rod" 4 x 1 T | 135 cm; 10 cm | a pelmet spans the window (100+ cm) | 0.1 | SWAP the pelmet to a **curtain-rod finial** (10 cm, true) |
| 5.51 | kit-table look | table top 42 T long, 18 T up | 105 cm at 45 cm | table 75 cm tall | 0.6 | RESHAPE **[real fix]** to ~30 T (the room is 36 tall; the beetle sneak underneath only gains headroom) |
| 5.52 | kit-table look | "the dishwasher" 10 x 15 T with a door and 2 dials | 25 x 38 cm | dishwasher 60 x 85 cm | 0.4 | SWAP to a **pedal bin** (25 x 40 cm: true) |
| 5.53 | kit-pantrydoor look | boot shelf 12 T | 30 cm | | 1 | OK |
| 5.54 | pan-door:13, look-b:9-10 | "the door frame" 4 x 13 T with a painted door, its foot 4 rows over the floor | a 10 x 30 cm door | pantry door 80 x 200 cm | 0.15 | SWAP: paint it as a **base-cupboard door** (30 cm is true for one), or run the door up out of frame (check on screen) |
| 5.55 | pan-shelves look | shelves A-D 11-13 T apart; cupboards, drawers | 28-33 cm | pantry shelves 30-40 cm | 1 | OK |
| 5.56 | pan-lair look | the lair shelves at rows 5, 11, 17 | 15 cm apart | 30-40 cm | 0.45 | SLIGHT (Lashes, 8 T long, fits; raise to ~12 T if the arena is ever reshaped) |
| 5.57 | pan-jars look | bean jar 4 x 5 T, honey jar 5 x 6, tall pasta jar 6 x 15, dried beans 6 x 7, flour sacks 6 x 2 | 10-15 x 13-38 cm | jars 8-12 x 10-30 cm | 1 | OK |
| 5.58 | pan-floor look | the cracker box (tunnel roof) 14 x 6 T | 35 x 15 cm | cracker box 20-30 x 15 cm | 1.3 | SLIGHT |
| 5.59 | pan-floor look | rice sacks 6 x 3, 5 x 2 T | 15 x 8, 13 x 5 cm | 1 kg rice bag 20 x 12 x 6 | 0.8 | OK |
| 5.60 | pan-floor:25 | "a spilled grain bag" 1 x 1 T | 2.5 cm | a grain bag 20+ cm | 0.1 | REPLACE with a **dried chickpea / sugar cube** (1-1.6 cm, close to the 1-tile block) |
| 5.61 | pan-floor, pan-high, pan-lair look | "crates" 4 x 4, 4 x 2, 3 x 2, 2 x 2 T | 10 x 10, 10 x 5, 5 x 5 cm | a produce crate 40 x 30 cm | 0.25 | SWAP to **tins**: a tin of tomatoes (4 x 4: 7.5 x 10.5 cm), a tuna tin (4 x 2), a stock-cube box (2 x 2) |
| 5.62 | pan-high look | jars of preserves 5 x 4 T | 13 x 10 cm | | 1 | OK |

### The Laundry (zone 5)

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.63 | laun-stairs look | "the steps up" 2 x 2 T each | 5 cm steps | stair riser 18-20, tread 25 cm | 0.25 | SWAP: the steps as **things stacked at the stair foot** (bars of laundry soap, a pod tub); the "stair head landing" (32 x 9 T = 80 x 23 cm) is a true **bottom stair**, so paint it as one, with the rest of the flight in the background |
| 5.64 | laun-sink look | "the utility sink" 9 x 3 T, 6 T up | 23 x 8 cm at 15 cm | utility sink 55 x 50 cm at 85 cm | 0.3 | SWAP to a **plastic washing-up bowl** (30 x 12 cm) on the upturned crate under the sill |
| 5.65 | laun-sink look | detergent box 3 x 4 T; buckets 3 x 2 T; pail 2 x 2 T; "a crate under the sill" 3 x 4 T; detergent jug 2 x 2 T | 8 x 10; 8 x 5; 5 x 5; 8 x 10; 5 x 5 cm | detergent box 20 x 25; bucket 30 cm; crate 40 cm; jug 25 cm | 0.2-0.4 | SWAP to small true things: a **single-load detergent box** (6 x 10), **shoe-polish tins** / a **pot of clothes pegs** (8 x 5), a **travel-size bottle** (5 x 8), a **matchbox crate** |
| 5.66 | laun-sink look | "the water heater" 5 x 6 T on 5 x 3 T legs | 13 x 23 cm | water heater 50 x 150 cm | 0.15 | SWAP to a **small fan heater** (15 x 20 cm on feet): keeps the room's warm end for Frost's thermostat |
| 5.67 | laun-sink look | thermostat cubby 4 x 4 T | 10 x 10 cm | | 1 | OK |
| 5.68 | laun-dryer look | the dryer 21 x 24 T | 53 x 60 cm | 60 x 85 cm | 0.7 | SLIGHT |
| 5.69 | laun-dryer look | boxes 3 x 2, 3 x 4 T | 8 x 5-10 cm | | | SLIGHT |
| 5.70 | laun-basket look | wicker basket 17 x 12 T with towels 15 x 8; sock pile 4 x 3; towel heap 4 x 2 | 43 x 30 cm basket | laundry basket 50 x 30 cm | 0.9 | OK |
| 5.71 | laun-washer look | "a laundry basket" 5 x 3 T | 13 x 8 cm | 50 x 30 cm | 0.25 | SWAP to a **balled pair of socks / a mesh wash bag** (13 x 8 cm) |
| 5.72 | laun-washer look | a box 3 x 3 T | 8 cm | | | OK |
| 5.73 | laun-shelf look | detergent jugs 5 x 4 T, small bottles 2 x 2 T | 13 x 10; 5 cm | 1-litre jug 12 x 20 | 0.6 | SLIGHT |
| 5.74 | laun-lair look | the dryer exhaust duct 94 x 2 T | 5 cm thick | dryer duct 10 cm across | 0.5 | SLIGHT (a 4-row duct would lower Peridot's ceiling: leave) |
| 5.75 | laun-lair look | the joists (the floor) 2 T; landing by the door 6 x 6 T; Beep's wall plate | | | | OK |

### The Living Room (zone 6)

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.76 | liv-lair look, zone-06.js:255-257, gargy.js:21-22 | **Gargy's sofa**: three seat cushions 10 x 2 T, seat 1-2 T over the floor, back top 7 rows over the seat, arms 4 x 3 T, 42 T long with arms | cushions 25 x 5 cm; seat 5 cm up; back 22 cm; arms 10 x 8 cm; 105 cm long | sofa 200 cm long; seat 45 cm up; back 85 cm; seat cushions 55-60 x 12-15 cm; arms 15-25 wide, 60 tall | 0.25 | SWAP (preferred, no level change): the **dog's sofa bed** (pet sofas are 80-110 cm long, a low bolster back 20-25 cm, cushions 5-10 cm: the arena's exact shape), with three plump cushions; Gargy the couch potato has taken the dog's sofa. Or RESHAPE **[real fix]** to a true sofa: a 96 x 36 arena (2 screens high), seat 16 T up, cushions ~22 x 5 T, back top ~14 T over the seat, Gargy along the back cushions (fight constants CUSH/BACK/SEAT/REMOTE change; re-record zone-06-boss) |
| 5.77 | liv-lair look:210 | "a dropped coaster" 1 x 1 T block | a 2.5 cm cube | coaster 10 x 0.5 cm | - | REPLACE with a **wrapped toffee / caramel** (2.5 cm: true, and the couch potato's snack), the same 1-tile step up to the arm |
| 5.78 | liv-lair look:207 | the card box | 7.5 x 2.5 cm | | | OK (req31) |
| 5.79 | liv-armchair look, zone-06.js:17-19 | the armchair: back 3 x 9 T, seat 15 x 5 T (top 5 T up), arm 3 x 8 T | seat 12 cm up; back 23 cm; arm 20 cm | seat 45 cm; back 90-100 cm; arms 60-65 cm | 0.25 | RESHAPE **[real fix]**: the room is 54 rows, so a true armchair (seat 18 T, back 38 T, arm 25 T) fits; nothing else armchair-shaped is 12 cm tall. The super-jump from the stair foot and the pelmet glide land on it, so link-stairs-glide / link-stairs-pelmet / zone-06-path change |
| 5.80 | liv-armchair look:143 | "a footstool" 2 x 2 T | 5 cm | footstool 40 cm | 0.12 | SWAP to a **ball of yarn** (5-7 cm, from the sewing basket) |
| 5.81 | liv-armchair:20 | magazine-rack slats 3 x 1 T, 2 rows apart | slats 5 cm apart | rack slats 8-10 cm | 0.6 | SLIGHT |
| 5.82 | liv-armchair | curtain rod and pelmet; side table / window sill planks; bookshelf plank 30 T up | | | | OK |
| 5.83 | liv-rug:24 | the coffee table, a 11-T one-way plank 6 T over the rug (the vacuum passes under) | 27 cm at 15 cm | coffee table 40-45 cm | 0.35 | SWAP to a **raised dog-bowl stand** (25-30 cm wide, 12-20 cm tall; the squeaky toy sits on it; a 9 cm robot vacuum clears it) |
| 5.84 | liv-rug + liv-basket | the side table: legs 13 T in the rug room + 20-23 T above, top ~32 T over the rug | ~80 cm | side table 55-65 cm | 1.3 | SLIGHT |
| 5.85 | liv-rug, liv-basket look | the cracker chute (a cardboard tube) 5 T wide | 13 cm | crisp tube 7.5 cm | 1.7 | SLIGHT |
| 5.86 | liv-basket look | sewing basket rim 10 T; yarn ball 2 x 2 T; shelves of yarn | 25 cm basket; 5 cm ball | basket 25-30 cm; ball 7-10 cm | 0.7-1 | OK |
| 5.87 | liv-piano look | the piano: top 26 T over the floor, keys 10 T up, 32 T wide; open top; side; bench 6 x 6 T | 65 cm tall, keys at 25 cm, 80 cm wide; bench 15 cm | upright piano 120 cm, keys at 72 cm, 150 cm wide; bench 50 cm | 0.35-0.5 | SWAP to the **kid's toy piano** (a toy upright/grand is 45-55 cm tall, ~50 cm wide, keys at ~25 cm) and its stool: the existing shape exactly. The far painting can keep the family's real piano in the distance |
| 5.88 | zone-06.js:207, mech-draw.js:236 | the pressable piano keys: 5 pads 2 T wide, drawn with the side-profile `piano-key` picture 1 T tall (3.2 T long) | 5 cm per key | key 2.3 cm wide (a toy piano's ~1.5-2) | 2.2 | SWAP the picture to **front-view key faces**, two keys per 2-T pad |
| 5.89 | liv-lamp look | the floor lamp: shade 12 T, pole 18 T, base 10 x 2 T; top ~24 T over the floor | 60 cm in all | floor lamp 150-170 cm | 0.4 | SWAP to a **table lamp** (55-60 cm is a table lamp's size) standing on a low stool painted over the base rows; or RESHAPE |
| 5.90 | liv-hearth look:200-202 | the mantel 8 T at 20 T up; chimney breast 12 x 30 T; hearth steps 4 x 2 T | mantel at 50 cm; breast 30 cm wide | mantel 110-130 cm; breast 120-150 cm wide | 0.4 | SWAP the 50 cm ledge to the **top rail of a folding fireguard** (50-60 cm: true); the breast SLIGHT |

### The Study (zone 7), Sunroom (zone 8), Basement (zone 9), Dragon's Lair, Attic (zone 10), Chimney

| # | Room | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 5.92 | stu-desk (make-zone-07.py:57-59) | the desk: top 40 x 2 T, 10 T over the floor; drawer pedestal 10 x 4 T | 100 cm long at 25 cm | desk 75 cm tall | 0.33 | SWAP to a **low floor desk** (a Japanese *zataku* / writing table is 25-35 cm tall, with a drawer): true in the same shape. Or RESHAPE to 30 T (the hutch room above would move) |
| 5.93 | stu-desk look | clock radio 9 x 3 T; book stacks on the desk | 23 x 8 cm | clock radio 20 x 10 | 1 | OK |
| 5.94 | stu-globe look | the globe 4 x 5 T on a 6 x 7 T stand; book stack 4 x 3 | 10 x 13 cm globe | desk globe 20-30 cm | 0.5 | SLIGHT |
| 5.95 | stu-shelves | the bookcase: shelves 11-16 T apart, carved out of books; book rows 7 x 18 T | 28-40 cm apart; 45 cm books | bookcase shelves 30-35 cm | 1 | OK (book spines 0.35-0.9 T thin: SLIGHT, 7b) |
| 5.96 | stu-nook, stu-window, stu-lair | book stacks, the window radiator 12 x 5 T, the lair bookcase | | | 1 | OK |
| 5.97 | sun-bench (make-zone-08.py:176) | the potting bench top 40 T long, 10 T over the floor, 5 T thick | 100 cm at 25 cm | potting bench 75-90 cm | 0.3 | SWAP to **upturned wooden crates / a low slatted plant stand** (25-30 cm is a crate's height) |
| 5.98 | sun-canopy (make-zone-08.py:94-112) | hanging baskets 6 T wide; macrame tray 13 T | 15 cm; 33 cm | hanging basket 25-35 cm | 0.5 | SLIGHT (paint them as hanging **pots**, 15 cm is a hanging pot) |
| 5.99 | sun-pots look | pots 5 x 1 to 9 x 3 T, tall pot 3 x 5, deep pot 4 x 5 | 13-23 cm | flower pots 10-25 cm | 1 | OK |
| 5.100 | sun-fern | the fern stand's tiers and ledge | 23-25 cm | plant stand | 1 | OK |
| 5.101 | sun-glass look | glazing bars, the brick wall (bricks: 7b), the window ledge | | | | OK |
| 5.102 | bas-workbench look | the workbench: top 66 x 8 T, 16 T over the floor | 165 x 20 cm at 40 cm | workbench 90 cm tall, top 5 cm | 0.45 | SWAP to **an old door laid on stacked cinder blocks** (two blocks = 40 cm), or a row of wooden apple crates (30 cm) with a plank |
| 5.103 | bas-furnace look | the furnace 17 x 18 T; duct 3 x 14 T; plenum 27 x 2 T | 43 x 45 cm | furnace 55-75 x 120-150 cm | 0.3 | SWAP the paint: the 17 x 18 block as the **furnace's lower burner cabinet** (its door and grate), the cabinet body rising out of the top of the room; or RESHAPE (the room is 54 rows) |
| 5.104 | bas-storage look | the storage shelf 76 x 2 T at 19 T; boxes 9-14 x 4 T; small boxes 2-3 x 2 T | 190 cm shelf at 48 cm; boxes 25-35 x 10 cm | basement shelving; storage boxes 40 x 30 cm | 0.4 | SLIGHT (shoebox-sized boxes) |
| 5.105 | bas-coal, bas-chimney, bas-stairs, bas-sump | coal heap 33 x 15 T, brick walls, the stairs' planks, sump pipes 2 T, sump pump 4 x 2 T | pump 10 x 5 cm | sump pump 25 x 30 cm | 0.3 (pump) | SLIGHT |
| 5.106 | bas-lair | coal-lump hides, brick ledges | | | | OK |
| 5.107 | dragon-lair (lair.js, 96 x 36) | the vivarium the dragon lives in | 240 x 90 cm | bearded-dragon vivarium 120 x 60 x 60 cm | 2 | SLIGHT now; RESHAPE with Barty's resize (1.12) |
| 5.108 | lair-gap look | furnace side 16 x 10 T, crate 8 x 6 T | | | | OK |
| 5.109 | att-trunks look | "trunks" 6-7 x 4 T | 15-18 x 10 cm | steamer trunk 90 x 50 x 55 cm | 0.2 | SWAP to **cigar boxes and old biscuit tins** (15-20 x 8-10 cm); the req29 strap-loop hiding spots stay as a **luggage strap** lying on the floor. The attic far paintings show the real trunks huge behind |
| 5.110 | att-boxes look | box columns 4 T wide stepping 2 T; moving boxes 16 x 8, 7 x 6, 6 x 9 | 10 cm wide; 40 x 20 cm | shoebox end 18-20 x 12; moving box 40 x 30 | 0.5-1 | SLIGHT |
| 5.111 | att-entry, att-rafters, att-insulation | rafters 2 T, joists, insulation batt 14 x 28 T, beams | 5 cm rafters; 35 x 70 cm batt | rafters 4.5 x 10-20 cm; batts 40 x 120 | 1 | OK |
| 5.112 | att-lair look | the chimney breast 12 x 36 T | 30 cm wide | 60-90 cm | 0.4 | SLIGHT |
| 5.113 | chim-flue, chim-top, chim-ash | the flue 8 T wide; ash-pit and damper gates 8 T | 20 cm | flue liner 20 x 20 cm | 1 | OK |

## 6. Mechanic art (not covered by requests 28-29)

| # | Where | What | Drawn | Real (basis) | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 6.1 | mech-draw.js:130-215 | springs: the coil; seat springs | req29 | | 1 | OK |
| 6.2 | mech-draw.js:298 | steam lift base: `steam-vent` 0.8 T (bath radiator, basement furnace) | 2 cm vent | radiator air valve 3-5 cm; a furnace vent | 0.6 | SLIGHT |
| 6.3 | mech-draw.js:298 | updraft lift base: `dryer-vent` 0.8 T (laun-dryer, five in laun-lair) | 2 cm | dryer vent 10 cm (decor-scale's own: 1.2-3.2 T) | 0.2 | RESIZE to ~3 T where the lift is the dryer's outlet; in laun-lair paint a **floor-register slot between the joists** (the 2-T lift is a slot in a register) |
| 6.4 | mech-draw.js:297 | mister lift: `mister-nozzle` 0.9 T, a spray-bottle trigger head | 2.25 cm | a trigger head 8-10 cm | 0.25 | SWAP to a **brass misting nozzle on a thin feed pipe** (1.5-2 cm: true at the drawn size; real greenhouse misting) |
| 6.5 | mech-draw.js:242 | thermostat lock: a round dial thermostat with a padlock, 1.1 T | 2.75 cm | round wall thermostat 8.5 cm | 0.3 | RESIZE to ~3.3 T (wall-mounted, no collision; the `°` label moves up) |
| 6.6 | mech-draw.js:226 | the damper gate: `damper` drawn at most 1.2 T, centred on an 8-T gate | a 3 cm plate over a 20 cm flue | chimney damper plate 20 x 20 cm | 0.15 | RESIZE: draw the plate across the whole gate (8 T) |
| 6.7 | mech-draw.js:314 | pull-chain switches: `pull-chain` 1.6 T | 4 cm | pull chain 10-20 cm | 0.3 | SLIGHT |
| 6.8 | mech-draw.js:316-322 | generic switch lever (code) | 26 px lever | a light switch toggle ~1 cm / a lever | - | OK (abstract) |
| 6.9 | mech-draw.js:227-230 | closed gates: hatched panel and coloured disc | | (a barrier marker) | - | OK (UI, not an object) |
| 6.10 | render.js:1416 | doors (dark arched gap) 0.7 x 1.75 T | 1.7 x 4.4 cm | a gap under / through a door | 1 | OK |
| 6.11 | mech-draw.js:333, zone-05.js:213 | Duo's push box: a "SUDS" detergent box 2 x 2 T | 5 x 5 cm | detergent box 20 x 25 cm | 0.2 | SWAP to a **cube of Marseille soap** (6.5 cm cube: true at 2 T, heavy, belongs in a laundry) |
| 6.12 | mech-draw.js:361 | Chip's duet music box (stu-globe, att-boxes): 56 x 32 px | 3.5 x 2 cm | music box 10 x 7 x 6 cm | 0.35 | SWAP to a **bare music-box movement** (the comb, drum and crank, 4 x 3 x 2 cm: true) |
| 6.14 | render.js:1383 | floss hooks: a screw-in cup hook 46 px | 2.9 cm | cup hook 2-4 cm (towel hooks 5-8 cm) | 1 | OK |
| 6.15 | render.js:1356, 1351 | save crack 52 px; sound hole 36 px | 1.3 T; 0.9 T | cracks in a baseboard | 1 | OK |
| 6.16 | render.js:405-471 | breakable / soft terrain: cereal, plaster, crumbling floor, soil, sand, syrup | swatches and code edges | | | OK |
| 6.17 | render.js:800 | water | | | | OK |
| 6.18 | render.js:1452 | the cage pickup (bamboo cage, h + 12) | ~2 T | | | OK |
| 6.19 | render.js drawHideSpot | hiding spots (req29) | | | | OK |
| 6.20 | mech-draw.js:263 | ant-grain projectile, stink cloud | 9 x 6 mm grain | rice grain 7 x 2 mm | 1.3 | OK (changes with 3.8) |

## 7. Background paintings and painted texture

### 7a. Far paintings (assets/bg, each covering a 32 x 18 T screen = 80 x 45 cm)

| # | Painting | What it shows | Verdict |
|---|---|---|---|
| 7.1 | z00-tank far-a/b | plants and a cork log at cricket scale | OK |
| 7.2 | z01-bedroom far-a (and -asleep, -clear) | under the bed: the tank on a chest of drawers, small in the distance | OK (and it shows the dresser-under-tank 5.21 should become) |
| 7.3 | z01-bedroom far-b | curtains, star lights, a kite and rocket toy | OK |
| 7.4 | z01-bedroom far-c (the rug) | a person's-eye view of the whole room: shoe bench, toy chest, rug, toy car; the toy blocks only ~3 T | SLIGHT (reads as distance) |
| 7.5 | z02-bathroom far-a/b | the tub and sink from low, the shower | OK |
| 7.6 | z03-kitchen far-a/b | a whole cabinet run, a fridge about half a screen tall (~40 cm) next to the playable 120 cm fridge | SLIGHT (far) |
| 7.7 | z04-pantry far-a/b | jars, sacks and onions at cricket scale | OK |
| 7.8 | z05-laundry far-a/b | the washer's drum filling the screen; socks on a line | OK |
| 7.9 | z06-living far-a/b | a full armchair, fireplace, piano and floor lamp, each a third to half a screen (30-40 cm), the same 1/4 scale as the playable furniture | SLIGHT now; once 5.76-5.90 are fixed they read as the far wall |
| 7.10 | z07-study far-a/b | banker's lamp, bookshelves, globe, curtains | OK |
| 7.11 | z08-sunroom far-a/b | pots and plants at cricket scale | OK |
| 7.12 | z09-basement far-a/b | the furnace and brick chimney about half a screen tall | SLIGHT (far) |
| 7.13 | z10-attic far-a/b | trunks painted huge, a dress form, a lantern | SLIGHT: it clashes with the 15 cm playable "trunks", and the clash goes with 5.109 |
| 7.14 | chimney far-a (tiled vertically) | bricks about 1/25 of the screen tall: ~0.7 T = 1.8 cm courses | RESIZE: a brick course is 7.5 cm (3 T); draw the tile ~4x larger |
| 7.16 | the near layer (render.js) | blurred, tinted prop silhouettes 3-5x, close to the camera | OK (out of focus near the lens) |

### 7b. The code painter (src/objpaint.js) and its details

| # | Where | What | Drawn | Real | Ratio | Verdict |
|---|---|---|---|---|---|---|
| 7.17 | objpaint.js:328 `brick` | brick courses 20 px, bricks 46 px | 1.25 x 2.9 cm | 6.5 x 21.5 cm (7.5 x 22.5 with mortar) | 0.15-0.2 | RESIZE: default `course` ~120 px (3 T), `brick` ~360 px (9 T). Render only; every brick wall (chimney, hearth, sunroom, basement, lair, attic) at once |
| 7.18 | objpaint.js:345 `paper` books: 'row' | spine widths 14-36 px | 0.9-2.25 cm | hardback spines 2-5 cm | 0.5 | SLIGHT |
| 7.19 | objpaint.js `paper` books: 'stack' | each book 12-30 px thick | 0.75-1.9 cm | 1-4 cm | 1 | OK |
| 7.20 | objpaint.js:208 `wood` planks | horizontal boards 0.5-0.9 T | 1.25-2.25 cm | boards 7-15 cm on furniture sides | 0.2 | SLIGHT (a painter default; widen with the furniture fixes) |
| 7.21 | objpaint.js:199 `porcelain` seams | tile seams every `seams` T (2 in the bathroom) | 5 cm tiles | wall tiles 10-15 cm | 0.4 | SLIGHT |
| 7.22 | objpaint.js knobs / drawers | drawer knobs r 5.5-10 px | 0.3-0.6 cm radius | 1.5-2 cm knobs | 0.3 | SLIGHT |

## Top 10 worst offenders

1. **The stairs** (5.30): 5 cm treads and risers, a whole flight rising 70 cm. Needs a reshape.
2. **Gargy's sofa** (5.76) at 1/4 scale (5 cm seat, 22 cm back, 10 cm arms): swap to the dog's sofa, or reshape.
3. **Duchess's tank floating over a 45 cm dresser** (5.21): the tank's floor is the ceiling of a room whose dresser stands under one end of it.
4. **Barty's head** (1.12): 62 cm, ~7x a bearded dragon's; claw ~8x.
5. **The armchair** (5.79): seat 12 cm, back 23 cm.
6. **Aphid, weevil, booklouse and dust mites** (3.16, 3.8, 3.13, 3.3): 8-25x life size, as big as the cricket.
7. **The Hall** (5.24-5.28): half-height door, picture frames at 25 and 52 cm, a 15 cm attic hatch, next to a true-scale dehumidifier.
8. **Peridot's lamp shades** (1.31) at 3.75 cm, and the Laundry's water heater (5.66) at 13 x 23 cm.
9. **Gargy's TV remote** (1.25) at 3.4 cm; the dropped coaster (5.77) as a 2.5 cm cube.
10. **Bricks at 1/6 scale** everywhere (7.17, 7.14), and the Living Room piano / lamp / mantel / coffee table at a third of their height (5.87-5.90, 5.83).

## Proposed fix areas (one issue each)

Each line: rooms, approach, whether level geometry changes, recorded solutions in design/solutions/ it touches, rough art count.

1. **Fight props at house scale.** Rooms: kit-sink, pan-lair, laun-lair, liv-lair, sun-lair, bath-lair, att-lair. Big Tok's
   cinnamon stick and garlic clove (with two jaw frames), Lashes' smaller grape and jam portion cup, Peridot's bare-bulb
   lampholders, Gargy's remote as `remote-side` on the floor, Kite's bigger leaf, Chikchak's 2-2.5 T taps, Nana's stones at
   real size. Render only; hit boxes unchanged. Geometry: no. Solutions: zone-02/03/04/05/06/08/10-boss should replay
   identically (run them). Art: ~6 new (cinnamon stick, garlic clove, 2 chew frames, jam cup, lampholder).
2. **Mechanic art at real size.** All zones. Thermostat lock 3.3 T, damper plate across its gate, updraft outlets 3 T / a
   joist-floor register, a brass misting nozzle, Duo's Marseille soap cube, a bare music-box movement, front-view piano
   keys; the brick painter at true courses and the chimney painting tiled 4x larger. Render only. Geometry: no. Solutions:
   none change (replay all as a check). Art: ~5 (nozzle, soap cube, movement, key faces, register) plus a chimney re-tile.
3. **Bugs at true size.** Zones 1, 2, 4, 5, 6, 7, 8, 10. Ants and soldier ants to carpenter-ant size (hit boxes too), the
   weevil to a 1 cm nut weevil rolling lentils, aphids to a caterpillar, dust mites to fungus gnats, booklice to a speck
   crowd, darkling beetles renamed superworm beetles, earwig / stink bug / clothes moth drawn smaller, fruit flies repainted
   smaller. Geometry: no; hit boxes yes for ants and the weevil. Solutions: zone-01-path, zone-04-path, zone-04-boss,
   zone-10-path, entities-6-walkers, entities-7-fliers, fixer-* that cross ant rooms, full-run (re-record where they
   diverge). Art: ~5 (weevil, lentil, caterpillar, gnat cloud, booklice crowd; ant and moth resizes reuse their art).
4. **The cast at true size.** Beep (and the decor smoke alarms, decor-scale fix), Soot and Velvet bigger; Rolo, Page,
   Glim, Dot, Sgt. Crumb smaller; Weft as a giant house spider; crickets' species scales (Katy ~1.7, Stripe and Frost
   ~0.8, Mote ~0.55); the battery as a 9 V. Per-NPC `size` in the room data and the Carrier. Geometry: no. Solutions: none
   (render; talk zones unchanged). Art: ~2 (Weft, battery). **Owner's call inside it:** the Carrier's outside vs inside
   (4.23) changes the story text.
5. **Geckos and the dragon at true size (owner's call).** Chikchak to ~12.5 cm (sim reach), Nana to ~36 cm with a new
   sweep pattern, Barty's head, eye and claw to a 50 cm dragon with his vivarium shrunk to match. Geometry: the Dragon's Lair
   (yes), att-lair maybe. Solutions: zone-02-boss, zone-10-boss, zone-lair-boss, zone-lair-path, full-run. Art: Barty's
   head/eye/claw re-cut at the new scale (~3 edits); Nana's frame re-posed (~1-2).
6. **The Living Room furniture.** liv-lair (dog's sofa swap, toffee), liv-rug (dog-bowl stand), liv-piano (toy piano and
   stool, key faces), liv-lamp (table lamp on a stool), liv-hearth (fireguard rail), liv-armchair (footstool to yarn ball;
   **the armchair reshape**). Geometry: only the armchair (and the sofa if the owner prefers the real-sofa reshape).
   Solutions: zone-06-path, link-stairs-glide, link-stairs-pelmet, full-run; zone-06-boss if the sofa is reshaped. Art:
   look-paint changes plus ~3 paintings (dog's sofa, toy piano, table lamp) or the sofa/armchair as painted fabric.
7. **The Bedroom and the Tank.** bed-dresser + bed-lair (**dresser under the tank: reshape**), bed-desk (schoolbag, drawer
   tower, open drawers), bed-closet (paperback stacks), bed-bedtop (soft toys, folded pyjamas), bed-underbed (toy truck,
   storage-box lid), tank-decor/tank-lid (**the opening's tank height: reshape**). Geometry: yes for the dresser and the
   tank. Solutions: zone-00-path, zone-01-path, zone-01-boss (only if the lair's door moves), sandbox none, full-run. Art:
   ~3 (toy truck, soft-toy pile, drawer tower) plus look paint.
8. **The Hall and the stairwell (big reshape).** hall-top, hall-floor, stair-landing, stair-flight, stair-foot: true door,
   ceiling and hatch heights, a hall bench and shoe shelf in place of the picture ledges, and true-size stair treads with
   their banister, newel and baby gate. Geometry: yes, the largest in the game (the stairwell grows to ~3 screens per
   flight). Solutions: link-hall, link-stairs, link-stairs-glide, link-stairs-pelmet, zone-06-path (the stair foot),
   fixer-stu-duet and full-run; route checks (tools/check-world.mjs, beacon paths). Art: hall bench, newel/banister as
   painted wood; ~1-2 paintings.
9. **Kitchen and Pantry small things.** kit-counter (butter dish, narrow shelf, cooker backguard), kit-window (finial),
   kit-table (pedal bin; **table height reshape**), pan-floor / pan-high / pan-lair (tins for crates, a chickpea for the
   grain bag), pan-door (cupboard door). Geometry: only the table. Solutions: zone-03-path if the table moves; else none.
   Art: ~3 (pedal bin, tins, butter dish) or look paint.
10. **Laundry and Bathroom small things.** laun-stairs (soap-bar steps, a true bottom stair), laun-sink (washing-up bowl,
    fan heater, small tins and bottles), laun-washer (socks to lint, sock ball), bath-cabinet (mirror and holder),
    bath-shelf (washcloth), bath-toilet (**raise the toilet: reshape**). Geometry: only the toilet. Solutions: zone-02-path
    if the toilet moves; fixer-laun-* none. Art: ~3 (fan heater, washing-up bowl, small laundry tins) or look paint.
11. **Study, Sunroom, Basement and Attic furniture.** stu-desk (floor desk), sun-bench (upturned crates), bas-workbench
    (door on cinder blocks), bas-furnace (repaint as its burner cabinet rising out of frame), att-trunks (cigar boxes and
    biscuit tins; luggage strap for the strap-loop hides), sun-canopy (hanging pots). Picture and look-paint swaps only.
    Geometry: no. Solutions: none should change (replay zone-07/08/09/10-path as a check). Art: ~4 (floor desk, crates,
    door-on-blocks, tins).
12. **Items.** The dryer-sheet scrap (pickup and the overhead glide sheet), the cloak wrapper at 2 T, the 9 V battery
    (with 4). Render only. Solutions: none. Art: 2.

Suggested order: 2 and 1 first (render only, quick wins), then 3 and 4, then the furniture areas 9, 10, 11 (mostly
swaps), then 6 and 7, and last 5 and 8 (owner's calls, the biggest).

## Notes for the screenshot pass

Placement items that the code can't settle: the bed-desk climb (5.14: do the planks float?), the pantry door's foot
(5.54), the laun-stairs steps against the stair head (5.63), the Study desk against its hutch (5.92), and the
dresser/tank relationship (5.21) as the player sees it.
