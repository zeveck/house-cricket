// Render-only drawing for the engine mechanics (src/mechanics.js) and enemy extras (projectiles,
// silk, the vacuum's intake). Installed by main.js as renderer.drawMech; render.js calls it after
// the enemies (one commented hook). Reads the sim, never writes it. Uses props when present
// (coil-spring ends, steam-vent, steam-puff, mister-nozzle, dryer-vent, piano-key-front, thermostat-lock,
// pull-chain, damper-plate, mister-head, soap-cube; [issue #70] look.gatePics), else ink-and-wash shapes.
import * as S from './sprites.js';
import { TILE } from '../data/movement.js';
import { paintObject } from './objpaint.js'; // [polish] painted push boxes and music boxes
import { seeded } from './world.js';
import { K } from './physics.js';
import { roomLook } from './render.js'; // [issue #70] look.gatePics: a gate drawn as a picture

const INK = '#5A4632';
// [issue #55] the robot vacuum's intake: a faint draught of dust curling into its nose over its reach (e.T.suck tiles,
// low to the floor), and while it pulls you in (game.suck) a thick stream of dust and fluff from you into it
function drawIntake(c, game, e, t) {
  const nose = e.dir < 0 ? e.x : e.x + e.w, d = e.dir, by = e.y + e.h, reach = e.T.suck * TILE;
  const su = game.suck && game.suck.e === e ? game.suck : null;
  c.save(); c.lineCap = 'round';
  // the draught: dust streaks curling in along the floor over its reach (not just after it turns: its intake is off)
  if (!(e.turnT > 0)) for (let i = 0; i < 9; i++) {
    const k = ((t / 30 + i / 9) % 1); // 0 = far, 1 = at the nose
    const x = nose + d * reach * 1.15 * (1 - k), y = by - 5 - ((i * 37) % 26) * (1 - k);
    c.globalAlpha = 0.7 * Math.sin(k * Math.PI);
    c.strokeStyle = '#5E5246'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + d * 12, y + 1); c.stroke();
    if (i % 3 === 0) { c.fillStyle = '#6E6254'; c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill(); }
  }
  if (su) { // pulled in: a funnel of dust from around the cricket into the nose (or its back, caught from behind)
    const nose = su.side < 0 ? e.x : e.x + e.w, p = game.player, k0 = Math.min(1, su.f / 6), px = p.cx, py = p.cy, my = by - 22;
    for (let i = 0; i < 18; i++) {
      const k = ((t / 10 + i / 18) % 1), ang = i * 2.4;
      const sx = px + Math.cos(ang) * 56 * (1 - k), sy = py + Math.sin(ang) * 40 * (1 - k);
      const x = sx + (nose - sx) * k * k, y = sy + (my - sy) * k * k;
      const tx = x - (nose - x) * 0.3 - su.side * 10, ty = y - (my - y) * 0.3;
      c.globalAlpha = 0.9 * k0 * Math.sin(k * Math.PI);
      c.strokeStyle = 'rgba(250,244,234,0.9)'; c.lineWidth = 5.5; c.beginPath(); c.moveTo(x, y); c.lineTo(tx, ty); c.stroke(); // light edge: reads on pink
      c.strokeStyle = '#5E5246'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(tx, ty); c.stroke();
      if (i % 3 === 0) { c.fillStyle = '#9C8F7F'; c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill(); }
    }
    // the intake's mouth: a dark breath at the nose
    const gr = c.createRadialGradient(nose, my, 2, nose, my, 38);
    gr.addColorStop(0, `rgba(40,32,28,${0.5 * k0})`); gr.addColorStop(1, 'rgba(40,32,28,0)');
    c.globalAlpha = 1; c.fillStyle = gr; c.fillRect(nose - 38, my - 38, 76, 76);
    c.textAlign = 'center'; c.lineJoin = 'round';
    if (su.f < su.dur * 0.7) { // caught! over the cricket's head, clear of it
      c.font = 'bold 36px sans-serif'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; c.fillStyle = '#C8564B';
      const hy = Math.min(p.y, su.y0) - 20; c.strokeText('!', px, hy); c.fillText('!', px, hy);
    }
    if (su.f >= su.dur * 0.6) { // SLURP! pops out of the nose as it swallows
      const q = (su.f - su.dur * 0.6) / (su.dur * 0.4), sc = 0.7 + 0.5 * Math.min(1, q * 2);
      c.save(); c.translate(nose - su.side * 24, my - 50 - q * 10); c.scale(sc, sc); c.rotate(-0.12 * su.side);
      c.font = 'bold 28px sans-serif'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; c.fillStyle = '#5E5246';
      c.strokeText('SLURP!', 0, 0); c.fillText('SLURP!', 0, 0); c.restore();
    }
  }
  c.restore();
}
function prop(c, name, x, feetY, h, o = {}) {
  const img = S.get(`props/${name}.webp`);
  if (!img) return false;
  const w = (h * img.width) / img.height;
  c.save(); c.globalAlpha = o.alpha ?? 1; c.translate(x, feetY);
  if (o.flipY) c.scale(1, -1);
  c.drawImage(img, -w / 2, -h, w, h); c.restore();
  return true;
}

