# House Cricket — design review log

## Round 1

Reviewers: Player, Builder and Art and sound director. Their condensed findings are in `review/round1-findings.md`. The refiner then rewrote GAME_DESIGN.md.

| Finding | Severity | Outcome |
|---|---|---|
| P1 The Carrier wasn't on the map and had no way back | must | Fixed: it sits on the Bedroom floor; every save crack can send you there from the start; Shelly adds crack-to-crack travel; after a rescue the game asks whether to go to the Carrier |
| P2 / B1 Swapping was banned in boss fights, but Nana's fight needs it; entering as Hump could leave you stuck | must | Fixed: you carry a trio and can swap during fights; lair doors check the trio; boss arenas use a fixed chirp radius |
| P3 The beacon led to a gated lair, and always-on ripples made Listen pointless | should | Fixed: the call comes from a sound hole by the item until it's found; ripples show only while listening or just after a call; an "Always show" setting |
| P4 On touch, Use shared the Kick button | should | Fixed: a permanent Use button |
| P5 The opening was a slideshow | should | Fixed: 3 panels, then a 6-beat playable escape, then the cup-tip panel |
| P6 The Laundry alarm beeped only every 40 s | should | Fixed: it beeps back when you chirp and every 8–10 s; Hump taps its case |
| P7 Falling in a pit sent you back to the start of a big room | should | Fixed: respawn on the last solid ground, plus a soft checkpoint per screen |
| P8 Nothing showed what each rescue changed in the Carrier | should | Fixed: an arrivals table of 22 painted objects |
| P9 Bosses restarted from phase 1 | should | Fixed: phase checkpoints in zones 6–10 and in Gentle Mode; Gentle Mode offered after 2 retries |
| P10 / B9 Key collisions | nice/should | Fixed: Jump is Space or Z; Listen is L or holding ↓; ↓+Jump drops through a platform; walls are cling-only |
| B2 Recorded solutions couldn't be replayed reliably, and the in-game `solve()` broke the play-test rule | must | Fixed: replays are frame-locked with real key presses in tools/; the debug hook was extended |
| B3 No movement model, so cricket stats could break the gates | must | Fixed: a movement table in tiles and a two-pass world check |
| B4 / A3 / A9 audiogen can't make stems, theme variations or a beat-locked finale | must | Fixed: one Carrier track plus synthesized chirp layers; the finale chorus runs on a code clock |
| B5 Phones would run out of memory | must | Fixed: a per-screen cache capped at 2×, per-zone loading, streamed music |
| B6 / A2 The gecko tail would tear and the poses wouldn't match | must | Fixed: poses are edits of the idle; the tail is a code chain |
| B7 / A4 The anchor was the wrong view, poses were missing, sizes disagreed | must | Fixed: a strict-profile anchor, 5 extra poses, one 128×80 size at 2×, a leap pose for each cricket |
| B8 The beacon's low-pass muted the chirp | should | Fixed: a −24 dB floor, reverb, a gentler filter, an easier-pitch setting. Not changed: chirp rate stays tied to temperature (for Dolbear's law) |
| B10 Phones show the game at about half size | should | Fixed: DOM overlays for the HUD and menus, bigger tells on touch, a 1.15× zoom in rooms |
| A1 Props and Carrier facilities weren't in the asset list | must | Fixed: about 40 props and 22 Carrier objects on sheets |
| A5 Portraits weren't listed | should | Fixed: portraits are cropped from the source images; close-ups go to the $35 option |
| A6 Nothing tied the scenes to the characters; no real palette | should | Fixed: a reference chain and hex colors for each zone |
| A7 Backgrounds might look like platforms and repeat | should | Fixed: low-contrast prompt rules, 2 variants per zone plus mirroring |
| A8 Decoy rhythms and about 20 missing sounds | should | Fixed: synthesized decoys; a full list of sounds |
| A10 No room left in the budget | should | Fixed: a quality rule and a reserve; the plan is $18.78 plus a $1.22 reserve, $20 in all |

Verdict: several must-fix findings were fixed in this round, so it hasn't converged yet. Round 2 follows.

## Round 2

The same three roles reviewed the revised design afresh. Their condensed findings are in `review/round2-findings.md`. The refiner rewrote GAME_DESIGN.md again.

