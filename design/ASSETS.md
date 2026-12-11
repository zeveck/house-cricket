# House Cricket — assets and spending

## Prices used for estimates

Looked up 2026-11-15 at developers.openai.com/api/docs/pricing.

- **imagegen2 (gpt-image-2.6-flare/sunburst):**
  - $30 per 1M image output tokens
  - $8 per 1M image input tokens (reference images)
  - $5 per 1M text input tokens
  - OpenAI doesn't list a per-image price. Low quality at 1024² is about 824 output tokens (about $0.025). Estimate each image from the `usage` it reports.
- **nanogen** (from its skill): flash-3.1 is $0.034 at 1K and $0.050 at 2K; pro is $0.134.
- **audiogen** (from its skill): music about $0.30 a minute; a sound effect about $0.12.

## Budget

- **Mockups** (the shared design): $3.93 of a $10 allowance (raised from $5 in request 2).
- **Build assets** (request 9, $50 budget) and later issues: everything below.
- **Running total: about $32.43** = $3.93 mockups + $10.89 audio + $2.10 scenes + $1.87 objects + $2.00 geckos + $0.30 orchestrator fixes + $2.25 crickets B + $3.97 crickets A + $0.05 final-review fixes + $1.37 issue #6 + $2.10 issues #25/#26 + ~$0.07 issue #46 + ~$0.80 issue #47 + ~$0.63 request 24 item 2 (the vacuum) + ~$0.10 request 24 items 3-4 (far-a-clear). + ~$0.52 request 28 part B (the big dehumidifier and its hum) + ~$0.50 request 28 part C (7 set-piece paintings and the spoon re-roll) + ~$0.15 request 29 part A (the coil spring) + ~$0.95 request 29 part B (15 hiding-spot pictures) + ~$0.28 request 31 (#64: popcorn and the card box) + ~$1.74 scale pass batch 1 (#68-#70: fight props, friends, slabs, and the two extras) + ~$4.07 scale pass batch 2 (#71-#75: room swaps, 12 far paintings, and the oven front) + ~$2.23 scale pass batch 3 (#77-#79, the fireplace and the bench bracket) + ~$1.88 scale pass batch 4 (#80 parts A-C, #81 Barty) + ~$0.15 batch 4 part F (Nana) + ~$0.20 issues #86/#91 (Nana's tail, the tea chests) = **about $45.10**. (The old line said $27.36 for the first eight items; they add up to $27.31.)

| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| mock-pip (style anchor) | design/mockups/pip.png | imagegen2 medium 1536×1024, transparent | strict-profile house cricket, no antennae/cerci | 2 (take 2 kept: bigger hind legs) | $0.07 (1132 output tokens each) |
| mock-duchess | design/mockups/duchess.png | imagegen2 medium 2048×1152, transparent, Pip as style ref | leopard gecko, tail straight out, scary-friendly | 1 | $0.05 |
| mock-bedroom (scene anchor) | design/mockups/bedroom.jpg | nanogen gemini-3.1-flash-image 2K (2752×1536) | bedroom from floor level, tank glow | 1 | $0.05 |
| mock-carrier (stage 3) | design/mockups/carrier.jpg | nanogen 3.1 flash 2K, bedroom + Pip refs | cricket keeper turned cricket town | 1 | $0.05 |
| mock-story-tongs (opening panel 3) | design/mockups/story-tongs.jpg | nanogen 3.1 flash 2K, Pip + Duchess + bedroom refs | tongs lower toward the cup | 1 | $0.05 |
| mock-title | design/mockups/title.jpg | nanogen 3.1 flash 2K, Pip + Duchess + bedroom refs | Duchess looms over Pip | 1 | $0.05 |
| mock-bigtok | design/mockups/bigtok.png | imagegen2 medium 1024×1536, transparent, Pip + Duchess style refs | tokay rearing on a wall, bellowing | 1 | $0.05 |
| mock-soot | design/mockups/soot.png | imagegen2 medium 1024², transparent, Pip style ref | chimney swift clinging, exasperated | 1 | $0.05 |
| mock-katy | design/mockups/katy.png | imagegen2 medium 1536×1024, transparent, Pip style ref | katydid, leaf wings, no antennae | 1 | $0.04 |
| mock-cricket-pip | design/mockups/crickets/pip.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | Pip anchor edited to add antennae + cerci | 1 | $0.05 |
| mock-cricket-katy | design/mockups/crickets/katy.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | Katy edited to add long antennae | 1 | $0.05 |
| mock-cricket-stripe | design/mockups/crickets/stripe.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | banded cricket, sprinter | 1 | $0.05 |
| mock-cricket-duo | design/mockups/crickets/duo.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | two-spotted, glossy black, yellow spots | 1 | $0.05 |
| mock-cricket-frost | design/mockups/crickets/frost.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | snowy tree cricket, pale, calm | 1 | $0.05 |
| mock-cricket-hump | design/mockups/crickets/hump.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | camel cricket, wingless, toothpick drumstick | 1 | $0.05 |
| mock-cricket-jam | design/mockups/crickets/jam.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | Jamaican field cricket, waving | 1 | $0.05 |
| mock-cricket-rin | design/mockups/crickets/rin.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | bell cricket, glassy wings (take 2: black head) | 2 | $0.10 |
| mock-cricket-digby | design/mockups/crickets/digby.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | mole cricket, shovel legs, short antennae | 1 | $0.05 |
| mock-cricket-mote | design/mockups/crickets/mote.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | ground cricket, tiny and fuzzy | 1 | $0.05 |
| mock-cricket-chip | design/mockups/crickets/chip.png | imagegen2 2.6-flare medium 1536×1024, transparent, Pip style ref | house cricket with a chipped wing | 1 | $0.05 |
| mock-cast ×20 | design/mockups/cast/ | imagegen2 2.6-flare medium, transparent; geckos at 1536×1024 (Nana at 1024×1536) with Pip + Duchess refs; others at 1024² with the Pip ref | 8 geckos, Sir Bartholomew, Peeper, Velvet, Beep, 8 recruits | 22 (Weft and Dot retried: anatomy, no red cross) | $1.33 |
| mock-enemies ×20 | design/mockups/enemies/ | imagegen2 2.6-flare medium 1024² (beetle 1536×1024), Pip style ref | 18 bonkable critters, darkling beetle, robot vacuum | 22 (cockroach and centipede retried for anatomy) | $1.20 |
| mock-dragons-lair | design/mockups/dragons-lair.jpg | nanogen 3.1 flash 2K, Barty + Pip + bedroom refs | the bearded dragon's hoard | 2 (the second edit removed real brand logos from bottle caps) | $0.10 |
| mock-cast fixes | design/mockups/cast/{shelly,lashes,kite,rolo}.png | imagegen2 2.6-flare medium (Shelly and Lashes as edits of their own picture) | person's notes: Shelly's extra head eyes, Rolo's anatomy and apron, Kite's anatomy, Lashes' fifth leg | 4 | $0.22 |

**Measured:** imagegen2 2.6-flare medium is about $0.035 per 1536×1024 image (1132 output tokens), well under the $0.08 estimate. nanogen 3.1 flash 2K comes back at 2752×1536.

## Build assets (request 9, $50 budget)

### Audio (audio helper, 2026-11-16): $10.89
- **15 music tracks** in `game/assets/audio/music/` ($5.73), one try each:
  - zones are about 77–80 s, not 90 s, to stay within the share;
  - silence trimmed and levelled; less than 1% of each track's energy is above 2.5 kHz.
- **40 sound effects** in `game/assets/audio/sfx/` ($5.16, 43 tries).
- **Loop gains to apply in code:** vacuum +12 dB, dryer-hum +25 dB, rain-roof +18 dB, furnace +16 dB.
- **Boosted +24 dB, may be a little noisy:** land, wall-cling, raft-splash, gecko-snore.
- Full list: `.gamegen/candidates/audio/LIST.tsv`.

### Scenes (scenes helper): $2.10
- **Paintings:** 21 far paintings (2 per zone, plus the tank and the chimney), 4 Carrier shells, 8 story panels, the title and the lair, in `game/assets/bg/`, `story/`, `title.webp` and `lair.webp`.
- **Notes for the build:**
  - bedroom far-a has a light floor band in its bottom third, so pair it with a code floor;
  - flip alternate chimney tiles vertically to hide the seam;
  - the Carrier box frame shifts slightly between shells, so set object slots per stage.

### Objects (objects helper): $1.87
- **Enemies:** 20 enemies × 2 frames, plus flipped frames for the 18 critters.
- **Pickups and props:** 14 items, 54 props.
- **Carrier and UI:** 23 Carrier objects, 6 terrain swatches, 5 UI blots, a panel and the app-icon source.
- All on 2.5-flare medium, except the icon. The cost log is `.gamegen/candidates/objects/costs.log`.

### Geckos and talking characters (gecko helper): $2.00
- **Geckos:** 10 geckos, each with idle, strike and sleep frames plus a tail and leg rig (`meta.json`, from `tools/split-gecko.py`).
- **Sir Bartholomew:** 4 parts.
- **Talking characters:** 12, each with a talk frame.

### Orchestrator fixes: $0.30
- **Kite's glide pose:** two open eyes, no wink. Geckos without eyelids can't wink; it took 2 tries.
- **Sir Bartholomew:** round pupils on all 4 of his pictures, since bearded dragons have round pupils. The mockups were updated to match.

### Crickets B (jam, rin, digby, mote, chip): $2.25
- **Per cricket:** base, portrait, 4-frame idle (5 fps) and 4-frame run (10 fps) loops from anim8gen, 10 poses (Digby also has dig), and anchors.json.
- **Shrunk poses:** some poses carry `"fit": k` in anchors.json; draw them at 1/k.

### Crickets A (pip, stripe, katy, duo, frost, hump): $3.97
- **Per cricket:** base, portrait, idle and run loops, 10 poses and anchors.
- **Pip:** also has jump, kick, chirp, hide and peek loops.
- **Pose scales:** these are in `poses/fit.json`. The orchestrator wrote one for crickets B as well, from their anchors.

### Final-review fixes: about $0.05
- `bg/z01-bedroom/far-c.webp` (the Rug room's own painting, plus a phone copy). Made with imagegen2, using the bedroom painting as the style reference.

### Polish pass [polish-V]: $0
- `sprites/geckos/bigtok/portrait.png`, `sprites/geckos/nana/portrait.png`: face portraits for the Ready? card and dialogs, cropped from each rig's `idle.png` (soft fade at the bottom edge). No generation.

### Issue #6, the feeder cup and the pet-store cup: about $1.37
| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| cup-open a-d | .gamegen/candidates/i6/cup-{a,b,c,d}.png | imagegen2 2.6-flare medium 1536×1024, transparent; Pip anchor + feeder-cup refs | open pet-store cricket cup from the side: clear + egg crate (a), frosted white + egg crate (b), amber-clear + bran and potato (c), clear + egg crate + lid leaning (d) | 4 (came out about 2:1, too tall for the 6×2-tile cup) | $0.20 (1132 out, 1896 image in each) |
| cup-open a2-d2 | .gamegen/candidates/i6/cup-{a,b,c,d}2.png | imagegen2 2.6-flare medium 1536×1024, transparent; each first take + Pip anchor as refs | the same cup, a third as tall as it is wide | 4 | $0.24 (1132 out, about 3000 image in each) |
| cup-final (B, picked) | art/props/feeder-cup-open.png (cup-b2), feeder-cup.png (lidded), feeder-cup-tipped.png (upside down), cup-tab.png, cup-tab-pulled.png | imagegen2 2.6-flare medium, transparent; cup-b2 + Pip anchor refs | the lidded tub (lid fits the rim), knocked over upside down (3 tries: the first two came out too tall or with an open top; the third repainted a flipped copy of the lidded tub), front-view pull tab and pulled tab | 6 | $0.39 |
| store-cup | art/props/store-cup.png, store-cup-tipped.png | imagegen2 2.6-flare medium, transparent; a crop of open-1's front cup + Pip anchor (tipped: store-cup as ref) | the white paper cricket cup of the opening panels, lidded; the same cup tumbling, lid popping off | 2 | $0.13 |
| open-3 edit | game/assets/story/open-3.webp | nanogen 2.1 2K edit of the old panel, with cup-b2 and store-cup as refs | store cup on the tank's mesh lid, the tongs lowering Pip into the feeding tub (2 takes, then a second turn to open the mesh under the hand and widen the tub) | 3 | about $0.24 (2.1 isn't priced in the skill; counted like 3.1 flash 2K plus thinking) |