// ---- [issue #63] springs at house scale (design/changes/req29-hides-springs.md section 3) ----
// f = frames since the cricket landed on it (m.t - s.t; mechanics.js springUnder sets s.t on a landing).
// The coil's height as a fraction of its 1-tile rest height: compress, fling past it, ring out.
export function coilHeight(f, standing) {
  if (standing) return f === 0 ? 0.72 : f >= 1 && f < 6 ? 0.6 + ((f - 1) / 5) * 0.22 : 0.82; // ↓ held: closed up under you
  if (f < 0 || f > 30) return 1;
  if (f <= 3) return f === 0 ? 0.72 : 0.6;                     // compress: the turns bunch up
  if (f === 4) return 1.05;                                     // fling...
  return 1 + 0.3 * Math.exp(-(f - 5) / 5) * Math.cos(0.9 * (f - 5)); // ...past its height (x 1.3), then ring out
}
// a seat's dent (px, + down) where you landed: 6 px at f 0-3, rebounding on the same curve, settled by f 24
export function seatDent(f, standing) {
  // [review] deeper and held a little longer than the coil (a cushion is soft): 10 px at f 0-4, rebounding by f 24
  if (standing) return f >= 0 && f < 6 ? 10 - Math.max(0, f - 1) * 1.4 : 4; // ↓ held: a steady 4 px under you
  if (f < 0 || f > 24) return 0;
  if (f <= 4) return 10;
  return Math.max(-3, 10 * Math.exp(-(f - 5) / 4) * Math.cos(0.9 * (f - 5))) * (1 - (f - 5) / 19);
}
// [review] stepping or hopping off a spring you stood on: it springs back and rings out from where it was (g = frames
// since you left), rather than snapping back
export const releaseRing = (g, from) => (g < 0 || g > 20 ? 0 : from * Math.exp(-g / 3) * Math.cos(0.9 * g));
// standing on a spring's row (render only: the sim's springUnder is never called from here)
const onSpring = (p, s) => p && p.grounded && p.state !== 'hide' && Math.abs(p.y + p.h - s.y * TILE) < 1.5 &&
  p.x + p.w > s.x * TILE + 2 && p.x < (s.x + s.w) * TILE - 2;
const seatHits = new WeakMap(); // spring -> { t, x }: where the last landing was (the dent stays there)
const held = new WeakMap(); // spring -> { on, x, rel, relX }: standing on it last frame, and when (m.t) and where you left it
function heldState(s, standing, m, p) {
  let h = held.get(s);
  if (!h) { h = { on: false, x: 0, rel: -1e9, relX: 0 }; held.set(s, h); }
  if (h.on && !standing && s.t <= m.t - 1) { h.rel = m.t; h.relX = h.x; } // left it (not a new landing)
  h.on = standing; if (standing) h.x = p.cx;
  if (s.t > h.rel) h.rel = -1e9; // a new landing since: its own curve
  return h;
}
// The steel coil: painted end coils (props/coil-spring-bottom, -top: drawn at the coil's width, their own height)
// and the middle turns drawn in code between them, spaced by the current height, so a squash never flattens the
// wire. No pictures: the whole coil in code. One coil per 2 tiles of a spring's width.
// Geometry and colours from the painting (design/ASSETS.md "Request 29, part A"): the wire's centre-line ellipse rx 0.475 W,
// ry 0.061 W (W = the coil's width), centred on each slice's middle (join 0.5); the steel core 0.036 W with sepia ink.
const STEEL = { ink: '#432612', back: '#817163', front: '#B4ACA1', shine: '#E2DCD3', rust: '#9A5A3A' };
export const COIL = { rx: 0.475, ry: 0.061, turns: 3, wire: 0.036, // fractions of the coil's width; open turns
  bottom: { join: 0.5 }, top: { join: 0.5 } }; // where the code turns meet each painted end coil (fraction of its height)