| Finding | Severity | Outcome |
|---|---|---|
| P1 / B9 Jump did too many things; Hump's held leap clashed with "hold to jump higher" | must | Fixed: one meaning per input (press, early release, fresh press in the air to flutter, hold while falling to glide); Hump's huge leap is ↓ held 0.4 s, then Jump |
| P2 No movement forgiveness | should | Fixed: coyote time, jump buffer, corner nudge, wall-jump grace and a hook magnet in movement.js, plus a recorded "feel" solution |
| P3 Geckos 4–9 could be skipped | should | Fixed: the Attic opens at the 9th rescue, so the finale chorus always has all 10 crickets |
| P4 Nothing led to the Glider in zone 5 | should | Fixed: the beeps carry through the dryer vent next to the Glider |
| P5 Touch chains | should | Fixed: Use sits next to Jump; a deadzone and cone for ↓; the floss grab and release written out for every input |
| P6 Mossy's tag and Nana's stones had no action | should | Fixed: kick or touch Mossy during the glint; kick the stones |
| P7 Keyboard gaps | should | Fixed: S is down; Listen on B or L; key caps and pad glyphs in prompts; M mutes; Tab opens the map |
| P8 Frost's perk had no action | nice | Fixed: a HUD thermometer plus thermostat locks |
| P9 Early bosses restarted from phase 1 | nice | Fixed: every fight restarts the current phase |
| B1 Music through media elements | must | Fixed: AudioBuffers, at most 3 decoded at once |
| B2 The route branches, but only one order was checked | must | Fixed: a prerequisite graph; check-world searches every order; zone 6 recorded twice |
| B3 Swapping in mid-air | should | Fixed: a swap pressed in the air waits until you land |
| B4 check-world claimed too much | should | Fixed: reach figures generated from the real physics, with margins; moving parts as edges; arenas left to replays |
| B5 The finale clock ran on AudioContext time | should | Fixed: beats come from fixed-step game time |
| B6 / A1 / A3 Gecko sizes, tails and legs | must | Fixed: sized by length (≤1.1 screen widths); tail and legs cut from the idle first; spline tail; leg rig; a Kite glide pose; tall frames for Nana and Big Tok |
| B7 Retries and prices | should | Fixed: models pinned; 2.5 Flare for cheap art; 1.5 tries for characters; corrected cut triggers |
| B8 / A6 Antenna anchors per frame | should | Fixed: per-frame anchors from find-anchors.py; painted antennae cleaned off or the frame re-rolled |
| B10 The definition of done contradicted the design | should | Fixed: zone exceptions; a monotonic gain check per room entry; Gentle Mode checked with setBossPhase; textures remapped dark |
| A2 Crickets had no movement art | must | Fixed: an 8-pose sheet for each cricket |
| A4 The 5 kHz low-pass protected only 2 voices | should | Fixed: a peaking cut at the zone's voice plus a duck while listening; melodies kept under about 2 kHz |
| A5 The strike tell had no sound | should | Fixed: a synthesized rattle-swish |
| A7 Missing assets (tank props, chimney, water, the kid) | should | Fixed: tank prop sheets; palettes for the Hall, stairwell and chimney; water drawn in code; the kid shown off-face |
| A8 Breakable terrain wouldn't match the platforms | should | Fixed: drawn by the code painter from 6 swatches |
| A9 Crickets might come out as recolored Pips | should | Fixed: anatomy first in the prompt, "style NOT body shape", a fallback without the reference. The Katy mockup confirms a distinct shape |
| A10 The near layer would fringe | nice | Fixed differently: built in code from props |

**Follow-up by me:** the refiner had planned to pin a model in the person's `.env`. I changed that to a per-command environment variable, so `.env` is never edited. I also wrote the measured mockup prices into the cost section: about half the estimate.

**Verdict:** this round's must-fix findings were all fixed. The `--rounds` limit is 2, so the review stops here. The design is consistent and every request in the brief is covered (see the check below).

### Brief checklist, re-read as the person who asked

Every item is in the design:
- the name
- the escape opening, which is now playable
- the 10 room zones
- a gecko in each zone, guarding a different cricket
- real chirps from research
- the louder/softer beacon
- items and gates
- the map
- gecko fights that never hurt them (avoid, stealth, distract, sleep, stun, hide and seek, chase, dazzle, lullaby)
- swapping crickets with different stats
- watercolor art
- geckos that are scary but friendly
- a Carrier that grows Suikoden-style
- other insects joining (Hump plus 8 recruits)
- a range of enemies (16 types)
- the Not-Crickets joke and puzzle (bat, tree frog, chimney swift, smoke alarm, a chirping gecko, squeaks)
- gamepad support

## Change: issue #10, the ear guide (one round, 2026-11-19)

Player and Builder reviewed the change (no art or sound, so no art director).

| Finding | Severity | Outcome |
|---|---|---|
| Listen arrow points at the cricket while the ear points along the path | must-fix (Player) | Fixed: one direction everywhere; while Listening the ear is the arrow |
| Beacon chirps Off leaves almost no guide | must-fix (Player), should-fix (Builder) | Fixed: with Off, When it helps counts as Always out |
| "The doorway after" isn't in the path data; twin doorway nodes; door links | must-fix (Builder) | Fixed in design: switch on passing through the doorway, twins count as one, doors aimed at themselves; build records predecessors |
| Reusing the boolean `indicator` key; migration | must-fix (Builder) | Fixed: a new `ear` setting; old saves move to When it helps |
| Ear state must stay out of game state (replays, rewind, heardAt) | must-fix (Builder) | Fixed: pure display, own module, reset on rewind |
| Clicking an auto-out ear did nothing; decide at press | should-fix (both) | Fixed: dismiss until the next reason; decided at press; ignored while Listening |
| Lost and answer timing undefined | should-fix (both) | Fixed: in-control time, closer = beats best by a tile, out until 1280 px closer, 4 s from the answer |
| Smoothing wrap-around, exact flip, stale angle | should-fix (Builder) | Fixed: short way round, keep sign on a half-turn, snap on out/room change/rewind |
| No explanation when it appears | should-fix (Player) | Fixed: first-time toast, a "this way" pulse and cue when lost |
| Doorway pointing needs to read as a route | should-fix (Player) | Fixed: a glint on the target doorway when on screen |
| "Never" ambiguous; two "Ear" buttons on phones | should-fix (Player) | Fixed: renamed "Ear guide", "Only when I listen" |
| "Followable zone" not defined | should-fix (Builder) | Fixed: Carrier, Tank, rescued, unreachable and fights excluded |
| Keep the pulse and grow-with-closeness | nice | Kept |
| Testability: pure module, headless test, debug hook | nice | Taken into the build plan |

