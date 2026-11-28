# Request 29: hiding spots and springs at house scale (#62, #63)

One plan for two owner issues. **Part A (#63, springs) built 2026-11-28**, **part B (#62, hiding spots) built 2026-11-28** (see "Part A: built" and "Part B: built" in section 6). Revised after one design review round (design/REVIEW_LOG.md, "Request 29 (#62, #63) design review"). Two parts, one commit each (section 6), springs first because it is smaller and frees the cushion.

- **#62 "Hiding spots should make sense at the cricket's scale":** every hiding spot's picture is audited for size next to the cricket and for sense in its room. The ones that don't pass are redrawn at real size (a big thing shows only the part a cricket crawls into, like a sock's cuff), or swapped for something a cricket could plausibly get under there. Where each spot is, its hitbox and how hiding works stay the same, so no route or fight changes.
- **#63 "Springs drawn as tiny cushions":** the one free-standing spring becomes a real steel coil spring at true size. The four springs that are furniture seats (the armchair, Gargy's sofa) lose the little cushion drawn on them: the seat itself is the spring and squashes. Every spring keeps its place and its height.

The owner, in chat: "fix could mean resize the sock or choose other things. the logs don't make much sense either really. but it's mostly a question of scale relative to the cricket and if it makes sense."

| Part | Issue | What | New assets |
|---|---|---|---|
| A | #63 | Springs: coil-spring art, seat springs, squash and bounce | 1 painting |
| B | #62 | Hiding spots: 12 new hide pictures, the crack drawn in code, data, text and checks | 10 paintings, 2 edits, 3 variants |

---

## 0. Facts this plan rests on (checked in the code)

| Fact | Value | Where |
|---|---|---|
| House scale | **1 tile ≈ 2.5 cm ≈ one cricket height.** The cricket's sprite is 64 x 40 px (1.6 x 1 tiles, so about 4 cm long), about 1.6x a real house cricket | req28 §0, GAME_DESIGN Art direction |
| A hiding spot's hitbox | `{x, y: (e.y+1)*T - 24, w: (e.w‖1)*T, h: 24}`; ↓ within `w/2 + 14` px of its middle and 12 px of its floor | game.js:149, player.js `_nearHide` (first match in list order) |
| Where hides come from | grid marker `h` (world.js MARKERS, no art) or a room entity `{type: 'hide', x, y, w, art?, artH?, flip?}`; `hideSmall` / `m` is Mote's (none in a release room) | world.js, rooms |
| Hide art | `hideArtOf(e)`: `e.art`, else **`'hide-log'`** (`hideSmall`: none). `'none'` (or a missing picture) draws the code fallback: a **black half-dome** 0.9 x 0.54 tiles standing on the floor | render.js:118, `drawHideSpot` 1098-1110 |
| Hide art size | `artH` tiles, else `max(34 px, w*0.55*40)`: **0.85 tiles tall for w 1, 1.1 for w 2**, width from the picture's aspect | render.js:1103 |
| Hide art lookup | `entities.find(... en.x * TILE === s.x)`: matches **x only, first match**. A grid `h` with no art always wins over an entity at the same x | render.js:1099 |
| The tucked cricket | drawn **over** the spot's art (shade 0.5, alpha 0.92, squash 0.06), peeking now and then | render.js `playerLook` 1352-1360 |
| Near outline | dashed ellipse `rx = w*0.6, ry = 31 px` when within 70 px of the hitbox's middle | render.js:1201-1207 |
| Preloading | room-art.js:103 preloads `propPath(hideArtOf(e))` for every hide unless the art is `'none'` | room-art.js |
| Spring tiles are painted | a spring's row becomes `K.SLICK` (mechanics.js:91) and the room painter's classifier gives every SLICK tile the grey `'slick'` look (render.js:254) unless a look `obj` region covers it | render.js:250-258 |
| Text naming hides | the pan-floor sign "Wait under a bottle cap ({enter})" (zone-04.js:144), `ui.vacuumFirst` "...the fringe or a magazine" (text.js:135), the lair sign "near a bottle cap" (make-lair.py:80), README.md:34 "next to a crack, a bottle cap, a door" | |
| Recordings | `replay-headless` skips `full-run.json` (it starts from the title: browser only, `tools/replay.mjs`) | replay-headless.mjs:17 |
| Vacuum passing a hidden cricket | `drawHiddenOver` redraws the spot over the vacuum with its height flapping ±12%, then dust | render.js:1114 (#44) |
| Tank escape | `tank.js log()` is `hideSpots[0]` (tank-sand has one hide) | bosses/tank.js:187 |
| Springs | entity `{type: 'spring', x, y, w (2), power (6)}` → its row becomes `K.SLICK`; landing on it bounces `power` tiles unless ↓ is held; `s.t` is set every frame you touch it | mechanics.js:89, 421; player.js:490 |
| Spring art | mech-draw.js draws `props/cushion` at the spring's middle, **1.2 tiles tall**, squashed by up to 0.25 for 12 frames after a touch (fallback: a pink rounded box) | mech-draw.js:71-77, `mechArt` 138 |
| Gargy | phase 3 sets one row-14 spring's `power` to 8 and draws a wobble mark on it | bosses/gargy.js:37, 81-85, 129 |
| Paintings | imagegen2 2.6-flare, native alpha, long edge at most **3:1** of the short, 655,360-8,294,400 px; medium is about $0.03 an image at 2304x768 with two refs, about $0.05 at 1536x1024 (ASSETS.md, req28 part C) | generate.cjs, ASSETS.md |
| Built size | `art/max-size.json`: **1.5x the largest drawn size at 1920x1080 (60 px a tile)**, then `tools/build-art.py` → WebP | req28 part C |
| decor-check | `game/data/decor-scale.js` `DECOR_KINDS`: role `hideArt` kinds keep 8 tiles from a spot drawn with them, `onSpot` kinds only on a spot; `cushion` is `self` (the spring's picture); the lair is exempt | tools/decor-check.mjs |

### What I found that is wrong today, beyond scale

1. **The Bedroom's hiding spots draw a log over a sock or a cap.** bed-underbed (31,15) and bed-closet (58,33) are grid `h` (so `hide-log`), with a decor `sock` h 1.4 under them; bed-rug (46,15), "the bottle cap" of the hiding tutorial, is a log in front of a decor `bottle-cap`. The screenshot `.gamegen/req28c/after1920/bed-underbed.png` shows the log with the sock poking out of it.
2. **stair-foot has two hiding spots at 58,33:** the grid `h` (make-zone-d.mjs:222) and an entity with `art: 'sock'` (line 235), plus a decor sock. Both spots find the grid one (x-only match), so it draws **two logs and a sock**.
3. **The tank logs are drawn twice:** tank-sand (58,15) and bed-lair (6,15) have a decor `hide-log` (h 1.8 / 1.6) and the hide's own default log (0.85) in front of it.
4. **bas-lair's two pebbles are drawn twice** (the hide's pebble in front of a decor pebble h 1.3), and dragon-lair 35,29 draws a small coin pile in front of a decor coin pile (h 2).
5. **Gargy's sofa seats (liv-lair row 14) are unpainted:** grey slick tiles with a small green cushion on each. The armchair's seat (liv-armchair) is painted as a striped cushion, with the same small green cushion on top.

---

## 1. The rules (also in GAME_DESIGN.md Art direction)

7. **Hiding spots at house scale (#62).**
   1. A hiding spot is drawn at **the real size of the thing**, 1 tile = 2.5 cm, within ±25% where the opening needs it. A big thing is never shrunk whole into a cricket-sized copy: you see the part the cricket crawls into (a sock's cuff, a strap's loop, a sheet's fold).
   2. **It has a visible way in:** a dark opening at floor level, facing us, at least 1.6 tiles wide and 0.8 tiles high at its drawn size, centred on the hitbox. **When you hide, the cricket is drawn inside it:** the picture's roof over the opening is drawn again over the tucked cricket.
   3. **It belongs where it is:** something that would plausibly lie on that floor in that room (the rooms' briefs mostly named these already: a napkin and a crumb under the kitchen table, a hat box and trunk strap in the attic, paint-can lids in the basement, a pen cup on the desk).
   4. **It reads as a hiding spot, not scenery:** painted as a foreground prop (the sprite line: a firm sepia outline, full colour, no haze), while scenery set pieces are hazed background pieces. **A hiding-spot kind is never decor**, and scenery of the same family keeps 8 tiles away (a long sock from a sock cuff).
   5. **The hitbox never changes.** The picture may be wider than the hitbox, but it never covers a sign's note, an item, a door, a save crack, a checkpoint flag or another hiding spot, and it has no flat top at step height (rule 3 of req28).
   6. **Cracks** (the "cricket-sized gaps" of the design) are drawn in code as a split in the floor, not a black dome standing on it.
   7. **Logs only in Duchess's tank** (where a reptile hide belongs).
8. **Springs at house scale (#63).**
   1. A free-standing spring is **a steel coil spring at its real size** (5 cm across, 2.5 cm tall: 2 x 1 tiles), the same object everywhere.
   2. **A seat that bounces is its own spring:** an armchair or sofa seat cushion (house scale, painted by the room) squashes where you land. No prop is drawn on it.
   3. **Nothing else looks like a spring:** no coil-shaped scenery within 8 tiles of a spring (the ribbed dryer duct is the nearest look-alike); the tiles under a free-standing spring are left unpainted (only the coil shows); a seat spring's cushion covers exactly the spring, and no other fabric block is drawn plump and quilted like it. The `cushion` picture stays retired: never a spring, a hiding spot or decor (only the Living Room's blurred near-layer silhouette).

---

## 2. #62: every hiding spot

**80 spots in the release rooms** (81 entries: stair-foot's is doubled), plus 8 in the test rooms (zone-98 `et-*`, zone-99 sandbox: they get the new default, no art work). Distances and sizes in tiles; "now" is the drawn size (h x w) by the rules in section 0.

### Verdicts

| Verdict | Spots | Kinds |
|---|---|---|
| **Keep** | 3 | the Rug's lifted rug corners (2) and fringe (1) |
| **Keep at tank scale, unchanged** (the duplicate decor log removed; the hide draws it at the decor's size) | 2 | the logs in Duchess's tank (tank-sand, bed-lair) |
| **Repaint at true size** (same thing, the part you crawl into) | 4 | sock → sock cuff: the Laundry's 3 and stair-foot's |
| **Repaint in code** (crack) | 18 | the 'none' gaps: Bathroom 9, Nana's nest 6, Basement storage 3 |
| **Replace** with something that fits there | 53 | bottle caps 17, cushions 8, logs 5, hoard coins 5, the Attic's socks 5, corks 4, candy wrappers 3, banana slices 2, pebbles 2, magazines 2 |
| (removed) | 1 | stair-foot's duplicate grid spot (the same hitbox as its sock spot) |

The Attic's 5 socks are replaced, not repainted: the Attic gets its brief's trunk strap, plus a dust sheet. Three of the replaced logs become sock cuffs too (bed-underbed, bed-closet, stair-flight), so 7 spots draw the new sock cuff.

**New hide pictures (10 paintings + 2 edits; variants in section 4), with what each replaces:**

| New kind | Real thing, true size → tiles | Drawn (h x w, about) | What the cricket gets into | Spots |
|---|---|---|---|---|
| `sock-cuff` | an ankle sock dropped in a heap, 25 cm sock bunched to about 11 x 4 cm | 1.6 x 4.2 | the open cuff, a dark mouth about 1.8 wide, 1 tall, facing us | 7: laun-basket 2, laun-lair, bed-underbed, bed-closet, stair-foot, stair-flight |
| `jar-lid` | a metal jar lid, 7 cm across, 1.2 cm deep, upside down, one side propped on a dried pea or a button | 1.0 x 2.9 | under the raised rim (a dark wedge, 0.9 high at the open side) | 11: kit-table 3, pan-floor 2, pan-lair 2, dragon-lair 4 |
| `paint-lid` (an edit of jar-lid) | a small paint tin's lid, 7 cm, dried paint dribbled on the rim, propped on a chip of wood | 1.0 x 2.9 | the same | 3: bas-storage |
| `pen-cup` | a tin pen pot, 6 cm across, 9 cm long, tipped on its side, mouth turned three-quarters toward us, a pencil stub inside | 2.4 x 3.4 | inside the pot | 4: stu-globe 2, stu-shelves 2 |
| `paper-crumple` | a crumpled paper napkin / tissue, about 7 cm | 1.4 x 2.8 | a tunnel in the crumple | 6: kit-table 3, liv-lair 2, bed-rug |
| `bread-crust` | a curled crust off a slice of toast, 8 cm long, arching | 1.1 x 3.2 | under the arch | 3: kit-table 2, kit-stove |
| `pasta-shell` | a jumbo pasta shell (conchiglione), 5.5 cm, lying open side toward us | 1.3 x 2.4 | inside the shell | 3: pan-floor |
| `coal-lumps` | three lumps of coal (4-6 cm) fallen against each other | 1.5 x 3.0 | the gap between them | 2: bas-lair |
| `strap-loop` | the end of a leather trunk strap (2.5 cm wide) lying in a loop, its buckle beside it | 1.2 x 3.0 | under the loop | 5: att-trunks |
| `sheet-fold` | a fold in the hem of a fallen white dust sheet | 1.4 x 3.6 | under the fold | 6: att-trunks |
| `rug-ruck` (an edit of rug-corner) | a ruck in the Rug's own rug: a soft fold where it has rucked up, 2.5 cm high | 1.0 x 3.0 | under the fold | 2: liv-rug |
| `coin-tent` | two old coins (3 cm) leaning together on the hoard, a button wedged against them | 1.5 x 2.4 | the tent between them | 5: dragon-lair |

**Kept:** `rug-corner` (2), `rug-fringe` (1), `hide-log` (2, tank only, at tank scale, unchanged). **Code:** `crack` (18). **No hiding spot draws** `bottle-cap`, `cork`, `pebble`, `banana-slice`, `candy-wrapper`, `hoard-coins`, `sock`, `cushion` or `magazine` any more. Caps, corks, pebbles, the banana slice, the hoard's wrappers and coins stay as true-scale scenery; `cushion` and `magazine` go from the game's hide and spring use (section 5 on the files).

### The audit, spot by spot (grouped by today's art)

"Size" compares the thing's real size (at 1 tile = 2.5 cm) with how it is drawn now next to the 1.6 x 1-tile cricket.

#### Bottle caps: 17 (replace)

A crown cap is 2.7 cm across and 0.7 cm tall: **1.1 x 0.28 tiles**, shorter than the cricket's body and a third of its height. It is drawn 0.85 x 1.33 (w 1) or 1.1 x 1.73 (w 2): about 1.5x too wide and **3-4x too deep**, so it reads as a cricket-sized bowl. A cricket can't get under a real one. Worse, the same rooms have scenery caps at their true 0.6-0.75 (stu-shelves 26,23 sits 10 rows over the hide cap at 26,33), so the two disagree.

| Room | x,y | w | Makes sense there? | Verdict: new art | What the cricket gets under |
|---|---|---|---|---|---|
| stu-globe | 33,15 | 1 | a cap on the desk hutch: odd; the brief says "hide in a pen cup" | **pen-cup**, its body to the left (the sign is at 34-37) | inside the pen pot |
| stu-globe | 4,15 | 1 | as above | **pen-cup** | inside the pen pot |
| stu-shelves | 10,33 | 1 | a cap on the bookcase floor; size wrong | **pen-cup** (fallen off the desk) | inside the pen pot |
| stu-shelves | 26,33 | 1 | as above | **pen-cup** | inside the pen pot |
| bas-storage | 20,33 | 1 | the brief says "paint-can lids and box flaps" | **paint-lid** | under the propped lid |
| bas-storage | 44,33 | 1 | as above | **paint-lid** | under the propped lid |
| bas-storage | 67,33 | 1 | as above | **paint-lid** | under the propped lid |
| kit-table | 18,33 | 1 | a cap under the kitchen table: fine, but too small | **jar-lid** | under the propped lid |
| kit-table | 54,33 | 1 | as above | **bread-crust** (the pattern below) | under the arch |
| pan-floor | 58,15 | 2 | a jar lid suits a pantry better (the jars in the far painting) | **jar-lid** (keep its art off the sign at 56-61: shift it right of the note or flip) | under the propped lid |
| pan-floor | 37,15 | 2 | as above | **jar-lid** | under the propped lid |
| pan-lair | 3,10 | 2 | Lashes' shelf | **jar-lid** | under the propped lid |
| pan-lair | 52,10 | 2 | as above | **jar-lid** | under the propped lid |
| dragon-lair | 7,33 | 2 | a hoard of shiny things: lids belong; his sign says "near a bottle cap" | **jar-lid**; the sign becomes "near a jar lid" | under the propped lid |
| dragon-lair | 16,33 | 2 | as above | **jar-lid** | |
| dragon-lair | 25,33 | 2 | as above | **jar-lid** | |
| dragon-lair | 50,27 | 2 | as above | **jar-lid** | |

**kit-table's 8 spots** (today a candy wrapper, cap, banana slice and cork, twice): paper-crumple at 8, 38, 64; jar-lid at 18, 46, 72; bread-crust at 28, 54. (So kit-table 54's cap becomes a crust and 46's wrapper a lid; listed again under their kinds.) The brief's "a napkin, a fallen crumb, a chair-leg cap" becomes "a napkin, a bread crust, a jar lid".

#### Socks: 9 (4 repainted, the Attic's 5 replaced)

A sock is 25 cm: lying long it is the 10-tile `sock-long` scenery of #59. Drawn whole at 0.85-1.1 tiles, it is a cricket's own sock. Bunched in a heap it is about 11 x 4 cm: **4.2 x 1.6 tiles**, with a cuff mouth a cricket fits into.

| Room | x,y | w | Makes sense there? | Verdict | Gets into |
|---|---|---|---|---|---|
| laun-basket | 4,33 | 2 | yes, the laundry basket ("sock piles, a sock fold") | **repaint: sock-cuff** | the cuff |
| laun-basket | 12,25 | 1 | yes | **sock-cuff**; the pebble chip decor at 14,25 moves clear | the cuff |
| laun-lair | 23,11 | 1 | yes (Peridot's laundry den) | **sock-cuff** | the cuff |
| stair-foot | 58,33 | 1 | yes (dropped on the way down to the wash) | **sock-cuff**; **drop the duplicate grid `h`** and the decor sock | the cuff |
| att-trunks | 25, 42, 60, 78, 94 (y 15) | 1 | a cricket-sized sock between steamer trunks; the brief says "a hat box, a trunk strap" | **replace: strap-loop** (5) | under the strap's loop |

#### Cushions: 8 (replace)

A cushion is 40-45 cm: **16-18 tiles** wide. Drawn 0.85 x 1.77 (w 1) or 1.1 x 2.3 (w 2), the size of the cricket. It was also the spring's picture (#57 removed the decor ones for that).

| Room | x,y | w | Makes sense there? | Verdict | Gets into |
|---|---|---|---|---|---|
| att-trunks | 8, 34, 52, 68, 86, 104 (y 15) | 1 | a doll's cushion on the attic boards | **replace: sheet-fold** (6): a fallen dust sheet's hem, like the sheets over the furniture behind | under the fold |
| liv-lair | 3,15 | 2 | Gargy's sofa room floor, at the ends | **replace: paper-crumple** (a couch potato's used tissue) | the tunnel in the tissue |
| liv-lair | 55,15 | 2 | as above | **paper-crumple** | |

#### Logs (the default `hide-log`): 8 grid spots (2 kept, 5 replaced, 1 duplicate removed)

A reptile hide log is 15-20 cm. It belongs in a reptile tank. The default draws it 0.85 x 1.7 tiles (a 4 cm log).

| Room | x,y | w | Makes sense there? | Verdict | Gets into |
|---|---|---|---|---|---|
| tank-sand | 58,15 | 1 | **yes**: Duchess's tank, the escape's log ("Hide in the log!") | **keep at tank scale, unchanged** in size, as an entity with `art: 'hide-log', artH: 1.8` (the decor log's size, at the gecko-scale tank); **remove the decor log** at 58.5 (it doubled it) | the log's mouth |
| bed-lair | 6,15 | 1 | **yes**: Duchess's old tank | **keep**, `artH: 1.6`; remove the decor log at 6.5 | the log |
| bed-underbed | 31,15 | 1 | a log under a bed: no. The brief says "a sock (hide spot)"; a decor sock is under the log | **sock-cuff**; remove the decor sock | the cuff |
| bed-closet | 58,33 | 1 | no; the brief says "sock, shoe"; a decor sock is under it | **sock-cuff** (the closet's long sock at 74.5,9 is 16 tiles away); remove the decor sock | the cuff |
| bed-rug | 46,15 | 1 | no; the brief and the room's comment say "the bottle cap", and a decor cap is under the log | **paper-crumple** (a crumpled drawing among the toys); remove the decor cap. Keep it off the hide sign at 42-47 | the tunnel |
| kit-stove | 30,33 | 1 | no | **bread-crust** | under the arch |
| stair-flight | 38,31 | 1 | no (a log on a carpeted stair) | **sock-cuff** (dropped carrying the wash down); the spool at 36.5 and cork at 41 stay clear of its 4.2 width or move | the cuff |
| stair-foot | 58,33 (grid `h`) | 1 | the duplicate of the sock spot above | **removed** (same hitbox as the entity: no gameplay change) | |

#### Hoard coins: 5 (replace)

A coin is 2.4 cm, **about 1 tile**. The picture is a little stack of 1 cm coins (0.85 x 1.27), drawn in front of the lair's bigger decor piles, so the hiding spot is smaller than the scenery next to it. The plan's "coin gaps up the climb" (make-lair.py) were meant as gaps between coins.

| Room | x,y | w | Makes sense there? | Verdict | Gets into |
|---|---|---|---|---|---|
| dragon-lair | 35,29 / 40,27 / 56,27 / 63,23 / 67,21 | 1 | yes, a hoard; wrong size and no way in | **coin-tent** (5): two 3 cm coins leaning together; the decor piles at 36, 43, 64 and 68 stay behind it (the hoard is exempt from the distance rule) | the tent |

#### Corks: 4, candy wrappers: 3, banana slices: 2 (replace)

- **Cork:** 4.5 x 2.4 cm (1.8 x 1 tiles), drawn 0.85 x 1.2: a bit small. A cork lying on its side has no "under": a cricket can't hide in it.
- **Candy wrapper:** the picture is a **wrapped sweet** (gold, twisted ends), 6 x 3 cm, drawn 0.85 x 1.5. You can't get into a wrapped sweet, and a gold candy reads as a pickup.
- **Banana slice:** 3 cm across, 0.5 cm thick, drawn standing on its edge (0.85 x 0.77). Nothing to get under.

| Room | x,y | w | Now | Verdict | Gets into |
|---|---|---|---|---|---|
| kit-table | 8,33 | 1 | candy-wrapper | **paper-crumple** (the brief's napkin); keep it clear of the flag at 10 and the sign at 4-7 | the tunnel |
| kit-table | 28,33 | 1 | banana-slice | **bread-crust** (the brief's "fallen crumb") | the arch |
| kit-table | 38,33 | 1 | cork | **paper-crumple** | the tunnel |
| kit-table | 46,33 | 1 | candy-wrapper | **jar-lid** | the lid |
| kit-table | 64,33 | 1 | banana-slice | **paper-crumple** | the tunnel |
| kit-table | 72,33 | 1 | cork | **jar-lid** (clear of the flag at 70) | the lid |
| pan-floor | 47,15 | 1 | cork | **pasta-shell** (the tipped tub, rice and pasta spilled: a pantry floor) | the shell |
| pan-floor | 26,15 | 1 | candy-wrapper | **pasta-shell** | the shell |
| pan-floor | 16,15 | 1 | cork | **pasta-shell** (the decor cork at 3 stays: 12.5 tiles away, and corks are plain scenery now) | the shell |

(kit-table 18 jar-lid and 54 bread-crust are under "Bottle caps".)

#### Pebbles: 2 (replace)

| Room | x,y | w | Now | Verdict | Gets into |
|---|---|---|---|---|---|
| bas-lair | 30,8 | 1 | a pebble (1-3 cm, fine), drawn in front of a decor pebble h 1.3; the generator calls them "two coal lumps"; a single pebble has no way in | **coal-lumps** (Ember's furnace den); remove the decor pebble | the gap between the lumps |
| bas-lair | 66,8 | 1 | as above | **coal-lumps** | |

#### The Rug (#44): 5 (3 keep, 2 replace)

The vacuum rolls over these (`drawHiddenOver` flaps them); #44 chose flat things for that.

| Room | x,y | w | Now (artH) | Size | Verdict | Gets into |
|---|---|---|---|---|---|---|
| liv-rug | 11,15 | 2 | rug-corner (1.05, 2.6 wide) | a rug's corner lifted 2.6 cm: right | **keep** | under the corner |
| liv-rug | 41,15 | 2 | rug-corner, flipped | right | **keep** | |
| liv-rug | 30,15 | 2 | rug-fringe (0.9, 2.5 wide) | 2.2 cm tassels: right | **keep** | under the fringe |
| liv-rug | 20,15 | 2 | magazine (0.62, 2.8 long) | a magazine is 28 cm: **11 tiles**. This one is 7 cm, a cricket's magazine. At true size it would overrun the corner at 11 or the fringe at 30 | **replace: rug-ruck** (a fold where the rug has rucked up; it is part of the rug, so the vacuum rolls over it, where it would suck up a tissue or a leaf) | under the fold |
| liv-rug | 50,15 | 2 | magazine, flipped | as above | **rug-ruck**, flipped (clear of the sign at 52) | |

#### The 'none' gaps: 18 (repaint in code)

A gap has no fixed size, so a cricket-sized crack is true to scale (the design's "baseboard cracks", Chikchak's "grout cracks", Nana's "rafter gaps"). But the code draws it as a **black half-dome standing on top of the floor**, in the open, in front of a distant wall: a hole in nothing (screenshot `design/screenshots/pt-zone-d1920-bath-lair.png`).

| Room | x,y (all w 1) | Makes sense there? | Verdict |
|---|---|---|---|
| bath-lair | 5, 9, 13, 17, 28, 40, 53 (y 15) | grout cracks in the tiled floor: yes, as a crack | **crack** (tile grout: a chipped tile edge) |
| bath-door | 28,15 | yes | **crack** (grout) |
| bath-toilet | 6,33 | yes | **crack** (grout) |
| att-lair | 14, 28, 42, 56, 70, 84 (y 33) | gaps between floorboards: yes | **crack** (floorboards: a lifted board end) |
| bas-storage | 31, 55, 72 (y 33) | a crack in the concrete floor: yes (with the paint lids between) | **crack** (concrete) |

**The crack, drawn in code** (no art; it must not look like a save crack, which is a painted wall crack with a glow: this one is a split in the floor, dark, no light): a V-shaped split cut **down into the floor's top edge**, 1.6 tiles wide and about 0.6 deep, filled with the zone's darkest colour fading to black, its two lips lifted 2-3 px with a light rim on the far lip (grout white in the Bathroom, a raised board end in the Attic, chipped concrete in the Basement: a `crack` style per zone). When you hide in one, the cricket is drawn **0.4 tiles lower** and the near lip is drawn again over its lower half, so it visibly squeezes down in (render only; the sim's position is untouched). It is also the new **default** for a hide with no art (instead of the log).

---

## 3. #63: every spring

**5 springs in the release rooms** (plus zone-98 `et-lifts` 20,15 w 2, the test room). Aphid herds (Sunroom) bounce you too, but they are creatures with their own sprites: out of scope.

| Room | x,y | w | power | What it is | Today | New |
|---|---|---|---|---|---|---|
| att-insulation | 27,33 | 2 | 7 | on the attic floor under the high joist (row 27, cols 22-30) and its crumbs | a 1.2-tile cushion on a grey painted slick block (the spring's own tiles) | **the coil spring**, its tiles left unpainted |
| liv-armchair | 10,47 | 10 | 9 | the armchair's seat (look: striped fabric x 6, y 47, w 15, h 5, **wider than the spring**, cols 10-19); the zone start's "bouncy seat cushion" | the seat, with a small green cushion on it | **its own seat cushion**, painted exactly over the spring, squashing |
| liv-lair | 15,14 | 10 | 4 (8 when Gargy shoves it) | Gargy's sofa, left seat cushion | grey slick tiles with a small green cushion | **a painted sofa seat cushion**, squashing |
| liv-lair | 26,14 | 10 | 4 / 8 | middle seat | as above | as above |
| liv-lair | 37,14 | 10 | 4 / 8 | right seat | as above | as above |

### The spring object: a steel coil spring

**Choice:** a stout steel compression spring standing on end: **5 cm across and 2.5 cm tall** (2 x 1 tiles, exactly a `w 2` spring's box), **three to four** open turns of round wire (five would be mush at phone zoom), flat closed end coils top and bottom, light showing between the turns, a dull steel sheen with a freckle of rust. The sort that comes out of an old armchair or box spring, which is what the attic is full of.

**Why this one:**
- **It is a spring.** Everyone reads a coil as "boing", and its squash and stretch is how real springs move, so the animation explains itself.
- **True size fits the box.** A 5 x 2.5 cm coil is exactly the 2 x 1-tile spring. The owner's other ideas fit worse:
  - a pen's spring is 1.5 cm long and 3 mm wide (0.6 x 0.1 tiles), too small to see or stand on;
  - a pencil eraser is 0.8 cm tall (0.3 tiles), too flat to show a squash, and not convincing as a 7-tile launcher;
  - a jar-lid seal is a flat ring (0.1 tiles);
  - a bit of sponge is already scenery (7 placements) and Big Tok's decoy, so it would break rule 5 of req28.
- **Nothing else in the house looks like it:** no coil in any scenery, prop or far painting. The nearest look-alike is the dryer vent, a ribbed foil duct lying on its side (att-insulation 8,29, laun-dryer 50,8, the Laundry's updraft bases). The spring stands **upright**, is thin bright wire with gaps you see through, and is 2 tiles wide, not 3. decor-check keeps dryer vents 8 tiles from a spring (att-insulation's is 19 away).
- **One object game-wide.** Any free-standing spring added later uses it. A spring wider than 2 tiles draws one coil per 2 tiles, side by side, never one stretched coil.

**Seats are their own springs.** An armchair or sofa seat is truly springy at a cricket's scale (it has coil springs inside) and it is already painted at house scale. A coil drawn on top of a sofa cushion would be a second, smaller spring sitting on a bigger one. Gargy's lines and his Ready card already talk about bouncing on "cushions". So seat springs draw no prop; the cushion squashes.

### How it moves

`f` = frames since the cricket touched it (`m.t - s.t`, as now). Render only (mech-draw.js), never the sim.

- **The coil** is drawn in three slices, so squashing never flattens the wire: the **painted bottom and top end coils** at their own size (the top one moves), and the **3 middle turns drawn in code** between them (two-tone steel strokes, 2.5 px wire at 1280 wide, ellipses with the painting's perspective), spaced by the current height. Drawn at the spring's middle, feet on the tile below, scaled to the spring's width; its bottom coil stays on the floor.
  - f 0-3, **compress:** height x 0.6, the turns bunched, 3% wider;
  - f 4-7, **fling:** overshoot to x 1.3 (its top rises above the tile under the cricket's lifting feet);
  - f 8-30, **ring out:** `1 + 0.3 · e^(-(f-4)/5) · cos(0.9 (f-4))`, with a faint vibration line either side for the first 10 frames;
  - **standing on it** with ↓ held (`s.t` refreshed every frame): a steady x 0.82, the turns closed up under your weight;
  - at rest: still (no idle bob: a spring that moves on its own would look like a creature).
- **A seat** (the 4 seat springs):
  - on landing, a **dent** where you landed: a soft darker crescent across 3 tiles of the seat's top under your x, 6 px deep at f 0-3, rebounding with the same ring-out curve (to 2 px above, then settling) by f 24; the seat's top highlight line follows it;
  - 2 short ink "boing" arcs off the seat's top corners for f 4-12;
  - standing with ↓ held: a steady 3 px dent under you;
  - Gargy's shoved cushion keeps its wobble mark (gargy.js), drawn over the dent.
- **The sound** stays the existing `spring` emit and its effect.

### The seats get painted exactly over their springs

- **liv-lair:** three `fabric` look objects in `data/look/look-b.js`, each over its spring row **and the seat base below it, painted together** so the cushions look plump: x 15 / 26 / 37, y 14, w 10, **h 2**, a lighter olive than the base's `#8C8F55` (about `#A3A66B`), pattern `quilt`, rounded top corners, flagged `seat: true`. The base (`#8C8F55`, row 15) shows only at cols 14, 25, 36 and 47, so three separate cushions read.
- **liv-armchair:** the seat fabric (today x 6, y 47, w 15, h 5) is split: the **bouncy cushion** exactly over the spring, x 10, y 47, w 10, h 1, striped and plump (`seat: true`); cols 6-9 and 20 of row 47 become the seat's **frame and welt** (plain `#B86A6E`, like the arm, flat-topped); rows 48-51 stay the striped seat base.
- **Fabric that is not a seat** (the armchair's back and arm, the footstool at liv-armchair 1,50, Gargy's pouf and sofa arms) stays plain or knitted, never `quilt` with a plump top, so only seats look bouncy.
- Gargy's pillows and pouf are #64 (out of scope here).

---

## 4. Assets

All imagegen2 **gpt-image-2.6-flare, medium** (the part C pilot found medium closest to the paintings), **native alpha** (transparent background), `--no-history`. Each canvas within 3:1 and the pixel limits; each pick cropped to its alpha box (+2 px) into `art/props/`, capped in `art/max-size.json` at 1.5x its largest drawn size at 1920x1080, built with `tools/build-art.py`. Log every prompt, ref and `usage` in `.gamegen/candidates/req29/costs.log` and ASSETS.md.

**Style:** these are **foreground props**, like the cork, cap and sock they replace, not hazed set pieces: the style line plus the sprite line's "bold sepia outline, simplified shapes, readable at 64 px, isolated on a transparent background", **side view at floor level, a little from above so the opening shows**, no text. Refs: the old prop it replaces (style and ink weight) plus a crop of the zone's far painting (palette). Every hide prompt asks for "**a dark opening at the bottom front, big enough for a cricket, facing the viewer**" and "**nothing else in the picture**". For each pick the builder records `mouth` (the opening's left and right, as fractions of the width) and `mouthTop` (the opening's top, as a fraction of the height) in `game/data/hide-art.js`.

### Part A assets (#63)

| ID | File | Canvas | Refs | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|---|
| coil-spring | art/props/coil-spring.png, cut into `coil-spring-bottom` and `coil-spring-top` (the end coils, each with its flat closed turn) | 1536x768 (2:1) | bottle-cap.png (metal, ink weight) + att-insulation's far crop (z10 far-b) | a short stout steel compression spring standing upright, **three to four** open turns of thick round wire, flat closed end coils, light between the turns, dull steel with a little rust, side view slightly from above so the top coil is an ellipse | **4-5** (the end coils must cut cleanly and match the code-drawn middle turns) | $0.25 |

The builder pilots it in att-insulation and makes a **frame strip** (f 0, 2, 5, 9, 16, 30, and standing) at 1920x959 and 844x390 before wiring it in. **Part A total: about $0.25.**

### Part B assets (#62)

**Pilots first:** `sock-cuff` (the most-used new hide, and the one the owner named) and `pen-cup` (the riskiest: it may read as a wall or a step). Place each with the cricket beside it and hidden, screenshot, settle the wording, then run the batch. **If the pen pot reads as a step**, the Study gets a **paper-clip box lid** tipped on its edge, or an **index card bent into a low tent** (both unlike the tank's tipped feeder cups).

| ID | File | Canvas | Refs | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|---|
| sock-cuff (pilot) | art/props/sock-cuff.png | 2304x896 (2.6:1) | sock.png + Laundry far-a crop | an oatmeal-cream wool ankle sock with a rust-red heel and toe (**not** the grey-blue stripes of the scenery `sock-long`), dropped in a soft bunched heap, its ribbed cuff open toward us like a little cave mouth | 3 | $0.15 |
| sock-cuff-b (variant) | art/props/sock-cuff-b.png | edit of the pick | the pick | the same sock heaped the other way, the cuff a little more open | 1 | $0.05 |
| pen-cup (pilot) | art/props/pen-cup.png | 1536x1024 | bottle-cap.png + Study far-a crop | a round tin desk pen pot tipped on its side on the floor, its mouth turned three-quarters toward us, dark inside, a pencil stub rolled half out; low and round, no flat top | 3 | $0.15 |
| jar-lid | art/props/jar-lid.png | 2304x768 (3:1) | bottle-cap.png + Pantry far-a crop | a gold-coloured metal screw-top jar lid lying upside down, one side propped up on a dried pea so there is a dark gap under the raised rim | 2 | $0.07 |
| jar-lid-b (variant) | art/props/jar-lid-b.png | edit of jar-lid | jar-lid | the same lid in silver, propped on a small button | 1 | $0.05 |
| paint-lid (edit) | art/props/paint-lid.png | 2304x768, an edit of jar-lid | jar-lid + Basement far crop | the same lid as a small paint tin's lid: plain tin, a dribble of dried sky-blue paint over the rim, propped on a chip of wood | 2 | $0.07 |
| paper-crumple | art/props/paper-crumple.png | 2304x1152 (2:1) | candy-wrapper.png + Kitchen far-b crop | a crumpled white paper napkin lying on the floor, soft folds, a small dark tunnel into the crumple at the front | 2 | $0.10 |
| paper-crumple-b (variant) | art/props/paper-crumple-b.png | edit of the pick | the pick | the same paper crumpled differently, pale blue lined (a child's drawing), for the Bedroom and one Kitchen spot | 1 | $0.05 |
| rug-ruck (edit) | art/props/rug-ruck.png | 2304x768, an edit of rug-corner.png | rug-corner.png + rug-fringe.png | the same terracotta and cream woven rug, a stretch of it rucked up into one soft fold about a third as high as it is wide, dark under the fold, no tassels, no corner | 2 | $0.07 |
| bread-crust | art/props/bread-crust.png | 2304x768 (3:1) | banana-slice.png + Kitchen far-b crop | a curled golden-brown toast crust lying on the floor, arching up in the middle into a low tunnel, a few crumbs | 2 | $0.07 |
| pasta-shell | art/props/pasta-shell.png | 1536x1024 | cork.png + Pantry far-a crop | one big dried jumbo pasta shell lying on the floor, its open side toward us, dark inside | 2 | $0.10 |
| coal-lumps | art/props/coal-lumps.png | 2304x1152 (2:1) | pebble.png + Basement far crop | three lumps of coal fallen against each other on the floor, a dark gap at the bottom between them, a dull glint | 2 | $0.10 |
| strap-loop | art/props/strap-loop.png | 2304x896 | hide-log.png (texture weight) + Attic far-a crop | the end of an old brown leather trunk strap lying on attic boards, curled into a loop that makes a low arch, a brass buckle beside it | 2 | $0.10 |
| sheet-fold | art/props/sheet-fold.png | 2304x896 | sock.png + Attic far-a crop | the hem of a fallen white cotton dust sheet lying on the floor in a soft fold that makes a low dark tuck at the front | 2 | $0.10 |
| coin-tent | art/props/coin-tent.png | 1536x1024 | hoard-coins.png + the lair painting crop | two big old bronze coins leaning together like a little tent, a dark gap under them, a button wedged against one | 2 | $0.10 |
| (reserve) | | | | re-rolls: no opening, the wrong angle, text, a flat top; the pen-pot fallback | about 8 | $0.40 |

Variants alternate along a room (jar-lid 11 uses, paper-crumple 6, sock-cuff 7), so no row of spots is one stamp repeated. **Part B total: about $1.70.**

**All parts: about $1.95.** The owner said the budget is fine; medium canvases with two refs come in around $0.03-0.05 each (req28 part C measured).

**Weight:** 17 small WebPs (drawn 1-2.4 tiles tall, so caps of about 160-380 px, 15-60 KB each): under +0.7 MB download, a few MB decoded; `tools/asset-weight.mjs` checks it.

**Files retired from hides and springs:** `cushion` (it stays only as the Living Room's near-layer silhouette), `sock` (stays as the Bedroom's near silhouette), `magazine` (its only use: delete the PNG, WebP and data/assets.js line). Caps, corks, pebbles, the banana slice, candy wrappers and hoard coins stay as scenery.

---

## 5. Build notes

### Code (render only)

1. **A hide-art table**, `game/data/hide-art.js` (read by render.js, room-art.js and the tools): per kind `{h, mouth: [x0, x1], mouthTop, family, variants}` (fractions of the picture). Data names only the kind (`art: 'sock-cuff'`); `artH` stays a per-spot override; a spot's variant is picked by its index in the room (deterministic).
2. **Code-drawn kinds: one set.** `export const CODE_HIDES = new Set(['crack'])` next to `hideArtOf` in render.js. `hideArtOf`'s default becomes `'crack'` (was `'hide-log'`; `'none'` is read as `'crack'`; `hideSmall` stays none). **Every caller that turns a hide's art into a file skips `CODE_HIDES`:** room-art.js:103 (the preload: otherwise it asks for `props/crack.webp` and gets a 404), `tools/asset-weight.mjs`, `tools/list-assets.mjs` and `build-art.py --check`.
3. **`drawHideSpot`**:
   - find its entity by **x and y** (`en.x * TILE === s.x && (en.y + 1) * TILE - 24 === s.y`), not x alone;
   - size from the table's `h` (or `artH`), placed so the opening's middle (`mouth`) is over the hitbox's middle;
   - `'crack'`: the code crack (section 2), per-zone style from the palette;
   - **the near outline wraps the opening**, not the whole picture: an ellipse over `mouth` (about 1.8 tiles) and at least the ↓ reach (`w/2 + 14` px either side of the middle, player.js:721, ui.js:400), so it shows where ↓ works; the 70 px show-distance (render.js:1202) is measured from the opening's middle, which is the hitbox's middle.
4. **The hidden cricket is drawn inside.** After the tucked cricket (render.js:1359 draws it over the art), a new `drawHideFront` draws the spot's picture again **clipped to everything above `mouthTop`** (the roof over the opening), so the cricket's top is under it and only the part in the opening shows. For a crack: the cricket is drawn 0.4 tiles lower and the crack's near lip is drawn over it. `drawHiddenOver` (the Rug, the vacuum passing) calls the same, so the flap animates the roof too.
5. **The room painter leaves free-standing spring tiles unpainted.** The classifier (render.js:250-258) returns no class for a tile in a non-`seat` spring's box (read from the room's spring entities), so the coil stands on the floor with nothing grey behind it. Seat springs are covered by their `seat` fabric object as now.
6. **mech-draw.js springs:** `mechArt('spring')` returns `e.seat ? [] : ['coil-spring-bottom', 'coil-spring-top']`. The coil is three slices (section 3): painted end coils unscaled, 3 code-drawn middle turns spaced by the squash curve, one coil per 2 tiles of width. The seat dent and arcs for `seat` springs. The code fallback (no picture) is a code-drawn coil, not a pink box. The `cushion` path goes.

### Data, generators and text (edit the generator too, regenerate, diff)

| Where | Edit | Part |
|---|---|---|
| `game/data/rooms/zone-06.js` | the 4 seat springs get `seat: true` | A |
| `game/data/look/look-b.js` | liv-lair: three seat cushions x 15/26/37, y 14, w 10, h 2, `#A3A66B`, `quilt`, `seat: true`; liv-armchair: the seat split (cushion x 10, y 47, w 10, h 1, `seat: true`; frame and welt at cols 6-9 and 20 of row 47; base rows 48-51) | A |
| `tools/make-zone-d.mjs` | att-insulation's spring is unchanged (the coil is the default) | A |
| `tools/make-zone-d.mjs` | att-trunks `hides`: `sock` → `strap-loop`, `cushion` → `sheet-fold`; att-lair `hide(x, 33, 'none')` → `'crack'`; stair-foot: **delete `g.mark(58, 33, 'h')`** (line 222), the entity gets `art: 'sock-cuff'`, drop `deco('sock', 58, 33, 1.0)`; stair-flight: `g.mark(38, 31, 'h')` → an entity `{type: 'hide', x: 38, y: 31, w: 1, art: 'sock-cuff'}`; the comment "hat boxes and trunk straps" → "trunk straps and dust-sheet folds" | B |
| `tools/make-zone-07.py` | the 4 hides `art='bottle-cap'` → `'pen-cup'` (stu-globe 33: flipped so the pot lies left of the sign) | B |
| `tools/make-zone-09.py` | bas-storage: `'bottle-cap'` → `'paint-lid'`, `'none'` → `'crack'`; bas-lair: `'pebble'` → `'coal-lumps'`, and drop the two decor pebbles on the spots | B |
| `tools/make-lair.py` | caps → `'jar-lid'`, coins → `'coin-tent'`; the sign (line 80) "near a bottle cap to duck under it" → "**near a jar lid to duck under it**"; the comment "coin gaps" → "coin tents" | B |
| `game/data/rooms/zone-00.js` | tank-sand: `g.put(58, 15, 'h')` → entity `{type: 'hide', x: 58, y: 15, w: 1, art: 'hide-log', artH: 1.8}`; drop decor `hide-log`@58.5 (tank-decor's own log at 9.5,33.3 stays) | B |
| `game/data/rooms/zone-01.js` | grid `h` at 31,15 / 46,15 / 58,33 / 6,15 → entities: bed-underbed `sock-cuff`, bed-rug `paper-crumple` (the drawing variant), bed-closet `sock-cuff`, bed-lair `hide-log` artH 1.6; drop the decor sock@31, bottle-cap@46.5, sock@58.5 and hide-log@6.5 (check `decor-check --compare`: bed-rug's screen keeps other dressing) | B |
| `game/data/rooms/zone-02.js` | the 9 `art: 'none'` → `'crack'` | B |
| `game/data/rooms/zone-03.js` | kit-stove `g.put(30, 33, 'h')` → entity `bread-crust`; kit-table's cycle `['candy-wrapper', 'bottle-cap', 'banana-slice', 'cork']` → the per-spot list in section 2 | B |
| `game/data/rooms/zone-04.js` | pan-floor: caps → `jar-lid`, the cork, wrapper, cork → `pasta-shell`; pan-lair caps → `jar-lid`; **the sign at 56,15 (line 144) "Wait under a bottle cap ({enter})." → "Wait under a jar lid ({enter})."** (`sign-check --wrap`) | B |
| `game/data/rooms/zone-05.js` | the 3 socks → `sock-cuff`; move laun-basket's pebble-chip decor at 14,25 clear of the 4.2-wide cuff | B |
| `game/data/rooms/zone-06.js` | liv-rug magazines (20, 50) → `rug-ruck` (drop `artH: 0.62`); liv-lair cushions → `paper-crumple` | B |
| `game/data/text.js` | **`ui.vacuumFirst` (line 135):** "...Duck under a rug corner, the fringe or a magazine with {enter}..." → "**...Duck under a rug corner, the fringe or a fold in the rug with {enter}...**" | B |
| `README.md` | **line 34**, the controls table: "next to a crack, a bottle cap, a door" → "**next to a crack, a hiding spot, a door**" | B |
| `game/data/house.js` | briefs and `hides:` lists: bed-rug (73) `['paper ball']` and its brief's "a bottle cap (hiding spot)" → "a crumpled paper (hiding spot)"; bed-closet (79) `['sock']`; kit-table (156) `['napkin', 'bread crust', 'jar lid']` and its brief; pan-floor (170) `['pasta shell', 'jar lid']` and its brief ("pasta shells and jar lids"); laun-basket (192) `['sock cuff']`; liv-rug (208) `['rug-corner', 'rug-fringe', 'rug-ruck']`; bas-storage (275) `['paint-tin lid', 'floor crack']`; att-trunks (314) `['trunk strap', 'dust-sheet fold']`; Gargy (642) `'under a cushion edge (2)'` → `'a crumpled tissue (2)'`; the lair (684) `['jar lids (4)', 'coin tents (5)']`. Peridot's (634) "a sock on the duct" stays true | B |
| `design/GAME_DESIGN.md` (when built) | the Hide list (line 195: "baseboard cracks, under a bottle cap or a crumb, inside a sock fold...") → "floor cracks, under a jar lid or a bread crust, inside a sock's cuff, a pen pot or a pasta shell, under a dust sheet's fold"; the Rug notes (326-327: "a magazine lying flat", "20 a magazine, 50 the magazine") → "a ruck in the rug"; the lair (451: "Duck under bottle caps and into gaps between coins") → "Duck under jar lids and into the coin tents" | B |

**Converting grid `h` markers to entities** keeps each hitbox (same x, y, w 1; the marker's tile was emptied, and so is a `.`). Only the order of the room's `hideSpots` changes, which matters only where two spots are within reach at once (`_nearHide` takes the first). **No two release spots are closer than 4 tiles** (bath-lair's grout cracks), so no ↓ picks a different spot. tank.js's `hideSpots[0]` is still the log (tank-sand has one hide). stair-foot's duplicate had the same box as the entity that stays. (The reviewer also checked that enemy randomness keys on the enemy's own index, not the entity list's, and that rewind and saves keep no hide state.)

### decor-check (`game/data/decor-scale.js`, `tools/decor-check.mjs`)

- New `hideArt` kinds with **`onSpot: true` and no zones**: sock-cuff, jar-lid, paint-lid, pen-cup, paper-crumple, bread-crust, pasta-shell, coal-lumps, strap-loop, sheet-fold, coin-tent, rug-ruck (and their variants). So none can ever be decor.
- **`family`** (in hide-art.js): `sock-cuff` ↔ `sock-long`. A scenery prop of a hide kind's family keeps **8 tiles** from a spot of that kind (today the nearest pair is bed-closet's, 16 tiles).
- Kinds that stop being hide art become plain scenery: bottle-cap, cork, pebble, banana-slice, hoard-coins, candy-wrapper (the lair's three wrappers stay as hoard decor). `sock`, `magazine` and `cushion` are `retired` (never decor). `hide-log`: on a spot only in tank-sand and bed-lair, plus tank-decor's own log.
- `coil-spring-bottom` / `-top`: role `mechanic`, `of: 'spring'`, `self: true`.
- **New checks:**
  1. every release hide has an explicit art from the table or `CODE_HIDES` (no grid `h`, no default), and every art name exists as a file unless it is in `CODE_HIDES`;
  2. no two hides share an x and y;
  3. a hide's **drawn box** keeps 0.25 tiles from a sign's note box, an item or crumb cache, a door, a save crack, a checkpoint flag, a den door and another hide's drawn box, and its feet are on a top across 80% of its width;
  4. **a seat spring's `seat` fabric covers exactly its spring** (same columns, its row), and no fabric object that is not over a spring is `seat` or `quilt` with a plump top;
  5. **no look `obj` region and no decor covers a free-standing spring's tiles** (they stay unpainted under the coil);
  6. `dryer-vent` decor keeps 8 tiles from a spring.
- `--list` prints each hide: kind, drawn box, opening, and what it stands on and beside.

### Risk to replays

**Art, text and render only.** No tile, hitbox, spring power or entity position changes. The only data changes the sim reads: the grid `h` → entity conversions (same boxes, order only) and stair-foot's duplicate spot removed (same box). `seat: true` is read by the renderer and decor-check only; the look's fabric objects are painted, not solid; text changes don't touch the sim. So every recording must come out **identical**; a difference is a bug in the conversion, not an accepted change.

---

## 6. The build, in two parts (ready to hand off; springs first)

### Part A: #63, springs
1. **Assets:** `coil-spring` (4-5 tries, about $0.25), cut into its two end coils; the frame strip in att-insulation.
2. **Code:** mech-draw.js (three-slice coil, seat dent, no cushion), the painter's spring-tile rule (section 5, item 5), `CODE_HIDES` is not needed yet.
3. **Data:** `seat: true` on the 4 seat springs; the liv-lair and liv-armchair seat looks.
4. **Checks:** decor-check's spring rules (4-6) and `cushion` retired as a spring.
5. **Proof:**
   - headless: `node tools/replay-headless.mjs` (every recording identical; it includes **`zone-06-boss.json`**, Gargy, and `zone-06-path-band.json` / `-glider.json`, which land on the armchair), `entity-test`, `check-world`, `decor-check`, `build-art --check`, `list-assets`;
   - browser: **`node tools/replay.mjs design/solutions/zone-06-boss.json`** and **`node tools/replay.mjs design/solutions/full-run.json`** (end state equal to the recorded one, 0 console errors);
   - screenshots (section 7, springs).
6. **Commit:** "#63: springs at house scale".

**Part A: built (2026-11-28).**
- mech-draw.js: `coilHeight(f, standing)` and `seatDent(f, standing)` (the curves of section 3; f 0 is 0.72 then 0.6 to f 3, f 4 is 1.05 and the fling peaks x 1.3 at f 5, ring-out to f 30; standing: 0.6 rising to a steady 0.82 by f 6); the coil in three slices (props/coil-spring-bottom, -top at the coil's width; 3 middle turns as a helix in code, far halves behind, near halves in front, the painting's geometry and colours from ASSETS.md; a code-only coil if the pictures are missing); a seat's dent (a dark crescent, an ink line and a highlight, 3 tiles wide, at the landing x) and two ink arcs at f 4-12. `springUnder` only runs on a landing, so "standing on it" is read by the renderer from the cricket's feet (grounded, on the spring's row); while standing, `drawMech` returns `{ dip }` and render.js draws the cricket that many px lower (the squashed coil's top, or a seat's 3 px), like the req28 lid dip. `mechArt('spring')`: `seat` → none, else the two end coils.
- render.js classifier: tiles in a non-`seat` spring's box get no paint class (no grey slick block).
- zone-06.js: `seat: true` on the armchair's spring and Gargy's three. look-b.js: the armchair seat split (cushion x 10 w 10 h 1 `seat`, frame and welt cols 6-9 and 20 flat-topped plain `#B86A6E`, the striped base rows 48-51); Gargy's three cushions x 15/26/37 y 14 w 10 h 2 `#A3A66B` quilt `seat` before the base, and the base (row 15) now plain.
- decor-scale.js: `coil-spring-bottom/-top` are `self` mechanic art of `spring`; `cushion` is retired; `SEAT_LOOK_EXEMPT` (the Bedroom's 62 x 10 bedspread, quilted). decor-check.mjs: spring rules 4-6 (seat fabric exactly over its spring and what paints its tiles; `seat` fabric only on a seat spring; no other plump quilted fabric; nothing painted or decor over a coil's tiles; dryer vents 8+ tiles from a spring), negative-tested.
- `tools/spring-shots.mjs`: the springs' screenshots (a real bounce, the sim frozen and stepped). Shots in `.gamegen/req29a/` (not committed).
- Review follow-up: the seat dent made to read (10 px at f 0-4 across 4 tiles, a dark hollow with an ink rim, a shadow under it and a shade along the whole cushion's top; it starts the frame before the landing, with the cricket drawn touching down in it, since the sim bounces on the landing frame itself); stepping or hopping off a spring you stood on rings it back out (`releaseRing`) instead of snapping; the painter leaves a coil's tile unpainted only where the room's grid is open; decor-check reads the look's and the room's paint (as the renderer), and flags plump fabric in any seat's pattern (quilt, stripe), with reasoned exemptions (bed pillows and bedspread, towels, a sock, the Hall runner, the armchair seat's own base); the armchair's frame and welt is a clean small-radius box.
- Left for part B: Gargy's floor hides at 3 and 55 still draw the old `cushion` hide art until they become paper-crumple.

### Part B: #62, hiding spots
1. **Assets:** pilots `sock-cuff` and `pen-cup` (fallback decided here), then the batch and variants (about $1.70).
2. **Code:** hide-art.js, `CODE_HIDES` and its callers (render.js, room-art.js, asset-weight, list-assets, build-art --check), `drawHideSpot` (x and y, opening-centred, outline on the opening), the crack, `drawHideFront` (the roof over the hidden cricket), `drawHiddenOver` through it.
3. **Data, generators and text:** the table above (Part B rows), regenerated and diffed.
4. **Checks:** decor-check's hide rules (1-3), `--list`.
5. **Proof:**
   - headless: `replay-headless` (every recording identical; by name **`zone-00-path.json`**, the tank escape into the log, `zone-03-path.json` (kit-table), `zone-04-path.json` (pan-floor), `zone-06-path-*.json` (the Rug's vacuum), `zone-09-path.json` (bas-storage), `zone-10-path.json` (att-trunks), `zone-lair-boss.json` / `-path.json`, `link-stairs*.json`), `tank-test`, `entity-test`, `check-world`, `gen-reach` (no change), `decor-check` (+ `--list`, `--compare`), `sign-check` (+ `--floats`, `--wrap` for the pan-floor and lair signs and `ui.vacuumFirst`, `--shots`), `build-art --check`, `list-assets`, `asset-weight`;
   - browser: **`node tools/replay.mjs design/solutions/zone-00-path.json`** and **`full-run.json`** twice, end states equal, 0 console errors (also checks no 404 for `crack`);
   - **text sweep:** `grep -rniE "bottle cap|bottle-cap|magazine|cushion edge" game/ README.md tools/make-*.py tools/make-*.mjs` must show only scenery and the Bottle-Cap Raft (the item, Duo's drum line, scenery `bottle-cap` decor, the near lists);
   - screenshots (section 7, hiding spots).
6. **Then** fold the build into GAME_DESIGN (the "when built" row) and ASSETS.md. **Commit:** "#62: hiding spots at house scale".

**Part B: built (2026-11-28).**
- `game/data/hide-art.js`: `HIDE_ART` (art/hide-mouths.json per picture, plus a silhouette `top` per tenth of the width from the PNG's alpha; the kept rug corner and fringe with `anchor: 0.5` so they draw as before; the tank log, same size, placed with its mouth over the spot: drawn centred, its bark hid the hidden cricket and his peek in the escape), `CODE_HIDES = new Set(['crack'])`, `hideArtOf` ('none' and no art are the crack), `hidePicOf` (a kind's `variants` in turn along the room, left to right; a picture name that is not a kind, `paper-crumple-b`, draws itself), `hideBox` (the drawn box, opening and silhouette in tiles). render.js re-exports `hideArtOf` / `CODE_HIDES`; room-art.js preloads `hidePicOf` and skips `CODE_HIDES` (no `crack.webp` request); asset-weight reads room-art; list-assets and build-art --check only scan files.
- render.js: `hideEnt` (x and y), `hideLayout` (the opening's middle over the hitbox's middle), `drawCrack` (a jagged split cut into the floor's top edge, 1.6 x 0.6 tiles, the zone's edge colour to black, a dark sliver with a light far lip: grout white in the Bathroom, a lifted board end in the Attic, chips in the Basement; no glow), `drawHideFront` after the cricket: the picture again **minus its dark opening** (flood-filled from the opening's darkest middle inside the mouth box, cached per picture), a better fit than a flat `mouthTop` cut for the sloped lids and the round or pointed openings (pen pot, coin tent): the cricket shows only inside the opening. In a crack the cricket sits 3 px lower (the tucked pose is about 0.3 tiles tall: 0.4 tiles hid it whole), clipped to above the floor and the split, with the split redrawn over it from 5 px down. `drawHiddenOver` sets the flap the roof uses. The near outline is an ellipse over the opening, at least the ↓ reach wide. **Notes are drawn after the hiding spots** (a house-scale picture under a note's badge would cover it).
- Data (no tile, hitbox or position changed; the grid snapshot of every room is identical except stair-foot's doubled spot): every spot as the audit; grid markers → entities (tank-sand, bed-underbed, bed-rug, bed-closet, bed-lair, kit-stove, stair-flight; stair-foot's duplicate deleted); the decor logs, socks, cap and pebbles under spots removed; bed-closet refilled with a marble (rule 4). `artH` within -25% where a spot needs room: kit-table 8 (1.5) and 72 (1.0) clear of the flags, bed-rug 46 (1.4), liv-lair 3 / 55 (1.5) clear of the doorway; flipped: stu-globe 33, stu-shelves 26 (on the shelf's block), stair-flight 38 (clear of the crumbs), att-trunks 25 and 78 (off the trunks); bed-rug's hide sign `nx: 43` (its badge clear of the paper).
- Text as the table (pan-floor sign, `ui.vacuumFirst`, the lair sign, README, house.js briefs and lists, GAME_DESIGN); entity-test and gen-zone-briefs wording ("the ruck"). `magazine` retired (files deleted).
- decor-scale.js: the 15 pictures `hideArt` `onSpot` with no zones; caps, corks, pebbles, banana slice, wrappers, coins plain scenery; `sock` and `magazine` retired; `HIDE_EXEMPT` (liv-rug 41: the kept #44 rug corner at the flag's foot). decor-check hide rules 1-3 (named kind or crack, no retired or scenery kind such as `cushion`, logs only in tank-sand / bed-lair, the picture exists; one spot per x,y; the drawn silhouette 0.25 tiles clear of flags (the pole as drawn), items, crumbs, doorways, save cracks, den doors and other hides, and clear of the notes' badges as the game places them; on a top across 80%; family scenery 8+ tiles), `--list` prints each spot's box and opening; negative-tested (a cushion, a grid-style spot, a duplicate, a log outside the tank).
- `tools/hide-shots.mjs`: the screenshots (beside, hidden, crops, the special frames). Shots in `.gamegen/req29b/` (not committed).
- The pen pot reads as a tipped tin you walk into, not a step (stu-globe, beside and walking past): no fallback.
- Proof: replay-headless 49/49 identical (full-run.json is the coordinator's); `replay.mjs zone-00-path.json` twice, end states equal, 0 console errors; check-world, entity-test 344/0, tank-test 478/0, gen-reach --check, decor-check 1046/0 (and `--compare`), sign-check (+ `--floats`, `--wrap` 1439/0), build-art --check, list-assets, asset-weight; the text sweep finds only scenery, the Raft, the carrier drum and an armchair magazine-rack comment. Screenshots: all 80 spots beside and hidden at 1920x959 (every one hidden: creatures starting on a spot are moved off for the shot), one per kind per room at 844x390 (full frames; the tool's crops are off at phone size), the specials (bath-door's save crack and hiding crack in one frame, Duchess sniffing at the log with the cricket inside, the vacuum beside the hidden cricket in the ruck at 20, the pen pot walked past). Not caught: the vacuum over the corner at 41 (it reaches the cricket before the shot hides it; the corner is unchanged from #44).
- **Review fixes (after an independent review):** the hidden cricket and its roof are drawn before the creatures and the boss (Duchess's snout no longer slips between the log and its roof; the vacuum's pass keeps its order); `tank.js` bark chips at the bark round the mouth; the roof baked at its drawn size, smooth (the rug corner and fringe were jagged); in a crack the antenna tips and an eye glint show over the lip, and the split narrows to a hairline (less of a funnel); a picture not loaded yet draws a dark arch over its opening (was a crack that clipped the cricket); `hidePicOf` memoised per room; decor-check: no hide art as decor on a spot, the request 29 pictures never decor anywhere (the hoard included), a room the game won't start is a failure; hide-shots crops on the game canvas (phone and boss cameras), creatures moved off the corner at 41 for the vacuum frame, a time strip of the tank escape. Shots in `.gamegen/req29b/fix/`.
- Reads as noted: the crack's hidden cricket shows only as a thin band in the split (the tucked pose is about 0.3 tiles tall); the Rug's ruck is a rug fold lying on the Rug room's dark floor (like the kept corner and fringe).

---

## 7. Proof plan

**Screenshots** at **1920x959 and 844x390** (phone zoom), in `.gamegen/req29/` (not committed), with a small shot script (like `tools/shots-c.mjs`) that places the cricket and sets its state.

**Hiding spots (part B):**
- **Every spot** (80), two frames each at 1920x959: the cricket **beside** it (1.5 tiles left, standing, the outline showing) and **hidden** in it (tucked, 40 frames in). At 844x390: one spot of each kind in each room (about 25 shots), hidden.
- **Before / after contact sheets** per room, one row per spot (old picture | new picture beside the cricket | hidden).
- **Special frames:**
  - the Rug: the vacuum passing over a hidden cricket in the ruck at 20 and the corner at 41;
  - the tank escape: Duchess sniffing at the log, the cricket inside;
  - a crack: the cricket squeezing in (bath-lair 9, att-lair 28, bas-storage 31), and **bath-door with the save crack (16,15) and the hiding crack (28,15) in one frame**;
  - the pan-floor sign and the lair sign each with their first jar lid;
  - kit-table 8 (sign and flag), pan-floor 58 (sign), stu-globe 33 (sign), bed-rug 46 (sign): nothing overlaps;
  - the pen pot with the cricket walking past it (does it look like a step?).

**Springs (part A):**
- att-insulation: the coil at rest with the cricket beside it (**no grey block behind it**), the frame strip of a bounce (f 0, 2, 5, 9, 16, 30) at both sizes, and standing on it with ↓ held;
- liv-armchair: the seat at rest (the cushion exactly over cols 10-19, frame and welt beside it), the dent at f 2 and f 12 of a landing;
- liv-lair: the three painted seats at rest, a bounce, and Gargy's shoved cushion in phase 3;
- **look-alike sweep:** att-insulation's dryer duct and the coil in one frame; every non-seat fabric block (the armchair's back and arm, the footstool at 1,50, Gargy's arms and pouf) beside a seat; **both pillow hills** (the Hall at 54.75, stair-foot at 40.5) in their rooms: does anything not bouncy look bouncy?

**A fresh reviewer per contact sheet answers:**
1. Is it the right size next to the cricket?
2. Does it make sense in this room?
3. Can you tell at a glance the cricket can get into it, and that it's a hiding spot, not scenery?
4. **When the cricket is hidden, does it look inside it (not on top of it)?**
5. Does it cover a sign, an item, a door or a flag?
6. **Could this crack be mistaken for a save crack?**
7. Springs: does it read as springy, and does anything else in the room look like one?

---

## 8. Risks

- **A bigger picture crowds its spot** (a 4.2-wide sock cuff, a 3.4-wide pen pot) into a sign, a flag or decor. Mitigations: decor-check's drawn-box rule, flipping, moving the decor, and the listed hot spots. Fallback: draw it at the low end of ±25%.
- **The pen pot reads as a step or a wall** (2.4 tall). Mitigation: it is a pilot; round top only. Fallback: a paper-clip box lid or a tented index card.
- **The roof redraw over the hidden cricket** cuts it oddly if `mouthTop` is measured badly. Mitigation: measured per pick, checked by reviewer question 4.
- **The coil's three slices don't match** (painted end coils vs code turns). Mitigation: 4-5 tries budgeted, the frame strip at phone zoom. Fallback: the whole coil in code, the painting only for colour.
- **The seat springs read as plain furniture** now that no cushion marks them. Mitigations: only seats are plump and quilted, the dent and arcs show on the first landing, and Gargy's card names the cushions. Fallback: a faint coil glimpsed in a seat's seam (open question 2).
- **Data drift** between generators and room files (req28 found some). Edit the generator, regenerate, diff.

---

## 9. Open questions (decided by the coordinator after review: defaults kept except 4)

1. **Bottle caps stop being hiding spots** (a 2.7 cm cap can't hide a 4 cm cricket; it is drawn 3-4x too deep). **Yes**, replaced by jar lids, paint-tin lids and pen pots; caps stay as true-scale scenery.
2. **Seat springs draw no prop.** **Yes**, the seat squashes (fallback: a coil in a seat's seam).
3. **The spring object: a steel coil** (5 x 2.5 cm, from old furniture). **Yes**.
4. **The Rug's magazines become a ruck in the rug** (`rug-ruck`, an edit of the rug-corner painting). **Changed in review:** a crumpled tissue or a leaf is exactly what a robot vacuum sucks up; a fold in the rug is part of the rug, which it rolls over. Crumpled paper stays for Gargy's den, the kitchen table and the Bedroom rug.
5. **The 'none' gaps become a crack cut into the floor**, with the cricket squeezing in. **Yes**.
6. **The Attic gets two kinds** (trunk-strap loops and dust-sheet folds). **Yes**.
7. **Hides are foreground-style paintings** (crisp outline, no haze). **Yes**.
8. **The lair's coins become coin tents**, its caps jar lids (the sign says so). **Yes**.
9. **Out of scope:** Gargy's throw pillows and pouf are filed as **#64**. Also for the owner, not in this request: the **Bottle-Cap Raft** item is a cricket-sized bottle cap the cricket sits in, the same scale question as the caps here (the hero's 1.6x makes it closer, and it is an item, not scenery).
10. **Test rooms** (zone-98 `et-*`, zone-99 sandbox) take the new default (a crack), **no art work there**.