function helix(c, cx, rx, ry, y0, y1, u0, u1, side) {
  // the wire from turn u0 to u1 (0 = the bottom of the open turns at y0, u1 at y1), the far (side 0) or near (1) half
  const n = Math.max(12, Math.round((u1 - u0) * 28));
  c.beginPath(); let pen = false;
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n, a = u * Math.PI * 2 + Math.PI; // starts at the left
    const near = Math.sin(a) > 0;
    const x = cx + rx * Math.cos(a), y = y0 + (y1 - y0) * ((u - u0) / (u1 - u0 || 1)) + ry * Math.sin(a);
    if (near === !!side) { if (pen) c.lineTo(x, y); else { c.moveTo(x, y); pen = true; } } else pen = false;
  }
}
function wire(c, draw, w, side) {
  c.lineCap = 'round'; c.lineJoin = 'round';
  draw(); c.strokeStyle = STEEL.ink; c.lineWidth = w * 1.75; c.stroke();
  draw(); c.strokeStyle = side ? STEEL.front : STEEL.back; c.lineWidth = w; c.stroke();
  if (side) { draw(); c.strokeStyle = STEEL.shine; c.globalAlpha *= 0.8; c.lineWidth = Math.max(0.8, w * 0.32); c.stroke(); c.globalAlpha /= 0.8; }
}
function ring(c, cx, cy, rx, ry, w, side) { // a flat closed end turn (code fallback)
  const d = () => { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, side ? 0 : Math.PI, side ? Math.PI : Math.PI * 2); };
  wire(c, d, w, side);
}
function drawCoil(c, cx, floorY, W, hk, f) {
  const H = TILE * hk, wk = 1 + Math.max(0, 1 - hk) * 0.075, rx = W * COIL.rx * wk, ry = W * COIL.ry * wk;
  const top = floorY - H, w = W * COIL.wire;
  const bot = S.get('props/coil-spring-bottom.webp'), tip = S.get('props/coil-spring-top.webp');
  // the painted end coils: their own height at the coil's width (bottom on the floor, top's upper edge at the top)
  const bw = W * wk, bh = bot ? (bw * bot.height) / bot.width : 0, th = tip ? (bw * tip.height) / tip.width : 0;
  const y0 = bot ? floorY - bh * (1 - COIL.bottom.join) : floorY - ry - w; // where the open turns start and end
  const y1 = tip ? top + th * (1 - COIL.top.join) : top + ry + w;
  // a soft contact shadow on the floor
  c.save(); c.fillStyle = 'rgba(30,24,20,0.22)'; c.beginPath(); c.ellipse(cx, floorY - 1, rx * 1.05, ry * 0.7, 0, 0, Math.PI * 2); c.fill();
  // the far halves of the open turns, behind the end coils
  wire(c, () => helix(c, cx, rx, ry, y0, y1, 0, COIL.turns, 0), w, 0);
  if (bot) c.drawImage(bot, cx - bw / 2, floorY - bh, bw, bh); else { ring(c, cx, floorY - ry - w, rx, ry, w, 0); ring(c, cx, floorY - ry - w, rx, ry, w, 1); }
  wire(c, () => helix(c, cx, rx, ry, y0, y1, 0, COIL.turns, 1), w, 1);
  if (tip) c.drawImage(tip, cx - bw / 2, top, bw, th); else { ring(c, cx, top + ry + w, rx, ry, w, 0); ring(c, cx, top + ry + w, rx, ry, w, 1); }
  if (!bot && !tip) { c.fillStyle = STEEL.rust; c.globalAlpha = 0.5; c.beginPath(); c.arc(cx + rx * 0.55, floorY - ry * 0.4, 1.6, 0, 7); c.fill(); c.globalAlpha = 1; }
  // the ring-out's faint vibration lines either side (the first 10 frames after the fling)
  if (f >= 4 && f < 14) {
    c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 1.6; c.globalAlpha = 0.55 * (1 - (f - 4) / 10);
    for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) {
      const x = cx + sd * (rx + 6 + k * 5), ya = top + H * 0.2, yb = floorY - H * 0.25;
      c.beginPath(); c.moveTo(x, ya); c.quadraticCurveTo(x + sd * 3 * (f % 2 ? 1 : -1), (ya + yb) / 2, x, yb); c.stroke();
    }
  }
  c.restore();
}
function drawSeat(c, game, m, s, p) {
  const f = m.t - s.t, standing = onSpring(p, s), hs = heldState(s, standing, m, p), g = m.t - hs.rel;
  const L = s.x * TILE, R = (s.x + s.w) * TILE, y = s.y * TILE;
  // about to land: the cushion starts to give under the falling cricket (render only: the sim bounces on the landing frame)
  let pre = 0, preDip = 0;
  if (p && !standing && p.vy > 0 && p.x + p.w > L + 2 && p.x < R - 2) { const gap = y - (p.y + p.h); if (gap >= 0 && gap < Math.max(14, (p.vy / 60) * 1.6)) { pre = 8; preDip = gap + 5; } } // drawn touching down in it
  let d, at;
  if (standing || (f >= 0 && f <= 24)) {
    let hit = seatHits.get(s);
    if (!hit || hit.t !== s.t) { hit = { t: s.t, x: p ? p.cx : (s.x + s.w / 2) * TILE }; seatHits.set(s, hit); }
    d = seatDent(f, standing); at = standing ? p.cx : hit.x;
  } else if (g <= 20) { d = releaseRing(g, 4); at = hs.relX; } else if (pre) { d = pre; at = p.cx; } else return 0;
  if (pre > d) { d = pre; at = p.cx; }
  const half = TILE * 2, cx = Math.max(L + half, Math.min(R - half, at));
  c.save(); c.lineCap = 'round';
  if (d > 0.3) {
    const k = Math.min(1, d / 10);
    // the whole cushion gives a little: a soft shade along its top
    const band = c.createLinearGradient(0, y, 0, y + 14);
    band.addColorStop(0, `rgba(46,30,24,${0.22 * k})`); band.addColorStop(1, 'rgba(46,30,24,0)');
    c.fillStyle = band; c.fillRect(L + 6, y, R - L - 12, 14);
    // the dent: a dark hollow pressed into the top, its ink rim, a shadow under it and the highlight following it
    c.fillStyle = `rgba(40,26,20,${0.35 + 0.3 * k})`;
    c.beginPath(); c.moveTo(cx - half, y); c.bezierCurveTo(cx - half * 0.45, y + d * 1.35, cx + half * 0.45, y + d * 1.35, cx + half, y);
    c.quadraticCurveTo(cx, y - 2, cx - half, y); c.fill();
    const sh = c.createLinearGradient(0, y + d, 0, y + d + 10);
    sh.addColorStop(0, `rgba(40,26,20,${0.3 * k})`); sh.addColorStop(1, 'rgba(40,26,20,0)');
    c.fillStyle = sh; c.beginPath(); c.moveTo(cx - half, y); c.bezierCurveTo(cx - half * 0.45, y + d * 1.35, cx + half * 0.45, y + d * 1.35, cx + half, y);
    c.lineTo(cx + half * 0.7, y + 4); c.bezierCurveTo(cx + half * 0.3, y + d + 10, cx - half * 0.3, y + d + 10, cx - half * 0.7, y + 4); c.closePath(); c.fill();
    c.strokeStyle = INK; c.globalAlpha = 0.55 + 0.35 * k; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(cx - half, y); c.bezierCurveTo(cx - half * 0.45, y + d * 1.35, cx + half * 0.45, y + d * 1.35, cx + half, y); c.stroke();
    c.globalAlpha = 1; c.strokeStyle = 'rgba(255,246,228,0.7)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(cx - half * 0.75, y + 4); c.bezierCurveTo(cx - half * 0.35, y + d * 1.1 + 4, cx + half * 0.35, y + d * 1.1 + 4, cx + half * 0.75, y + 4); c.stroke();
  } else if (d < -0.3) { // the rebound: the top puffs up a little
    c.strokeStyle = 'rgba(255,246,228,0.75)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(cx - half, y + 2); c.quadraticCurveTo(cx, y + d * 2 + 2, cx + half, y + 2); c.stroke();
    c.strokeStyle = INK; c.globalAlpha = 0.5; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(cx - half, y); c.quadraticCurveTo(cx, y + d * 2, cx + half, y); c.stroke();
  }
  if (!standing && f >= 4 && f <= 12) { // two short ink "boing" arcs off the seat's top corners
    c.strokeStyle = INK; c.lineWidth = 2.2; c.globalAlpha = 0.85 * (1 - (f - 4) / 9);
    const r = 8 + (f - 4) * 1.6;
    for (const [x, sd] of [[L + 6, -1], [R - 6, 1]]) { c.beginPath(); c.arc(x, y + 2, r, sd < 0 ? Math.PI * 1.05 : -Math.PI * 0.45, sd < 0 ? Math.PI * 1.45 : -Math.PI * 0.05); c.stroke(); }
  }
  c.restore();
  return standing ? Math.max(0, d) : pre ? preDip : 0;
}
// returns { dip }: px the cricket is drawn lower while it stands on a squashed spring (render.js)
function drawSprings(c, game, m) {
  const p = game.player;
  let dip = 0;
  for (const s of m.springs) {
    if (s.def?.seat) { dip = Math.max(dip, drawSeat(c, game, m, s, p)); continue; }
    const standing = onSpring(p, s), f = m.t - s.t, hs = heldState(s, standing, m, p);
    const hk = !standing && hs.rel > -1e9 && m.t - hs.rel <= 20 ? 1 - releaseRing(m.t - hs.rel, 0.18) : coilHeight(f, standing); // [review] eased off
    const n = Math.max(1, Math.round(s.w / 2)), W = (s.w * TILE) / n;
    for (let i = 0; i < n; i++) drawCoil(c, s.x * TILE + W * (i + 0.5), (s.y + 1) * TILE, W, hk, f);
    if (standing) dip = Math.max(dip, TILE * (1 - hk));
  }
  return dip;
}