| open-4 edit | game/assets/story/open-4.webp | nanogen 2.1 2K edit of the old panel, with open-3 and store-cup as refs | only the falling cup: the white store cup with its lid popping off (2 takes; kept the one that keeps the cup's spot and size) | 2 | about $0.16 |

Issue #6 total: about $1.37 ($0.45 candidates + $0.76 final + $0.16 panel 4).

### Issues #25/#26, Duchess's animation and the opening chase's sound: about $2.10

Images ($1.23): anim8gen packages `.anim8gen/runs/duchess-{run,pounce,wake,tongue}/` (candidates.jsonl has every prompt and its usage), imagegen2 gpt-image-2.6-flare medium 1536×1024, native alpha, `--no-history`; the reference is her tailless body (`duchess-notail-clean.png`: `duchess-notail-canvas.png` with the hidden tail's colour cleared), plus the previous accepted frame. Each image is about $0.047 with one reference and $0.060 with two (1132 output tokens, about 1600 image input tokens per reference).

| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| duchess run | art/sprites/geckos/duchess/anim/run/00-05.png | anim8gen / imagegen2, as above | a low belly-to-sand scramble, near legs reaching and pushing in turn, tailless, facing left, no prey, mouth closed | 8 (frame 5 twice: lost her teeth, then her eye came out too big) | $0.46 |
| duchess pounce | anim/pounce/00-03.png | the same | crouch, launch (stretched), airborne (jaws opening), land (belly down, jaws shut) | 6 (launch and airborne again: the hips came out thin, so the code tail looked too fat) | $0.35 |
| duchess wake | anim/wake/00-01.png | the same | head jerks up, then eye wide | 2 | $0.11 |
| duchess tongue | anim/tongue/00-02.png | the same | tongue flick, lip-lick, settle | 6 (all three again, asked to keep her idle stance) | $0.32 |

Audio ($0.87): audiogen, creator plan (no credit line). Loudness measured in Chromium (decodeAudioData, BS.1770 integrated LUFS) since there's no ffmpeg here, so levels are set in code (audio.js) rather than in the files:

| ID | File | Tool | Prompt (short) | Tries | Est. cost | LUFS / peak (file) |
|---|---|---|---|---|---|---|
| chase cue | game/assets/audio/music/chase.mp3 | audiogen music 30 s, instrumental | 132 BPM, D major, pizzicato strings, low clarinet stabs, soft timpani, no intro | 1 | $0.15 | -16.0 / -1.2 dBFS; MUSIC_DB -2 dB (the tracks run -15 to -22, boss -19.8, title -17.2) |
| gecko-skitter | sfx/gecko-skitter.mp3 | audiogen sfx 2 s `--loop` | a lizard running on sand, continuous patter | 2 (take 1 was 3 sparse bursts) | $0.24 | -32.5 / -15.0; LOOP_DB +12 (like the other loops) |
| pounce-land | sfx/pounce-land.mp3 | audiogen sfx 0.7 s | soft heavy belly thump into sand, grainy hiss | 1 | $0.12 | -28.0 / -7.8; levelled +9.7 at decode |
| gulp | sfx/gulp.mp3 | audiogen sfx 1 s, then whole MP3 frames trimmed (no re-encode) | a wet but clean cartoon gulp, then a contented "mm" | 2 (take 1 was 0.3 s of sound with 0.3 s silence each side) | $0.24 | -13.8 / -1.4; 0.78 s |
| relief-sting | sfx/relief-sting.mp3 | audiogen sfx 3 s | harp and music box resolving on D major | 1 | $0.12 | -18.6 / -2.9; levelled +6.4, trim -4 |

gecko-snore (re-checked, unchanged): -19.0 LUFS, peak -5.3 dBFS, 1.9 s. It is one snore decaying smoothly from -16 to -46 dBFS (50 ms RMS), with no steady hiss floor under it, so the +24 dB boost didn't leave audible noise; in game it is levelled +6.7 and trimmed -6.

- Issue #46 (2026-11-22): `bg/z01-bedroom/far-a-asleep.webp` (+ phone copy), Duchess asleep in her tank, one nanogen 1K edit of far-a (only the gecko, blended back in): about $0.07.

## Request 24, items 3 and 4: Duchess's tank in the backgrounds, Katy's hammock (2026-11-22)

Candidates and scripts in `.gamegen/candidates/req24/`.

| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| far-a-clear | bg/z01-bedroom/far-a-clear (+ -phone, 1920x1072 like far-a-phone) | nanogen 2.1 2K 16:9 edit of far-a's tank corner (1376..2752 x 100..874), downscaled and blended back where it changed (feathered, fading out before the crop's edge): `blend_clear.py` | remove the glass tank, the gecko, the clamp lamp and cord and the warm glow; the dresser top bare; continue the cool night wall; keep everything else | 1 | $0.10 |
| shell-0-asleep | bg/carrier/shell-0-asleep | no generation: `find_patch.py` found far-a in shell-0 at scale 1.0, offset 0; `shell_asleep.py` fits the plastic's haze (k per channel + a smooth offset map) and lays haze(far-a-asleep) into the asleep patch, then the plastic's seam line back over it | - | - | $0 |
| hammock layers | carrier/leaf-hammock-posts, -back, -front (431x311, the old art's canvas) | no generation: `split_hammock.py` cuts carrier/leaf-hammock.webp along the sling's cord (posts and forks; the whole sling; the sling below the cord, the front lip) | - | - | $0 |

Request 24 items 3 and 4 total: about $0.10 (one nanogen 2K edit; the price for 2.1 at 2K isn't listed, so 3.1 Flash's $0.05 rounded up for thinking tokens).

## Issue #47: Big Tok readable at a glance (2026-11-22)

Five one-frame poses for the rig (`art/sprites/geckos/bigtok/anim/<pose>/00.png` -> `game/assets/sprites/geckos/bigtok/anim/<pose>/00.webp`, registered with `tools/split-gecko.py --frame bigtok <pose>/0 <png> eye=x,y mouth=x,y`). Each is a nanogen edit (gemini-nano-banana-2.1, 1K, 1:1) of the top 678x678 of `idle.png` on a flat #00ff00 key (`sleep.png`'s top as the closed-jaw reference for watch); only the head and throat (plus the decoy) were blended back into the untouched idle canvas (feathered mask; edge-only despill that keeps the brown outline), so his body, spots, arms and size are the idle's own. Candidates and the blend in `.gamegen/candidates/bigtok/`.

| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| bigtok watch | anim/watch/00 | nanogen 2.1 1K edit (idle head + sleep head) | mouth shut in a flat line, no smile, eye wide and watchful | 1 | $0.07 |
| bigtok aim | anim/aim/00 | nanogen 2.1 1K edit (of the watch take) | head tucked, mouth shut, slit pupils, brow lowered, looking down | 2 (take 1: heavy-lidded, read as bored) | $0.14 |
| bigtok chew-cork | anim/chew-cork/00 | nanogen 2.1 1K edit (watch take + props/cork) | cork crosswise in clamped jaws, cheeks bulging, eyes squeezed | 1 (painted ~1.9x the prop) | $0.07 |
| bigtok chew-spoon | anim/chew-spoon/00 | the same (+ props/wooden-spoon) | small spoon crosswise, bowl and handle poking out | 2 (take 1: the spoon ~2.9x, across his arm, eyes went grey) | $0.14 |
| bigtok chew-sponge | anim/chew-sponge/00 | the same (+ props/sponge) | sponge clamped crosswise | 1 (~1.65x; the green scrub side kept by keying on green-over-red/blue, not distance) | $0.07 |
| gecko-chew | audio/sfx/gecko-chew.mp3 | audiogen sfx 0.6 s, influence 0.6 | muffled wet squelch-crunch, a lizard chewing a cork, mouth shut | 1 | $0.12 |
| gecko-spit | audio/sfx/gecko-spit.mp3 | audiogen sfx 0.7 s, influence 0.6 | short wet comic "ptoo", lip pop then wet whoosh | 1 | $0.12 |

Measured in Chromium (decodeAudioData, 50 ms RMS): gecko-chew 0.60 s, peak -13.3 dBFS, two short squelch/crunch blips (~0.1 s above -40 dB), so the decode levelling lifts it (+12 dB cap) and it plays at gain 0.4, under gecko-chomp (peak -3.5, -20.9 dB active); gecko-spit 0.68 s, peak -0.6 dBFS, -15.5 dB over 0.45 s (a pop then a wet tail), played at 0.8. Both 128 kbps stereo MP3 like the rest.

Issue #47 total: about $0.80 (8 nanogen edits at ~$0.07, 2 sound effects).


## Request 24, item 2: the robot vacuum to scale (#44) (2026-11-22)

All nanogen (gemini-nano-banana-2.1, 1K, `--transparent` on the #ff00ff key, then an edge despill that pulls magenta out of the outline), candidates in `.gamegen/candidates/req24/`. PNGs in `art/`, built with `tools/build-art.py`.

| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| vacuum 0 | sprites/enemies/vacuum/0 (1024x237, mirrored to face left) | nanogen 2.1 1K 4:1 edit of the old 3/4 frame 0 | the same vacuum in pure side profile, a low disc ~3.5:1, the blue ring as a line on top, bumper, wheels, side brushes | 1 | $0.07 |
| vacuum 1 | sprites/enemies/vacuum/1 | nanogen 2.1 1K edit of the new frame 0 | the side brushes a quarter turn on; the edit drifted the body ~1%, so only its brushes (below the body line, feathered) were blended onto frame 0 | 1 | $0.07 |
| vacuum-dock | props/vacuum-dock (556x512) | nanogen 2.1 1K, refs: the new vacuum, tv-remote | side-on charging dock: an upright tower, a green charge light (blinked in code), a flat base plate | 2 (take 1: a wedge like a doorstop) | $0.14 |
| dehumidifier | props/dehumidifier (367x512) | nanogen 2.1 1K, refs tv-remote, book-spine | a squat cream dehumidifier, slatted grille, tank window, small green light | 1 | $0.07 |
| magazine | props/magazine (1024x229) | the same refs | a magazine lying flat, one end curled up like a low tent, abstract cover, no text | 1 | $0.07 |
| rug-corner | props/rug-corner (800x319) | the same refs | a terracotta and cream woven rug's corner lifted into a low arch, a few tassels | 1 | $0.07 |
| rug-fringe | props/rug-fringe (800x285) | nanogen 2.1 1K, ref: the rug-corner take | a stretch of the same rug's edge, rippled, a dense row of cream tassels | 2 (take 1: no image returned) | $0.14 |

Request 24 item 2 total: about $0.63 (9 calls).


## Request 28, part B: the Hall's dehumidifier at true size (#58) (2026-11-27)

Request 28 budget $20; part B estimate $1.45; spent **about $0.52**. Candidates in `.gamegen/candidates/req28b/`. Not wired in yet (part B's code).

| ID | File | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| dehumidifier-big | art/props/dehumidifier-big.png (1275x2276, cropped to its alpha box) -> props/dehumidifier-big.webp (908x1620; `art/max-size.json` 1620 = 1.5x its 1080 px drawn height at 1920x1080) | imagegen2 gpt-image-2.6-flare high 1536x2304, native alpha; refs: take 1 old `props/dehumidifier.png` + a crop of `bg/z01-bedroom/far-b` (the rocket and kite, the Hall's far painting); take 2 take 1 + the same crop | tall cream dehumidifier, 3/4 front, rounded shoulders, carry-handle hump, top louvres, wide slatted intake grille low front-left, tank window right, green light, 4 casters; background piece: thin light sepia ink, loose wet wash, lavender shadow side; no text | 2 (take 1: right shape but dark, clean foreground-style ink; take 2, a loose repaint of it, kept) | $0.16 (2095 out + 1472/2272 image in each) |
| dehumidifier-hum | game/assets/audio/sfx/dehumidifier-hum.mp3 (6.0 s, 128 kbps stereo, like dryer-hum) | audiogen sfx 6 s `--loop`, influence 0.6 | a home dehumidifier: soft airy mid-range fan whoosh, faint even plastic buzz, no low rumble, no knocks | 3 (take 1: steady but 41% of its energy under 100 Hz; take 2: a +20 dB knock at 3.85 s) | $0.36 |

Drawn size: decor `dehumidifier-big` at h 18 tiles (720 px at 1280x720); at the cropped aspect (0.560) that is about **10.1 tiles wide**, not the 12 the plan took from the 2:3 canvas. The grille's slats sit at about 4-59% of the width and 5-20% of the height up from the bottom (about 0.9-3.6 tiles above the floor, the casters below them), so nudge x by screenshot to line it up with the loud zone (cols 6-12).

The hum, measured from the decoded MP3 (miniaudio, no ffmpeg here): peak -27.6 dBFS, RMS -41.1 dBFS (dryer-hum is -44.5), 50 ms RMS steady within ±0.7 dB; energy 0-100 Hz 19%, 100-300 Hz 26%, **300 Hz-1 kHz 42%, 1-2 kHz 9%, 2-4 kHz 3%** (dryer-hum: 89% at 100-300 Hz). Loop seam: no step or 5 kHz+ burst at the wrap (5 ms RMS above 5 kHz at the seam -68.7 dB, median -69.1). LUFS in Chromium and the in-game `loopDb` are left for the part B build, by ear.


## Request 28, part C: set-piece paintings at house scale (#59) (2026-11-27)

Request 28 budget $20; part C estimate $5.35; spent **about $0.50** (13 images, $0.48 from the reported `usage`, rounded up; the last 2 are the spoon re-roll below). Candidates, prompts (`p-*.txt`, `common.txt`), zone style crops and `costs.log` in `.gamegen/candidates/req28c/`. All imagegen2 gpt-image-2.6-flare, native alpha, `--no-history`; refs: the kind's old prop (subject) + a crop of the zone's far painting (style). Every pick is cropped to its alpha box (+2 px) in `art/props/`, capped in `art/max-size.json` at 1.5x its largest drawn size at 1920x1080 (60 px a tile), and built with `tools/build-art.py`. Placed by the part C build (design/changes/req28-decor.md, its "Built" note); the faucet-handle and drawer-pull caps were raised to 406 and 354 px there.

**Pilot (sock-long, laun-stairs):** medium vs high, same prompt and refs. Both read well hazed 0.25 over the Laundry far painting (PIL mock, `mock-sock.jpg`); high adds a fuzzy knit texture (more foreground detail) for ~$0.005 more, medium has the softer, smoother wash closer to the far paintings, so **medium** was used for the batch. Output tokens at medium are only 598 for 2304x768 (about $0.03 an image with two refs).

| ID | File (source -> served) | Draw height (tiles) and width | Refs | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|---|
| sock-long | props/sock-long 2242x437 -> 1272x248 | h 2.2-2.75 -> 11.3-14.1 wide (aspect 5.13: at the plan's 10.5 long, h 2.05) | sock.png + Laundry far-a crop | the striped sock lying long and slumped, cuff left, lumpy top | 2 (pilot: medium kept, high not used) | $0.07 |
| pillow-hill | props/pillow-hill 2270x513 -> 1350x305 | aspect 4.42 with the tassels: **h 3.0-3.4 for the plan's 13.5-15 wide** (h 4.5 would be 20 wide) | throw-pillow.png + Bedroom far-b crop | the pink tasselled pillow slumped into a hill, bottom flat on the floor, tassels on the floor | 2 (take 1: rounded bottom, the body floated above its tassels) | $0.07 |
| book-row | props/book-row 1462x2213 -> 565x855 | h 8.5-9.5 -> 5.6-6.3 wide | book-spine.png + Study far-a crop | 4 upright hardbacks, uneven tops, the last leaning, no titles | 1 | $0.07 |
| book-tent | props/book-tent 2270x646 -> 951x271 | aspect 3.51: 9 wide at h 2.55 (h 3 -> 10.5 wide) | book-spine.png + Study far-a crop | an open book face-down, a peaked tent, pages fanned under | 1 | $0.03 |
| spice-rack (replaced) | props/spice-rack 1322x1107 -> 536x449 | h 5 -> 5.95 wide (kit-counter h 3.5 -> 4.2). **Aspect 1.19, was 1.45:** existing placements draw narrower until part C re-places them | spice-rack.png + Pantry far-a crop | the same two-tier rack, 6 jars, front-on, no labels | 1 | $0.05 |
| remote-side | props/remote-side 1696x261 -> 630x97 | aspect 6.5: **h 1.08 for 7 long** | tv-remote.png + Living far-b crop | the remote lying flat, side-on, a row of button bumps (one bigger) | 3 (take 1: a battery hole with springs, noisy; take 2: 8.9:1, read as a ruler) | $0.09 |
| wooden-spoon (replaced, re-rolled 2026-11-28) | props/wooden-spoon 2238x348 -> 1080x168 | **aspect 6.43: h 1.87 for 12 long** (h 1.8 -> 11.6 long). Lies flat: the handle's underside and the bowl's low point share one bottom line (85% of the length within 3% of the height of it); the bowl's rounded back curves up at the right end, and the top rises gently from the handle to the bowl rim (no long flat top) | wooden-spoon.png (the first pick) + Kitchen far-b crop | a true side profile lying flat, bowl's rounded back on the ground, handle along the ground | 3: take 1 (`spoon-a`, kept first) was a top-down view that read as a floating ledge in kit-stove (fresh review); `spoon-side-a` was a thin edge-on paddle, 20:1, read as a spatula; `spoon-side-b` (kept) reads as a spoon (hollow showing) but its handle rose about a quarter of its height off the ground, so `flatten3.py` bent only the handle down (per-column shift, smoothed, left of the bowl's low point) onto the bowl's ground line | $0.03 + $0.08 |

Style check: hazed 0.25 over the Study and Living far paintings (`mock-study.jpg`, `mock-living.jpg`, `mock-both.jpg`), all sit under the far painting's ink weight with soft washes; the spice jars are the most saturated piece (haze will soften them). All alpha edges are clear (no pixels on the canvas border), no text.


## Request 29, part A: the coil spring (#63) (2026-11-28)

Plan estimate $0.25 (4-5 tries); spent **about $0.15** (4 images). Candidates, prompts (`p-coil*.txt`, `common.txt`), the slicing scripts (`slice2.py`) and the frame-strip mock (`coilmock.py`, `coil-strip-1920.jpg`, `coil-strip-844.jpg`) in `.gamegen/candidates/req29/`. imagegen2 gpt-image-2.6-flare medium 1536x768, native alpha, `--no-history`; refs: props/bottle-cap.png (metal, ink weight) + a crop of `bg/z10-attic/far-b` (the attic palette).

| ID | File (source -> served) | Tool | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| coil-spring (painting, not shipped) | `.gamegen/candidates/req29/coil-d.png` (1162x728 alpha box, aspect 1.6) | imagegen2 medium 1536x768 | a low wide steel compression spring on end, thin wire (1/30 of its width), flat closed end coils, 3 open sloping turns, nearly side-on so each turn is a flat ellipse | 4: `coil-a` stacked separate rings like washers, square; `coil-b` a helix but fat wire (6.5% of the width), squat 1.26:1; `coil-c` (coil-b as a ref) copied it; **`coil-d` kept**: thin wire, clean flat top ring (its middle has a loose wire end, but only the end coils are used) | $0.15 |
| coil-spring-top | art/props/coil-spring-top.png 1152x198 -> props/coil-spring-top.webp 186x32 | cut from coil-d | the top end coil, cut along its wire's centre line (a 29 px band around a fitted ellipse, tighter at the lower right where the next turn joined) | - | - |
| coil-spring-bottom | art/props/coil-spring-bottom.png 1152x198 -> 186x32 | the top coil mirrored left-right, 10% darker | the painting's bottom coil had the fourth turn's front laid over its back arc, so it couldn't be cut clean; seen a little from above, both end coils are the same ellipse | - | - |

**The full painting is not shipped:** the game draws only the two end coils (mech-draw.js `mechArt('spring')`), so `coil-spring.png` stays in the candidates folder rather than building an unused WebP.

**Geometry for the code-drawn middle turns** (fractions of a slice's width W; both slices are the same shape): wire centre-line ellipse **rx 0.475 W, ry 0.061 W**, centred (0.50 W, 0.50 of the slice's height, so `join: 0.5` puts the open turns on the ring's centre line); the wire with its ink is **0.043 W** thick (steel core about 0.036 W: **2.9 px at 1280 for an 80 px coil**, 2.2 px of sepia ink around it). Colours sampled from the painting: ink **#432612** (the sprite line's sepia, not blue-black), far half **#817163**, near half **#B4ACA1**, shine **#E2DCD3**. The painting is a warm, slightly rusty grey, not blue steel; the strip mock with these values matches the painted rings (with the cooler blue-grey turns they read as a different metal).

Cap: `art/max-size.json` 186 px (the coil is drawn 2 tiles = 120 px wide at 1920x1080, up to 3% wider squashed; x 1.5). Drawn height of each slice at 1280x720: about 14 px for an 80 px coil, so the rest height (1 tile, 40 px) holds both rings plus about 12 px of open turns; squashed x 0.6 the turns close up. Frame strip (f 0, 2, 5, 9, 16, 30, standing) at 1920x959 and 844x390 in the candidates folder: reads as a spring at both, the cricket (1.6 tiles) clearly smaller than the 2-tile coil.


## Request 29, part B: hiding spots at house scale (#62) (2026-11-28)

Plan estimate $1.70; spent **about $0.95** (23 images from the reported `usage`, rounded up). Candidates, prompts (`p-*.txt`, `common-hide.txt`), zone style crops, `costs.log`, the mouth masks (`m-*.jpg`, `mouth-sheet.jpg`) and mocks beside the cricket (`mock-pilots.jpg`, `mockA/B/C.jpg`) in `.gamegen/candidates/req29/`. All imagegen2 gpt-image-2.6-flare medium, native alpha, `--no-history`; refs: the old prop it replaces (ink weight) + a crop of the zone's far painting (palette), or the pick for edits and variants. The prompt is the foreground-prop line (bold firm sepia outline, full colour, crisp, no haze, side view a little from above, "a dark opening at the bottom front, big enough for a cricket, facing the viewer", flat bottom, nothing else in the picture). Every pick cropped to its alpha box (+2 px) into `art/props/`, capped in `art/max-size.json` at 1.5x its largest drawn size at 1920x1080 for the suggested height (rug-ruck +12% for the vacuum flap), built with `tools/build-art.py`: 15 WebPs, 229 KB in all.

**Openings:** `art/hide-mouths.json` has, per kind, `mouth` (the opening's left and right) and `mouthTop` / `mouthBottom` (fractions of the PNG's width and height, measured from the largest dark region away from the outline; masks checked by eye), a suggested draw height `h` and the width and opening at that height, for `game/data/hide-art.js`.

| ID | File (source -> served) | Refs | Prompt (short) | Tries | Suggested h (tiles) -> w; opening w x h | mouth / mouthTop | Est. cost |
|---|---|---|---|---|---|---|---|
| sock-cuff (pilot) | props/sock-cuff 2296x864 -> 384x145 | sock.png + Laundry far-a | oatmeal sock, rust heel and toe, bunched, ribbed cuff stretched wide open at the left | 2 (`sock-a`: lovely but the cuff only 1.2 tiles wide) | 1.6 -> 4.25; 1.63 x 0.79 | 0.076-0.459 / 0.398 | $0.08 |
| sock-cuff-b | props/sock-cuff-b 2268x869 -> 376x144 | sock-cuff + Laundry | the same sock heaped the other way, cuff at the right | 1 | 1.6 -> 4.18; 1.60 x 0.78 | 0.531-0.914 / 0.430 | $0.04 |
| pen-cup (pilot) | props/pen-cup 1252x750 -> 362x217 | bottle-cap.png + Study far-a | teal tin pen pot tipped on its side, level on the floor, big dark round mouth facing us at three-quarters, pencil stub beside it | 2 (`pencup-a`: rolled at an angle, the far end in the air, the pencil across the mouth) | 2.4 -> 4.0; 1.57 x 2.08 | 0.189-0.580 / 0.101 | $0.09 |
| jar-lid | props/jar-lid 2203x824 -> 302x113 | jar-lid take 2 + Pantry far-a | gold jam-jar lid, knurled straight rim, upside down, propped steeply on a sugar cube: a big dark wedge under its raised left side | 3 (`jarlid-a` with the cap as ref came back a crimped giant bottle cap; `jarlid-b` a jam-jar lid on a pea, but the gap low and the picture tilted) | 1.25 -> 3.34; 2.81 x 0.79 | 0.083-0.924 / 0.339 | $0.11 |
| jar-lid-b | props/jar-lid-b 2169x835 -> 294x113 | jar-lid + Pantry | the same lid in brushed silver, propped on a pale-blue button on its edge | 1 | 1.25 -> 3.25; 2.77 x 0.79 | 0.060-0.914 / 0.334 | $0.04 |
| paint-lid (edit) | props/paint-lid 2243x849 -> 298x113 | jar-lid + Basement far-a | the same lid as a grey paint-tin lid, sky-blue paint dribbles, propped on a wood chip | 1 | 1.25 -> 3.30; 2.76 x 0.79 | 0.091-0.928 / 0.342 | $0.04 |
| paper-crumple | props/paper-crumple 2280x1056 -> 342x158 | take 1 + Kitchen far-b | crumpled white napkin, a big low tunnel at the front | 2 (`crumple-a`: a good napkin, tunnel 0.9 x 0.5 tiles) | 1.75 -> 3.78; 1.59 x 0.67 | 0.293-0.715 / 0.576 | $0.10 |
| paper-crumple-b | props/paper-crumple-b 2263x1066 -> 336x158 | paper-crumple + Bedroom far-b | the same heap crumpled differently, pale blue lined paper, a few crayon loops (no letters) | 1 | 1.75 -> 3.72; 1.59 x 0.69 | 0.290-0.719 / 0.565 | $0.06 |
| bread-crust | props/bread-crust 2115x744 -> 346x122 | banana-slice.png + Kitchen far-b | a toast crust curled into a half-pipe tunnel, dark inside, its back wall closed | 2 (`crust-a`: an arch you could see straight through, nothing to hide in) | 1.35 -> 3.84; 2.39 x 0.73 | 0.185-0.807 / 0.348 | $0.06 |
| pasta-shell | props/pasta-shell 1510x988 -> 222x145 | cork.png + Pantry far-a | one jumbo ridged pasta shell, open side to us | 1 | 1.6 -> 2.44; 1.65 x 0.66 | 0.164-0.840 / 0.504 | $0.05 |
| coal-lumps | props/coal-lumps 2078x975 -> 308x145 | take 1 + Basement far-a | three coal lumps: one across the top on two at the sides, a wide dark cave between | 2 (`coal-a`: the gap only 0.8 x 0.4 tiles) | 1.6 -> 3.41; 1.67 x 0.64 | 0.27-0.76 / 0.57 (by rows: the mask runs up the cracks between lumps) | $0.10 |
| strap-loop | props/strap-loop 2277x896 -> 344x135 | hide-log.png + Attic far-a | worn leather trunk-strap end curled into a hood, brass buckle beside it | 1 (its top touches the canvas edge for ~100 px, a 1-3 px trim of the outline: invisible at 135 px) | 1.5 -> 3.81; 1.39 x 0.87 | 0.599-0.964 / 0.298 | $0.04 |
| sheet-fold | props/sheet-fold 2281x884 -> 372x144 | sock.png + Attic far-a | a dust sheet's stitched hem folded into a low tent | 1 | 1.6 -> 4.13; 1.82 x 0.62 | 0.259-0.699 / 0.555 | $0.04 |
| coin-tent | props/coin-tent 1457x942 -> 244x158 | hoard-coins.png + lair painting | two worn bronze coins leaning into a tent, a red button at the foot | 1 | 1.75 -> 2.71; 1.59 x 1.58 | 0.188-0.775 / 0.050 (a triangle: its apex) | $0.05 |
| rug-ruck (edit) | props/rug-ruck 2266x593 -> 482x126 | rug-corner.png + rug-fringe.png, then the first take + rug-corner | a stretch of the same rug rucked into one round fold, dark under it; the cut ends faded out over 8% of the width in PIL so it melts into the Rug's floor | 2 (`ruck-a`: right look, the fold only 1.1 x 0.4 tiles) | 1.25 -> 4.78; 1.32 x 0.51 | 0.374-0.650 / 0.530 | $0.07 |

**Rejects, all in the candidates folder:** sock-a, pencup-a, jarlid-a, jarlid-b, crumple-a, crust-a, coal-a, ruck-a (reasons above). No fallback for the pen pot (paper-clip box lid or index-card tent) was made: in the mock it reads as a tin you walk into, not a wall, though at 2.4 tiles its long curved top is the one most likely to look standable (screenshot it beside the cricket in stu-globe).

**Sizes against the rule** (opening at least 1.6 x 0.8 tiles): every suggested height is within the plan's ±25% of real size. At those heights the openings are 1.57-2.81 tiles wide (strap-loop 1.39 and rug-ruck 1.32 short) and 0.5-0.87 tiles high: only strap-loop, pen-cup and coin-tent reach 0.8. The flat things (lids, crust, rug ruck, pasta) can't reach 0.8 at true size; the tucked cricket shows under the roof line instead. For the round or triangular openings (pen-cup, coin-tent) a horizontal `mouthTop` is only approximate: the opening narrows above its bottom.

**In the game (built 2026-11-28):** the table is copied into `game/data/hide-art.js` (with each picture's silhouette `top` per tenth of its width, measured from the PNG's alpha, for decor-check). Drawn at the suggested `h` except where a spot needs room (`artH`, within the plan's -25%): kit-table 8 (paper-crumple 1.5, clear of the flag at 10), kit-table 72 (jar-lid 1.0, clear of the flag at 70), bed-rug 46 (paper-crumple-b 1.4), liv-lair 3 and 55 (paper-crumple 1.5, clear of the left doorway). Flipped: stu-globe 33 (pen pot left of the sign), stu-shelves 26 (on the shelf's block), stair-flight 38 (sock cuff clear of the crumbs at 42), att-trunks 25 and 78 (the strap lies on the floor, not into a trunk). The pen pot reads as a tin you walk into, not a step, beside the cricket in stu-globe (no fallback made). Variants in turn along a room: sock-cuff / -b, jar-lid / -b; paper-crumple-b named where wanted (bed-rug 46, kit-table 38). **Retired:** `magazine` (PNG, WebP and its assets.js line deleted); `sock` and `cushion` are never decor or a hiding spot (decor-scale.js).


## Request 31 (#64): popcorn and a card box for Gargy's fight (2026-11-29)

Spent **about $0.28** (6 images, $0.273 from the reported `usage`). Candidates, prompts (`p-*.txt`, `common.txt`), `gen.sh`, `costs.log`, `finalize.py` and the mock (`mock.py`) in `.gamegen/candidates/req31/`. All imagegen2 gpt-image-2.6-flare medium, native alpha, `--no-history`; refs: the ink-weight prop (popcorn: props/bottle-cap.png; card box: props/jar-lid.png, then the previous take) + `living-crop.png`, a crop of `bg/z06-living/far-a` (the curtain, plant and armchair: the room's warm reds and olives). The prompt is the foreground-prop line of request 29 (bold firm sepia outline, full colour, crisp, no haze; transparent, nothing else in the picture, no text) without the hiding-spot opening. Each pick cropped to its alpha box (+2 px) into `art/props/`, capped in `art/max-size.json`, built with `tools/build-art.py`. Not wired in here: the throw pillows and the pouf (`look-b.js` liv-lair 6,15) are the code helper's part, and `node tools/list-assets.mjs` still has to add the four WebPs to `game/data/assets.js`.

| ID | File (source -> served) | Drawn size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| popcorn-a | props/popcorn-a 1011x1010 -> 144x144 | ~0.8-1 tile (48-60 px at 1920x1080); cap 144 = 2x a 1.2-tile draw | one butterfly-popped kernel, puffy creamy-white lobes tinted butter-yellow, a curled amber hull flake at its base | 1 | $0.05 |
| popcorn-b | props/popcorn-b 1002x1009 -> 143x144 | as above | one round "mushroom" kernel, a lumpy white ball, butter tint on one side, hull flake underneath | 1 | $0.05 |
| popcorn-c | props/popcorn-c 1012x921 -> 144x131 | as above | one lopsided kernel, two lobes splayed like wings, a twisted fluffy tail, a hull shard in the middle | 1 | $0.05 |
| card-box | props/card-box 1467x490 (aspect 2.99) -> 360x120 | 3 x 1 tiles (180 x 60 px at 1920x1080); cap 360 = 2x | a closed playing-card box lying on its long side, front-on and a little from above: brick-red with a cream border line and four plain suit shapes (cream heart and diamond, olive spade and club), the top a narrow lighter strip (the top ~14% of the picture) with the tuck flap's edge; flat top and bottom; no brand, no words | 3 (`cardbox-a`, 2304x768: right look but 4.9:1, a plank; `cardbox-b`, same canvas: 4.1:1; **`cardbox-c`** on a 1536x768 canvas with "centred with a clear margin, three units wide, one tall": 3.01:1, kept) | $0.12 |

Checks: every pick has clean alpha (nothing on the canvas border, under 1.4% partial-alpha pixels, all of it the outline's anti-aliasing), no text or logos. The popcorn pieces are each round enough to spin (aspects 1.0-1.1) and read as popcorn from any rotation. Mock at 1920x1080 over the Living Room's far-a painting (`mock-1920.jpg`, 2x crop `mock-zoom.jpg`): Jam (1.6 tiles) on the floor and standing on the 3-tile box, popcorn at 0.9 tile, some rotated in the air: the box reads as a card box and a block to stand on, the popcorn as popcorn, both about the cricket's height as at true scale (a 2 cm piece, a 7.5 x 2.5 cm box). Rejects (in the candidates folder): cardbox-a, cardbox-b (too long and thin for a 3 x 1 block).

## Scale pass batch 1 (#68-#70): fight props, friends and slabs at house size (2026-11-29)

Batch budget $20; spent **about $1.66**: 33 imagegen2 images ($1.44 from the reported `usage`) and 3 nanogen 2.1 1K edits (~$0.07 each). Running total **about $36.49**. The asset list (what each picture is for, where, the block it fits, the drawn size): `.gamegen/scale/art-68-70.md`. Candidates, prompts (`p-*.txt`, `common.txt` for props, `common-block.txt` for block faces), `gen.sh`, `costs.log`, `finalize.py` (crops and reshapes), `blend_chew.py` and the mocks beside the cricket (`mock68*.py`, `mock70.py`, `mock*.jpg`) in `.gamegen/candidates/scale/`. All imagegen2 gpt-image-2.6-flare **medium**, native alpha, `--no-history`; refs: an ink-weight prop (cork, jar-lid, sponge, the old prop it replaces; `card-box` for block faces) + a 512 px crop of the zone's far-a painting (palette). Every pick cropped to its alpha box (+2 px) into `art/`, capped in `art/max-size.json` (about 1.5-2x its largest drawn size at 1920x1080, 60 px a tile), built with `tools/build-art.py`. Not wired in: the code (#68-#70 builder), `node tools/list-assets.mjs`, and the two swatches' `TERRAIN` entries in `tools/make-textures.py` (suggested deepen: rubble 0.30 like plaster, hoard 0.10).

**Block faces** fill their block's box: a level top at the block's top, a flat bottom. Where a block is longer than 3:1, the take was made at 3:1 and reshaped in PIL (`finalize.py`): its plain middle stretched (scale, tub, rack), a middle band cut out with a crossfade (shelves), a plate band thickened (damper), or a piecewise resample so a hole or band lands on the right tiles (pet flap, duct hatch, step stool).

### #68 Fight props and mechanic pictures

| ID | File (source -> served) | Drawn size (T) and place | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| cinnamon-stick | props/cinnamon-stick 1483x236 -> 480x76 | ~4 T long (h ~0.6 T): Big Tok's decoy 2 on shelf 1 (`bigtok.js` DECOYS[1], replaces wooden-spoon) | a cinnamon quill lying level, the rolled scroll at the left end, ~9:1 | 1 | $0.03 |
| bigtok chew-cinnamon | sprites/geckos/bigtok/anim/chew-cinnamon/00 668x1162 (like chew-spoon) | his rig's own size | nanogen 2.1 1K edit of the chew-spoon take (#47) + the stick on #00ff00: the spoon swapped for the stick, all else kept; only the mouth region (changed pixels in a box round the jaws, dilated, feathered) blended into the chew-spoon canvas, green keyed | 1 | $0.07 |
| jam-cup | props/jam-cup 881x879 -> 240x239 | cup body ~1.6 T wide (the picture 1.75 T with the lid): Lashes' phase-2 jam (`lashes.js` drawJar), bottom-centred on the old 44x52 box | single-serve portion cup of strawberry jam, foil lid peeled back | 1 | $0.06 |
| jam-cup-empty | props/jam-cup-empty 888x882 -> 240x238 | the same, once tipped and empty | edit of jam-cup: the same cup, empty, a red smear left | 1 | $0.06 |
| lampholder-off | props/lampholder-off 567x1304 -> 235x540 | 4.5 T tall from the ceiling: Peridot's three lights (`peridot.js`, the old shade + bulb) | white porcelain pull-chain lampholder, bare pear bulb, off | 1 | $0.05 |
| lampholder-on | props/lampholder-on 569x1309 -> 235x540 | the same, lit | edit of lampholder-off: filament glowing, warm glass | 1 | $0.06 |
| remote-open | props/remote-open 1536x298 -> 840x163 | 7 T long (1.35 T tall) on the floor by the sofa's right arm; Jam (0.75) sits in the bay (the right quarter of its width, about 0.74-0.95) | the remote-side remote, steep three-quarter view, battery cover off, empty bay | 2 (`remote-a`: pure side view, the bay only a slit with a battery in it) | $0.05 |
| damper-plate | props/damper-plate 1477x409 -> 960x266 | 8 T wide = the whole chimney damper gate (`links.js` damper, damper-under: 8 x 1 T); the plate is the bottom 1 T, the lever sticks up 1.2 T above | a cast-iron damper plate edge-on, pivot rod ends, rivets, a lever | 1 (plate band thickened to 8:1) | $0.03 |
| mister-head | props/mister-head 128x520 -> 89x360 | ~3 T tall, the nozzle (~0.75 T) at the lift's top; run a thin copper line (#B8683C-ish) from its top to the ceiling | a brass misting nozzle on a thin copper feed pipe (the bottom 520 px of the take) | 1 | $0.05 |
| soap-cube | props/soap-cube 984x1010 -> 234x240 | 2 x 2 T: Duo's push box (replaces the code "SUDS" box) | a cube of olive-green Marseille soap, a pressed leaf, no letters | 1 | $0.06 |
| terrain/rubble | art/terrain/rubble.png 512x512 (swatch) | laun-washer's plaster rubble 'C' | nanogen 2.1 1K edit, refs cereal + plaster swatches: plaster chunks, flakes and dust in the cereal swatch's style | 1 | $0.07 |
| terrain/hoard | art/terrain/hoard.png 512x512 (swatch) | dragon-lair's hoard paint (was cereal) | nanogen 2.1 1K edit, ref cereal swatch: coins (no faces or letters), sewing buttons, plain bottle caps | 1 | $0.07 |
| leaf-glider (resize) | cap 304 -> 449 (source) | ~3.5 T (was 1.4 T) so Digby fits under | - | 0 | $0 |
| music-stone-fork/-glass/-bell (resize) | caps 224 -> 434 (sources 434 / 366 / 433 tall) | fork ~5.5 T, glass and bell ~4.5 T (were 1.6 T) | - | 0 | $0 |

The chew frame is registered with `python3 tools/split-gecko.py --frame bigtok chew-cinnamon/0 .gamegen/candidates/scale/out-chew-cinnamon.png mouth=560,255` (same mouth as chew-spoon); its `meta.json` change is left to the builder (`.gamegen/scale/bigtok-meta-chew-cinnamon.diff`). The stick in his jaws is ~400 idle px long (about the spoon's), so `JAW` for it is about 1.65 like the spoon's.

### #69 Beep, Soot and the bats

| ID | File (source -> served) | Drawn size (T) and place | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| battery-9v | items/battery-9v 517x939 -> 132x240 | 2 T tall: Beep's spare battery (replaces the coin cell) | a 9-volt battery upright, copper and black, two snaps, no text | 1 | $0.05 |
| smoke-alarm | props/smoke-alarm 1445x817 -> 500x283 | ~5.5 T across (13 cm), on a ceiling (mounting base on top) or flipped on a wall: the scenery alarms (replaces smoke-alarm-wall, which would be upscaled at that size) | Beep's own alarm without a face (beep.png as the subject ref) | 1 | $0.05 |

Beep (512 px), Soot (512), Velvet (512) and Katy (256 px base) are big enough for their new sizes; no new pictures.

### #70 Plain slabs become real things (block faces)

| ID | File (source -> served) | Block (room, tiles at x,y) -> drawn | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| bath-scale | props/bath-scale 2167x325 -> 1800x270 | bath-shelf 20x3 at (40,13) -> 20 x 3 | cream enamel bathroom scale, ribbed mat top, round dial (no numbers); middle stretched 4.8:1 -> 6.7:1 | 1 | $0.03 |
| loo-roll-tube | props/loo-roll-tube 1088x725 -> 360x240 | bath-shelf 3x2 at (24,14) -> 3 x 2 | an empty toilet-roll tube on its side (squeezed 2.1:1 -> 1.5:1). Whole rolls (11 cm) can't fit a 7.5 x 5 cm block, so the tube stands for the "toilet-roll stack" | 1 | $0.05 |
| kitchen-roll | props/kitchen-roll 1320x468 -> 900x319 | kit-counter 10x2 at (52,9) -> 10 T wide; the holder and roll are the top 2 T, the hanging sheet 1.5 T below | wall kitchen-roll holder, a nearly finished roll (squeezed so the holder band is 5:1) | 1 | $0.03 |
| oven-glove | props/oven-glove 1519x760 -> 480x240 | kit-window 4x1 at (53,3) -> 4 x 2 T, its top 0.36 T above the block top (the mitt's top edge is the block top; the hook pokes up, the thumb hangs below) | a red quilted oven glove hung sideways on a brass hook | 1 | $0.04 |
| jar-lentils | props/jar-lentils 1004x1262 -> 477x600 | pan-jars 4x5 at (4,29) | glass jar of red lentils, screw lid | 1 | $0.05 |
| jar-rice | props/jar-rice 1010x1215 -> 599x720 | pan-jars 5x6 at (14,28) | clip-top jar of rice | 1 | $0.05 |
| jar-flour | props/jar-flour 1006x1182 -> 715x840 | pan-jars 6x7 at (40,27) | jar of flour, wooden lid | 1 | $0.05 |
| jar-spaghetti | props/jar-spaghetti 755x1906 -> 535x1350 | pan-jars 6x15 at (46,19) | tall jar of upright spaghetti, wooden lid | 1 | $0.04 |
| tea-caddy | props/tea-caddy 765x1421 -> 258x480 | pan-lair gate `lashes-stairs` 2x4 at (57,1) | green tin tea caddy, gold leaf bands, no letters | 1 | $0.04 |
| step-stool | props/step-stool 1007x1807 -> 451x810 | laun-sink box 5x6 at (46,7) + legs 1x3 at (46,13), (50,13) -> 5 x 9 | a lavender wooden step stool, deep box body, hand-hold slot (painted dark: it's in a solid block), two short legs, open between (body resampled to exactly 6/9 of the height) | 2 (`stool-a`: a thin seat on long legs) | $0.09 |
| pet-flap | props/pet-flap 1015x1008 -> 480x477 | laun-sink 4x1 at (35,12) + 1x3 at (38,13) -> 4 x 4; the opening (transparent) is the lower-left 3 x 3 (cols 35-37, rows 13-15); the gate at col 35 is the flap | a painted board with a pet-flap opening, cream frame (resampled so the top band and right post are 1 T) | 1 | $0.06 |
| wash-tub-back / -front | props/wash-tub-back, wash-tub-front 1919x573 -> 1260x376 | laun-washer water 13x3 at (50,13) -> ~13.4 x 4 T, bottom on the floor (rim ~1 T above the water); draw back, then the water, then the front (front wall at 30% alpha, rim and ink solid) | a pale blue plastic washing-up tub, empty (middle stretched to 3.9:1, then 3.35:1) | 1 | $0.03 |
| wall-shelf / -short | props/wall-shelf 1161x380 -> 810x265; wall-shelf-short 516x380 -> 480x353 | bed-closet 9x1 at (70,2), bed-bedtop 9x1 at (46,8): wall-shelf 9 T wide; bed-closet 4x1 at (4,11): the short one 4 T wide. The plank is the top third (1 T), the brackets hang 2 T below | a cream plank on two black iron brackets (a middle band cut out so the plank is 9:1 / 4:1) | 1 | $0.03 |
| hat-box | props/hat-box 894x740 -> 720x596 | bed-closet decor, ~8 T wide (20 cm), on a shelf or the floor | a round pink-and-cream striped hat box, cord handle | 1 | $0.05 |
| planter-trough | props/planter-trough 1536x425 -> 1350x374 | sun-lair soil bed cols 26-40 at row 34 -> 15 x 4.1 T, the soil line ~0.25 T below the picture's top at the row-34 surface; the trough runs down over the dark mass | a long terracotta trough of soil, a sprout | 1 | $0.03 |
| seed-tray-rack | props/seed-tray-rack 1700x707 -> 1530x636 | sun-bench frame cols 26-42, rows 20-24 -> 17 T wide: 100 px a tile in the source, the tray 1.73 T above the top rail (row 20), 3 T open (rows 21-23), the bottom shelf row 24 | a slatted rack: seed tray of seedlings on top, see-through between the shelves (left post erased: that end of the frame is open; resampled to 1:3:1) | 1 | $0.03 |
| curio-case | props/curio-case 1137x1309 -> 547x630 | stu-globe 6x7 at (40,8); the two cotton reels under it are the existing `spool` at 1 T (replacing the pins) | a walnut curio case, two glass doors, tiny curios | 2 (`curio-a`: lovely but 0.71:1, too narrow for 6x7) | $0.12 |
| duct-hatch | props/duct-hatch 1024x1013 -> 600x594 | bas-furnace cubby 4x5 at (1,26) + gate col 5 -> 5 x 5 over cols 1-5, rows 26-30: top band 1 T, left band 1 T, the open bay transparent | a galvanised inspection-hatch frame, door missing (resampled so the bands are 1 T) | 1 | $0.06 |
| duct-hatch-door | props/duct-hatch-door 489x1956 -> 120x480 | the gate `bas-thermo-door` 1x4 at (5,27) | a narrow galvanised access door, hinges, latch (stretched 1:3 -> 1:4) | 1 | $0.03 |

**Checks.** Every pick: clean alpha, nothing cut by the canvas edge that shows at its drawn size (`tube-a` and `trough-a` touch the canvas sides by a few px of outline), no text or logos. Mocks at 1920x1080 beside the cricket (1.6 T): `mock68a/b.jpg` (stick, cups, lampholders, the remote with Jam in its bay, soap cube, battery, mister, damper with the cricket on its 1 T plate, the decor alarm and Beep at 5.5 T over Hump, Nana's stones at true size, the leaf), `mock70a-d.jpg` and `mock-tub.jpg` (each block face in a red box of its block's tiles with the cricket on top): every one reads as the thing at that size and fills its block; the tub shows the cricket through its front wall. The tiled swatches (`v-swatch-tiled.jpg`, deepened as make-textures would) tile cleanly.

**Rejects** (in the candidates folder): `remote-a` (side view, no usable bay), `stool-a` (thin seat on long legs), `curio-a` (too narrow).

**Two more for batch 1 (coordinator's request, `.gamegen/scale/art-needed.md`):** about $0.08 (2 imagegen2 medium images, $0.076 from `usage`), batch total about $1.74, running total about $36.57. Mock beside the cricket: `mock-extra.jpg`.

| ID | File (source -> served) | Drawn size (T) and place | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| sash-fastener | props/sash-fastener 1276x319 -> 480x120 | kit-window block 4x1 at (53,3), filling it exactly (replaces the rejected oven-glove: a 10 cm glove is nonsense); the lever's knob bulges a few px above the top edge | a brass sash-window fastener front-on, crescent lever along a flat bar, two screws (squeezed 4.7:1 -> 4:1); refs drawer-pull + kitchen crop | 1 | $0.03 |
| clock-radio | props/clock-radio 1479x709 -> 600x288 | stu-shelves cubby 2, the decor at (15.5, 24): ~5 T wide x 2.4 T (12.5 x 6 cm), bottom-centred on the 4-tile plank (row 25), overhanging it by ~0.5 T each side (replaces smoke-alarm-wall there) | a small vintage cream-and-walnut clock radio, slotted grille, red glowing "7:00" digits only, no brand or letters | 1 | $0.05 |

## Scale pass batch 2 (#71-#75): room things and far paintings at house size (2026-11-29)

Batch budget $20; spent **about $4.07**: 59 imagegen2 images ($2.87 from the reported `usage`) and 12 nanogen 2.1 2K
paintings (~$0.10 each, 2.1's 2K price isn't listed: counted as before). Running total **about $40.64**. The asset list
(what each picture is for, the block it fits, its box in room tiles, the drawn size, and what was flagged instead):
`.gamegen/scale/art-71-75.md`. Candidates, prompts (`p-*.txt`, `common.txt`, `common-block.txt`, `common-set.txt`,
`bg/common-bg.txt`), `jobs*.txt`, `runjobs.sh`, `bg/runbg.sh`, `costs.log`, the reshapes (`finalize.py`, `make_books.py`,
`make_airer.py`) and the mocks (`mock2.py`, `mocks7x.py`: each picture in its box over the room's tiles and painting, Pip
standing on it) in `.gamegen/candidates/scale2/`. Props: imagegen2 gpt-image-2.6-flare **medium**, native alpha,
`--no-history`; refs: an ink-weight prop + a 512 px crop of the zone's far painting. Each pick cropped to its alpha box,
reshaped in PIL to its block's exact aspect (piecewise where a band must land on a row), padded 2 px into `art/props/`,
capped in `art/max-size.json` at about 1.5x its largest drawn size at 1920x1080, built with `tools/build-art.py`. Far
paintings: nanogen edit mode with the zone's own far painting as the style reference, 16:9 2K (2752x1536), written as
`game/assets/bg/<folder>/far-<v>.webp` + a 1920x1072 `-phone` copy (WebP q70, 68-227 KB, in line with the existing far paintings). Not wired in: the look/room data (the
builder), `node tools/list-assets.mjs`.

### #71 Bedroom

| ID | File (source -> served) | Box (room tiles) and drawn size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| plush-caterpillar | props/plush-caterpillar 904x304 -> 540x182 | bed-bedtop (36,24) 6x2 | a plush caterpillar lying flat | 1 | $0.03 |
| plush-chick | props/plush-chick 644x644 -> 360x360 | (42,22) 4x4 | a round plush chick | 1 | $0.06 |
| plush-bunny | props/plush-bunny 644x964 -> 361x540 | (46,20) 4x6 | a lop-eared plush bunny sitting | 1 | $0.05 |
| plush-teddy | props/plush-teddy 724x1284 -> 406x720 | (50,18) 4x8, drawn 4.5 x 8 (picBox [-0.5,0,0,0]: it leans over the bunny), flipped so its back is to the headboard | a teddy sitting side-on | 1 | $0.05 |
| bookcase-headboard | props/bookcase-headboard 904x904 -> 900x900 | (54,16) 10x10 (was a wardrobe) | the bed's pine headboard end, corner posts, flat top rail | 2 (`headboard-a`: a blue box with a cubby, read as a cabinet) | $0.12 |
| clothes-airer | props/clothes-airer 840x960 (exact canvas, 60 px/T) | bed-rug x 9..23, rows 0..16: posts on cols 9 and 22, rail tops on rows 0,2,..,14 | a wooden folding airer front-on; one rail and the posts cut out and recomposed (`make_airer.py`) | 1 | $0.07 |
| schoolbag | props/schoolbag 1204x604 -> 720x361 | bed-desk x 3..11, rows 48..52; its strap loop on row 50 | a small canvas schoolbag lying on its back, strap looped along its side | 1 | $0.04 |
| peg-tray | props/peg-tray 904x293 -> 270x88 | bed-desk 3x1 at x 11, rows 22..46 step 4: drawn 3 T wide; the tray rim is the block top, the crayons stick up ~0.4 T | a cream pegboard tray with crayons, a hook | 1 | $0.03 |
| closet-books-2..18 | props/closet-books-<h> -> 360 x 90h (the 2: 540x180) | bed-closet's nine step columns, each its block (x, y, 4, h; the last 6x2) | stacks of kids' paperbacks and comics spine-on: book bands cut from 3 stacks and restacked to each height (`make_books.py`) | 3 sources | $0.12 |

### #72 Kitchen and Pantry

| ID | File (source -> served) | Box and drawn size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| kitchen-bench | props/kitchen-bench 2188x940 -> same | kit-table x 4..46, rows 16..34: the seat is the top 1/18 (row 16), splayed legs to the floor; the take's low stretcher erased (it would read as a platform) | a farmhouse pine bench | 1 | $0.05 |
| pedal-bin | props/pedal-bin 904x1444 -> 901x1440 | kit-table x 80..90, rows 18..34 (two small feet in row 33, the lane open) | a cream enamel pedal bin | 1 | $0.05 |
| cookbook-shelf | props/cookbook-shelf 1804x274 -> 1800x273 | kit-counter (4,8) 20x3 | cookbooks lying flat in level piles on a wall shelf (the piles repeated to 6.6:1) | 1 | $0.03 |
| butter-dish | props/butter-dish 1004x404 -> 450x181 | kit-counter (54,14) 5x2 | a cream butter dish, flat lid | 1 | $0.05 |
| oven-front (replaces wall-microwave, retired) | props/oven-front 1874x1544 -> same | kit-stove box x 14..48, rows 6..34: rows 6-21 are the 'G' block (34x16: the control strip with four dials and the oven door with its window and bar handle); rows 22-31 the storage drawer and rows 32-33 the plinth, drawn behind the cricket down to the floor; the drawer's bar handle sits at ~row 24.5, so the row-25 one-way (x 14-51) reads as standing on it | the range cooker's lower front: dials, oven door with window, drawer, plinth (resampled so the door ends on row 22). The block sits right under kit-counter's hob, so it is the range's oven; a wall microwave there made no sense | 1 (+1 for the retired microwave) | $0.07 + $0.06 |
| kitchen-tap | props/kitchen-tap 869x1540 -> 609x1080 | kit-sink decor (replaces faucet-handle at 22.5,29): base on the counter at x ~22.5 (row 30), ~12 T tall, the spout reaching ~5 T right over the basin | a chrome gooseneck mixer tap | 1 | $0.05 |
| cupboard-door | props/cupboard-door 644x2084 -> 362x1170 | pan-door x 28..32, rows 17..30 | a cream panelled cupboard door, small knob | 1 | $0.04 |
| tin-tomatoes / tin-beans | props/tin-tomatoes, tin-beans 804x804 -> 360x360 | pan-floor (6,12) 4x4; pan-lair (56,12) 4x4 | tins with painted labels, no letters (beans: an edit of the tomato tin) | 1 + 1 | $0.11 |
| tin-tuna | props/tin-tuna 1204x604 -> 360x181 | pan-floor (10,14) 4x2; pan-lair (60,14) 3x2 (squeezed) | a ring-pull tuna tin, a painted fish | 1 | $0.05 |
| tin-stock | props/tin-stock 704x704 -> 180x180 | pan-floor (4,14) 2x2; pan-high (7,15) 2x2 | a small square stock-cube tin | 1 | $0.06 |
| chickpea | props/chickpea 404x404 -> 160x160 | pan-floor (36,11) 1x1 | one dried chickpea | 1 | $0.06 |
| cereal-box-torn | props/cereal-box-torn 804x804 -> 450x450 | pan-high 'C' (2,12) 5x5, `picCut` | a small cereal box torn open at the top, O's heaped and spilling | 1 | $0.06 |
| cereal-box-side | props/cereal-box-side 1204x404 -> 540x181 | stu-desk 'C' (42,20) 6x2, `picCut` | a mini cereal box on its side, torn end spilling O's | 1 | $0.03 |
| fridge-front ([issue #93], 2026-12-11) | props/fridge-front 1120x2000 | kit-fridge box x 20..48, rows 2..52: rows 2-49 the block, rows 50-51 its feet and kick-plate behind the cricket | a cream enamel fridge: two doors, chrome handles, kick-plate grille, feet (reference: oven-front) | 1 | ~$0.06 |

### #73 Living Room

| ID | File (source -> served) | Box and drawn size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| toy-piano | props/toy-piano 1759x1354 -> same | liv-piano x 12..51, rows 4..34 (back): the lid open over rows 4-8, the cabinet top on row 8 from x 19, its right side on col 50, the key bed jutting left to x 13 with the key tops on row 24, legs to the floor (resampled piecewise) | a red toy upright piano, its key bed sticking out at the left | 2 (`piano-a`: keys halfway up, the key bed inside the cabinet) | $0.12 |
| piano-key-front | props/piano-key-front 1505x976 -> 180x117 | each of the 5 pads (13,24) kw 2: 2 T wide, ~1.3 T tall, its top on the pad | two white key fronts and a black key, front view | 1 | $0.05 |
| piano-stool | props/piano-stool 904x904 -> 540x540 | liv-piano (6,28) 6x6 | a red toy piano stool | 1 | $0.06 |
| photo-frame | props/photo-frame 904x904 -> 450x450 | the cubby (24,20) 5x5: its middle transparent (the gate is its right side) | a small gilt-and-walnut frame, empty | 1 | $0.06 |
| table-lamp | props/table-lamp 844x1544 -> same | liv-lamp x 8..20, rows 10..32: the shade's top rim on row 10, the pole on cols 13-14, the tripod's feet on row 32 (the cricket passes between the legs) | a pleated drum-shade table lamp on a brass tripod foot | 1 | $0.05 |
| book-pair | props/book-pair 2004x404 -> 900x181 | liv-lamp (9,32) 10x2 (was the brass "base"; the lamp stands on it) | two big hardbacks lying flat | 1 | $0.03 |
| firebox-back | props/firebox-back 724x3064 -> 723x3060 | liv-hearth x 12..20, rows 0..34 (back) | sooty firebrick, a fire basket of cold ash, the dark throat | 1 | $0.04 |
| mantel-shelf | props/mantel-shelf 1444x436 -> 720x217 | liv-hearth (0,14) 8x1: the shelf is the top 1 T of an 8 x 2.4 picture, the corbel under it | a mantel shelf end on a carved corbel | 1 | $0.03 |
| dog-bowl-stand | props/dog-bowl-stand 1434x784 -> 990x541 | liv-rug x 26..37, rows 10..16 (back): the top board on row 10 | a raised dog-bowl stand, two steel bowls | 1 | $0.05 |
| yarn-ball | props/yarn-ball 804x804 -> 180x180 | liv-armchair (1,50) 2x2 | a coral ball of wool with needles | 1 | $0.06 |
| magazine-rack | props/magazine-rack 554x994 -> 451x810 | liv-armchair x 22.5..27.5, rows 43..52 (back, replaces the rack painter): its slats' tops on rows 46, 48, 50, magazines above | a little X-frame wooden magazine rack | 1 | $0.05 |
| toffee | props/toffee 804x404 -> 180x90 | liv-lair (52,15) 1x1: drawn 2 x 1, the twists overhanging half a tile each side | a cellophane-wrapped toffee | 1 | $0.04 |

### #74 Study, Sunroom, Basement, Attic

| ID | File (source -> served) | Box and drawn size | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| floor-desk | props/floor-desk 2204x554 -> same | stu-desk x 10..50, rows 24..34: the top 2 rows the desktop, a leg at the left, the drawer pedestal on the right 10 T to the floor (rows 30-33 behind the cricket) | a low walnut floor desk, two drawers | 1 | $0.04 |
| crate-upturned | props/crate-upturned 1444x724 -> 1440x722 | sun-bench, back, 16 x 8 each under the plank (e.g. x 3..19 and 23..39, rows 26..34; flip the second) | an upturned slatted fruit crate | 1 | $0.05 |
| door-bench | props/door-bench 6504x204 -> 5850x183 | bas-workbench '#' (19,18) 65x2 | an old door edge-on: mint paint, hinges, latch plate (middle stretched to 32:1) | 1 | $0.03 |
| cinder-blocks | props/cinder-blocks 884x1544 -> 721x1260 | bas-workbench, back, 8 x 14 under each end (x 15..23 and 79..87, rows 20..34; flip one) | two cinder blocks stacked | 1 | $0.05 |
| furnace-burner | props/furnace-burner 1364x1764 -> same | bas-furnace (30,30) 17x18 + feet: x 30..47, rows 30..52 | the burner cabinet on four steel feet | 1 | $0.05 |
| furnace-body | props/furnace-body 1003x1014 -> same | bas-furnace, set piece behind: ~26 x 26, x 26..52, its bottom on row 30 (rows 4..30), the flue riser reading as one of its arms | an old octopus furnace's riveted body, duct arms | 1 | $0.07 |
| coal-bin | props/coal-bin 1334x1124 -> same | bas-coal x 28..47, rows 18..34: the bin rows 18-30, stout feet rows 30-33 (the path open between) | a plank coal bin heaped with coal | 1 | $0.06 |
| coal-lump-a / -b | props/coal-lump-a, -b 1004x504 -> 180x90 | bas-coal's seven 2x1 steps, alternating | coal lumps | 1 + 1 | $0.07 |
| paint-pot / -b | props/paint-pot, paint-pot-b 704x704 -> 180x180 | bas-storage (15,32), (61,32) 2x2 | paint tins with blue / ochre dribbles | 1 + 1 | $0.12 |
| parcel | props/parcel 904x604 -> 270x180 | bas-storage (37,32), (76,32) 3x2 (flip one) | a brown-paper parcel, string, wax seal | 1 | $0.05 |
| steel-beam | props/steel-beam 4204x204 -> 3780x183 | bas-lair (6,9) 42x2 (was a mid-air brick bridge) | a riveted steel I-beam (middle stretched to 21:1) | 1 | $0.03 |
| biscuit-tin / -b | props/biscuit-tin, -b 1404x804 -> 630x361 | att-trunks (44,12), (70,12) 7x4 | old round biscuit tins: blue with roses, red tartan | 1 + 1 | $0.11 |
| cigar-box / -b | props/cigar-box, -b 1324x884 -> 540x361 | att-trunks (18,12), (96,12) 6x4 | a cedar cigar box (plain crest band), a mahogany tobacco box | 1 + 1 | $0.11 |
| attic-books-8..18 | props/attic-books-<h> -> 360 x 90h | att-boxes' six step columns (46-4i, 28-2i, 4, 8+2i) | stacks of old paperbacks and magazines, as the closet's | 2 sources | $0.07 |

### #75 Far paintings

| ID | File (served 2752x1536 + 1920x1072 phone) | Room (look `bg`) | What it shows | Tries | Est. cost |
|---|---|---|---|---|---|
| far-closet | bg/z01-bedroom/far-closet | bed-closet `{ v: 'closet' }` | coats, a dressing gown and dresses hanging huge, shoes and boots along the back, a shelf of jumpers, the door's crack of light | 1 | $0.10 |
| far-tub | bg/z02-bathroom/far-tub | bath-tub `{ v: 'tub' }` | inside the tub: the curved enamel wall, the rim overhead, the chrome spout, the plug on its chain, steam | 1 | $0.10 |
| far-undersink | bg/z03-kitchen/far-undersink | kit-undersink `{ v: 'undersink' }` | inside the cabinet: label-less bottles, a brush, a sponge, faint pipes, light between the doors | 1 | $0.10 |
| far-backdoor | bg/z03-kitchen/far-backdoor | kit-pantrydoor `{ v: 'backdoor' }` | the back door with its glazed top, a doormat, wellies, a raincoat, a mop and bucket | 1 | $0.10 |
| far-window | bg/z03-kitchen/far-window | kit-window `{ v: 'window', y: 0.5 }` (mirror off) | the window wall: the painted sill at 50% of the painting's height, so with y 0.5 it lines up with the sill plank on row 10 | 1 | $0.10 |
| far-storage | bg/z09-basement/far-storage | bas-storage `{ v: 'storage' }` | metal shelving of boxes, paint tins, jars, a hose; a coal heap with a shovel; a bare bulb | 1 | $0.10 |
| far-workbench | bg/z09-basement/far-workbench | bas-workbench `{ v: 'workbench' }` | a pegboard of tools, shelves of screw jars, a high cellar window, a lamp | 1 | $0.10 |
| far-sump | bg/z09-basement/far-sump | bas-sump `{ v: 'sump' }` | the sump pit and pump, a rusty water heater, dripping pipes, a puddle | 1 | $0.10 |
| hall far-a | bg/hall/far-a | hall-floor (with #15; zone `bg: 'hall'`) | the hall at night: a striped runner, skirting, a radiator, an open bedroom door's light, a hall table, a coat stand | 1 | $0.10 |
| hall far-b | bg/hall/far-b | hall-top (with #15) | the upper hall from below: picture frames, a ceiling light, the attic hatch | 1 | $0.10 |
| stairwell far-a | bg/stairwell/far-a | stair-flight, stair-foot (with #15; zone `bg: 'stairwell'`) | carpeted stairs from the bottom step: huge risers, a red-and-green runner, brass rods, spindles like trunks | 1 | $0.10 |
| stairwell far-b | bg/stairwell/far-b | stair-landing (with #15) | the landing: the newel post, spindles, a window, a fern | 1 | $0.10 |

**Checks.** Every pick has clean alpha and no text, letters or logos (the cigar box's band is a plain painted crest).
Mocks at 30 px a tile with each room's tiles and its painting, Pip on every top (`mock71.jpg`-`mock74b.jpg`, scratch):
the plush pile steps up to the headboard; the airer's rails sit on the one-way rows; the book stacks read as
stacks of books at every height; the bench, bin, microwave, tap and tins read at true size beside the 1.6 T cricket; the
toy piano's top, side and key row land on their blocks; the lamp's shade top and tripod feet land on rows 10 and 32;
the coal bin and furnace stand on feet over the open path; the beam, door, tins and boxes fill their blocks.

**Rejects** (in the candidates folder): `headboard-a` (a blue box), `piano-a` (keys halfway up, no jutting key bed).

## Scale pass batch 3 (#77, #79, #78 + the fireplace) (2026-11-29)

Batch budget $20; spent **about $2.23**: 46 imagegen2 medium images ($2.13 from the reported `usage`) and one nanogen 2.1
2K edit (~$0.10). Running total **about $42.87**. The asset list (each picture's block and box in the plan's new grids):
`.gamegen/scale/art-batch3.md`; the plan: `design/changes/scale-batch3.md`. Candidates, prompts, `jobs*.txt`, `costs.log`,
the fits (`finalize3.py`), the plan grids parsed into `tiles.json` and the mocks (`mocks3.py`: every picture over the new
layout with Pip) in `.gamegen/candidates/scale3/`. Same practice as batch 2 (native alpha, `--no-history`, refs: an
ink-weight prop + the zone's painting crop; cropped, fitted in PIL, capped at about 1.5x the drawn size, built with
`tools/build-art.py`). Not wired in (parts B, C, D builders), nor `node tools/list-assets.mjs`.

**Far painting:** `bg/z06-living/far-a-clear` (+ `-phone`): a nanogen 2.1 2K edit of z06 far-a with its armchair and lit
fireplace removed (the curtain and plant kept, a low bookcase and a picture added), for liv-armchair and liv-hearth
(`bg: { v: 'a-clear' }`), so neither shows a second chair or fireplace behind the real one. 1 try, $0.10. bed-dresser:
z01 far-a paints the tank on a nightstand (a second tank, and far-a-clear still a second chest): switch it to
`far-b` (the curtains and stars), no new art.

| ID | File (source -> served) | Box (room tiles) | Prompt (short) | Tries | Est. cost |
|---|---|---|---|---|---|
| toilet-side | 1474x1964 | bath-toilet 26..47, 6..34 over the cistern (26,6) 9x12, seat (26,18) 21x1, bowl (26,19) 20x6, pedestal (26,25) 14x9 (fitted: lid row 6, seat row 18, the lever on the cistern face at row 8; the part B builder moved the lever up 27 px and stretched its rod to col 38 in PIL, so the one-way (35,8) 3x1 is drawn: a 7.5 cm lever, true size) | a white close-coupled toilet side-on, facing right | 1 | $0.07 |
| towel-hanging | 364x3844 -> 273x2880 | bath-toilet (18,1) 3x31: box 18..21, 0..32 (the rail in row 0, the hem at row 32; middle stretched) | an aqua bath towel hanging doubled from a chrome rail | 1 | $0.04 |
| towel-rail-fold | 604 -> 270 | bath-cabinet (18,15) 3x3 | the towel folded over its rail | 1 | $0.06 |
| toilet-roll-holder | 904x455 -> 450x226 | bath-toilet (39,10): 5 x 2.5, the roll's top on row 10 | a roll on a chrome wall holder | 1 | $0.04 |
| toilet-roll | 804x404 -> 360x181 | bath-toilet (45,12) 4x2 | a spare roll on its side | 1 | $0.04 |
| shaving-mirror | 1324x604 -> 990x452 | bath-cabinet G (6,7) 10x5: box 5..16, 7..12 (the arm's wall plate at col 5). An oval can't fill the block's corners: the dark corners show unless the builder draws the region's painter off | a round chrome shaving mirror tilted back on a concertina arm | 2 (`mirror-a`: a thin oval at the end of a long arm) | $0.09 |
| toothbrush-cup | 858x1520 -> 178x315 | bath-sink, ~1.9 x 3.5 T on a splash-back ledge (e.g. (14.5,10.5) on the row-14 one) | a cup of toothbrushes | 1 | $0.05 |
| basin-tap | 825x1007 -> 479x585 | bath-sink decor (replaces faucet-handle at 7.8,15): ~6.5 T tall, spout right | a chrome basin mixer | 1 | $0.05 |
| wash-bowl | 1354x454 -> 810x272 | laun-sink (12,10) 9x3 | a pale blue washing-up bowl | 1 | $0.03 |
| crate-low | 1354x454 -> 810x272 | laun-sink, back, 12..21, 13..16 under the bowl | #74's crate-upturned cut to 9 x 3 | 0 | $0 |
| polish-tin / -b / -small | 754x504 -> 270x180; small 504 -> 180 | laun-sink (5,14) 3x2 black, (24,14) 3x2 oxblood, (11,14) 2x2 black | shoe-polish tins (sun, crown emblems; no letters) | 2 + 1 (`polish-a-a`: a fish emblem, read as tuna) | $0.15 |
| peg-pot | 754x1004 -> 270x360 | laun-sink (21,12) 3x4 | a terracotta pot of clothes pegs | 1 | $0.06 |
| polish-tin-stack | 754x1004 -> 270x360 | laun-sink (8,12) 3x4 | two polish tins stacked | 1 | $0.05 |
| fan-heater | 938x1150 -> 587x720 | laun-sink decor, ~5.5 x 6.6 at x 51..56.5, its feet on row 16 (clear of the door at 58,15) | a cream retro fan heater, glowing grille | 1 | $0.05 |
| lint-ball | 304 -> 160 | laun-washer (19,15), (33,15) 1x1 | a grey lint ball | 1 | $0.06 |
| sock-ball | 1004x604 -> 450x271 | laun-washer (14,13) 5x3 | a balled pair of striped socks | 1 | $0.06 |
| wicker-basket | 1534x1085 -> 1530x1082 | laun-basket 8..25, 22..34: the body below its smooth cream front rim (row 26) over the clothes (9,26) 15x8; above it (added in PIL by the part B builder, #77 review) the liner's back and the rim up to row 22 over the G walls' rows 22-25, the clothes' top a soft heap line on row 26 | a wicker basket with a plastic rim and liner (the take's heaped clothes cut off: they would fill the open inside) | 1 | $0.05 |
| clothes-heap | 804x404 -> 360x181 | laun-basket (20,24) 4x2 | the folded shirt from the basket take | 0 | $0 |
| plan-chest-face | 3364x1864 | bed-dresser 2..58, 3..34 (back; the top row and col 57 are block face): the top board row 3, 14 drawers per bank with a seam on every even row 4..30, the plinth row 32, bun feet row 33 (composed from the take's drawer bands) | a painted plan chest, two banks of shallow drawers | 1 | $0.06 |
| drawer-open | 1904x304 -> 1710x273 | bed-dresser = (38,16) 19x1: box 38..57, 14..17, the front on rows 16-17 | a shallow drawer pulled out, paper and crayons | 2 (`draweropen-a`: natural wood, didn't match the painted chest) | $0.08 |
| drawer-lip-ajar | 244x80 | the face-climb = 4x1 at rows 18-32 (cols 40-43 / 46-49): 4 x 1.3, the front's top on the ledge row, a dark gap over it | a slice of the chest face itself | 2 (`lip-a`, `lip-b`: their pulls didn't match the face) | $0.07 |
| tank-frame | 3204x104 | bed-lair rows 16-17 (0..64); bed-dresser row 0 (its bottom half) | the vivarium's black base frame (middle stretched) | 1 | $0.03 |
| tank-vent | 904x191 -> 540x114 | bed-dresser = (10,0) 6x1 / bed-lair's flap cols 10-15: 6 x 1.27 | a torn vent strip | 1 | $0.03 |
| tank-foot | 204 -> 160 | bed-dresser # (9,2) 1x1 | a black rubber foot (the crawl row 1 above it is open, so it stands on the chest top) | 1 | $0.05 |
| plug-flex | 274x1534 -> 273x1530 | bed-dresser 58..61, 1..18: the plug's top on row 16 (the rest), the flex up the gap | a wall socket, the heat lamp's plug and flex | 1 | $0.04 |
| armchair-front | 1764x2149 | liv-armchair 15..47, 13..52 (back): fitted piecewise so the back's top roll is on row 14, the back cushions' tops row 24, the arm tops row 26, the seat top row 34, the seat front to row 47, legs to the floor (row 52) | a rose velvet armchair front-on, a mustard throw down its back. [#78 build] As delivered the back cushions, arm tops and seat top sat on rows 25.6, 27.9 and 36.5 (2-2.5 rows low: a cricket on an arm stood in the air): refit in PIL by bands (rows 14-25.6 squeezed to 14-24, the cushion-to-arm band to 24-26, the arms to 26-34, the seat front stretched 34-47; rail and legs unmoved). [#78 review] Its arms' side panels were drawn ~1.1 T inside the solids' outer faces: rows 34.5 down widened by 7% about the middle (the scroll's foot blended over rows 33-34.5) so they sit on cols 15 and 46; the throw stretched left (cols 25-39 -> 21.4-39) so all four fold ledges lie on it, and the folds drawn into the picture as rolls of the throw itself (`throw-fold` retired) | 2 (`armchair-a`: back cushions nearly to the top roll, could not land on row 24) | $0.15 |
| throw-fold | 1004x284 -> 450x127 | the = 5x1 folds at (23,22), (29,20), (23,18), (29,16): 5 x 1.4, raised 0.2 | a fold of the knitted throw | 1 | $0.03 |
| glazed-pot | 994 -> 810 | liv-armchair G (3,43) 9x9 | a teal glazed pot | 1 | $0.06 |
| pot-plant | 1000x2033 | back, ~14 x 29 rising from the pot (x 1..15, rows 14..43) | a fiddle-leaf fig | 1 | $0.07 |
| side-table | 804x1764 | liv-armchair 50..60, 30..52: top row 30, the left leg over the end panel col 50 | a small lamp table | 1 | $0.07 |
| bolster-bed | 2524x544 | liv-lair 10..52, 7..16: the bolster's top on row 7, the padded front behind rows 8-13, the ends round cols 10-13 / 48-51, the cushion rows 14-15 (seat painters on top) | a big olive bolster dog bed. [#78 review] Between the rolled ends the cushion puffs' tops were drawn on row 12.8: rows 7-12.8 stretched to 7-13.9 there so they top out on the standing row 14 (the seat painters now sit under the picture) | 1 | $0.04 |
| fireplace-surround | 1404x2104 | liv-hearth 6..26, 4..34 (back): the arch's inside top on row 12, the opening cols ~10.6-21.4 transparent | a cast-iron arched insert, green floral tiles. [review] Its dark hood inside the arch (a flat-topped opening under a lintel on row 12.6) made transparent: an open round arch, crown on row 8, straight jambs; `breast-cut` is drawn after it cropped to cols 10-21, rows 0-8 | 1 | $0.07 |
| iron-cheek | 204x1804 -> 183x1620 | the G columns cols 10-11 and 20-21, rows 12..30 (flip for the right) | a cast-iron cheek panel, leaf relief | 2 (`cheek-a`: a brick firebox column) | $0.08 |
| breast-cut | 1444x1084 -> 1440x1081 | liv-hearth 8..24, 0..12 (back, over the surround's top): the plaster breast cut open, brick in section, the flue | a dollhouse cut through the chimney breast | 1 | $0.06 |
| mantel-underside | 2164x274 -> 2160x273 | liv-hearth 4..28, 0..3: the shelf and its corbels, cut away over cols 12-19 | a cream mantel shelf with corbels | 1 | $0.03 |
| log-stack | 904x1904 -> 812x1710 | liv-hearth 0..9, 15..34 (back) | split oak and birch logs of mixed sizes, end-on | 1 | $0.07 |
| log-top | 1204x214 -> 720x128 | liv-hearth (0,14) 8x1: 8 x 1.4 | a split log lying lengthwise | 2 (2304x512 refused: over 3:1) | $0.03 |
| wall-bracket | props/wall-bracket 804x644 -> 804x644 | bas-workbench, the door-bench's ends: box 18..28, 18..26 at the left (its vertical arm fills the 2x8 solid at cols 18-19, rows 18-25; the top arm and diagonal brace under the bench top, rows 20-26, drawn behind); flipped at 74..84, 18..26 for the right (arm on cols 82-83). Replaces the cinder blocks: the bench is wall-mounted, nothing implied on the floor (wired in part D: `cinder-blocks` retired, PNG and WebP deleted) | a black cast-iron knee bracket, side-on, riveted vertical arm, diagonal brace (the vertical arm widened to 2/10 and the top arm set under the bench in PIL) | 1 | $0.06 |
| log-end / -b | 604x244 -> 270x109 | the nine = 3x1 ledges (6,16) .. (5,31): 3 x 1.2, raised 0.1, alternating | a birch log; an oak log, sticking out of the stack | 1 + 1 | $0.07 |

**Checks.** Clean alpha, no text or logos. Mocks at 30 px a tile over the plan's new grids and the rooms' paintings, Pip on
each top (scratch `m3b.jpg`, `m3c.jpg`, `m3d.jpg`): the toilet's lid, seat line and lever land on rows 6, 18 and 8; the
plan chest's seams on every even row, the open drawer on row 16, the plug on row 16; the armchair's top roll, cushions,
arms and seat on rows 14, 24, 26 and 34 with the legs on the floor; the bolster on row 7; the fireplace reads as an iron
insert in a tiled surround with the log stack beside it, the throat climb visible through the cut.

**Rejects** (in the candidates folder): `mirror-a`, `polish-a-a`, `draweropen-a`, `lip-a`, `lip-b`, `armchair-a`,
`cheek-a`.

## Scale pass batch 4 (#80 parts A-C, #81 part E) (2026-11-29)

Batch budget $20; spent **about $1.88**: 36 imagegen2 medium images ($1.64 from the reported `usage`) and 3 nanogen 2.1
edits (~$0.24). Running total **about $44.75**. The asset list: `.gamegen/scale/art-batch4.md`; the plan:
`design/changes/scale-batch4.md`. Candidates, prompts, `jobs.txt`, `costs.log`, the fits (`finalize4.py`), the plan grids
in `tiles.json` and the mocks (`mocks4.py`: each picture over the plan's new layout with Pip) in
`.gamegen/candidates/scale4/`. Part D (Chikchak) needs no art; part F (Nana) waits on the owner. Not wired in (the
builders), nor `node tools/list-assets.mjs`.

**Far paintings:** `bg/hall/far-a` replaced (its coat stand painted out). The stairwell keeps batch 2's paintings: use
`far-b` (the landing's newel, banister, window and fern) for all three rooms as the plan says; far-a's whole staircase
would double the real one.

| ID | File (source -> served) | Box (room tiles) | Prompt / how made | Tries | Est. cost |
|---|---|---|---|---|---|
| door-edge | 424x1264 | hall-top 0..7 (rows 0-9, 14-17) and hall-floor 0..7, 0..34: 7 x 21, repeat it down the cut wall | a white door edge and architrave side-on, repeatable | 1 | $0.04 |
| door-crack-light | 120x1260 (PIL) | a 2 T glow strip down the door's latch edge (x ~5.5..7.5), both rooms; brighter over the way in (hall-top rows 10-13) | a soft warm lamp-light line, painted in PIL | 0 | $0 |
| lever-handle | 844x273 | hall-top 0..7: 7 x 2.27 placed at y 13.75 so the lever's top is row 14 (where you arrive) | a brass lever handle and latch plate | 1 | $0.03 |
| dehumidifier-face | 814x1444 | hall-floor G (7,16) 9x16 | a crisp re-make of `dehumidifier-big` on casters | 1 | $0.05 |
| coats-hanging | 964x1684 | hall-top 3..19, rows -14..14 (cut by the room's top): the stand's turned top at row 14 on the pole (cols 10-11) | a camel coat, a navy raincoat, a red scarf and a hat over a coat stand | 1 | $0.07 |
| coat-stand-pole / -feet | 124x1264 / 804x404 | the pole cols 10..12 (repeat down to the floor, behind the dehumidifier); the feet 7..15, 30..34 | a turned pole; three splayed feet | 1 + 1 | $0.07 |
| shoe-bench | 1684x1024 | hall-floor 16..44, 17..34 (back): the seat's slats on row 17, the shelves on rows 23 and 29 (fitted piecewise), legs to the floor; the vacuum and dock under it | a slatted pine shoe bench | 1 | $0.05 |
| slipper / trainer / ankle-boot | 604x404 / 604x804 / 544x1084 | toe-on, each its ledge's height: slipper 3 x 2, trainer 3 x 4, boot 3 x 6 (the bench shoes at (24,27), (21,25), (24,21), (21,19); stair-foot's pile at cols 1-3, rows 28-34) | a grey felt slipper, a canvas trainer, a leather ankle boot | 1 each | $0.15 |
| loft-hatch | 1824x354 | hall-top 26..52, 0..5: the frame on row 0, the panel hanging open from its left hinge, its ring catch at the right | a loft hatch hanging open | 1 | $0.06 |
| hall far-a (replaced) | bg/hall/far-a (+ -phone) | hall-floor `{ v: 'a' }` | nanogen 2.1 2K edit of batch 2's far-a: its coat stand, coat and umbrella painted out (the real stand stands in front) | 1 | $0.10 |
| under-stair-panelling | 2224x1924 (PIL) | stair-foot 0..37, 2..34 (back): a panelled side with a tall under-stair cupboard door, its top stepped one row under B5/B4/B3/B2 (rows 27, 19, 11, 3) with a dark carpeted string along it; its left end (cols 0-4, rows 27-34) is the drawn bottom step | a panelling take, resized and masked to the stair's profile | 1 | $0.05 |
| far-flight-string | 3124x1564 (PIL) | stair-flight 0..52, 0..26 (back, hazed): a 3-row dark band under the landing (row 0), A1 (6), A2 (14) and the half-landing (22) | painted in PIL from the panelling's grain | 0 | $0 |
| far-flight-string (review redo) | 3120x1560 (PIL, `.gamegen/.../mkstrings.py` from the old band) | stair-flight 0..52, 0..26 (back): the landing's fascia, flight A's string with its foot a diagonal along the pitch (behind the treads), an apron under the half-landing | the old flat bands read as hanging boxes | 0 | $0 |
| half-landing-panelling | 960x2700 (PIL, from under-stair-panelling's tall boards, crown and skirting) | global cols 36..52: stair-flight rows 25..36 (src top 11/45) and stair-foot 0..34 (the rest): the near flight's boxed side under B1 and the half-landing, down to the hall floor | the half-landing read as a one-legged table | 0 | $0 |
| stairwell far-c (+ -phone) | bg/stairwell/far-c 2752x1536, phone 1920x1072 | all three stairwell rooms | far-b with its big newel painted out in PIL (the wall wash carried across; the real newel stands in front) | 0 | $0 |
| landing-underside | 2104x1684 | stair-flight 1..36, 7..35 (back): the landing's joists sloping down to the right over flight A, a pale wall with a framed picture | the space under a landing (flipped) | 1 | $0.06 |
| newel-post | 304x2204 | the landing's newel (stair-landing cols 23-26, up out of frame) and the half-landing's: ~3 x 22, repeat the shaft | a turned oak newel | 1 | $0.04 |
| spindle | 204x1404 | stair-foot 17..19, 4..18: its collars (pasted from its own widest ring) on rows 12, 14, 16 | a white turned spindle | 1 | $0.04 |
| pet-gate | 244x1924 | stair-landing 21..24, 10..34 over G (22,10) 1x24: its top rail on row 10 | a white pet gate, nearly edge-on | 1 | $0.04 |
| slippers-brush | 724x724 | stair-flight 27..33, 0..6: tops on rows 4, 2, 0 (two slippers, a hairbrush) | pink slippers piled, a hairbrush across | 1 | $0.06 |
| hardback-stack | 754x904 | stair-flight 37..42, 8..14: three 2-row books, the middle one 1 T right (tops 12, 10, 8) | three cloth hardbacks restacked offset | 1 | $0.06 |
| paperback-pair | 744x404 | stair-flight 45..48.7, 20..22 under #78's `glazed-pot` (4 x 4 at 45..49, 16..20) | two paperbacks | 1 | $0.03 |
| dressing-gown | 504x1404 | stair-flight 38..43, 14..28 over # (40,15) 1x13 | a plaid dressing gown hanging over A2's edge | 1 | $0.04 |
| toy-train-stack | 754x904 | 32..37 over global rows 122..128 (stair-flight 32..36 + stair-foot 0..2): the train on top, block layers on 2/6 and 4/6 | a wooden engine on a block tunnel | 1 | $0.06 |
| towel-pile | 754x904 | stair-foot 8..13, 20..26: three towels, the middle 1 T right | folded towels restacked offset | 1 | $0.06 |
| coat-hanger | 454x281 | 3 x 1.85, its hook on each H tile (stair-foot (24,6), (26,4), (27,2); stair-flight (36,2), (42,3)) | a wooden coat hanger | 1 | $0.05 |
| cellar-stringer (retired: no room draws it; the files are removed) | 930x778 | bas-stairs: one per flight under its treads (~12 x 10, rotated 39 deg; flip for the flights going the other way) | a rough pine plank, rotated | 1 | $0.04 |
| jar-preserves / bottle-crate / bulb-box / rope-coil / broom-head | 754x504 each | bas-stairs' ways up: each 3 x 2 on a 3x1 ledge (with #74's paint-pot tins) | preserves, a crate of bottles, a box of bulbs, a rope coil, a broom head and a jar of nails | 1 each | $0.29 |
| landing-face | 1924x664 (composed) | laun-stairs (21,7) 32x11: the nosing on row 7, boards repeated down | a cellar stair landing side-on (nosing band + board band tiled) | 1 | $0.04 |
| laun-flight-back (retired: no room draws it; the files are removed) | 1404x704 | laun-stairs ~20..40, -2..8 (back): the flight rising left to the hatch at cols 18-25 | a short open wooden flight | 1 | $0.07 |
| softener-bottle / bleach-bottle / starch-can | 404x1204 / 364x1444 / 304x1504 | laun-stairs (15,12) 2x6, (17,10) 2x8, (19,8) 2x10 (with #77's peg-pot on (13,14) 2x4) | fabric softener (a flower label), bleach, spray starch; no letters | 1 each | $0.14 |
| knotted-rope | 244x904 | laun-stairs 18..20, 0..7.5: its knots on the rung rows 0, 2, 4, 6 | a knotted hemp pull-rope | 1 | $0.04 |
| barty-lying (+ -black) | sprites/npcs/barty-lying 1360x442 (80 px a tile) | dragon-lair x 79..96, y 17.6..23.1 (17 x 5.5 T, ~45 cm with the tail's curl): his belly on the row-22 tier, his head raised at cols ~79-83 (eye ~(82,18.6)), the tail curling down to col 95 | the bearded dragon lying on his belly facing left, head up (imagegen2, `barty.png` as the reference); -black is the fight's black beard, barty-lying the calm one (a nanogen pale-beard edit, only the beard blended back) | 1 + 1 edit | $0.13 |
| barty-lying-body / -body-black / -head / -beard / -beard-black / -foreleg | 1360x442 each, one canvas | the same box: draw body, head, beard, foreleg at one origin; the head and beard move together (the bob: up to ~0.3 T before the neck seam shows), the foreleg for the rake | cut from barty-lying in PIL (soft masks); the body keeps the neck under the head | 0 | $0 |
| barty-wave-pale | sprites/npcs/barty-wave-pale 1483x826 | as `barty.png` (the wave) | the wave pose with a pale beard (nanogen edit, only the beard blended back, magenta despilled) | 1 edit | $0.07 |

**Checks.** Clean alpha, no text or logos. Mocks over the plan grids with Pip (scratch `m4a.jpg`, `m4b.jpg`, `m4c.jpg`,
`m4e.jpg`): the handle under the cricket at row 14, the coats over the pole's top, the dehumidifier's face filling its
block, the bench's three slat levels on rows 17, 23 and 29 with the shoes on them; the under-stair side stepping under
each tread with the cupboard door, the far flight's string under A; the things on each step reaching their ledges; the
cellar stringers under the treads, the laundry landing and its rising bottles; Barty lying on the hoard right of the
summit, fourteen times the cricket.

**Rejects:** none of the takes (`panel-a` was first tiled, which repeated the cupboard door; it is now resized once).

### Scale pass batch 4, part F (Nana, option A) (2026-11-30)

Spent **about $0.15** (2 imagegen2 medium, $0.08; one nanogen 2.1 1K edit, ~$0.07); batch 4 about $2.03 of $20; running
total **about $44.90**. Asset list, her fitted size and ledges: `.gamegen/scale/art-nana.md`; candidates, `lean-in.png`,
the blend, `mock-nana2.py` in `.gamegen/candidates/scale4f/`. The meta.json change is a diff for the builder:
`.gamegen/scale/nana-meta-lean.diff`.

| ID | File (source -> served) | Box / data | Prompt / how made | Tries | Est. cost |
|---|---|---|---|---|---|
| nana lean | sprites/geckos/nana/anim/lean/00 972x1368 -> 711x1000 (cap 1000) | idle px at [17,26], size [972,1368], pivot [613,1120], scale 1, eye [752,171], mouth [942,421] | nanogen 2.1 1K edit of the idle's top on #00ff00: she leans out right, head turned and lowered, mouth shut; keyed, despilled, blended in above y 820 (crossfade to 940), tail band cleared as split-gecko's tall_frame | 1 | $0.07 |
| tea-chest-stack | props/tea-chest-stack 244x1984 | att-lair 38..42, 1..34: two tea chests corner-on over rows 1-29, battens at both ends of rows 30-33 (the crawl between) | a plywood tea chest corner-on, stacked twice in PIL; battens from the cellar plank | 1 | $0.04 |
| bell-hanger | props/bell-hanger 404x1644 | att-lair 16..20, 0..16.4: the bar's top on row 15 (the nail), chains to the roof | an iron S-hook bar on two chains (chains stretched in PIL) | 1 | $0.05 |

**Checks.** Mocks over the plan's arena with Pip (scratch `m-nana2.jpg`): at 13 T her head top meets row 22 and the
lift's nail at row 15 holds the 1-row margin; the fitted ledges sit on her coil, thigh, flank, hands, shoulder and head;
the lean swings her head out to ~col 18.5 at rows 21-24; the tea chests close the arena with the crawl visible under them;
the bell stands on the hanging bar. att-lair's far-a has no painted gecko or chimney. Rejects: none.

### Issues #86 and #91: Nana's tail and her tea chests (2026-12-11)

Spent **about $0.20** (4 imagegen2 2.6-flare medium, estimated from their tokens); running total **about $45.10**.
Takes in `.gamegen/candidates/nanafix/`. Rejects: none.

| ID | File (source -> served) | Box / data | Prompt / how made | Tries | Est. cost |
|---|---|---|---|---|---|
| nana bare | sprites/geckos/nana/anim/bare/00 769x1434 -> 536x1000 (cap 1000) | idle px at [6,6] (meta.json anims.bare) | an edit of the idle with her coil gone, hip and foot finished; blended in below y 1000-1070, the idle above | 1 | $0.05 |
| nana lean | sprites/geckos/nana/anim/lean/00 972x1414 -> 687x1000 | as before, [17,26], size [972,1414] | the same hip blended onto the lean | 0 | $0 |
| nana lash-tail | sprites/geckos/nana/lash-tail 1506x230 | bent along a curve in code (nana.js drawTail) | her tail straight and level, thick at the left, her bands and skin | 1 | $0.05 |
| tea-chest-stack | props/tea-chest-stack 320x2640 -> 240x1984 | att-lair 38..42, 1..34: nine chests over rows 1-29, on a stand whose legs frame the crawl (rows 30-33) | four tea chests face-on, and a sturdy timber stand; stacked in PIL | 1 + 1 | $0.10 |