## Change: issue #7, Duchess hunts in the tank's sand room (one round, 2026-11-19)

Player and Builder reviewed (no new art or sound; existing growl/snore reused).

| Finding | Severity | Outcome |
|---|---|---|
| Waiting ~30 s for her to plod home before the exit opens | must-fix (both) | Fixed: the exit opens when she turns away; the plod and nap are ambient |
| Rushers reach a shut exit before any lunge; hiding before a lunge undefined | must-fix (Player), should-fix (Builder) | Fixed: hiding works whenever she's awake; she tells and lunges into the log; the sign also shows near the log; a new exit toast |
| Phone stick drift pops Pip out of the log mid-sniff | must-fix (Player) | Fixed: only Jump leaves the log while she comes and sniffs |
| z00.md is generated from house.js and gen-zone-briefs.mjs | must-fix (Builder) | Fixed: the spec lives in GAME_DESIGN.md; the build updates house.js and the generator and regenerates z00.md |
| Knockback could push Pip out of the room; only the snout should catch | must-fix (Builder) | Fixed: snout-only catches, skitter in her facing direction, never out of the room, she stays right of tile 8 |
| Don't reuse daze (earplugs toast) or hurt | must-fix (Builder) | Taken into the build: a plain shove with no event or damage |
| Gentle Mode not wired into the tank | must-fix (Builder) | Fixed: the tank uses the shared tell timing |
| Recorded solutions break; full-run pins the Bedroom's start frame | must-fix (Builder) | Taken into the build: re-author zone-00-path, pad to keep the full run's G0, or re-record and re-check |
| Skitter direction and grace period; repeated toasts | should-fix (Player) | Fixed: away from her head toward the log; a shake-off after a roar; rotating toasts |
| She must keep up with a rusher | should-fix (Player) | Fixed: scurry speed when he's far ahead or hidden |
| Odd moves: jumping over her, going back left, hiding mid-lunge | should-fix (Player) | Fixed: body and tail harmless, she turns; a lunge at a hidden Pip thunks into the log |
| Sleep flag storage; walking into her while asleep | should-fix (Builder) | Fixed: room state (survives rewind); asleep she's harmless |
| Berms: she must cross them; a berm isn't cover | should-fix (both) | Fixed: she follows the berm tops, lunges stop at a berm face, standing on a berm is safe, a one-time toast |
| Being seen at the log corners Pip | should-fix (Builder) | Fixed: a recoil without skitter; a Chirp from the log gives him away |
| Signs, text, snore preload, header comments | should-fix (Builder) | Taken into the build |
| Rewind and determinism; the checker can't see the gate | should-fix (Builder) | Taken into the build: plain fields, seeded RNG only, new rewind cases, a headless gate test |
| Staging of the sniff; one-time wake line | nice | Taken |

## Change: issue #9, tutorial notes on the path (one round, 2026-11-19)

Player and Builder reviewed (art is drawn in code, so no art director).

| Finding | Severity | Outcome |
|---|---|---|
| Trigger zones up to 14 tiles wide, note at the zone's left edge | must-fix (Player) | Fixed: about 2 tiles around the note, minimum show time, wide zones become notes where the lesson starts |
| The card covers the tongs in the first ten seconds | must-fix (Player) | Fixed: hazards and the gecko's tell are kept clear; per-tip lower slot (the tongs tip) |
| The card lands on the toasts | must-fix (both) | Fixed: one centred column, card first, toasts under it |
| A flat paper is a 2 px line from the side | must-fix (Player) | Fixed: a propped paper card with a "!" scribble, an outline and a shadow |
| "First solid ground" undefined for ~25 of 111 signs | must-fix (Builder) | Fixed: an anchor rule (spot or nx, at most 1 tile down, never water or hazard) plus data fixes in generators and a build check |
| Notes on breakable or gated ground float afterwards | must-fix (Builder) | Fixed: read from the live grid; the note retires when its ground breaks |
| Nana's moving hint isn't a note | must-fix (Builder) | Fixed: a card-only kind |
| The card jumps around mid-climb or mid-fight | should-fix (both) | Fixed: its slot is chosen once and it fades instead of moving; fights use the taller free band |
| Appear and disappear behaviour unspecified | should-fix (Player) | Fixed: dwell, calm fade, minimum time, hysteresis |
| The ear guide's spot collides with the card | should-fix (both) | Fixed: the ear avoids the card's rectangle |
| Dark rooms hide notes | should-fix (Builder) | Fixed: the unread glint draws through the darkness |
| "Read" undefined; storage | should-fix (both) | Fixed: 1.5 s fully shown; saved with the slot outside play state |
| Long tips on phones; the old width rules; held frames | should-fix (both) | Fixed: a wider card, 2 lines max with a build check, one card rule, hidden during transitions |
| Prompts taking over abruptly | nice | Fixed: a 300 ms fade, counted as read |
| Notes beside other floor props; test hooks | nice | Fixed: a sideways step; a sign check, a `__game.tips()` hook and sample screenshots in the build |