export function drawMech(c, game, t) {
  const m = game.mech;
  let dip = 0;
  if (m) {
    for (const L of m.lifts) drawLift(c, L, t, game);
    dip = drawSprings(c, game, m);
    const gatePics = roomLook(game.room).gatePics || {};
    for (const g of m.gates) if (!g.open) {
      const { x, y, w, h } = g.px;
      if (g.card === 'damper' && drawDamper(c, x, y, w, h)) continue;
      if (gatePics[g.id] && drawGatePic(c, gatePics[g.id], x, y, w, h)) continue;
      c.strokeStyle = 'rgba(90,70,50,0.75)'; c.lineWidth = 2;
      for (let i = 1; i < w / 12; i++) { c.beginPath(); c.moveTo(x + i * 12, y + 4); c.lineTo(x + i * 12 - 6, y + h - 4); c.stroke(); }
      c.fillStyle = g.opens.rescued || g.opens.rescues ? '#C8564B' : g.opens.side ? '#7C98C4' : '#F2C46D';
      c.beginPath(); c.arc(x + w / 2, y + h / 2, 7, 0, 7); c.fill(); c.strokeStyle = INK; c.stroke();
    }
    for (const s of m.switches) drawSwitch(c, s, t);
    for (const cb of m.crumbles) if (cb.state === 'shake') {
      c.strokeStyle = INK; c.lineWidth = 1.5;
      for (let tx = cb.x; tx < cb.x + cb.w; tx++) { const ox = Math.sin(t * 2.3 + tx) * 2; c.beginPath(); c.moveTo(tx * TILE + 8 + ox, cb.y * TILE + 4); c.lineTo(tx * TILE + 20 + ox, cb.y * TILE + 22); c.lineTo(tx * TILE + 30 + ox, cb.y * TILE + 10); c.stroke(); }
    }
    for (const pn of m.pianos) for (let i = 0; i < pn.n; i++) {
      const x = (pn.x + i * pn.kw) * TILE, y = pn.y * TILE + pn.sink[i] * 0.6, w = pn.kw * TILE;
      // [issue #73] the key's front (two white keys and a black one between), its top on the pad, 2 tiles wide
      const kh = TILE * 0.65 * pn.kw;
      if (!prop(c, 'piano-key-front', x + w / 2, y + kh, kh)) {
        c.fillStyle = '#F4EBDD'; c.strokeStyle = INK; c.lineWidth = 2; c.fillRect(x + 1, y, w - 2, TILE); c.strokeRect(x + 1, y, w - 2, TILE);
      }
      if (pn.melody.includes(i) && !pn.solved) { c.fillStyle = 'rgba(200,86,75,0.5)'; c.beginPath(); c.arc(x + w / 2, y + 10, 4, 0, 7); c.fill(); }
    }
    for (const th of m.thermostats) {
      if (!prop(c, 'thermostat-lock', th.x + TILE / 2, th.y + TILE, TILE * 1.1)) {
        c.fillStyle = th.open ? '#9CC97A' : '#E9F1EE'; c.strokeStyle = INK; c.lineWidth = 2.5;
        c.beginPath(); c.arc(th.x + 20, th.y + 20, 16, 0, 7); c.fill(); c.stroke();
      }
      c.fillStyle = INK; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.fillText(`${th.target}°`, th.x + 20, th.y - 6); c.textAlign = 'left';
    }
    for (const d of m.decoys) if (!d.far && d.room === game.room.id) {
      const age = game.frame - (d.lastF ?? -999);
      if (age < 24) { c.strokeStyle = `rgba(200,86,75,${1 - age / 24})`; c.lineWidth = 2; for (let k = 1; k <= 2; k++) { c.beginPath(); c.arc(d.x, d.y, 10 + age * 1.2 * k, -0.9, 0.9); c.stroke(); c.beginPath(); c.arc(d.x, d.y, 10 + age * 1.2 * k, Math.PI - 0.9, Math.PI + 0.9); c.stroke(); } }
    }
    for (const b of m.pushes || []) drawPush(c, b);   // [fixer] Duo's shove blocks
    for (const du of m.duets || []) drawDuet(c, du, t); // [fixer] Chip's duet music boxes
    for (const L of m.lights) { const gr = c.createRadialGradient(L.x, L.y, 2, L.x, L.y, 60); gr.addColorStop(0, 'rgba(242,196,109,0.5)'); gr.addColorStop(1, 'rgba(242,196,109,0)'); c.fillStyle = gr; c.fillRect(L.x - 60, L.y - 60, 120, 120); }
  }
  for (const e of game.enemies || []) {
    if (e.state === 'gone') continue;
    if (e.type === 'cellarspider' && e.state === 'walk') { /* [issue #53] not while it runs off */ c.strokeStyle = 'rgba(233,241,238,0.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(e.x + e.w / 2, e.topY - TILE * 0.6); c.lineTo(e.x + e.w / 2, e.y + 4); c.stroke(); }
    if (e.T.suck && e.state === 'walk') drawIntake(c, game, e, t); // [issue #55]
    if (e.mode === 'tell' || e.mode === 'wind' || e.mode === 'watch') { c.fillStyle = '#C8564B'; c.font = 'bold 20px sans-serif'; c.fillText('!', e.x + e.w / 2 - 4, e.y - 8); }
  }
  for (const q of game.projectiles || []) {
    if (q.kind === 'grain') {
      c.save(); c.translate(q.x + q.w / 2, q.y + q.h / 2); c.rotate(q.rot || 0);
      c.fillStyle = '#F4EBDD'; c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, q.w / 2, q.h / 2, 0, 0, 7); c.fill(); c.stroke(); c.restore();
    } else if (q.kind === 'stink') {
      const a = Math.min(1, (q.max - q.life) / 18, q.life / 30) * 0.45;
      for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(140,143,85,${a})`; c.beginPath(); c.arc(q.x + q.w * (0.2 + i * 0.15), q.y + q.h * (0.55 + Math.sin(t / 15 + i) * 0.15), q.h * 0.32, 0, 7); c.fill(); }
    }
  }
  return { dip };
}

// [issue #68] the chimney damper: a cast-iron plate the whole width of the flue (its 8 x 1 T gate), seen edge-on, its
// lever standing up over it (the picture's bottom 1 T is the plate); a tall gate (the entities room) turns it on end
function drawDamper(c, x, y, w, h) {
  const img = S.get('props/damper-plate.webp'); if (!img) return false;
  c.save();
  if (h > w) { c.translate(x + w, y); c.rotate(Math.PI / 2); [w, h] = [h, w]; x = 0; y = 0; }
  const ph = w * img.height / img.width;
  c.drawImage(img, x, y + h - ph, w, ph); c.restore();
  return true;
}
// [issue #70] a gate drawn as a picture while it is shut (look.gatePics: {gate id: prop}): the picture fills the gate's
// box (the tea caddy, the duct hatch's door); '@flap': the pet flap's hinged flap, drawn here
function drawGatePic(c, name, x, y, w, h) {
  if (name === '@flap') {
    c.save(); c.lineJoin = 'round';
    c.fillStyle = 'rgba(214,206,190,0.82)'; c.strokeStyle = '#4A3A2E'; c.lineWidth = 2.5;
    c.beginPath(); c.roundRect(x + 5, y + 7, w - 10, h - 10, [3, 3, 9, 9]); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 9, y + 14, 4, h - 30);           // a sheen down the plastic
    c.fillStyle = '#6E6458'; c.fillRect(x + 2, y + 2, w - 4, 7); c.strokeRect(x + 2, y + 2, w - 4, 7); // the hinge bar
    c.fillStyle = '#4A3A2E'; c.beginPath(); c.arc(x + w / 2, y + h - 16, 3, 0, 7); c.fill();  // the magnet catch
    c.restore();
    return true;
  }
  const img = S.get(`props/${name}.webp`); if (!img) return false;
  c.drawImage(img, x, y, w, h);
  return true;
}
// [issue #68] the mister's feed: a thin copper line from the top of its picture up to the ceiling over it
function feedLine(c, game, x, top) {
  const grid = game?.grid; if (!grid) return;
  const tx = Math.floor(x / TILE); let ty = Math.floor(top / TILE) - 1;
  while (ty > 0 && grid.at(tx, ty) === K.EMPTY) ty--;
  const ceil = (ty + 1) * TILE; if (ceil >= top) return;
  c.save(); c.lineCap = 'butt';
  c.strokeStyle = '#5A3520'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(x, ceil); c.lineTo(x, top + 2); c.stroke();
  c.strokeStyle = '#B8683C'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, ceil); c.lineTo(x, top + 2); c.stroke();
  c.strokeStyle = 'rgba(255,214,170,0.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 0.7, ceil); c.lineTo(x - 0.7, top + 2); c.stroke();
  c.restore();
}

// [art] the drawing rules, shared with room-art.js through mechArt()
const liftBase = (kind) => ({ steam: 'steam-vent', updraft: 'dryer-vent', mister: 'mister-head' }[kind] || 'steam-vent');
const chainSwitch = (def, by) => def?.draw !== false && (by === 'up' || by === 'touch');
const pushProp = (def, kind) => def.prop || (kind === 'dice' ? 'dice' : kind === 'spool' ? 'spool' : kind === 'box' ? 'soap-cube' : null); // [issue #68] Duo's box: a cube of soap
// the props a mechanics entity (room data) draws, as props/ names
export function mechArt(e) {
  switch (e.type) {
    case 'spring': return e.seat ? [] : ['coil-spring-bottom', 'coil-spring-top']; // [issue #63] a seat is its own spring
    case 'gate': return e.card === 'damper' ? ['damper-plate'] : [];
    case 'piano': return ['piano-key-front'];
    case 'thermostat': return ['thermostat-lock'];
    case 'lift': return [liftBase(e.kind || 'steam'), 'steam-puff'];
    case 'switch': return chainSwitch(e, e.by || 'kick') ? ['pull-chain'] : [];
    case 'push': { const p = pushProp(e, e.kind || 'box'); return p ? [p] : []; }
    default: return [];
  }
}

function drawLift(c, L, t, game) {
  const base = liftBase(L.kind);
  const bx = L.x + L.w / 2, by = L.y + L.h;
  // [issue #68] a brass misting nozzle at the lift's top on its copper feed pipe (3 T), the pipe run on to the ceiling
  if (L.kind === 'mister') { const foot = L.y + TILE * 0.2; if (prop(c, base, bx, foot, TILE * 3)) feedLine(c, game, bx, foot - TILE * 3); }
  else prop(c, base, bx, by, TILE * 0.8);
  if (!L.active && !L.warn) return;
  const n = Math.max(3, Math.round(L.h / 50)), a = L.active ? 0.38 : 0.15;
  for (let i = 0; i < n; i++) {
    const ph = ((t * (L.v / 300) + i * (L.h / n)) % L.h);
    const y = L.kind === 'mister' ? L.y + ph : by - ph, x = bx + Math.sin((t + i * 37) / 14) * L.w * 0.2;
    if (!prop(c, 'steam-puff', x, y + 20, 40 + (ph / L.h) * 30, { alpha: a * (1 - ph / L.h) + 0.05 })) {
      c.fillStyle = L.kind === 'updraft' ? `rgba(244,235,221,${a * 0.6})` : `rgba(233,241,238,${a})`;
      c.beginPath(); c.arc(x, y, 12 + (ph / L.h) * 16, 0, 7); c.fill();
    }
  }
}
function drawSwitch(c, s, t) {
  if (s.def?.draw === false) return; // [builder C] invisible switches (Peeper's chirp-off)
  const x = s.x + s.w / 2;
  if (chainSwitch(s.def, s.by)) {
    if (prop(c, 'pull-chain', x, s.y + s.h + (s.on ? 8 : 0), TILE * 1.6)) return;
  }
  c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round';
  const ang = s.on ? 0.7 : -0.7;
  c.beginPath(); c.moveTo(x, s.y + s.h - 6); c.lineTo(x + Math.sin(ang) * 26, s.y + s.h - 6 - Math.cos(ang) * 26); c.stroke();
  c.fillStyle = s.on ? '#9CC97A' : '#C8564B'; c.beginPath(); c.arc(x + Math.sin(ang) * 26, s.y + s.h - 6 - Math.cos(ang) * 26, 6, 0, 7); c.fill();
  c.fillStyle = INK; c.fillRect(x - 10, s.y + s.h - 8, 20, 8);
  void t;
}

// [fixer] a push block (dice / spool / box): drawn where it is sliding (b.anim px behind its tiles)
function drawPush(c, b) {
  const T = TILE, x = b.x * T - b.adir * b.anim, y = b.y * T - b.fall, w = b.w * T, h = b.h * T;
  const name = pushProp(b.def, b.kind);
  if (name) {
    const img = S.get(`props/${name}.webp`);
    if (img) { if (name === 'soap-cube') c.drawImage(img, x, y, w, h); else c.drawImage(img, x - 2, y - 2, w + 4, h + 4); return; }
  }
  if (b.kind === 'box') { // [polish] a painted detergent box (cardboard painter, cached) with its label band
    c.drawImage(painted('cardboard', w, h, { color: '#7C98C4', tape: false, marks: false, label: true, flaps: true }), x - 6, y - 6);
    c.save(); c.fillStyle = 'rgba(244,235,221,0.85)'; c.beginPath(); c.ellipse(x + w * 0.5, y + h * 0.55, w * 0.22, h * 0.16, 0, 0, 7); c.fill();
    c.fillStyle = '#C8564B'; c.font = `bold ${Math.round(h * 0.16)}px Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SUDS', x + w * 0.5, y + h * 0.56); c.restore();
    return;
  }
  c.save();
  c.fillStyle = b.kind === 'dice' ? '#F4EBDD' : b.kind === 'spool' ? '#C8A26A' : '#C9B79A';
  c.strokeStyle = INK; c.lineWidth = 3;
  c.beginPath(); c.roundRect(x + 2, y + 2, w - 4, h - 4, b.kind === 'dice' ? 8 : 4); c.fill(); c.stroke();
  if (b.kind === 'box') { // a detergent box: a label band and a scoop
    c.fillStyle = '#7C98C4'; c.fillRect(x + 6, y + h * 0.35, w - 12, h * 0.3);
    c.strokeStyle = 'rgba(90,70,50,0.6)'; c.lineWidth = 2; c.strokeRect(x + 6, y + h * 0.35, w - 12, h * 0.3);
  } else if (b.kind === 'dice') {
    c.fillStyle = INK; for (const [px, py] of [[0.3, 0.3], [0.7, 0.7], [0.5, 0.5]]) { c.beginPath(); c.arc(x + w * px, y + h * py, 4, 0, 7); c.fill(); }
  }
  c.restore();
}
// [fixer] a duet music box: two keyholes, each lit while its voice hums
function drawDuet(c, du, t) {
  const x = du.x + du.w / 2, y = du.y + du.h;
  c.save();
  if (du.glow > 0 || du.on) {
    const a = du.on ? 0.35 + 0.15 * Math.sin(t / 10) : du.glow / 80;
    const gr = c.createRadialGradient(x, y - 24, 4, x, y - 24, 64);
    gr.addColorStop(0, `rgba(242,196,109,${a})`); gr.addColorStop(1, 'rgba(242,196,109,0)');
    c.fillStyle = gr; c.fillRect(x - 64, y - 88, 128, 128);
  }
  // [polish] a painted wooden music box (wood painter, cached), brass corners, a hinged lid
  c.drawImage(painted('wood', 56, 32, { color: '#8A3B32', grain: 'h' }), x - 28 - 6, y - 32 - 6);
  c.fillStyle = '#D9A441'; c.strokeStyle = INK; c.lineWidth = 1.5;
  for (const dx of [-28, 22]) { c.fillRect(x + dx, y - 32, 6, 6); c.fillRect(x + dx, y - 6, 6, 6); }
  c.save(); c.translate(x - 30, y - 34); if (du.on) c.rotate(-0.35);
  c.fillStyle = '#9E4A3C'; c.lineWidth = 3; c.beginPath(); c.roundRect(0, -8, 60, 10, 3); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,230,180,0.35)'; c.fillRect(3, -6, 54, 2.5);
  c.fillStyle = '#D9A441'; c.beginPath(); c.arc(30, -3, 3, 0, 7); c.fill();
  c.restore();
  const lit = du.last && !du.on ? du.last.who : null;
  [['pip', -11], ['chip', 11]].forEach(([who, dx]) => {
    c.fillStyle = du.on || lit === who ? '#F2C46D' : '#2A201A';
    c.beginPath(); c.arc(x + dx, y - 18, 4, 0, 7); c.fill(); c.fillRect(x + dx - 1.5, y - 18, 3, 8);
  });
  if (du.on) { c.strokeStyle = 'rgba(242,196,109,0.8)'; c.lineWidth = 2; for (let i = 0; i < 2; i++) { const ph = ((t / 40) + i / 2) % 1; c.globalAlpha = 1 - ph; c.beginPath(); c.arc(x + 14 + ph * 20, y - 50 - ph * 30, 4, 0, 7); c.stroke(); } }
  c.restore();
}

// [polish] small painted objects (src/objpaint.js) cached per kind and size: drawn with a 6 px margin
const paintCache = new Map();
function painted(obj, w, h, opts) {
  const key = `${obj}:${w}x${h}:${JSON.stringify(opts)}`;
  if (paintCache.has(key)) return paintCache.get(key);
  const cv = document.createElement('canvas'); cv.width = w + 12; cv.height = h + 12;
  const g = cv.getContext('2d'); g.translate(6, 6);
  const box = new Path2D(); box.roundRect(0, 0, w, h, 4);
  const top = new Path2D(); top.moveTo(4, 2); top.lineTo(w - 4, 2);
  paintObject(g, { obj, x: 0, y: 0, w: w / TILE, h: h / TILE, ...opts }, { fill: box, ink: box, tops: top, edges: [] }, { L: 0, T: 0, W: w, H: h },
    { rnd: seeded(key), grain: null, tex: null, col: { dark: [52, 40, 34] }, ox: 0, oy: 0, inRegion: () => false });
  paintCache.set(key, cv);
  return cv;
}
