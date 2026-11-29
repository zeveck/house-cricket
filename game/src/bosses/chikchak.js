// [builder A] Chikchak, common house gecko (Bathroom, bath-lair): STEALTH. Design: "The ten gecko
// encounters" 2 and house.js LAIRS.chikchak.
// She hunts by sight (10 tiles, along a clear line: tiles block it; she can't strike more than 2 tiles
// above the tile she stands on) and chirps decoy calls (the zone decoy: "chik-chak-chak") so the
// Listen arrow wobbles. Steam bursts fill clouds she can't see into (every 4 s, 3 s long, 6 tiles
// wide); grout cracks hide you too. Seen in the open: her tail tip wiggles (the tell) and she
// darts at you; get into steam or a crack before the tell ends, or even mid-dart, and she loses you:
// a "?", a look about, a sniff ("Peekaboo!"). In steam a mist covers you and a closed eye shows you're hidden.
//   Phase 1: she creeps along the long shelf under the mirror (row 6, one-way planks: she sees past
//            them and drops through them to strike; after a strike she stays on the floor).
//            Kick faucet 1 (the hot tap, in its cloud).
//   Phase 2: clouds from two vents, alternating; she patrols the rim (she sees ahead of her). Kick faucet 2.
//   Phase 3: faucet 3 is on the shower riser: wall-jump the 3-wide tiled shaft inside its cloud and
//            kick it. Water floods the rim from the riser; she skitters to the dry tile by the door and
//            shakes off there (blind to you), and the towel hooks to the soap dish are clear: swing to Katy.
//   [issue 56] Reaching Katy's soap dish unseen in any phase counts: she's freed at once (geckos.chikchak.early).
// Room: data/rooms/zone-02.js bath-lair. Floor row 16; the shelf row 6 cols 4-27; riser shaft cols 44-46.
import { TILE as T, DT, FPS } from '../../data/movement.js';
import { TEXT } from '../../data/text.js';
import { makeBoss } from './base.js';
import * as S from '../sprites.js';
import { solidSide } from '../physics.js';
import { constant } from '../world.js'; // [issue 11] frozen module constants: a rewind shares them

const ov = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
// [#81] 5 tiles nose to tail (12.5 cm, a big house gecko; was 300 px, 19 cm). K scales every offset from her
// middle and her feet (eye line, snout line, strike box, tell, the drawn marks), all set for the old 300-px rig.
const LEN = 200, K = LEN / 300, FLOOR = 16 * T, WALL_Y = 6 * T;
const SIGHT = 10 * T, EVERY = 4 * FPS, LASTS = 3 * FPS;
const NOSE = LEN * 0.3;                 // her snout, ahead of her middle (b.x)
const CREEP = constant({ lo: 4 * T + 2.5 * T * K, hi: 28 * T - 4 * T * K }); // [issue 56] phase 1: her middle on the shelf (cols 4-27), nose and tail on its planks ([#81] 5.7-25.3 T)
const REACH = 2 * T;                    // [issue 56] the highest she strikes above the tile she stands on
const DRY = 6.5 * T, WET = 11 * T;      // [issue 56] the flood: her dry tile by the sink door; how far the water spreads
const FAUCETS = constant([{ x: 22.5 * T, y: FLOOR }, { x: 36.5 * T, y: FLOOR }, { x: 39.5 * T, y: 6 * T }]);
const VENTS = constant({ a: { x: 22.5 * T, y0: 9 * T, y1: FLOOR, w: 6 * T }, b: { x: 34 * T, y0: 9 * T, y1: FLOOR, w: 6 * T }, riser: { x: 46 * T, y0: 1.5 * T, y1: FLOOR, w: 9 * T } });
const DISH = constant({ x: 57 * T, y: 7 * T, w: 5 * T, h: 2.2 * T });
const C = TEXT.geckos.chikchak, LURE = C.lure;