## Change: issues #24-#27, the opening chase, Duchess's animation, Up to jump (one round, 2026-11-19)

Player, Builder, and Art and sound director reviewed.

| Finding | Severity | Outcome |
|---|---|---|
| Every gecko's sleep/strike art stopped drawing after the WebP switch (meta.json named .png) | must-fix (Builder, Art) | Fixed on main at once (e3952b4), with a build check; split-gecko.py to write .webp in the build |
| She wakes off screen ~30 tiles behind: the chase is invisible or unfair | must-fix (Player, Builder) | Fixed: her rock mid-room (~22-27), wake at ~38, catch-up speed, a chase camera framing both, an edge glint |
| Pounce aim and dodge undefined | must-fix (Player) | Fixed: a fixed rhythm (stop, crouch, tell, shadow, leap); pounce 1 a near miss; later pounces lead a flat-out runner, so hop on the tell or the berm; a reacting Pip is never caught (tested) |
| Diving into the log at a sprint had a 0.25 s window | must-fix (Player) | Fixed: a wide catch zone here, a buffered ↓, held ↓ counts, only Jump comes out |
| ↑ still does talk, lair doors, switches, thermostats, the Carrier, the lid, look-up; the input layer can't merge "jump" and "enter" | must-fix (Player, Builder) | Fixed: an Enter action on ↓ on every scheme; ↑/W a second Jump key on the keyboard (climbs on a line); look-up on touch and pad only; the lid: jump into the gap |
| Cloak on hold ↓ freezes Pip and steals Hump's leap | must-fix (Builder), should-fix (Player) | Fixed: hold Shift on the keyboard, stick/D-pad up elsewhere |
| Whole-picture frames lose the tail tell; facing; registration | must-fix (Art), should-fix (Builder) | Fixed: frames without the tail (code tail at per-frame pivots), facing left like the art, registered to idle.webp, a crouch pose held for the tell |
| Retry flow unspecified; story cards skip on held Jump | should-fix (Builder, Player) | Fixed: in the sim (a gulp mode, then a room retry), a canvas or text card that can't be skipped by holding, a checkpoint before the wake, Gentle Mode offered after three catches |
| The gulp's tone | should-fix (Art) | Fixed: never shown: jaws close, a sand puff, black, sound; back on her asleep with a lip-lick |
| Readability and scare | should-fix (Art) | Fixed: a landing shadow, a darkening wash and vignette, an eye glint, a looming silhouette, a 6 px shake, a hit-stop at the log |
| Chase music can't play (the room's music wins) | should-fix (Builder) | Fixed: the boss overrides the room's music; the cue warm-loads |
| Audio list | should-fix (Art) | Fixed: five new audiogen clips, the rest reused |
| Trim the animation list; asset weight | should-fix (Art, Builder) | Fixed: run 6, pounce 4, wake 2, tongue 3 (~15 frames), ~800 px wide, preloaded ahead |
| Recordings press ArrowUp for hide/doors/saves; pad/touch replays; G0 | should-fix (Builder) | Taken into the build: re-author every affected solution and the full run (new G0); Enter on ↓ everywhere keeps replay translation 1:1; a key-level test |
| Stirs before the wake; leaving the log early; small ↓ notes | should-fix / nice (Player) | Fixed: stirs; a roar and a full tell before any pounce; ↓+Jump always drops through |

## Change review: issues 47 (Big Tok readability) and 48 (cricket differences in the picker), 2026-11-22

One round, two reviewers (player; builder + art and sound director). All findings taken into the design:
- must: new poses must be one-frame rig anims (split-gecko --frame ...) or they lose the code tail and the tell's wiggle. Done.
- must: a whole-body dart of the upright art goes tail-first through the counter and reads as a teleport. Now a rotating lunge, mouth point to the locked spot, ghosts, 18-frame pull-back.
- should: the 12-frame lock ring warns too late, and his line "PLEASE HOLD STILL!" teaches the wrong move. Now a ring that follows you through the tell, locks and darkens; a first-aim toast; the line changed.
- should: the decoy in the jaws needs a mouth anchor and reads as a sticker at prop size. Now baked into chew-<decoy> frames at ~1.3x, plus a mouth point in meta.
- should: the spit arc and the respawned decoy would show two decoys. The arc now ends at the respawn spot; the sitting copy waits.
- should: "for how long" was unclear. Chew cadence sound quickening, a growl at 1.5 s left.
- should: remove the old ink stroke and blue blob (the "tongue"). Done; the ring draws only in the tell/bite.
- should: sounds. gecko-skitter added to the fight; new gecko-chew and gecko-spit (audiogen).
- should: the open mouth reads as a grin; watch/aim prompts ask for no smile; the bellow tell swells 8% then pops open.
- should (48): detail under the grid overflows landscape phones. Now beside the grid at every size, compact.
- should (48): bars don't say how they differ; Weight reads backwards. A "Good at" line; "Weight (heavy)".
- should (48): toast wording (double colon, hard-coded keys) and toast crowding in arenas. perkTip via line(); swap event; not in the Carrier or a fight.

