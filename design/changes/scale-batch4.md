# Scale pass #65, batch 4: the plan (#80 the stairs and the Hall, #81 the bosses)

Written 2026-11-29 from the issues, `design/audit/SCALE_PASS.md` (areas 15 and 16, the owner's answers Q0-Q7), the two
audits and their shots (`.gamegen/scale-audit/<room>/`), the batch 2 art log (`.gamegen/scale/art-71-75.md`: the Hall
and stairwell paintings 75.9-75.12, made and not yet wired), the room data and generators (`game/data/rooms/links.js`
from `tools/make-zone-d.mjs`, `zone-05.js`, `tools/make-zone-09.py`, `zone-10.js`, `lair.js`), `game/data/look/look-d.js`,
`design/ENGINE_NOTES.md`, the fights (`game/src/bosses/*.js`, `game/src/geckos.js`), `design/GAME_DESIGN.md` ("The ten
gecko encounters", "The Dragon's Lair", the movement table) and the recorded solutions. Nothing in the game was changed.
1 tile (T) = 2.5 cm. Coordinates are room tiles `(x, y)`, columns and rows from the room's top left, as in
`node tools/check-look.mjs --grid <room>`. Built on top of batch 3 (#76-#79 and the fireplace, all wired).

Revised 2026-11-29 after one design review round (`.gamegen/progress/review-batch4-plan.md`; the round and the action on
each finding are in `design/REVIEW_LOG.md`, "Scale pass batch 4 (#80, #81) design review"). Lines changed by it are
marked [review].

The north star, from the owner: "We want to feel like we're a cricket in a house. The house is scary because we're
tiny. Things are huge. But, it's a game, and has to work as a game, with creative license." And: "Memorable, stable,
good game scenes beats strict too, but, we want both where we can."

**Which recorded runs cross which room** (found by replaying every solution headless and listing the rooms it enters, a
read-only script; `full-run` is browser-only, so its chapters were read in `tools/solutions/full-run.mjs`):

| Room changed here | Solutions that pass through it |
|---|---|
| hall-top, hall-floor | link-hall; full-run "to-bathroom" |
| stair-landing | link-stairs, link-stairs-glide (starts on the picture ledge); full-run "to-kitchen", "to-study", "study-to-sunroom" (falls past it from the Study door) |
| stair-flight | link-stairs, link-stairs-pelmet (starts on a step at (50,21)), zone-06-path-glider (starts on a step at (53,23)); full-run "to-kitchen", "to-study", "study-to-sunroom" |
| stair-foot | link-stairs, zone-06-path-band (starts at (60,33) on the floor and walks right); full-run "to-kitchen", "kitchen-to-living", "living", "to-study" |
| bas-stairs | zone-09-path (starts there); full-run "basement" (plays its own walk) |
| laun-stairs | zone-05-path; full-run "pantry-to-laundry", "laundry-to-kitchen" |
| bath-lair (Chikchak) | zone-02-boss; full-run "bathroom" |
| att-lair (Nana) | zone-10-boss; full-run "attic" |
| dragon-lair (Barty) | zone-lair-boss, zone-lair-path |

SCALE_PASS listed zone-05-path, zone-06-path-band and link-stairs-glide for re-record: with this plan they are replays
(laun-stairs is pictures only; the stair-foot floor and the landing's picture ledge don't move). fixer-stu-duet crosses
none of these rooms.

## Summary

| Part | Level change | What the player sees | Re-record | Art (new) |
|---|---|---|---|---|
| **1A** the Hall (#80) | hall-top, hall-floor | the bedroom door runs out of frame and stands ajar at its handle (where you arrive, 95 cm up); a real dehumidifier standing against it with its loud crawl underneath; the coat stand behind it, coats over its top; a slatted shoe bench with shoes for steps instead of knee-high picture ledges; a 65-cm loft hatch | link-hall | ~8 |
| **1B** the main stairs (#80) | stair-landing, stair-flight, stair-foot | 9 carpeted steps 20 cm high in two flights with a half-landing, each riser climbed by something left on it (shoes, books, toys, a plant pot, a spindle's turnings, a coat hanger on the rail); a 60-cm stair gate | link-stairs, link-stairs-pelmet, zone-06-path-glider | ~11 + a stair painter |
| **1C** laundry and basement stairs (#80) | bas-stairs only | the cellar stairs: 6 open wooden treads 20 cm apart, two landings, things stored on the steps; the laundry stairs (already two real-height steps) get their pictures: a stair landing, products of rising heights, the hatch's knotted rope | zone-09-path | ~6 + a tread painter |
| **2** the bosses (#81) | att-lair (Nana's rafters and her body's ledges) | Chikchak 12.5 cm (was 19); Barty a whole 50-cm dragon lying on his hoard (was a 62-cm head); Nana 37.5 cm (was 69), fixed on the chimney breast's flank, climbable, the bell won by a leap off her head | zone-02-boss, zone-10-boss | ~6 |
| full-run | - | - | full-run, once, last | - |

About **31 new pictures and two code painters**, a few of them large (the coat stand, the shoe bench, the under-stair
panelling, the whole dragon). Six rooms' grids change for #80 (hall-top, hall-floor, stair-landing, stair-flight,
stair-foot, bas-stairs) and one for #81 (att-lair). **No save crack moves**, and no secret id changes (the Hall's
song-seed keeps the id `hall-songseed-closet`).

Build in six hand-off parts (section 20): **A** the Hall, **B** the main stairs, **C** laundry and basement stairs, then
**D** Chikchak, **E** Barty, **F** Nana (after its design review round); full-run once, last. Per the memory rule
(one issue per fix), A-C could be filed as separate issues under #80 and D-F under #81.

---

# Part 1 (#80): the stairs and the Hall

## 1. The rule for every staircase

- **Size.** A riser is **8 T (20 cm)** and a tread **8-10 T (20-25 cm)** deep: a steep, old house's stair, near the issue's
  "7 up, 10 deep". Each flight keeps today's total height, so the main stair (72 rows, landing to hall floor) is **9
  risers** (was 35 slats 2 rows apart) and the cellar stair (48 rows) is **6** (was 42 one-row slats). 8, not 7: 72 rows
  divide by 8 and 6, not by 7, and the dog-leg has to fit 64 columns with 8+ tiles of air at the pelmet gap (2b). If
  the mock finds 9 climbs tiring on the main path, the fallback is 12 risers of 6 T (15 cm), each climbed in 3 hops.
- **A riser is a wall.** From the tread below it is 8 rows up: no cricket jumps that (Jump 2 rises 2.5; Hump's leap 5).
  So **every riser has a way up that a Jump-2 cricket can use**: three ledges at +2, +4 and +6 rows on the lower tread,
  then a 2-row hop onto the tread above. The ledges are one-way rows (`=`), so walking along a tread and going down are
  never blocked, and each is **a real thing left on that step**, different on every step (shoes, books, toys, a plant
  pot, a banister spindle's turned collars), plus one riser climbed with the Floss on three coat hangers hooked up
  the rail and one with the Booties (a wall-jump between a riser and a dressing gown hung over the flight above). A Rubber Band super-jump (rise 8) clears a riser in one go: a reward for owners, never needed.
- **Going down** is a drop from each tread (no fall damage), as now.
- **Two risers are drawn, not solid**, because the plane can't hold them:
  1. **The bottom riser** of the main stair (stair-foot): the Kitchen-Living Room route runs along the hall floor at the
     stair's foot; a solid 20-cm bottom step would cut the hub in two. The hall floor runs *in front of* the bottom
     step (the same depth cheat as #78's armchair legs), and the shoes kicked off at the foot are the way up.
  2. **The far flight's last riser** (stair-flight, at the half-landing): a dog-leg's two flights sit side by side in
     depth; in one plane the near flight runs *under* the far one, so on the half-landing you pass in front of the far
     flight's last riser to reach the near flight. Today's stairs do the same thing with a one-row gap.
- **The cellar stair is open-tread** (planks on stringers, no risers: what cellar stairs really are), so it needs no
  cheat: you walk off a landing under the flight above.
- **Floating ledges stay fine (Q1)**: the landing's bookcase ledges and a few picture frames remain as they are.

## 2. The main stairs (stairwell zone, cells x 16-17, y 3-8)

Global rows (cell y x 18): the landing floor is at global 88 (stair-landing row 34), the hall floor at global 160
(stair-foot row 34). stair-flight row r = global 90 + r; stair-foot row r = global 126 + r.

| Tread | Room, row | Columns | Global row | Height above the hall floor |
|---|---|---|---|---|
| the landing (top step) | stair-landing 34 | 0-27 | 88 | 180 cm |
| A1 | stair-flight 6 | 28-36 | 96 | 160 cm |
| A2 | stair-flight 14 | 36-43 | 104 | 140 cm |
| half-landing | stair-flight 22 | 44-51 | 112 | 120 cm |
| B1 | stair-flight 30 | 36-44 | 120 | 100 cm |
| B2 | stair-foot 2 | 28-35 (its riser col 36) | 128 | 80 cm |
| B3 | stair-foot 10 | 20-27 | 136 | 60 cm |
| B4 | stair-foot 18 | 12-19 | 144 | 40 cm |
| B5 | stair-foot 26 | 4-11 | 152 | 20 cm |
| the hall floor | stair-foot 34 | - | 160 | 0 |

Flight A (the **far** flight, behind) goes right and down from the landing; the half-landing turns it; flight B (the
**near** flight, in front, with the balustrade on our side) comes back left and down to the hall, under A. The stairs
are carpeted with a red runner held by brass stair rods, as in the batch 2 stairwell painting (75.11).

### 2a. stair-landing (cell 16,3, 2x2 = 64 x 36 T)

**Now:** in from the tub rim (left, rows 30-33); bookcase ledges (one-way) cols 7-14 rows 32-24; floss hooks at (14,20)
and (20,21); the baby gate G (22,25) 1x9 (22 cm); the newel post # (23,24) 2x10 (its top a ledge); banister rungs
cols 25-27 rows 32-26; the picture ledge (25,24) 18 wide, out over the stairwell; the Study door (right, rows 26-29), a
glide away.

**After:**

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 ###############################################################G
   1 #..............................................................G
   2 #..............................................................G
   3 #..............................................................G
   4 #..............................................................G
   5 #..............................................................G
   6 #..................H...........................................G
   7 #..............................................................G
   8 #.............H................................................G
   9 #..............................................................G
  10 #.....................G........................................G
  11 #.....................G........................................G
  12 #.........====........G...===..................................G
  13 #.....................G........................................G
  14 #.......=====.........G.===....................................G
  15 #.....................G........................................G
  16 #.........====........G...===..................................G
  17 #.....................G........................................G
  18 #.......=====.........G.===....................................G
  19 #.....................G........................................G
  20 #.........====........G...===..................................G
  21 #.....................G........................................G
  22 #.......=====.........G.===....................................G
  23 #.....................G.............k..........................G
  24 #.........====........G..==================....................G
  25 #.....................G........................................G
  26 #........=====........G..===....................................
  27 #.....................G.........................................
  28 #......=====..........G..===....................................
  29 #.....................G.........................................
  30 .........=====........G..===...................................G
  31 ......................G........................................G
  32 .......=====..........G..===...................................G
  33 ...k..................G...k....................................G
  34 ############################...................................G
  35 ############################...................................G
```
`G` the gate, `=` one-way, `H` floss hooks, `k` crumbs.

| Block | Tiles | Is | Real size |
|---|---|---|---|
| the gate | G (22,10) 1x24 | a clear-panel stair gate, seen edge-on across the top step (slick: no clinging) | 60 cm: a pet gate's height; the house has a dog (#78) |
| the newel post | drawn, cols 23-26, from the landing floor up out of frame | the post at the stair head (the gate is fixed to it), its cap above the room | 10 cm square, 115 cm: true |
| bookcase ledges | = cols 7-14, rows 32-12 every 2 rows (rows 32-24 as now, 22-12 added) | the books' edges on the landing's bookcase (Q1) | - |
| floss hooks | H (14,8), (19,6) (were (14,20), (20,21)) | picture-rail hooks, each no more than 4 rows above where you stand to grab it ([review]: the grab reaches 1 tile from the 24-px hitbox, `player.js` 636-646, and a hook sits at its tile's centre, `game.js` 148: from the top ledge (row 12) a Jump-2 cricket reaches a hook at row 8, not 7) | - |
| the stair side | = 3x1 at rows 22-12 every 2 rows, alternating cols 24-26 / 26-28, above the banister rungs and the picture ledge (as now) | the spindles' turned collars and a picture frame: the way back up to the gate's top | - |
| the handrail and spindles | drawn (behind), from the newel's cap down over the stairwell | flight A's balustrade | 90 cm rail: true |

**The routes.** Over the gate: up the bookcase to the top ledge (row 12), a hook, a swing and a fling over the gate's top
(row 10), down onto the top step or the picture ledge. Back from the stairs: the banister rungs, the picture ledge, the
collars, the gate's top rail (1 wide), drop onto the landing side. The Study glide from the picture ledge is untouched.

**What stays:** the tub-rim door, the Study door and its glide (link-stairs-glide should replay), the picture ledge and
its crumbs, the floss sign, the fake plant, the book-tent and pin decor. The newel's top is no longer a ledge (the post
runs out of frame); the fling lands on the top step or the picture ledge.

**Gate checks:** `--deny floss` from the landing side: the bookcase's top ledge is 9 columns from the gate (fling-only;
a Jump 5's gap is 6). [review] With the Glider, a Jump 4-5 cricket jumping off the top ledge can glide onto the gate's
top: harmless, the Glider comes from the Laundry, long after the Floss. Keep the hooks out of a super-jump's reach of
the gate's top. The second hook (19,6) is 2 rows above the first's: a Jump-2 swing reaches it, as the two hooks do
today. **Risk:** the swing now happens 5-8 rows under the ceiling; if the mock finds it cramped, lower the gate
to 50 cm (20 T, top row 14) and the hooks with it.

### 2b. stair-flight (cell 16,5, 2x2 = 64 x 36 T)

**Now:** 14 floating 2x1 treads right-down from the landing (flight A), 4 more of flight B coming back left under them;
spindle-top hooks (36,2), (42,3); a shelf under the stairs (36,32) with a spool, a cork, a dropped sock (hide) and 5
crumbs; the right wall G (the spindles) with the pelmet gap at rows 22-25.

**After:**

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 ############################===................................G
   1 #..........................#...................................G
   2 #..........................#.===....H..........................G
   3 #..........................#..............H....................G
   4 #..........................#===................................G
   5 #..........................#...................................G
   6 #...........................#########..........................G
   7 #...................................#..........................G
   8 #...................................#===.......................G
   9 #...................................#..........................G
  10 #...................................#.===......................G
  11 #...................................#..........................G
  12 #...................................#===.......................G
  13 #...................................#..........................G
  14 #...................................########...................G
  15 #.......................................#...:..................G
  16 #.......................................#...:===...............G
  17 #.......................................#...:..................G
  18 #.......................................#...:.===..............G
  19 #.......................................#...:..................G
  20 #.......................................#...:===...............G
  21 #.......................................#...:...k..............G
  22 #.......................................#...########............
  23 #.......................................#...#...................
  24 #.......................................#...#...................
  25 #.......................................#...#...................
  26 #.......................................#...#..................G
  27 #.......................................#...#..................G
  28 #...........................................#..................G
  29 #....................................h.k....#..................G
  30 #...................................#########..................G
  31 #...................................#..........................G
  32 #...............................===.#..........................G
  33 #...................................#..........................G
  34 #................................===#..........................G
  35 #...................................#..........................G
```
`#` the stair (treads and risers: carpet, clingable), `:` the far flight's last riser (drawn only), `=` the things on
the steps, `H` hooks (coat hangers on the handrail), `h` the sock (hide), `k` crumbs.

| Block | Tiles | Is |
|---|---|---|
| top riser | # (27,0) 1x6 | the landing's front edge (row 0 cols 1-27: the landing's underside, as now; cols 28-29 opened) |
| A1, A2 | # row 6 cols 28-36; riser col 36 rows 7-13; # row 14 cols 36-43 | the far flight's treads and riser |
| A's last riser | col 44 rows 15-21, **open, drawn** | you pass in front of it on the half-landing (1) |
| half-landing | # (44,22) 8x1 | the turn; its right end is 12 tiles from the pelmet gap |
| B's top riser, B1 | # col 44 rows 23-29; # row 30 cols 36-44; riser col 36 rows 31-35 (on into stair-foot) | the near flight |
| A1 -> landing | = (28,4), (29,2), (28,0) | a pair of slippers and a hairbrush left on the top step |
| A2 -> A1 | = (37,12), (38,10), (37,8) | a stack of three hardbacks waiting to go up |
| half-landing -> A2 | = (45,20), (46,18), (45,16) | a plant pot in the half-landing's corner (reuse #78's `glazed-pot`, small) with a paperback under it |
| B1 -> half-landing | # (40,15) 1x13: a **wall-jump** channel (cols 41-43) between it and B's riser (col 44, carpet) | [review] a dressing gown hung over A2's edge, its hem at row 27 (you walk under it on B1); the Booties climb, not a ledge stack |
| B2 -> B1 | = (32,32), (33,34) here and (33,0) in stair-foot | a toy train and its tunnel |

The shelf under the stairs goes (B1 is where it was): the dropped sock (hide, flipped) moves to (37,29) on B1, the
crumbs (5) to (39,29), the spool and cork decor onto B1; the k marks to (48,21) and (39,29). The hooks (36,2) and (42,3)
stay (optional swings, now coat hangers hooked on A's handrail).

**The glide to the pelmet** (Glider; the Living Room's second way in): from the half-landing's right end (51,21), glide
right: 12 tiles of air, 3 rows of drop, into the gap at rows 22-25. Nothing stands within 12 tiles of the gap between
rows 14 and 34 (a Jump 5 from the half-landing's end falls ~5 rows below the gap by the wall; a super-jump's 4 across
is far short), so `--deny glider` must still shut the pelmet. full-run's "study-to-sunroom" falls down the stairwell's
right side from the Study door and steers into the gap: cols 52-62 stay empty for it.

### 2c. stair-foot (cell 16,7, 2x2 = 64 x 36 T)

**Now:** 17 floating 2x1 treads of flight B down-left to (12,32); the floor with the save crack (30,33), the Kitchen door
(left, rows 30-33) and the Living Room door (right, rows 30-33; the glazed pot behind it is the Band wall); two
silverfish; a sock-cuff hide (58,33).

**After:**

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 #................................===#..........................G
   1 #...................................#..........................G
   2 #..........................H########...........................G
   3 #...........................#..................................G
   4 #.........................H.#..................................G
   5 #...........................#..................................G
   6 #.......................H...#..................................G
   7 #...........................#..................................G
   8 #...........................#..................................G
   9 #.....................k.....#..................................G
  10 #...................########...................................G
  11 #...................#..........................................G
  12 #................==.#..........................................G
  13 #...................#..........................................G
  14 #................==.#..........................................G
  15 #...................#..........................................G
  16 #................==.#..........................................G
  17 #...................#..........................................G
  18 #...........########...........................................G
  19 #...........#..................................................G
  20 #.......===.#..................................................G
  21 #...........#..................................................G
  22 #........===#..................................................G
  23 #...........#..................................................G
  24 #.......===.#..................................................G
  25 #...........#..................................................G
  26 #...########...................................................G
  27 #...:..........................................................G
  28 #===:..........................................................G
  29 #...:..........................................................G
  30 .===:...........................................................
  31 ....:...........................................................
  32 .===:...........................................................
  33 ....:k....................?...S...................k.......h.....
  34 ################################################################
  35 ################################################################
```
`:` the bottom riser (drawn only: the hall floor runs in front of it), `H` a coat hanger hooked on the handrail (Floss),
`S` save crack, `h` hide, `?` sign, `k` crumbs.

| Riser | Way up (one-way rows, 2 apart) | Is |
|---|---|---|
| floor -> B5 | (1,32), (1,30), (1,28), cols 1-3 | shoes kicked off at the foot of the stairs: a slipper, a trainer on its side, an ankle boot (shared with the Hall) |
| B5 -> B4 | (8,24), (9,22), (8,20) | a pile of folded towels to take up |
| B4 -> B3 | (17,16), (17,14), (17,12), 2 wide | a banister spindle's turned collars (the spindle drawn in front, on the near side) |
| B3 -> B2 | H (24,6), (26,4), (27,2) | [review] three coat hangers hooked up the rising handrail: a Floss chain. One hanger at (24,5) could not do it: check-world models a fling as rise 2 from the hook's row + 2 (`check-world.mjs` 241, 306-307), so it landed 3 rows short of B2. Each hanger is 2 rows above the last, within the 1-tile grab of a cricket flung from the one below, and the last fling (rise 2 from row 4) lands on B2. The margins are 0.9 of the 1-tile grab: prove it headless (and in check-world) before the art; the fallback is a book stack |
| B2 -> B1 | (33,0) here, (33,34) and (32,32) in stair-flight | the toy train (2b) |

Under the stairs (cols 13-62, the space below B2-B4) is the stair's closed side, drawn behind: panelling with an
under-stair cupboard door. The floor, its crack, both doors, the silverfish ranges ([12, 26] now runs under B4 and B5),
the hide, the sign, the pillow, the marbles and the cork stay. The k at (30,13) moves onto B3 (22,9).

**Climbing the whole stair** (Kitchen side to the landing, on the main path to the Study): about as many jumps as
today's 35 two-row steps, but each step its own small puzzle, and **three kinds of climb** ([review]: 7 of 9 were the same
zig-zag): six ledge stacks of different things (shoes, towels, spindle collars, the toy train, the plant pot, books,
slippers), one **Floss chain** (the hangers, B3 -> B2) and one **Booties wall-jump** (the dressing gown, B1 -> the
half-landing). A Band super-jump also clears any riser, but its rise is exactly 8.00 against an 8-row riser: zero margin,
so nothing relies on it (see 8). Going down is 9 drops.

**The bottom step** ([review]): it is drawn, not solid (1), so its art must sell it: the bottom step and its newel post
painted on the under-stair panelling picture, slightly hazed, the shoes kicked off in front of it on the floor.

### 2d. The stair painter and the far painting

- A code painter `stair` (look-d) for `#` stair tiles: a wooden nosing, the red runner over tread and riser, a brass rod
  at each riser's foot (render only, like `brick`).
- Flight A is drawn darker and hazed (the far flight); B in full colour with its spindles in front.
- The zone's `bg` becomes `'stairwell'` (it borrows the Study's): stair-landing `{ v: 'b' }` (the landing painting),
  stair-flight and stair-foot `{ v: 'b' }` too ([review]: far-a paints a whole staircase up its length, which doubles the
  real one; use far-b, the landing's window and banister, cropped for each room, or a far-a crop to its spindles only).
- [review] A back-layer picture for the void under the landing (stair-flight cols 1-35, rows 7-35): the landing's
  underside, the stairwell wall with a picture or a window, so the space reads as the hall below the landing, not empty
  air.

## 3. The basement stairs (bas-stairs, cell 8,11, 2x3 = 64 x 54 T, dark)

**Now:** three flights of 3-wide slats rising one row each (2.5 cm) from the stair head (1,4) to the floor (row 52), two
landings (53,16) and (1,35), in front of a painted real staircase. The way back up is the only way out before the
Feather.

**After: an open-tread cellar stair**, 6 risers of 8 rows (three plank treads and two landings between the stair head
and the floor), planks on stringers, with things stored on the steps:

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 ############==....##############################################
   1 #..............................................................#
   2 #..............===.............................................#
   3 #.............P................................................#
   4 #######################........................................#
   5 #######################........................................#
   6 #......................===.....................................#
   7 #..............................................................#
   8 #.......................===....................................#
   9 #..............................................................#
  10 #......................===.....................................#
  11 #..............................................................#
  12 #......................##########..............................#
  13 #..............................................................#
  14 #................................===...........................#
  15 #..............................................................#
  16 #.................................===..........................#
  17 #..............................................................#
  18 #................................===...........................#
  19 #...........................................................k..#
  20 #................................###############################
  21 #................................###############################
  22 #.............................===..............................#
  23 #..............................................................#
  24 #............................===...............................#
  25 #..............................................................#
  26 #.............................===..............................#
  27 #..............................................................#
  28 #....................############..............................#
  29 #..............................................................#
  30 #................===...........................................#
  31 #..............................................................#
  32 #...............===............................................#
  33 #..............................................................#
  34 #................===...........................................#
  35 #..k...........................................................#
  36 #####################..........................................#
  37 #####################..........................................#
  38 #....................===.......................................#
  39 #..............................................................#
  40 #.....................===......................................#
  41 #..............................................................#
  42 #....................===.......................................#
  43 #..............................................................#
  44 #....................############..............................#
  45 #..............................................................#
  46 #................................===...........................#
  47 #..............................................................#
  48 #.................................===...........................
  49 #...............................................................
  50 #................................===............................
  51 #.....S.........................................................
  52 ################################################################
  53 ################################################################
```

| Block | Tiles | Is |
|---|---|---|
| stair head | # (1,4) 22x2 (as now) and the two treads up to the laundry hole (as now) | the top of the stair |
| T1 | # (23,12) 10x1 | a plank tread |
| landing 1 | # (33,20) 30x2 | the turn (was (53,16) 10x2) |
| T2 | # (21,28) 12x1 | |
| landing 2 | # (1,36) 20x2 | (was (1,35) 10x2) |
| T3 | # (21,44) 12x1 | |
| the ways up | = three 3x1 rows 2 apart beside each tread's end: paint tins (floor -> T3), jars of preserves (T3 -> landing 2), a crate of empty bottles (landing 2 -> T2), a box of light bulbs and a coil of rope (T2 -> landing 1), more tins (landing 1 -> T1), a broom's head and a jar (T1 -> head) | stored on cellar steps (reuse #74's paint tins and lids, the pantry jars) |

Open treads make the switchbacks honest: from landing 1 you walk off its left end under T1 onto T2, and so on. The
stringers (three diagonal boards) are one back-layer picture, flipped. The exit (right, rows 48-51), the save crack
(6,51), the signs and the decor stay; the k marks move onto the new landings ([review]: (3,34) to (3,35), (60,15) to (60,19)); the four cellar spiders are re-placed one over
each climb, as now (their `drop` lengths re-measured).

`--deny glow` and the Thimble rubble at the top are untouched. check-world: the way back up (floor to the laundry hole)
with zone 9's minItems, Jump 2.

## 4. The laundry stairs (laun-stairs, cell 5,9, 2x1 = 64 x 18 T): pictures only

The room is already two real-height steps: the Kitchen floor (above the room) down to the stair head (row 7), and the
stair head down to the floor (row 16), each about 9 rows (22 cm). The nonsense is in the pictures: the stair head reads
as a 32 x 9 slab, the "crates" are 5 cm boxes, the "ladder" has rungs 5 cm apart. **No grid change**:

```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 ##################==......#####################################G
   1 #..............................................................G
   2 #.................==...........................................G
   3 #..............................................................G
   4 #.................==...........................................G
   5 #..............................................................G
   6 #.................==............................................
   7 #....................################################...........
   8 #..................##################################...........
   9 #..................##################################...........
  10 ###..............####################################..........G
  11 ###..............####################################..........G
  12 ###............######################################..........G
  13 ###............######################################..........G
  14 ###..........########################################..........G
  15 ###..........########################################..........G
  16 ###....##############################################..........#
  17 ###....##############################################..........#
```

| Block | Becomes |
|---|---|
| the stair head (21,7) 32x11 | the cellar stair's bottom landing: a wooden tread face with its nosing, the flight up to the Kitchen drawn behind it rising out of the top through the hatch (cut away) |
| (13,14) 2x4, (15,12) 2x6, (17,10) 2x8, (19,8) 2x10 | laundry things lined up against the landing, rising 5 cm each: a pot of pegs (#77's `peg-pot`), a fabric-softener bottle ([review]: a 15-cm polish tin is wrong), a bleach bottle, a can of spray starch (same boxes: a SWAP) |
| the rungs (18,6/4/2/0) 2x1 | the hatch's knotted pull-rope hanging from the Kitchen's floor hole, a knot every 5 cm |
| the post (1,10) 2x8 | the sink room's waste pipe beside the shaft (paint) |

zone-05-path, zone-05-boss and fixer-laun-* replay unchanged.

## 5. The Hall (hall zone, cells x 8-9, y 3-5)

**Now:** you arrive from the tank (bed-lair, left, rows 10-13) on "the bedroom door frame" (hall-top (0,14) 7x4), 95 cm
up; the door is a 17 x 95 cm block (hall-floor cols 0-6, rows 0-31); the coat-stand pole (cols 10-11) stops in the
air at row 27; the linen shelf (7,30) 9x2 is the low ceiling of a crawl under the door (rows 32-33), the dehumidifier
painted behind both (the issue's left-over from #67); picture-frame ledges at knee height zigzag down; a low shoe rack;
the sleeping vacuum and its dock; a 15-cm attic hatch.

**After:**

hall-top:
```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 ##########################GGGGGGGGGG......GGGGGGGGGG###########G
   1 #######........................................................G
   2 #######........................................................G
   3 #######........................................................G
   4 #######........................................................G
   5 #######........................................................G
   6 #######........................................................G
   7 #######........................................................G
   8 #######........................................................G
   9 #######........................................................G
  10 ...............................................................G
  11 ...............................................................G
  12 ...............................................................G
  13 ...k...........................................................G
  14 #######...##...................................................G
  15 #######...##...................................................G
  16 #######...##...................................................G
  17 #######...##...................................................G
```

hall-floor:
```
     0         1         2         3         4         5         6   
     0123456789012345678901234567890123456789012345678901234567890123
   0 #######...##...................................................#
   1 #######...##...................................................#
   2 #######...##...................................................#
   3 #######...##...................................................#
   4 #######...##...................................................#
   5 #######...##...................................................#
   6 #######...##...................................................#
   7 #######...##...................................................#
   8 #######...##...................................................#
   9 #######...##...................................................#
  10 #######...##...................................................#
  11 #######...##...................................................#
  12 #######...##...................................................#
  13 #######...##...................................................#
  14 #######........................................................#
  15 #######.?......................................................#
  16 #######GGGGGGGGG......................k........................#
  17 #######GGGGGGGGG============================...................#
  18 #######GGGGGGGGG...............................................#
  19 #######GGGGGGGGG.....===.......................................#
  20 #######GGGGGGGGG...............................................#
  21 #######GGGGGGGGG........===....................................#
  22 #######GGGGGGGGG...............................................#
  23 #######GGGGGGGGG.==========================....................#
  24 #######GGGGGGGGG...............................................#
  25 #######GGGGGGGGG.....===.......................................#
  26 #######GGGGGGGGG...............................................#
  27 #######GGGGGGGGG........===....................................#
  28 #######GGGGGGGGG...............................................#
  29 #######GGGGGGGGG.==========================....................#
  30 #######GGGGGGGGG................................................
  31 #######GGGGGGGGG...................==...........................
  32 #######~~~~~~~~~............=======.............................
  33 #######~$~~~~~~~.?....k.......P.................k...............
  34 ################################################################
  35 ################################################################
```
`#` solid (the door's cut wall, the pole: clingable), `G` the dehumidifier (plastic: slick), `=` one-way (the bench's
slats, its shoes, the vacuum's lid and dock), `~` the loud crawl under the dehumidifier, `$` the song-seed, `P` the
zone start, `?` signs, `k` crumbs.

| Block | Tiles | Is | Real size |
|---|---|---|---|
| the door | # cols 0-6, hall-floor rows 0-33 and hall-top rows 0-9 and 14-17 | the cut end wall with the bedroom door, side-on, running up out of frame; the door stands ajar | door 2 m: true |
| the way in | hall-top cols 0-6, rows 10-13 (the exact link) | the gap at the ajar door's latch edge: [review] painted as a full-height lit crack (the bedroom lamp's light down the whole door), with only the part by the handle open to play | - |
| where you arrive | # top at hall-top row 14, cols 0-6 | the door's lever handle and latch plate (a `lever-handle` picture) | 95 cm up: a door handle's height, true |
| the coat stand | # cols 10-11, hall-floor rows 0-13 and hall-top rows 14-17 | the pole, standing *behind* the dehumidifier (its foot hidden by it); coats and a hat hang over its top from out of frame, so the pole's top is in the coats | 180 cm stand: true |
| the shaft | open, cols 7-9, from the dehumidifier's top to hall-top row 14 | between the door and the pole: the Booties climb back up: 20 rows of wall-jumps (today's 34: the bench now does the lower half) | - |
| the dehumidifier | G (7,16) 9x16; crawl rows 32-33 under it | the machine, standing against the door on casters | 22 x 45 cm: as before |
| the loud crawl | `loud` (7,32) w 9 h 2; `loopAt` x 11 | under the machine, a cul-de-sac against the door: the hum and the shaking come from right above you | - |
| the song-seed | secret `hall-songseed-closet` (8,33) | rolled under the dehumidifier, at the crawl's far end (Earplugs) | - |
| the shoe bench | = seat (16,17) 28x1; shelves (17,23) and (17,29) 26x1 | a slatted pine shoe bench beside the machine, its legs drawn behind (walk under it) | seat 42 cm, 70 cm long: true |
| shoes | = slipper (24,27), trainer (21,25) on the lower shelf; slipper (24,21), trainer (21,19) on the upper | the bench's shoes, 5 and 10 cm tall: the steps up | true |
| vacuum and dock | = (28,32) 7x1, (35,31) 2x1 (as now) | the robot vacuum asleep on its dock, now under the bench | as before |
| the loft hatch | G row 0 cols 26-35 and 42-51; the opening cols 36-41 (the exact link) | the hatch's frame and panel, its catch end hanging open where it was pounded from above | 65 cm frame: true |

**The routes:**
- **Down (main path):** in through the door's gap onto the handle; right over the pole's top (through the coats' hems);
  drop onto the dehumidifier's top (or the bench seat); along the seat and off its end to the floor; along the runner
  to the Bathroom door. Or drop straight down the shaft onto the dehumidifier.
- **Back up (Booties):** floor -> the vacuum's lid (2 up) -> the dock's top -> the lower shelf -> slipper -> trainer ->
  the upper shelf -> slipper -> trainer -> the seat (every step 2 rows: Jump 2) -> a 1-row hop onto the dehumidifier's top -> the
  shaft -> the handle. `--deny booties` must still shut hall-top from the hall floor.
- **The song-seed (Earplugs):** into the crawl from the right (col 16); dazed without them.
- The old "Rubber Band from the vacuum's lid to the row-24 frame" (req28 #58: a redundant second way up) becomes a
  super-jump from the lid onto the bench's slats; house.js's link note changes to "going back up needs Booties (the
  shaft above the dehumidifier, reached over the shoe bench)".

**Retired:** the five picture-frame ledges, the low shoe rack (40,32), the folded-towel step (16,32), the linen shelf
and its plaster paint, the `drawer-pull` decor (a knob 20 rows up a door that is now side-on). **Moved:** the dehumidifier
decor to x ~11.4 (drawn as the G block's face, `under`), the wall-jump sign to (8,15) at the shaft's foot, the Earplugs
sign to (17,33), k (24,7) to the seat (38,16), the bottle cap to the floor. **Stays:** the smoke alarm and its decoy
(the first decoy), the pull-chain (now the hatch's ring catch, at ~(38.5, 0.5)), the marble, the hall-top sign, the
dust fx, the vacuum and dock with all their render work (lid dip, bloop, breathing light, charge light), the throw
pillow by the Bathroom door, the zone start `P` (30,33), the beacon (62,33), the Bathroom door (rows 30-33) and the
tank's link (rows 10-13, floor row 14).

**Backgrounds:** the zone's `bg` becomes `'hall'` (it borrows the Bedroom's): hall-floor `{ v: 'a' }` (the runner, the
radiator, door frames, the coat stand's feet), hall-top `{ v: 'b' }` (picture frames, a ceiling light, the attic hatch;
place its painted hatch near cols 36-41, and drop look-d's `bg: { v: 'b', mirror: true }` override). far-a paints its
own coat stand, which doubles the real one ([review]): crop the painting so its coat stand is out of frame (or paint it
out with a nanogen edit, as batch 1 did for far-a-clear).

## 6. Data and tool updates (Part 1)

- `tools/make-zone-d.mjs` (the Hall and the stairwell; re-run it to write `links.js`): the grids above; `A_STEPS` and
  `B_STEPS` go; decor, signs, loud zone, `loopAt`, secrets, hooks, hides, crumbs as listed.
- `tools/make-zone-09.py` (bas-stairs), `game/data/rooms/zone-05.js` (laun-stairs: decor and look only).
- `game/data/look/look-d.js`: the Hall's and stairwell's paint regions (the door, the pole, the treads) rewritten; the
  new `stair` painter; the bench's slats and the shoes drawn by their pictures (`bare` rows for them, as the vacuum's
  lid); look-c (bas-stairs) and look-b (laun-stairs) regions.
- `game/data/house.js`: the room briefs (hall-floor: "picture-frame ledges", "knee-high dehumidifier behind the door,
  the pole and the shelf"; stair-flight: "carpeted steps (2 tiles high each)"; stair-landing: "a baby gate (free-standing
  mesh, G, 9 tiles tall)"), the link notes (hall-top/hall-floor, stair-landing/stair-flight "the baby gate (G, 9 tall)",
  kit-pantrydoor/laun-stairs "a ladder of one-way rungs"); then `node tools/gen-zone-briefs.mjs` (design/zones/links.md,
  z05.md, z09.md).
- `game/data/zones.js` / ZONE_INFO: hall and stairwell `bg` folders.
- `src/beacon.js` paths: run `node tools/beacon-check.mjs`; if the beacon's path tries to go up the stairs through a
  one-way stack or the drawn bottom riser, add `noWay` boxes as laun-sink does.
- `tools/decor-check.mjs`, `tools/sign-check.mjs` (signs moved), `tools/check-look.mjs` (new regions).

## 7. Art (Part 1): ~25 new pictures and two code painters

**The Hall (~8):**
1. `coat-stand-coats` (back layer, ~14 x 30 T: the stand's top with coats, a scarf and a hat hanging over it in hall-top
   rows 0-17, the pole down behind the dehumidifier, its three feet on the runner) **large**
2. `shoe-bench` (back layer, 28 x 18 T: a slatted pine bench, two slatted shoe shelves, four legs; the slat tops on the
   play rows 17, 23 and 29, fitted in PIL as #71's airer) **large-ish**
3. `slipper`, 4. `trainer`, 5. `ankle-boot` (props; also the stair foot's shoe pile)
6. `lever-handle` (prop: a brass lever and latch plate on the door's edge, at hall-top row 13-14)
7. `loft-hatch` (block face over the G strip: a painted frame, the panel's catch end hanging open over cols 36-41, a
   ring catch)
8. `door-edge` (block face, or the `wood` painter: the door's edge and architrave, white paint, running out of frame;
   a crack of the bedroom's lamp light at the gap)
Reused: `dehumidifier-big`, the vacuum, the dock, `pillow-hill`, `smoke-alarm`.

**The main stairs (~9 + painter):**
9. `stair` painter (code): nosing, runner, brass rod.
10. `under-stair-panelling` (back layer, stair-foot cols 13-63, rows 2-34: the near flight's closed side, panelled, with
    a small cupboard door) **large**
11. `far-flight-string` (back layer, stair-flight: flight A's side and the landing's edge, darker)
12. `newel-post` (tall prop, out of frame: landing and half-landing)
13. `spindle` (prop: a turned spindle; the collars land on the one-way rows; repeated along B, flipped)
14. `pet-gate` (a clear-panel gate seen edge-on, 24 T)
15. `book-stack` (or reuse #78's `book-pair`), 16. `toy-blocks`, 17. `toy-train`, 18. `towel-pile`, 19. `coat-hanger`
    (the H's picture, three on the rail), plus the hairbrush (small); [review] `dressing-gown` (block face over the
    wall-jump column, hung over A2's edge) and `landing-underside` (back layer for the void under the landing).
Reused: `glazed-pot` (#78), the shoes (Hall), `sock-cuff`, `spool`, `cork`.

**Cellar and laundry stairs (~5 + painter):**
20. `cellar-tread` painter (code: a worn pine plank).
21. `cellar-stringer` (back layer, one diagonal board, flipped for each flight)
22. `light-bulb-box`, 23. `rope-coil` (cellar steps); 24. `bleach-bottle`, 25. `starch-can`, 26. `knotted-rope`
    (laundry), [review] `softener-bottle` (laundry).
Reused: #74's paint tins and lids, the pantry jars, #77's `peg-pot` and `polish-tin`.

**Backgrounds:** none new: wire `bg/hall/far-a`, `far-b`, `bg/stairwell/far-a`, `far-b` (batch 2, 75.9-75.12).

Batch 3's rates: ~3 takes for each large picture and ~2 for the rest: **about 55 generations**, plus PIL fitting for the
bench, the coat stand and the panelling.

## 8. Proof (Part 1)

Per fix, in a mock before the art is final (memory rule: verify per fix, replay per batch):
1. `node tools/check-world.mjs` for the hall and stairwell zones and zones 5, 6, 7 and 9 (weakest and strongest):
   - the way **up** every stair with Jump 2 (the landing from the stair foot with Booties + Floss; the laundry hole from
     the basement floor with zone 9's minItems);
   - `--deny floss` (the landing gate), `--deny glider` (the pelmet from the stairs; the Study from the landing),
     `--deny booties` (hall-top from the hall floor), `--deny earplugs` (the Hall's song-seed), `--deny band` (the
     stair-foot's pot route, untouched);
   - no traps: the shaft's foot on the dehumidifier, the crawl, the half-landing's void (falls to the hall floor), the
     space under the landing (falls onto B2-B4), the bench's shelves, every aid stack.
   - [review] a headless grab test with Duo (Jump 2, the weakest, who records link-stairs): from where you stand, each
     hook is caught (the landing's two; the stair's three hangers, flung one to the next). check-world's hook model
     (any hook within reach, a fling of rise 2) is more lenient than the sim's 1-tile grab, so it can't prove this.
2. `node tools/check-cracks.mjs` (stair-foot (30,33), bas-stairs (6,51), laun-stairs (11,15) and (46,6): unchanged
   cracks, new ways to them).
3. `node tools/gen-reach.mjs --check` (no physics change), `node tools/escape-test.mjs` on any candidate,
   `node tools/beacon-check.mjs`, `tools/check-look.mjs`, `sign-check.mjs`, `decor-check.mjs`.
4. Re-record (in this order):
   1. **link-hall** (`tools/solutions/zone-d.mjs hall`): down over the pole and the dehumidifier, back up over the
      bench and the shaft.
   2. **link-stairs** (`zone-d.mjs stairs`): the higher swing, down 9 treads.
   3. **link-stairs-pelmet** (`zone-d.mjs pelmet`): start on the half-landing (50,21) (today's start spot is air).
   4. **zone-06-path-glider** (`zones-b.mjs`): its start (53,23) moves onto the half-landing.
   5. **zone-09-path** (`zone-09.mjs`): the cellar stair (down at the start; any climb back).
   6. Replay, expect OK: link-stairs-glide, zone-06-path-band, zone-05-path, zone-05-boss, fixer-laun-duo,
      fixer-laun-shelf, link-chimney and everything else (`node tools/replay-headless.mjs`).
5. **full-run** waits for Part 2 (one re-record for the batch, section 20). Its hand-written chapters to rewrite for
   Part 1:
   - "to-bathroom" (~113-115): the walk from the tank lands on the handle, not the frame; "down the Hall" now lands on
     the dehumidifier or the bench first (the ground check is room-and-floor, so it may hold; check).
   - "to-kitchen" (~143-157): the link-stairs moves (the higher bookcase, hooks at (14,8)/(19,6)), then 9 drops down
     both flights instead of "end of flight A at x 55.2".
   - "to-study" (~391-410): today 17 + 17 hand-placed two-row steps and a super-jump; rewrite as 9 risers each with its
     own climb (shoes, towels, collars, the hanger chain, the train, the gown's wall-jump, pot, books, slippers), then the
     landing's stair side up to the picture ledge as now. [review] Not the Band super-jump per riser: it rises exactly
     8.00 against an 8-row riser (zero margin); use it only if a headless test proves it on every riser first.
   - "study-to-sunroom" (~437-445): the fall down the stairwell's right side and the glide into the gap: keep cols
     52-62 empty; check the "falling past the flight" condition.
   - "basement": zone-09-path's start is played through; check its hand walk.
   - [review] "attic": the walk to zone-10-boss's start: today (88,33); the start stays at the door side, the phase
     checkpoints move inside the arena (~(35,33)), and the run is re-recorded (Part 2).
   - [review] Replay checks: "kitchen-to-living" and "living" cross the stair-foot floor beside the new shoe stack at
     cols 1-3 (one-way rows above the doorway): they should replay; confirm.
6. Screenshots: hall-top (the arrival on the handle, the coats, the hatch); hall-floor overview; the cricket on the
   bench seat beside the dehumidifier (the scale shot); in the crawl; stair-landing (the gate, the swing); stair-flight
   (the half-landing, the turn); stair-foot (the cricket at the foot beside the shoes, the 20-cm step towering: the
   scale shot); each riser's climb once; bas-stairs lit with the bead; laun-stairs.

## 9. Risks (Part 1)

- **The climb up is on the main path** (to the Study, and back to the Bathroom side): 9 risers of small puzzles. If
  play-testing finds it slow, the fallbacks are 6-T risers (3 hops each) or a second, faster way (more coat hangers on
  the rail: a Floss swing chain up flight B).
- **The two drawn risers** (bottom step, far flight's last riser) must read as depth, not as walking through a step:
  draw the bottom step and flight A behind the cricket (A hazed), flight B's spindles in front.
- **The pelmet gate** depends on the half-landing staying 12 tiles from the gap: don't let the plant pot or the blocks
  drift right.
- **The landing's swing near the ceiling** (2a): the 50-cm gate is the fallback.
- **The Hall's pole behind the dehumidifier** is solid above the machine and only drawn beside it; the coats must cover
  its top in hall-top so it never reads as a post ending in mid-air.
- **The bench's slats and the shoes are one-way**: the cricket jumps up through slats (a platformer convention, Q1).
- **far-a paintings** may double the coat stand (hall) or the stair (stairwell): check each in the mock.
- **Shared files:** look-d.js and make-zone-d.mjs are also edited by Part 2's Nana (zone 10 is in the same generator):
  Part F after Part B.

## 10. Owner questions (Part 1)

None needed: Q2 (the stairs) was left to the coordinator, and this follows it. Two calls are noted for the owner's eye
in the summary: **8-T (20 cm) risers, 9 of them**, each climbed by a different thing left on the stair; and the **two
drawn risers** (1).

---

# Part 2 (#81): the bosses

## 11. Every boss, drawn size against real

| Boss | Drawn now | Real | Proposal | Leap off its back? |
|---|---|---|---|---|
| Duchess, leopard gecko | 360 px = 9 T = 22.5 cm | 20-25 cm | **leave** | already has it: while her snout is stuck her back is the bridge to the rock (issue 52); the model for the rest |
| Chikchak, house gecko | 300 px = 7.5 T = 19 cm | 10-13 cm (max 15) | **shrink to 5 T (200 px, 12.5 cm)** | no: a stealth fight (being on her is being seen) |
| Big Tok, tokay | 560 px tall = 35 cm | 30-35 cm | leave | no (he clings to the wall and lunges) |
| Lashes, crested | 320 px = 20 cm | 20-23 cm | leave | no |
| Peridot, day gecko | 320 px = 20 cm | 25-30 cm | leave (SLIGHT, dropped in the pass) | no (she chases) |
| Gargy, gargoyle | 360 px = 22.5 cm | 20-23 cm | leave | a good candidate later (his back while dazed); not now: a finished, tuned fight, just re-skinned in #78 |
| Mossy, leaf-tail | 190 px = 12 cm | 15-18 cm | leave | no (he hides) |
| Kite, flying gecko | 230 px = 14 cm | 15-20 cm | leave | an idea for later (ride him in the chase); not now |
| Ember, cave gecko | 300 px = 19 cm | 15-20 cm | leave | no (the dark) |
| Nana, NC giant gecko | min(1100, 1.5 x view height) ~ 27 T = 69 cm, tied to the camera | 30-36 cm (the biggest gecko alive) | **15 T (600 px, 37.5 cm), fixed on the chimney breast's flank** | **yes: the heart of the new fight** |
| Barty, bearded dragon | head 1000 px = 25 T = 62 cm; eye 13 T; claw 15 T | whole dragon 45-55 cm; head 8-9 cm | **a whole dragon, 20 T (50 cm) long, lying on his hoard** | after the wave only: his back is a perch |

## 12. The leap, in the sim (shared by Nana and Barty)

Duchess's back is the pattern (`duchess.js` `setPlat`): while she's still, the fight writes one-way tiles (`K.ONEWAY`)
into the grid along her back and bumps `gridVersion`; it clears them when she moves. Generalise it as a small helper in
`bosses/base.js`:
- `b.ledges(list)` sets one-way tiles for a list of `{x, y, w}` (only over empty tiles, remembered), `b.ledges(null)`
  clears them. Never write over a solid; never leave a cricket inside a cleared tile (lift it onto the top, as
  Duchess's `after` does with the tipped cup).
- **The lift** (the "leap off"): when the cricket has stood still on a marked ledge for ~10 frames while the boss is
  idle, the boss "shrugs": the cricket's `vy` is set from a spring's launch for power N (the same formula the springs
  use, so gen-reach's spring table gives its rise exactly). A held Down skips it (as on a spring seat).
- **Only while the boss is still.** Ledges that move with an attack are cleared at the attack's tell (the cricket drops,
  unhurt) and set again when the boss settles. Standing on a boss is never a hit.
- **Taught** the issue-52 way: a soft chevron glow along the ledges the first time they appear, a one-line toast in the
  boss's voice the first time you land, the phase's hint card naming it.
- **Rewind and replay safe:** ledges are written from the boss's state each phase start and mode change, as Duchess's
  are (a rewound fight rebuilds them).

## 13. Chikchak (bath-lair): smaller, same fight

**Size:** `LEN` 300 -> 200 (5 T, 12.5 cm: a big house gecko). The cricket (3.5 cm) is still a third of her.

`LEN` is not render-only, so this is a sim change:
- `NOSE = LEN * 0.3` (90 -> 60 px): her snout sits nearer her middle; the dart aims `aim.x - facing * NOSE`.
- The strike box `head` (fixed 52 x 50 px) -> scaled with her (~36 x 34).
- Her eye line (`b.y - 28`) -> `b.y - 19` (her eye is lower on a smaller body).
- `CREEP` (her middle on the shelf: 6.5-24 T, "nose and tail on the planks") -> about 5.5-25 T.
- `drawTop`'s marks are placed for a ~110-px rig (`b.y - 70`, `b.y - 128`, `NOSE + 30`): scale by `LEN / 300`.
- [review] **The rule: every `b.y` offset and every drawn mark scales by `LEN / 300`.** That includes the dart's snout line
  `b.y - 25` (`chikchak.js` 171: where her snout stops at a tile) and the tell's position `b.y - 60` (150), besides the
  eye line, the head box (`b.y - 50`) and the marks. `base.js`'s `focus()` and its shape fallback read `len` already.
- [review] The wider `CREEP` moves her ends nearer the shelf's ends: re-check the safe spots at the shelf's ends and the
  phase-1 approach in the re-recorded run (a smaller strike box, but she now reaches further along the shelf).

**What it does to the fight:** sight (10 T, along a clear line), reach (2 T), the steam timings, the taps, the flood
and the early rescue are unchanged. The smaller strike box makes a dart a little easier to slip; the lower eye line is
blocked a little sooner by the riser. Zone 2's fight is the stealth lesson, so slightly easier is fine. **No leap**: a
sight hunter you stand on has seen you, which breaks the fight's one rule.

**Art:** none (the rig at a new scale). **Re-record:** zone-02-boss (`tools/solutions/zones-a.mjs`); full-run's
"bathroom" plays it.

## 14. Barty (dragon-lair): a whole dragon on his hoard

**Size:** a whole bearded dragon, **20 T (50 cm) nose to tail**, about 4 T tall with his head up, lying on the hoard's
right shoulder: his body along the row-22 tier (cols ~84-92), his head raised just right of the summit ([review]: cols
~80-84, rows 16-21, eye at ~(82, 17.5); at cols 78-82 his head would overlap the summit, cols 70-79, where you stand to
wave), his tail curling down the right side (to col ~95). Two-thirds of a screen, fourteen
times the cricket: still a dragon on a hoard. "Far too big for the screen" goes from the design text (the issue).

**Keep the sim exactly as it is.** Everything that sizes him is drawing: the eye, head and claw pictures, the gaze
beam's origin, the focus box. Keep `E` (the sim's eye point: the hiss's knock-back side, the tell positions) as it is
and add a draw-only eye point at his new head. Then **zone-lair-boss and zone-lair-path replay unchanged**.
- **Phase 1, the gaze:** the gloom, the head-bob (now his whole head and shoulders bob: more readable), his eye's glint
  at the summit, the same beam to the same patch sweeping the hoard. Chirps still give you away.
- **Phase 2, the sweep:** a 2-T foot can't reach 60 tiles. Same box, same timing, new picture: his forefoot **rakes the
  hoard at the summit** (the 1-s tell: the foot lifts, the hoard shifts), and **a slide of coins, buttons and bottle caps
  rolls down across your tier** right to left (the `claw` box at `CLAW_V`, 2.5 T tall: a wave of coins 6 cm high).
  Duck under a jar lid or into a coin tent, as now.
- **Phase 3, the wave:** he lifts his head and stares, beard black; you wave from the summit; he waves back (an
  existing whole-dragon wave pose, `barty.webp`), his beard pales. Face to face with a whole dragon, the moment reads
  better than with a cut-off head.
- **The leap: after the wave only.** Once he's your friend he basks: his back becomes a perch (one-way ledges along it,
  set in `after()`, like Duchess's tipped cup, **and in `start()`'s friend branch** ([review]: re-entering the lair with the
Cloak skips the fight straight to `friend`, so `after()`'s first-run code alone would leave no perch), and standing on his head gives a gentle lift (power 4) back onto the
  summit. A "standing on a dragon" moment, no reward needed. During the fight he is not climbable: landing on him is
  being seen.

**Art and animation:** one whole-dragon picture lying on the hoard, cut into a small rig in PIL (body and tail, head,
near foreleg, beard), so the head-bob, the rake and the wave are code motions; a black-beard version of the head and
beard (a nanogen edit); the pale-beard wave (an edit of `barty.webp`); the coin slide drawn in code from the hoard's coin
and button props. `barty-eye`, `barty-head(-black)` and `barty-claw` retire from the fight (keep them if the Gallery or
the bestiary uses them). About **4 pictures** (one large).

## 15. Nana (att-lair): the grandmother you climb

**Why the fight must change.** At 15 T her tail is ~6 T: it can't sweep the 83-tile attic. And the owner's leap wants a
body that stays put (Q5: "pick the better fight"). Today she is painted on the far wall relative to the view and never
in one place.

**The proposal** (for the design review round the issue asks for; the numbers are a starting point):
- **15 T tall (600 px, the tall rig as now: she clings head-up, the art she already has), the biggest gecko in the
  game**, fixed in the room: clinging to the chimney breast's flank at the attic's left (the warm bricks: a reason for
  a giant gecko to stay put), drawn behind the play, from her tail's coil on the floor to her head 12 rows up.
- **Her body is a climb** (12): one-way ledges on her tail's coil (19,32), right hind foot (23,30), right knee (23,28),
  right fore hand (23,26), left fore hand (13,26), right shoulder (20,24) and head top (16,22), each 2 rows up (Jump 2).
  **Standing on her head, she lifts you** (power 8: rise 8.00) onto a nail in the brick 7 rows up, where the bell hangs
  ([review]: the nail at row 15, not 14, so the lift has a row of margin).
- **The arena is her reach** ([review]): tea chests stacked to the roof at cols 38-41 (G) close it; the way in from the
  approach is the crawl under them (rows 30-33). Both sweeps run from X0 = 12 T to **X1 = 38 T, the chests**, so nothing
  inside the arena is out of her reach. From the crawl (beyond X1) the glass is ~11 T away and the fork ~22 T, out of a
  stone's 9-T hearing: no singing from safety. The rest of the room (cols 42-95) is the approach, specified below.

```
     0         1         2         3         4         5         6         7         8         9     
     012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345
   0 GGGGGGGGGGGG####################################################################################
   1 GGGGGGGGGGGG..........................GGGG.....................................................#
   2 GGGGGGGGGGGG..........................GGGG.....................................................#
   3 GGGGGGGGGGGG..........................GGGG.....................................................#
   4 GGGGGGGGGGGG..........................GGGG.....................................................#
   5 GGGGGGGGGGGG..........................GGGG.....................................................#
   6 GGGGGGGGGGGG..........................GGGG.....................................................#
   7 GGGGGGGGGGGG..........................GGGG.....................................................#
   8 GGGGGGGGGGGG..........................GGGG.....................................................#
   9 GGGGGGGGGGGG..........................GGGG.....................................................#
  10 GGGGGGGGGGGG..........................GGGG.....................................................#
  11 GGGGGGGGGGGG..........................GGGG.....................................................#
  12 GGGGGGGGGGGG..........................GGGG.....................................................#
  13 GGGGGGGGGGGG..........................GGGG.....................................................#
  14 GGGGGGGGGGGG.....b....................GGGG.....................................................#
  15 GGGGGGGGGGGG....====..................GGGG.....................................................#
  16 GGGGGGGGGGGG..........................GGGG.....................................................#
  17 GGGGGGGGGGGG..........................GGGG.....................................................#
  18 GGGGGGGGGGGG..........................GGGG.....................................................#
  19 GGGGGGGGGGGG..........................GGGG.....................................................#
  20 GGGGGGGGGGGG..........................GGGG.....................................................#
  21 GGGGGGGGGGGG..........................GGGG.....................................................#
  22 GGGGGGGGGGGG....nnnn..................GGGG.........................================............#
  23 GGGGGGGGGGGG..........................GGGG.....................................................#
  24 GGGGGGGGGGGG........nnn...............GGGG...........============..............................#
  25 GGGGGGGGGGGG..................g..C....GGGG.....................................................#
  26 GGGGGGGGGGGG.nnn.......nnn..========..GGGG=============...........................========.....#
  27 GGGGGGGGGGGG..........................GGGG.....................................................#
  28 GGGGGGGGGGGG...........nnn=========...GGGG.....................................................#
  29 GGGGGGGGGGGG..........................GGGG.....................................................#
  30 GGGGGGGGGGGG...........nnn....======............................................................
  31 GGGGGGGGGGGG....................................................................................
  32 GGGGGGGGGGGG.......nnnn.........................................................................
  33 GGGGGGGGGGGG..h.F...h......h.....h.c....................................................s.......
  34 ################################################################################################
  35 ################################################################################################
```
`G` the chimney breast (as now) and the tea chests (cols 38-41), `n` ledges on Nana (set by the fight), `=` rafters and
the bell's nail, `F` the tuning fork, `g` the glass, `b` the bell, `h` floor cracks (hides), `c` the phase checkpoint,
`C` Chip's shoebox, `s` the run's start (the door side, as now).

**The whole room** ([review]: cols 48-95 were unspecified): cols 0-11 the chimney breast (as now); cols 12-37 the arena;
cols 38-41 the chests (rows 1-29, crawl under); cols 42-95 the approach: today's rafters right of the chests stay
((42,26) cut from today's (40,26), (53,24), (67,22), (82,26)); today's (14,32), (26,30) and (35,28) go (the arena's
rafters replace them); today's floor cracks at 42, 56, 70 and 84 go (no sweep reaches there); the door (right, rows
30-33), the spool and cork decor stay.

**Which ledge is which, and when it is there** ([review]): the hand, shoulder and head ledges are above the low band
(rows 27-34): standing there is the "other level" for a low sweep. The tail coil, foot and knee are inside the low band:
the coil clears at a low tell (her tail is what lashes; you drop to the floor, unhurt) and the foot and knee stay but
are hit by the lash like the floor (the rule: get above row 27 or into a crack). The shoulder and head clear at a high
tell (she leans out). Poses: a low sweep keeps `idle` (the tail is drawn in code, as now; today `nana.js` sets `strike`
for every sweep), a high sweep uses the new `lean` pose.

- **Phase 1: survive her sweeps and kick the three stones.** Her sweeps stay two-banded, with the house rule (the tail
  tip wiggles at the band it will sweep): **low** (rows 27-34), her tail lashes out along the floor and the low rafters
  (X0 12 T to X1 38 T); **high** ([review]: widened to rows 13-27, so the bell's nail is in it), she leans out from the
  bricks and her head swings across the rafters and up past the nail (the same span). Duck into a
  crack or be on the other level, as now; her body's ledges are "the other level" for a low sweep. Before a high sweep
  her head and shoulder ledges clear (you drop, unhurt). The stones: the **fork** on the floor at her feet (16,33), the
  **glass** on the rafter beside her (30,25), the **bell** on the nail above her head (17,14): the bell is reached only
  by climbing her and riding the lift. The sweep front slows: today it moves 1.25 T a frame (crossing 83 T in ~1 s);
  over 26 T it needs ~0.5 T a frame.
- **Phase 2: sing to each stone** with the right voice, as now (a stone hears 9 T): the bell, high on the nail, is
  sung to from her head or her shoulder: you climb her again. Sweeps go on as today's phase 2 does ([review]
corrected: faster, 1.7 against 1.25 T a frame, and less often, a 340-frame rest against 230; scaled the same way).
- **Phase 3: the chorus**, unchanged: the rings, the beat, "Louder!", her drooping lids (drawn by the rig), the yawn,
  the sleep. The chorus members line the floor in front of her.
- **Chip's shoebox** (drawn in code at a fixed (13.2, 10) T today, "by her chin") moves onto the rafter beside her,
  ~(33, 26) ([review]).
- **Checkpoints** move from (88,33)/(88,33)/(60,33) to (35,33) for all three phases, inside the arena; the recorded
  run's start stays at the door side (88,33) ([review]). **Four** floor cracks, at 14, 20, 27 and 33 (was six).
- **Ledges never outlive the fight** ([review]): written from the boss's state at each phase start and mode change,
  cleared by `setPhase` before rebuilding, cleared on the rescue (she sleeps: none left, or the post-fight perch only if
  wanted), and gone when the room is left (the room's grid is rebuilt from its data on entry; check, and clear them on
  leave if it is not). A rewound fight rebuilds them, as Duchess's.
- **Taught:** the phase-1 card: "Kick each music stone to wake it. The bell's up high: climb Nana. She doesn't mind."
  Her first-landing toast: "Mind the whiskers, dear. Up you go." The ledges glow the first time.
- **Trivialising?** Standing on her keeps you out of a low sweep, which is the same rule as standing on a rafter; you
  still have to come down for the fork and the glass, and a high sweep clears her head and shoulder. Camping on her
  head stops nothing and wins nothing.
- **The camera** frames her and the cricket (`focus` returns her box; today it returns null).

**Art and animation:** the idle at a new scale (the tall rig) and the code tail; **one new pose**, a lean-out with her
head turned and lowered for the high sweep (a nanogen edit of `idle.webp`, `split-gecko.py --frame nana lean/0`, as Big
Tok's poses), and the lift reusing `strike.webp` (mouth open, head up) or a second small edit. The bell on a nail: the
existing bell prop and a nail. About **1-2 pictures**.

**Re-record:** zone-10-boss (`tools/solutions/zone-d.mjs`: the Nana brain's platform table `NP`, `UP`, `HIDES` and its
bands are rewritten for her end of the attic, with the climb and the lift); full-run's "attic" plays it.

## 16. Order for Part 2, and fights left alone

1. **D: Chikchak** (smallest: four constants and the draw offsets, no art, one re-record). Can go as soon as Part 1's
   builder isn't in the same files (it isn't: zone 2 only).
2. **E: Barty** (art first; then render-only, both lair runs replay: the safest big visual win).
3. **F: Nana** last, after its design review round (the biggest change in the pass, and the finale), after Part B
   (same generator file).

**Left alone:** Duchess (already the leap's model), Big Tok, Lashes, Peridot, Gargy, Mossy, Kite, Ember, and the
practice gecko: true to life, finished and tuned. Gargy's back and riding Kite are noted as later ideas, not part of
#81.

## 17. Art and cost (Part 2)

| Fight | New | Change in the rig | Cost |
|---|---|---|---|
| Chikchak | none | scale (`LEN`) | none |
| Barty | ~4: the whole lying dragon (large, cut into body, head, foreleg, beard layers), the black-beard head and beard, the pale-beard wave, (the coin slide is code) | a small layered rig in barty.js (draw only) | ~10 generations, one PIL cutting pass |
| Nana | 1-2 poses (lean; maybe a lift) | scale, fixed placement, ledges | ~5 generations |
| **Total** | **~6** | | **~15 generations** |

## 18. Proof (Part 2)

- `node tools/replay-headless.mjs`: expect FAIL only for zone-02-boss and zone-10-boss; **zone-lair-boss and
  zone-lair-path must stay OK** (Barty's sim untouched). Any other FAIL is a surprise: stop and look.
- `node tools/gecko-anim-test.mjs` (the rigs at their new scales), `node tools/gen-reach.mjs --check` (the lift's spring
  powers 4 and 8 are already in its table).
- A headless check of Nana's ledges (a small test beside `tools/entity-test.mjs`): the ledges appear in idle, clear at a
  high sweep's tell with the cricket dropped, never overwrite a solid, and come back the same after a rewind.
- check-world: the arena is "won once reached", so it doesn't model the fight; the climb up Nana is proved by the
  re-recorded zone-10-boss (with the weakest trio, as now: Mote, Duo, Digby).
- Screenshots: Chikchak on the shelf beside the cricket; Barty lying on the hoard in the gloom (phase 1), the coin slide
  (phase 2), the wave; Nana from the floor, the cricket on her head, the lift to the bell, the chorus.

## 19. Risks and owner questions (Part 2)

**Owner question** (one, still open with the owner; the plan assumes the recommendation):

1. **Nana at true size changes the finale's shape.** At 15 T her tail can't sweep the whole attic, so the fight moves to
   her end of the room and becomes a climb: kick the fork at her feet, the glass beside her, and the bell above her head
   by climbing her and riding her lift; her sweeps reach about 20 tiles, not 83. The alternative keeps today's
   attic-wide sweeps by keeping her big (about 27 T) but fixed in one place on the chimney breast, which drops "properly
   sized". **Recommend: 15 T and the climb** (Q3 "properly sized as long as it's fun and works", Q5 "the better game
   experience", and the owner's own leap idea, which needs a body that stays put), **on the condition that the arena is
   her reach** ([review] fix 3: the chests at cols 38-41 close it and both sweeps reach them, so no stone can be won from
   a safe spot). If that can't be made fun in the mock, take the alternative: Nana about 27 T, fixed on the chimney
   breast (no longer tied to the camera), today's attic-wide two-band sweeps and stones unchanged, the leap only onto
   her near forearm as a perch, not needed for any stone; zone-10-boss would then replay or need only a small
   re-record.

**Risks:**
- **Nana's lift must land on the nail** for every cricket (power 8 rises exactly 8.00, the same for everyone): the nail
  is 7 rows up, one row of margin ([review]).
- **Writing ledges into the grid** (Nana) must be rewind- and replay-stable: rebuilt from the boss's state, never left
  behind by a phase restart (`setPhase` clears and rebuilds).
- **Barty's sim untouched** depends on keeping `E` and `HEAD` for the sim and adding draw-only positions; if a builder
  moves `E`, zone-lair-boss re-records.
- **Chikchak's smaller box** could let zone-02-boss's recorded darts miss differently: it is re-recorded anyway.

---

## 20. The whole batch: build parts and order

Each part: its own issue (or a fix under #80/#81), fix, verify per fix, review; the art for a part is made before its
builder starts.

| Part | Issue | Files | Art | Re-record | Replay check |
|---|---|---|---|---|---|
| **A** the Hall | #80 | make-zone-d.mjs (hallTop, hallFloor) -> links.js, look-d hall regions, house.js briefs and link notes, gen-zone-briefs | 1-8 | link-hall | zone-02-path, zone-01-* |
| **B** the main stairs | #80 | make-zone-d.mjs (stairLanding, stairFlight, stairFoot), look-d (`stair` painter), zones.js bg, house.js | 9-19 | link-stairs, link-stairs-pelmet, zone-06-path-glider | link-stairs-glide, zone-06-path-band |
| **C** cellar and laundry stairs | #80 | make-zone-09.py -> zone-09.js, look-c bas-stairs; zone-05.js + look-b laun-stairs (pictures) | 20-26 | zone-09-path | zone-05-*, fixer-laun-* |
| **D** Chikchak | #81 | bosses/chikchak.js | none | zone-02-boss | - |
| **E** Barty | #81 | bosses/barty.js (draw), sprites/npcs/barty-* | Barty's 4 | none | zone-lair-boss, zone-lair-path |
| **F** Nana | #81 (after its review round) | bosses/nana.js, bosses/base.js (ledges helper), make-zone-d.mjs (attLair) -> zone-10.js, zone-d.mjs Nana brain | Nana's 1-2 | zone-10-boss | zone-10-path |
| **full-run** | - | tools/solutions/full-run.mjs (chapters: to-bathroom, to-kitchen, to-study, study-to-sunroom, basement; bathroom and attic play the new boss runs) | - | **full-run, once, last** | the browser replay (`tools/replay.mjs`), one browser at a time |

**Order:** A, B, C (Part 1, the level work), then D, E, F (Part 2, bosses last as the issue says), then full-run once.
A, C, D and E touch different files and could overlap two at a time (memory: at most ~2 agents, one browser); B and F
share make-zone-d.mjs and look-d.js, so F after B.