function cloudsOn(b, g) {
  const t = g.frame - b.t0;
  const on = (off) => ((t - off) % EVERY + EVERY) % EVERY < LASTS && t >= off;
  const list = [];
  if (b.phase === 1) { if (on(30)) list.push(VENTS.a); }
  else if (b.phase === 2) { if (on(30)) list.push(VENTS.a); if (on(30 + EVERY / 2)) list.push(VENTS.b); }
  else { if (on(30)) list.push(VENTS.riser); if (on(30 + EVERY / 2)) list.push(VENTS.a); }
  return list;
}
const inCloud = (p, list) => list.some((v) => p.cx > v.x - v.w / 2 && p.cx < v.x + v.w / 2 && p.cy > v.y0 && p.cy < v.y1);
// [issue 56] tiles: walls, glass and the riser block her sight and her strike (the shelf's planks don't)
const blocks = (g, x, y) => solidSide(g.grid.at(Math.floor(x / T), Math.floor(y / T)), {});
function clearLine(g, x0, y0, x1, y1) {
  const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (T / 4)));
  for (let i = 1; i < n; i++) if (blocks(g, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false;
  return true;
}
const EYE = 28 * K, SNOUT = 25 * K;     // her eye and her snout, above her feet
const eyeSees = (b, g, p) => clearLine(g, b.x + b.facing * NOSE, b.y - EYE, p.cx, p.cy);
// she lost you (a tell or a dart, and you slipped into steam or a crack): she searches, then turns about
function lose(b, g, steam) {
  b.mode = 'lost'; b.mt = 70; b.lostF = b.facing; b.pose = 'idle';
  if (steam && !b.toldSteam) { b.toldSteam = true; g.toast(C.steamTip, 210); }
  else g.toast(`Chikchak: ${steam ? LURE[LURE.length - 1] : C.lostCrack}`, 140);
}
// [issue 56] after the flood (and after you're gone with Katy): shaking water off on her dry tile, flustered
function sulk(b) {
  if (b.mode === 'retreat') {
    b.y += (FLOOR - b.y) * 0.1;
    if (b.x > DRY) { b.facing = -1; b.pose = 'walk'; b.x = Math.max(DRY, b.x - 4 * T * DT); return; }
    b.mode = 'sulk'; b.mt = 0; b.facing = 1; b.y = FLOOR;
  }
  if (b.mode === 'agog') { // caught out by an early rescue: she stays put (on her tile), staring
    b.y += ((b.wall ? WALL_Y : FLOOR) - b.y) * 0.2; b.pose = 'idle';
    if (++b.mt > 120) { b.mode = 'sulk'; b.mt = 0; b.y = b.wall ? WALL_Y : FLOOR; }
    return;
  }
  if (b.mode !== 'sulk') return;
  b.mt++; b.pose = 'idle';
}
const sulkPh = (b) => b.mt % 150; // 0-44 a shake, 60-90 a blink, 105-125 a sneeze
// drawing only: the shake, the look about and the sniff tilt her a little about her middle
function tilt(b) {
  if (b.mode === 'sulk' && !b.early && sulkPh(b) < 44) return { x: b.x, y: b.y, a: Math.sin(b.mt * 1.3) * 0.07 };
  if (b.mode === 'sulk' && !b.early && sulkPh(b) >= 105 && sulkPh(b) < 125) return { x: b.x, y: b.y, a: -b.facing * 0.06 * Math.sin((sulkPh(b) - 105) / 20 * Math.PI) };
  if (b.mode === 'lost') return { x: b.x, y: b.y, a: Math.sin(b.mt / 7) * (b.wall ? 0.03 : 0.08) }; // on the shelf a smaller sway keeps her nose and tail on the plank
  return null;
}

export default makeBoss('chikchak', { postLines: true, // [playtest] base.rescue() emits geckos.<name>.post
  sfx: ['gecko-chomp', 'raft-splash'], // [issue 14] the recorded effects the fight plays (src/zone-sfx.js loads them with the zone)
  art: () => ({ props: ['steam-puff', 'faucet-handle'], crickets: { katy: ['idle'] } }), // [art] what the fight draws (room-art.js loads it before the lair shows)
  tilt, // [issue 56] the shake, the look about (drawing only; base.js)
  phases: 3, len: LEN,
  start(b, g) {
    b.t0 = g.frame; b.on = b.on || [false, false, false];
    for (let i = 0; i < 3; i++) b.on[i] = i < b.phase - 1;
    if (g.rescued.has(b.cricket)) { b.done = true; b.gone = true; return; }
    b.mode = 'hunt'; b.mt = 0; b.cool = 60; b.pose = 'walk'; b.flooded = false; b.search = false;
    b.wall = b.phase === 1;
    b.x = b.phase === 1 ? 8 * T : 12 * T; b.y = b.wall ? WALL_Y : FLOOR; b.facing = 1;
    b.home = { x: b.x, y: b.y }; b.lureT = 120; b.lure = 0;
    b.away = 2.5 * FPS; // [final-G] she starts facing away for 2.5 s: never a hit on arrival (or a phase restart)
  },
  tick(b, g) {
    const p = g.player;
    const pb = { x: p.x + 3, y: p.y + 3, w: p.w - 6, h: p.h - 6 };
    const clouds = cloudsOn(b, g);
    b.clouds = clouds;
    // steam puffs (sound + look) when a cloud starts
    for (const v of clouds) if (!b.prevClouds?.includes(v)) { g.emit('steam', { x: v.x, y: v.y1 }); g.emit('sfx', { name: 'steam', gain: 0.5, x: v.x }); }
    b.prevClouds = clouds;
    const steam = inCloud(p, clouds), hidden = p.hidden || steam;
    const dx = p.cx - b.x, feet = p.y + p.h;
    if (b.away > 0) b.away--;
    // [final-G] a knock-back can't push you out of the arena (the door to the sink, cols 0-1)
    if (p.invuln > 0 && p.x < 2 * T) { p.x = 2 * T; if (p.vx < 0) p.vx = 0; }
    // [issue 56] she sees you only along a clear line (no seeing through the riser or the walls), and
    // not up out of her reach (more than REACH above her tile)
    const looks = b.wall ? Math.abs(dx) < SIGHT : (Math.abs(dx) < SIGHT && Math.sign(dx) === b.facing) || Math.abs(dx) < 1.5 * T;
    const sees = b.away <= 0 && !hidden && !b.flooded && looks && Math.abs(p.cy - b.y) < 12 * T && feet > b.y - REACH - 4 && eyeSees(b, g, p);
    if (b.cool > 0) b.cool--;

    // faucets: kick this phase's handle
    const kb = p.kickBox();
    const f = FAUCETS[b.phase - 1];
    if (kb && !b.on[b.phase - 1] && ov(kb, { x: f.x - 28, y: f.y - 54, w: 56, h: 54 })) {
      b.on[b.phase - 1] = true;
      g.emit('switch', { id: `chikchak-faucet-${b.phase}`, x: f.x, y: f.y - 30 });
      g.emit('sfx', { name: 'raft-splash', gain: 0.6, x: f.x });
      if (b.phase < 3) { g.toast(['The hot tap is on! Steam everywhere.', 'Two taps running!'][b.phase - 1], 150); b.nextPhase(); return; }
      b.flooded = true; b.floodAt = b.t; b.mode = 'retreat'; b.pose = 'walk'; b.facing = -1; b.wall = false; b.search = false;
      g.toast(C.floodTip, 200);
    }
    // reach Katy's soap dish: after the shower, or [issue 56] unseen before it (that counts too: a clean sneak)
    if (ov(pb, DISH)) {
      if (!b.flooded) { b.early = true; b.postKey = 'early'; b.mode = 'agog'; b.mt = 0; b.pose = 'idle'; }
      b.rescue(); return;
    }

    // her chik-chak lines from the tiles (phases 1-2)
    if (b.phase < 3 && --b.lureT <= 0) { b.lureT = 7 * FPS; g.toast(`Chikchak: ${LURE[b.lure++ % (LURE.length - 1)]}`, 160); }

    switch (b.mode) {
      case 'hunt': {
        b.pose = 'walk';
        if (b.away > 0) { b.facing = 1; b.x = Math.min(b.wall ? CREEP.hi : 40 * T, b.x + 1.3 * T * DT); break; } // [final-G] strolling off, back to you
        if (b.wall) { // creep along the shelf, after you (never past its ends: [issue 56] she walked on air)
          const tx = Math.max(CREEP.lo, Math.min(CREEP.hi, p.cx));
          if (Math.abs(tx - b.x) > T) { b.facing = Math.sign(tx - b.x); b.x += b.facing * 1.3 * T * DT; } else b.pose = 'idle';
        } else {      // patrol the rim
          b.x += b.facing * 2.2 * T * DT;
          if (b.x < 6 * T) b.facing = 1; if (b.x > 40 * T) b.facing = -1;
        }
        if (sees && b.cool === 0) { b.mode = 'tell'; b.mt = b.tell(b.x + b.facing * NOSE, b.y - 60 * K); b.pose = 'idle'; b.facing = Math.sign(dx) || b.facing; }
        break;
      }
      case 'tell':
        b.pose = 'idle';
        if (hidden) { lose(b, g, steam); break; }
        if (--b.mt <= 0) {
          b.mode = 'dart'; b.aim = { x: p.cx, y: Math.max(feet, b.y - REACH) }; b.from = { x: b.x, y: b.y }; b.mt = 0; b.pose = 'strike';
          b.wall = false; // [issue 56] off the shelf for good: she stays on the floor after a strike
          g.emit('sfx', { name: 'gecko-chomp', gain: 0.5, x: b.x });
        }
        break;
      case 'dart': {
        b.mt++;
        // [issue 56] steam (or a crack) swallows you mid-strike: she misses, drops back and searches
        if (hidden) { b.mode = 'back'; b.mt = 0; b.pose = 'walk'; b.from = { x: b.x, y: b.y }; b.search = steam ? 2 : 1; break; }
        if (eyeSees(b, g, p)) b.aim = { x: p.cx, y: Math.max(feet, b.from.y - REACH) };   // she homes in while she can see you
        const k = Math.min(1, b.mt / 14);
        const nx = b.from.x + (b.aim.x - b.facing * NOSE - b.from.x) * k;
        const ny = b.from.y + (b.aim.y - b.from.y) * k;
        // [issue 56] her snout stops at the first solid tile on its way (she bit through the riser)
        const hx = b.x + b.facing * NOSE, hy = b.y - SNOUT, nhx = nx + b.facing * NOSE, nhy = ny - SNOUT;
        const stop = !clearLine(g, hx, hy, nhx, nhy) || blocks(g, nhx, nhy);
        if (!stop) { b.x = nx; b.y = ny; }
        const head = { x: b.x + b.facing * NOSE - 26 * K, y: b.y - 50 * K, w: 52 * K, h: 50 * K };
        if (p.invuln === 0 && ov(head, pb)) b.hit(1, b.x);
        if (k >= 1 || stop) { b.mode = 'back'; b.mt = 0; b.pose = 'walk'; b.from = { x: b.x, y: b.y }; }
        break;
      }
      case 'back': {   // down onto her tile (the floor, or the shelf if she never left it), then on patrol
        b.mt++;
        const ty = b.wall ? WALL_Y : FLOOR, n = Math.abs(ty - b.from.y) > T ? 26 : 50;
        const k = Math.min(1, b.mt / n);
        b.y = b.from.y + (ty - b.from.y) * k * k; // [issue 56] she falls (was a straight float, up to the ledge)
        if (k >= 1) { if (b.search) { const st = b.search === 2; b.search = false; lose(b, g, st); } else { b.mode = 'hunt'; b.cool = 50; } }
        break;
      }
      case 'lost':   // [issue 56] searching: a "?", her head swings, a sniff, a look behind her (drawTop, tilt)
        b.pose = 'idle';
        if (b.mt === 35) b.facing = -b.lostF;
        if (--b.mt <= 0) { b.mode = 'hunt'; b.cool = 40; b.facing = -b.lostF; }
        break;
      case 'retreat': case 'sulk': sulk(b); break; // the flood: off to the dry tile by the door, shaking off
      default: break;
    }
  },
  after(b) { // freed: the steam clears; she shakes off on her dry tile (or stares, caught out, where she stood)
    b.clouds = null; b.prevClouds = null;
    if (b.gone) return;
    if (b.mode === 'retreat' || b.mode === 'sulk' || b.mode === 'agog') sulk(b);
    else { b.mode = 'sulk'; b.mt = 0; b.y = b.wall ? WALL_Y : FLOOR; b.pose = 'idle'; }
  },
  draw(b, c, r) {
    // steam clouds
    const puff = S.get('props/steam-puff.webp');
    for (const v of b.clouds || []) {
      const t = (r?.t || 0) * 0.02;
      for (let i = 0; i < 6; i++) {
        const w = v.w * 0.55, h = w * 1.1, x = v.x - v.w / 2 + (i % 3) * v.w * 0.3 + Math.sin(t + i) * 8, y = v.y1 - (Math.floor(i / 3) + 0.4) * (v.y1 - v.y0) * 0.5;
        if (puff) { c.save(); c.globalAlpha = 0.62; c.drawImage(puff, x - w * 0.1, y - h * 0.6, w, h); c.restore(); }
        else { c.save(); c.globalAlpha = 0.5; c.fillStyle = '#F4F7F6'; c.beginPath(); c.arc(x + w / 2, y, w / 2, 0, 7); c.fill(); c.restore(); }
      }
    }
    // faucets (and running water); [issue 56] after an early rescue only the taps you turned run
    const fh = S.get('props/faucet-handle.webp');
    const allOn = b.done && !b.early;
    FAUCETS.forEach((f, i) => {
      const w = 1.4 * T, h = fh ? w * fh.height / fh.width : w;
      if (fh) c.drawImage(fh, f.x - w / 2, f.y - h, w, h);
      if (b.on?.[i] || allOn) { c.save(); c.strokeStyle = 'rgba(140,201,196,0.85)'; c.lineWidth = 6; c.beginPath(); const yy = f.y - h * 0.55; c.moveTo(f.x + w * 0.4, yy); c.quadraticCurveTo(f.x + w * 0.7, yy + 10, f.x + w * 0.65, (i === 2 ? FLOOR : f.y)); c.stroke(); c.restore(); }
      else if (i === b.phase - 1 && !b.done && Math.floor((r?.t || 0) / 20) % 2) { c.save(); c.strokeStyle = '#F2C46D'; c.lineWidth = 3; c.beginPath(); c.arc(f.x, f.y - h / 2, 22, 0, 7); c.stroke(); c.restore(); }
    });
    // [issue 56] the flood: water spreads along the rim from the riser, up to her dry tile by the door
    if (b.flooded || allOn) {
      const k = b.flooded && b.floodAt != null ? Math.min(1, (b.t - b.floodAt) / 70) : 1;
      const x1 = 41.5 * T, x0 = x1 - (x1 - WET) * k, rt = (r?.t || 0);
      c.save();
      c.fillStyle = 'rgba(140,201,196,0.55)'; c.beginPath(); c.roundRect(x0, FLOOR - 0.3 * T, x1 - x0, 0.3 * T + 2, [6, 0, 0, 6]); c.fill();
      c.strokeStyle = 'rgba(235,248,246,0.8)'; c.lineWidth = 2; c.beginPath();
      for (let x = x0 + 4; x < x1; x += 10) { const y = FLOOR - 0.3 * T + Math.sin(x * 0.07 + rt * 0.12) * 1.5; if (x === x0 + 4) c.moveTo(x, y); else c.lineTo(x, y); }
      c.stroke();
      for (let i = 0; i < 4; i++) { const rx = x0 + ((i * 131 + rt * 0.6) % Math.max(1, x1 - x0)), ph = ((rt / 30 + i * 0.37) % 1); c.globalAlpha = 0.6 * (1 - ph); c.beginPath(); c.ellipse(rx, FLOOR - 0.15 * T, 6 + ph * 16, 2 + ph * 3, 0, 0, 7); c.stroke(); }
      c.restore();
    }
    // Katy in the soap dish
    if (!b.done && r) r.drawCricketAt(c, 'katy', 59 * T, 9 * T, -1, { look: 'idle' });
    return b.gone ? true : false;
  },
  // [issue 56] over her (under the cricket): the search ("?", a sniff), the shake (drops), the sneeze, the stare
  drawTop(b, c, r) {
    if (b.gone) return;
    const t = r?.t || 0, hx = b.x + b.facing * (NOSE + 30 * K); // her snout tip (room px; the rig is about 110 * K px tall)
    const nx = hx, ny = b.y - 70 * K, hy = b.y - 128 * K;
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    const mark = (txt, x, y, col) => {
      c.font = `bold ${Math.round(64 * K)}px "Patrick Hand", "Comic Sans MS", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.lineWidth = 9 * K; c.strokeStyle = 'rgba(244,235,221,0.95)'; c.strokeText(txt, x, y); // [#81 review] the halo scales with the font c.fillStyle = col; c.fillText(txt, x, y);
    };
    if (b.mode === 'lost' || (b.mode === 'back' && b.search)) {
      mark('?', hx - b.facing * 50 * K, hy + Math.sin(t / 6) * 4, '#5A4632');
      if (b.mode === 'lost' && Math.floor(b.mt / 12) % 2 === 0) { // sniff: little puffs drawn in at her nose
        c.strokeStyle = 'rgba(90,70,50,0.7)'; c.lineWidth = 2;
        for (let i = 0; i < 3; i++) { const k = ((b.mt % 12) / 12 + i / 3) % 1, x = nx + b.facing * (1 - k) * 26 * K; c.beginPath(); c.arc(x, ny - 6 * K + (i - 1) * 7 * K, 2 + 2 * (1 - k), 0, 7); c.stroke(); }
      }
    }
    if (b.mode === 'sulk') {
      const ph = sulkPh(b);
      if (ph < 44 && !b.early) { // shaking water off: drops fly from her back
        c.fillStyle = 'rgba(140,201,196,0.9)'; c.strokeStyle = 'rgba(70,120,118,0.7)'; c.lineWidth = 1;
        for (let i = 0; i < 7; i++) { const k = ((ph / 22) + i / 7) % 1, side = i % 2 ? 1 : -1, x = b.x + ((i - 3) * 30 + side * k * 30) * K, y = b.y - (40 + k * 46 - k * k * 40) * K; c.beginPath(); c.ellipse(x, y, 6 * K, 9 * K, side * 0.5, 0, 7); c.fill(); c.stroke(); }
      } else if (ph >= 60 && ph < 90) { // flustered: blinking
        mark(ph % 12 < 6 ? '~ ~' : '- -', hx - b.facing * 50 * K, hy, '#5A4632');
      } else if (ph >= 105 && ph < 125 && !b.early) { // a sneeze
        const k = (ph - 105) / 20;
        c.globalAlpha = 1 - k; c.fillStyle = 'rgba(244,247,246,0.9)';
        for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(nx + b.facing * (8 + k * 34 + i * 8) * K, ny - 4 * K + (i - 1.5) * 6 * k * K, (4 + k * 6) * K, 0, 7); c.fill(); }
        c.globalAlpha = 1; mark('tchh!', nx + b.facing * 60 * K, ny - 60 * K, '#5A4632');
      }
    }
    if (b.mode === 'agog') mark('?!', hx - b.facing * 50 * K, hy + Math.sin(t / 5) * 3, '#C8564B');
    c.restore();
  },
  // [issue 56] over the cricket: in steam a mist covers you, and while she can't see you a closed eye says so
  drawFront(b, c, r, g) {
    if (b.done || !g?.player) return;
    const p = g.player, steam = inCloud(p, b.clouds || []);
    if (!steam && !p.hidden) return;
    const t = r?.t || 0;
    c.save();
    if (steam) {
      const puff = S.get('props/steam-puff.webp');
      for (let i = 0; i < 3; i++) {
        const w = 58 + i * 8, x = p.cx + (i - 1) * 16 + Math.sin(t / 25 + i * 2) * 5, y = p.cy + 2 + Math.cos(t / 30 + i) * 3;
        c.globalAlpha = 0.42;
        if (puff) c.drawImage(puff, x - w / 2, y - w * 0.55, w, w * 1.1);
        else { c.fillStyle = '#F4F7F6'; c.beginPath(); c.arc(x, y, w / 2, 0, 7); c.fill(); }
      }
    }
    // the "hidden" badge: a paper disc with a closed eye, over your head
    const bx = p.cx, by = p.y - 26 + Math.sin(t / 20) * 2;
    c.globalAlpha = 0.85 + 0.1 * Math.sin(t / 12);
    c.fillStyle = 'rgba(244,235,221,0.95)'; c.strokeStyle = '#5A4632'; c.lineWidth = 2;
    c.beginPath(); c.arc(bx, by, 14, 0, 7); c.fill(); c.stroke();
    c.lineCap = 'round'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(bx, by - 4, 8, 0.35, Math.PI - 0.35); c.stroke();
    for (const a of [0.75, 1.57, 2.39]) { c.beginPath(); c.moveTo(bx + Math.cos(a) * 8, by - 4 + Math.sin(a) * 8); c.lineTo(bx + Math.cos(a) * 12, by - 4 + Math.sin(a) * 12); c.stroke(); }
    c.restore();
  },
});