## Change review: request 24 (sound holes talk, vacuum size, Duchess backgrounds, Katy's hammock, phone tap note, the lid cup), 2026-11-22

One round, two reviewers (player; builder + art and sound director). No must-fix. All should-fix findings taken:
- holes: only zones 1-6 draw a hole; 9 bubbles not 10; add drawn holes beside the item in 7-9 without moving the target; speak only in the hole phase, within ~3 tiles, after the first-hole tip; line 2 carries the retarget; replay-safe rules (not a trigger/npc/dialog, sfx not emit('chirp'), from MetaRun.step); phone size and placement via the Carrier bubble.
- vacuum: the old Rug solutions stay valid with spawn x46 left, range [6,56], hides kept at the same columns; restyle hides as things it rolls over, never a vent (would look like a sound hole); keep the hidden cricket visible over it; the mid checkpoint sits in its lane (repeat catches): send back to the left one; hum band 1.5 tiles; dust bunny out of its lane; new side-on art (the old 3/4 view would be 4.6 tiles tall); fix the authoring tools' size thresholds.
- Hall: the nook is 2 rows tall and its hum guards the Earplugs song-seed: park the dock on open floor, and a humming dehumidifier keeps the loud zone; edit make-zone-d.mjs too.
- Duchess: far-a is in 3 rooms (the Rug uses far-c); paint out the tank for Beside the Carrier and Under the Bed; shell-0-asleep by compositing.
- hammock: placement clear of the crack/post/tray/spawn, its own press zone, crack first, Katy hops out; reuse the art split into two layers.
- picker note: touch-focus only, measured, "swap for <first>" when full.
- cup: the 32 px kick window and the 2.8-tile height; widen the accepted kick, leave the block and cup.

## Request 27 (#52, #54, #55, #56): one design review round (player + builder in one), 2026-11-27

Full findings: .gamegen/req27/design-review.md (52a-d, 54a-d, 55a-d, 56a-d). Taken:
- Duchess: the bite box follows her height and bites only ahead of where her nose started; no ramp exists: the way up is berm, her back, then the rock: cue her back and name the three steps; phase 1 stuck 4 s; tilt her drawing at the rock edge (she hung in the air). Stripe hid in the feeder cup and the lid snapped shut (text).
- Sound holes: the bubble stays for a time set by its length and while you're near; pressing Listen at the hole replays it (and ↓, so the touch prompt works), until the cricket is freed, with a short line after the item.
- Vacuum: its hum shoved you away before it could ever catch you (catching only worked with the Earplugs, which come later): the Rug vacuum loses the hum and gets a short visible suck (reach under 2 tiles); it sits on the floor; the tip names the real hiding spots (rug corner, fringe, magazine).
- Chikchak: a long tiled mirror shelf she stays on, and on the floor after she drops; line of sight and strikes stop at tiles; steam drawn over the cricket, the flood where she stands, the last cloud clears, a strike in flight misses in steam.
- 56d decided: reaching Katy early counts (a clean sneak is the best outcome of a stealth fight), with a surprised line from Chikchak.

## Request 28 (#57-#59) design review: one round (one reviewer), 2026-11-27

Plan: design/changes/req28-decor.md. Each finding's facts were checked in the code (node sims for reach) before acting. Taken:
- must (#1): `TEXT.signs.earplugs` is shared by the Hall and two Attic signs (and typed into the Sunroom's). Verified. The Hall gets its own key `signs.earplugsHall`; the others are unchanged and get their own source through the loud zone's `what` toast.
- must (#2): imagegen2 refuses sizes over 3:1 (generate.cjs `validateSize`). Verified. remote-side and wooden-spoon are generated at 2304x768 and cropped.
- should (#3): grown floor props (a 2.2-tile spool) become hop-height flat-topped blocks. New rule 3: 1.2-2.5-tile floor props go to the back layer with haze 0.15 and stay 6+ tiles from anything standable; the sponge and soap dish are capped at 1.2; the Hall spool is dropped; decor-check enforces it; a "cricket beside a spool" screenshot is added.
- should (#4): the dehumidifier's flat top across the wall-jump shaft. Vertical haze 0.1 → 0.45 above the shelf; h 19 → 18 (its top 3 rows under the row-13 frame); rounded shoulders and a handle hump crossing the shaft; air lines; a mid-climb screenshot with the Booties.
- should (#5): "can't change reach" was wrong. Simulated: a Band super-jump from the lid lands on the row-24 frame, and from there you can climb to hall-top. Accepted as a new way up, not a sequence break (Booties, zone 1, always precede the Band, zone 4). Text fixed; check-world and gen-reach must agree, with a fallback (move the vacuum right).
- should (#6): the Hall pieces broke the plan's own rules (the dehumidifier over the wall-jump sign; the lid row through the dock). `behind` now also exempts sign and doorway overlap; the dock is `behind`; the sign-check SPOT entries are updated. **Not taken:** "the dock needs flip". Its tower is the art's right half (opaque x 259-549 of 556) and the vacuum's rear is its right end, so no flip.
- should (#7): rooms left bare and density ignoring height. New rule 4: one piece per 16x18 area or shelf bay; every screen that had dressing keeps a cluster, refilled with true-scale small kinds; `decor-check --report` gives per-room and per-screen before/after counts; the bare-risk rooms get screenshots.
- should (#8): style clash. Prompts ask for background pieces (thin ink, looser wash, less saturation) with the zone's far painting as a second reference; a sock-long pilot at medium and high settles settings; the dehumidifier is in 3/4 front view; the old dehumidifier prop is retired.
- should (#9): 120 Hz hum inaudible on laptops. The loop asks for a mid-range whoosh and a 1-2 kHz rattle; Earplugs = low-pass plus -12 to -14 dB; checked on laptop speakers.
- should (#10): a known follow-up note on the 17 play-size sock and cushion hiding spots, in the plan and GAME_DESIGN.
- nit (#11): contact shadow and lid edge added; the landing dip is 1 px and moves the cricket too.
- nit (#12): haze is baked at the largest drawn size; max-size caps are raised for the props that grow with their own art.
- nit (#13): **not taken**: the shoe rack is cols 40-46 in the grid (links.js row 32), as the plan says. The real cost is logged after the first painting.

The plan's build is split into three parts (A #57 data only, B #58 Hall, C #59 set pieces and decor-check), each with its assets and proofs. Estimate: about $6.80.

## Request 29 (#62, #63) design review: one round (one reviewer), 2026-11-28

Plan: design/changes/req29-hides-springs.md. Each finding's facts were checked in the code before acting. The coordinator kept the open-question defaults except Q4, and filed #64 for Gargy's pillows and pouf. Taken:
- must (#1): player text still named removed hides. Verified: zone-04.js:144 (pan-floor sign "Wait under a bottle cap"), text.js:135 (`ui.vacuumFirst` "...or a magazine"), README.md:34 ("a crack, a bottle cap, a door"), make-lair.py:80, and house.js `hides:` lists (73, 156, 170, 192, 208, 642, 684; 634's "a sock on the duct" stays true) and GAME_DESIGN 195, 326-327, 451. All are rows in the plan's data table (GAME_DESIGN's at build time), and part B's proof greps `bottle cap|magazine|cushion edge`.
- must (#2): a spring's row becomes `K.SLICK` (mechanics.js:91) and the painter classes SLICK tiles 'slick' (render.js:254) unless a look `obj` covers them, so the coil would stand on a grey block. Verified. The classifier leaves a non-seat spring's tiles unpainted; decor-check fails any look region or decor over them; a proof shot checks it.
- should (#3): the armchair's seat fabric is x 6 w 15, the spring cols 10-19. Verified. The bouncy cushion is painted exactly over x 10 w 10 (`seat: true`), cols 6-9 and 20 become frame and welt; decor-check: a seat's fabric covers exactly its spring, non-seat fabric is never plump and quilted. liv-lair's cushions are painted over rows 14-15 together, in a lighter olive (the "lighter" `#8C8F55` was the base's own colour: fixed). Pillow hills and non-seat fabric join the look-alike sweep.
- should (#4): a tissue on the Rug is exactly what the vacuum would suck up. Q4 changed: the magazines become `rug-ruck`, an edit of rug-corner; paper-crumple stays for Gargy's den, the kitchen table and the Bedroom rug.
- should (#5): the tucked cricket is drawn over the art (render.js:1359). Verified. Every kind records `mouthTop`; `drawHideFront` redraws the picture above it over the hidden cricket (the crack's near lip likewise); the reviewers' sheet asks "does the hidden cricket look inside it?".
- should (#6): squashing a coil bitmap flattens the wire. The coil is three slices: painted end coils unscaled, 3 code-drawn middle turns; 3-4 turns, not 5; 4-5 tries and a frame strip at both sizes.
- should (#7): the default 'crack' would make room-art.js:103 preload `props/crack.webp` (404). Verified. One `CODE_HIDES` set, skipped by room-art.js, asset-weight, list-assets and build-art --check; room-art.js is in the plan's code list.
- should (#8): the outline must show where ↓ works (`w/2 + 14` px, player.js:721, ui.js:400). It wraps the opening and at least that reach; the 70 px show-distance is measured from the opening's middle (the hitbox's).
- nice (#9): the pen pot is a pilot, with a paper-clip box lid or a tented index card as fallback; a bath-door frame with the save crack and the hiding crack, and the question "could this be a save crack?"; variants for jar-lid, paper-crumple and sock-cuff (+$0.15); the jar lid on a pea or a button; the tank logs labelled "tank scale, unchanged"; rule 8.3 now says the cushion stays retired (the draft also said cushions were "free to be scenery again": a contradiction, removed); the Bottle-Cap Raft is noted for the owner as out of scope.
- should (#10): `replay-headless` skips full-run.json (replay-headless.mjs:17). Verified. Both parts run `node tools/replay.mjs design/solutions/full-run.json` in the browser and compare end states; zone-06-boss.json (Gargy) is named in part A and zone-00-path.json (the tank escape) in part B, with the other affected recordings.

Not taken: none. The build section is now two hand-off parts with their own assets, checks, proofs and commit: A (#63 springs, about $0.25) and B (#62 hiding spots, about $1.70). Estimate: about $1.95.

## Scale pass batch 3 (#76-#79) design review: one round (one reviewer), 2026-11-29

Plan: design/changes/scale-batch3.md (review notes: .gamegen/progress/review-batch3-plan.md). Each finding's facts were checked in the code and data before acting. The coordinator kept the five owner-question recommendations, with Q5's alternative corrected.
- must (#1): the Band route was a dead end: the pot G (3,43) 9x9 sat flush against the left arm (col 12, rows 26-46). Verified on the sketch grid. Taken: the chair, slats, side table, books and shelf move 3 columns right (arms 15-20 / 41-46, seat 21-40, spring 26-35, slats 47-49, table end 50, top 50-59, shelf 48-57 row 17); cols 12-14 are the drop from the pot to the floor. check-world `--items booties,floss,raft,band` named as the proof.
- should (#2): the flap into the tank was 4 up from a crawl floor at row 2 (Pip rises 3). Verified (lair row 16 is 2 rows above dresser row 0). Taken: row 0 stays solid except today's one-way at (10..15, 0) (now the vent strip's lip: no new 60-wide top exit); the chest's top moves to row 3, the crawl is rows 1-2, a tank foot (9,2) steps up to the vent (1 up, then 2 up); Duchess's door under it at (12,2). Chest now 77 cm tall (true).
- should (#3): every Carrier return landed at (41,15), then a 14-row wall-jump and a 40-tile crawl to the door. Taken: the crack moves into the crawl at (14,2) beside the door; check-cracks still needs the crawl and the left end (or the shaft) back down; the load guard covers it.
- should (#4): the throw's folds were 6 apart edge to edge while rising 2. Verified. Taken: (23,22), (29,20), (23,18), (29,16), 1 column apart. The song-seed line was wrong (rail to rod is 12 rows); corrected: pelmet to rod with the Band, for a player who came in on the Glider; `--deny glider` must keep the pelmet shut from the room (rail to pelmet is 6 up, 11 across).
- should (#5): `drawW` is read by the sim in `flee()` (enemies.js:346). Verified. Taken: "drawW alone replays" removed; Q5's alternative is now a render-only `artW` (which leaves oversized boxes); the grain's spawn height follows its new height (`e.y + e.h - 6`); entity-test placements expected to need retuning; the re-record list says "runs that meet an ant/weevil".
- should (#6): full-run's hand-authored chapters. Verified: full-run.mjs ~366-374 (super-jump onto the glass arm, the seat, over the back) and ~92-105 (zone-01-path `cut: 3541`, `walkInto(2085, 2120)`). Taken: both listed in section 6 with the new Living Room return (slats, the shaft by the side table, the table and books, right arm, back cushions, left arm, pot, doorway) and the bedroom's new crack-to-door walk.
- should (#7): the old-save guard. Verified: save.js:99-108 uses both `d.crack` and `d.returnCrack`. Taken: the guard covers `d.crack`, `d.returnCrack`, the Post's `meta.cracks` and `meta.lairCrack`, for both moved cracks, with a headless test (saves at liv-armchair (8,46) and bed-dresser (41,15) land on (23,33) and (14,2)).
- should (#8): verified each: look-b liv-hearth `brick (10,0) 12x30` (split: rows 0-11 brick, rows 12-29 iron cheeks); bath-cabinet (18,15) 3x3 "tile pillar" now on the towel (painted as rail and fold); z06 far-a (its own armchair and lit fireplace) and z01 far-a (the tank on a nightstand) to check in the mocks, re-crop or far-b; the fan heater moves to cols 51-57, clear of the "Climb the pipe" door (58,15). All taken.
- nice (#9): the toilet climb is 8 rows more, not 16 (the step-off is row 14 today). Verified. Fallback dropped; silverfish range [42,60] to [44,60]; the steam-puff (inside the cistern) and the spool (on the spare roll) retired.
- nice (#10): verified `SEAT_LOOK_EXEMPT` liv-armchair (6,48), spring-shots.mjs:28-31, gen-zone-briefs.mjs ~54/68, house.js briefs. All listed in the parts. Art notes taken: the dresser is a plan chest of shallow drawers (a drawer lip every 2 rows; true for a plan chest), the log stack is split firewood of mixed sizes, the wicker basket gets a smooth rim and liner edge over its slick G walls.

Not taken: none. The build is now four hand-off parts with their own art lists (A #76 creatures, no art; B #77 toilet and laundry, ~15; C #79 dresser and tank, ~5; D #78 armchair, dog bed and the fireplace, ~7), then full-run once. Re-record order: zone-01-path (after A), zone-02-path, zone-04-path, entities-6-walkers, zone-10-path, zone-06-path-band, zone-06-path-glider, full-run. Art: ~28 pictures, ~65 generations.

## Scale pass batch 4 (#80, #81) design review: one round (one reviewer), 2026-11-29

Plan: design/changes/scale-batch4.md (review notes: .gamegen/progress/review-batch4-plan.md). Each finding's facts were checked in the code before acting. The Nana owner question is still open: the recommendation (15 T and the climb) stands, now conditional on fix 3, with the alternative (about 27 T, fixed on the chimney breast, today's sweeps) described.
- must (#1): stair-foot's single coat hanger (24,5) couldn't lift a cricket onto B2. Verified: check-world puts a hook's node at its row + 2 and flings rise 2 (check-world.mjs 241, 306-307): 3 rows short. Taken: three hangers up the rising rail, (24,6), (26,4), (27,2), each within the 1-tile grab of a cricket flung from the one below; the last fling lands on B2; margins 0.9 of a tile, so a headless grab test comes before the art, the fallback is a book stack.
- must (#2): the landing's hooks were out of a Jump-2 grab. Verified: the grab reaches 1 tile from the hitbox (FORGIVE.hookMagnet 1, player.js 636-646), hooks sit at their tile's centre (game.js 148). Taken: hooks at (14,8) and (19,6), at most 4 rows above where you stand; gate top stays row 10; a headless grab test with Duo added (check-world's model is too lenient to catch it). The "glide meets the gate below its top" claim was wrong for Jump 4-5: corrected (they can glide onto its top; harmless, the Glider comes after the Floss).
- must (#3): Nana's arena left everything right of X1 ~31 T safe, with the checkpoint and a singing spot for the glass inside the safe zone and the nail above both bands. Verified against nana.js (X0/X1, bands, STONE_HEAR 9). Taken: tea chests (G) at cols 38-41 close the arena, the way in a crawl under them; both sweeps run to X1 = 38 T; from the crawl the glass is ~11 T away (out of hearing); the high band widens to rows 13-27 so the nail is in it; all 96 columns specified (the approach's rafters, cracks and door).
- should (#4): verified nana.js sets pose 'strike' for every sweep, phase 2 is faster (1.7 vs 1.25 T a frame) and rarer (340 vs 230 frames), six cracks today, Chip's shoebox fixed at (13.2, 10) T. Taken: each ledge named by body part and when it exists (coil cleared at a low tell; foot and knee in the low band; shoulder and head cleared at a high tell); idle for low sweeps, a new lean pose for high; phase-2 text corrected; four cracks; the shoebox to ~(33,26); checkpoints (35,33), the run's start stays (88,33); ledges cleared on phase restart, rescue and room exit, rebuilt on rewind.
- should (#5): zero-margin jumps. Taken: the nail moves to row 15 (the lift rises 8.00, now 7 rows); full-run's stair climb uses the ledges, not a Band super-jump per riser (8.00 against 8 rows) unless proven headless.
- should (#6): 7 of 9 risers were the same zig-zag. Taken: one riser is now a Booties wall-jump (a dressing gown hung over A2's edge, channel cols 41-43 beside B's riser, its hem 2 rows above B1), one a Floss chain (#1), six ledge stacks of different things; the drawn bottom step gets its art on the under-stair panelling.
- should (#7): Barty's head at cols 78-82 overlapped the summit (70-79). Taken: head ~cols 80-84, body 84-92; the after-wave perch is set in start()'s friend branch too (re-entering with the Cloak).
- should (#8): verified chikchak.js 150 (tell at b.y - 60) and 171 (snout line b.y - 25). Taken: the rule "every b.y offset and drawn mark scales by LEN/300", both lines listed; base.js already reads len; the wider CREEP's shelf-end safe spots re-checked in the re-record.
- nice (#9): all taken: B2 cols 28-35 (riser col 36); the bas-stairs k marks do move ((3,34) to (3,35), (60,15) to (60,19)); the 15-cm "polish tin" is a fabric-softener bottle; the Hall's way-in painted as a full-height lit crack with only the handle part open; stairwell far-a doubles the stair, so far-b (cropped) in all three rooms; hall far-a's coat stand cropped or painted out; a back-layer picture for the void under the landing.
- should (#10): taken: full-run's "attic" chapter added to the rewrite list; "kitchen-to-living" and "living" listed as replay checks past the new shoe stack.

Not taken: none. The build stays six issue-sized parts with their own art lists and order (A the Hall ~8, B the main stairs ~11, C cellar and laundry stairs ~7, then D Chikchak none, E Barty ~4, F Nana ~1-2 after its review round), then full-run once.
