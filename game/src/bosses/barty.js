// Sir Bartholomew, bearded dragon (the optional Dragon's Lair; design: "The Dragon's Lair",
// house.js LAIRS.barty). Builder C. Not a fight you win: you hide, you climb, then you WAVE.
//
// [#81] A whole ~45-cm bearded dragon lying on his hoard right of the summit (sprites/npcs/barty-lying-*:
// body, head, beard and near foreleg layers on one canvas; the beard black in the fight, pale after). All of it
// is drawing: the sim keeps E (the hiss side, the tells) and the claw box; EYE_D is where his drawn eye is.
//   phase 1  his eye glinting in the gloom, its gaze sweeping a cone over the hoard (eyeSweep 3 s).
//            Seen in the open = he hisses (1 heart, blown back). Chirping gives you away (he
//            hears it: a tell, then the hiss finds you even under a cap). Ends: tier 2.
//   phase 2  beard black, his forefoot rakes the hoard: the foot lifts (the tell, 1 s), then a slide of
//            coins, buttons and caps rolls down across your tier right to left (the claw box, at your
//            height). Duck under a cap or into a coin gap. Ends: the top of the hoard.
//   phase 3  in plain view on the summit he stares, beard black. Wave: hold Listen and press
//            Kick. He waves back, his beard pales, "...Nobody ever waves." Reward: the
//            Cellophane Cloak; he befriends you (meta.barty: the Carrier's hoard corner). Then he basks:
//            his head and back are one-way ledges (a perch), and resting on his head he shrugs you
//            gently back up toward the summit (a power-4 lift; hold Down to stay).
// Entity: { type:'boss', boss:'barty', x, y, checkpoints:[[x,y] x3] } in dragon-lair (3x2).
import { TILE as T, DT } from '../../data/movement.js';
import { TEXT } from '../../data/text.js';
import { makeBoss } from './base.js';
import * as S from '../sprites.js';
import { ensure } from '../meta.js';
import { K } from '../physics.js';
import { constant } from '../world.js'; // [issue 11] frozen module constants: a rewind shares them

const N = 'sprites/npcs/barty-';
const IMG = constant({
  body: N + 'lying-body.webp', bodyBlack: N + 'lying-body-black.webp', head: N + 'lying-head.webp',
  beard: N + 'lying-beard.webp', beardBlack: N + 'lying-beard-black.webp', foreleg: N + 'lying-foreleg.webp',
  wave: N.slice(0, -1) + '.webp', wavePale: N + 'wave-pale.webp',
});
// [#81] where the lying dragon is drawn (room px): the art's 1360 x 442 canvas (80 px a tile) at 16.4 x 5.33 T,
// his head at cols ~80-83 (clear of the summit, cols 70-79), belly on the row-22 tier, tail to the glass
const LIE = constant({ x: 79.6 * 40, y: 17.75 * 40, k: 16.4 * 40 / 1360 });
const EYE_D = constant({ x: LIE.x + 179 * LIE.k, y: LIE.y + 53 * LIE.k }); // his drawn eye (draw only)
const LEG = constant({ x: 185, y: 300 });                // the foreleg's shoulder (art px): the rake's pivot
const BOB = 11;                                          // head bob limit (px, under the art's ~0.3 T neck seam)
// the perch after the wave: one-way tiles along his head and back (tile rows, inclusive columns)
const PERCH = constant([{ x0: 80, x1: 82, row: 18 }, { x0: 84, x1: 90, row: 20 }]);
// Tile geometry of dragon-lair (tools/make-lair.py)
const TIER2 = { feet: 28, x0: 38 };          // stand row 27: feet at the top of row 28
const TOP = constant({ feet: 20, x0: 70, x1: 79 });    // the summit: feet at the top of row 20
const HEAD = constant({ left: 77 * T, w: 1000 });      // head image placement (eye at 0.37 w, 0.2 h)
const E = constant({ x: HEAD.left + 0.37 * HEAD.w, y: 13.5 * T });
const HALF = 3 * T;                          // half-width of the patch of hoard his gaze lights (px)
const SWEEP = 180;                           // frames for one pass of the gaze (eyeSweep 3 s)
const CLAW_V = 20 * T;                       // px/s
const ov = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const lines = (k) => TEXT.npcs.barty[k];
// the surface (feet y, px) of the hoard at a column, for drawing the gaze (tools/make-lair.py tops)
const SURF = constant([[0, 34], [30, 32], [34, 30], [38, 28], [58, 26], [62, 24], [66, 22], [70, 20], [80, 22], [88, 24]]);
const surfaceAt = (x) => { let y = 34; for (const [c, r] of SURF) if (x >= c * T) y = r; return y * T; };

function feet(p) { return p.y + p.h; }
// [#81] a layer darkened by the gloom he lies in (phase 1, 2): cached per picture and level (render only)
const DIM = new Map();
function dim(im, a) {
  if (!a) return im;
  const key = im.src + a;
  if (DIM.has(key)) return DIM.get(key);
  let out = im;
  try {
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
    const g = cv.getContext('2d'); g.drawImage(im, 0, 0);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(22,14,10,${a})`; g.fillRect(0, 0, im.width, im.height);
    out = cv;
  } catch { /* no canvas (node): the plain picture */ }
  DIM.set(key, out);
  return out;
}
// [#81] the perch: one-way tiles over empty ones only (remembered), cleared the same way (Duchess's setPlat)
function perch(b, g, on) {
  if (b.ledge) { for (const [c, r] of b.ledge) if (g.grid.at(c, r) === K.ONEWAY) g.grid.set(c, r, 0); b.ledge = null; g.gridVersion++; }
  if (!on) return;
  b.ledge = [];
  for (const l of PERCH) for (let c = l.x0; c <= l.x1; c++) if (g.grid.at(c, l.row) === 0) { g.grid.set(c, l.row, K.ONEWAY); b.ledge.push([c, l.row]); }
  g.gridVersion++;
}
// The gaze: a patch of light (where his eye is looking) sweeping along the hoard, from tier 2 out
// to the door and back (one pass = eyeSweep 3 s): returns its centre x (px).
export function gazeAt(sweepT) {
  const x0 = 9 * T, x1 = 58 * T; // the doorway (x < 6) is out of his sight: a place to watch first
  return x0 + (x1 - x0) * (0.5 + 0.5 * Math.cos((Math.PI * sweepT) / SWEEP));
}
const gazeAngle = (b) => gazeAt(b.sweepT);
export const EYE = E, GAZE_HALF = HALF;

export default makeBoss('barty', {
  sfx: ['crinkle', 'dragon-hiss', 'gecko-growl'], // [issue 14] the recorded effects the fight plays (src/zone-sfx.js loads them with the zone)
  art: () => ({ props: Object.values(IMG) }), // [art] what the fight draws (room-art.js loads it before the lair shows)
  phases: 3, len: 900,
  // [polish-V] the arena camera frames him ([#81] head to hips). [#81 follow-up] while you climb (phases 1-2) it frames
  // his head, raking foot and shoulders and may zoom out to 0.68x, so from tier 2 up you see him lift his foot and rake
  focus(b) {
    if (b && !b.done && b.phase < 3) return { x0: 79.4 * T, y0: 17.4 * T, x1: 88 * T, y1: 22.4 * T, minZoom: 0.68 };
    return { x0: 79.5 * T, y0: 17.2 * T, x1: 92 * T, y1: 22.6 * T };
  },
  start(b, g) {
    b.beard = false; b.spotT = 0; b.cool = 60; b.sweepT = 0; b.hearT = 0; b.waveF = -1; b.say = 240;
    b.mode = b.phase === 1 ? 'search' : b.phase === 2 ? 'rest' : 'watch';
    b.mt = b.phase === 2 ? 90 : 0;
    b.claw = null;
    if (b.phase === 2) g.toast(lines('sweep')[0], 150);
    perch(b, g, false);
    // [#81 review] back with the Cloak: no fight, he basks (the perch too: after() alone sets it once a wave is new)
    if (g.player.has('cloak')) { b.done = true; b.friend = true; b.mode = 'friend'; perch(b, g, true); }
  },
  tick(b, g) {
    const p = g.player;
    // [fixer] a hiss or claw blows you back, but never out through the arena door (left edge)
    if (p.invuln > 0 && p.x < 1.5 * T) { p.x = 1.5 * T; if (p.vx < 0) p.vx = 0; }
    const pb = { x: p.x + 4, y: p.y + 4, w: p.w - 8, h: p.h - 8 };
    const chirped = g.lastCall === g.frame;
    if (b.cool > 0) b.cool--;
    if (b.spotT > 0) b.spotT--;
    b.beard = b.mode === 'waveBack' || b.mode === 'friend' ? false : b.phase >= 2 || b.spotT > 0 || b.mode === 'hear';

    if (b.phase === 1) {
      if (b.mode === 'search') {
        b.sweepT++;
        b.gaze = gazeAngle(b);
        if (--b.say <= 0) { b.say = 420; g.toast(lines('search')[(b.sweepT / 420 | 0) % 3], 140); }
        if (chirped) { b.mode = 'hear'; b.mt = b.tell(E.x - 120, E.y + 60); b.gaze = b.gaze ?? gazeAngle(b); }
        else if (b.cool === 0 && !p.hidden && p.cx < 84 * T) {
          if (Math.abs(p.cx - b.gaze) < HALF) { // spotted in the open: the hiss
            b.spotT = 70; b.cool = 100;
            g.emit('sfx', { name: 'dragon-hiss', x: E.x, gain: 1 });
            g.emit('bellow', {});
            b.hit(1, E.x);
          }
        }
      } else if (b.mode === 'hear') { // he heard your chirp: the gaze swings to you, then the hiss
        b.gaze += (p.cx - b.gaze) * 0.12;
        if (--b.mt <= 0) {
          b.spotT = 70; b.cool = 100; b.mode = 'search';
          g.emit('sfx', { name: 'dragon-hiss', x: E.x, gain: 1 }); g.emit('bellow', {});
          b.hit(1, E.x);
        }
      }
      if (p.grounded && feet(p) <= TIER2.feet * T + 1 && p.cx >= TIER2.x0 * T) b.nextPhase();
      return;
    }

    if (b.phase === 2) {
      if (b.mode === 'rest') {
        if (chirped) b.mt = Math.min(b.mt, 1);
        if (--b.mt <= 0) { // the claw lifts at your height: the tell
          const y = Math.min(feet(p), 34 * T);
          b.claw = { x: 90 * T, y, lift: true };
          b.mode = 'lift'; b.mt = b.tell(90 * T, y - 3 * T);
          g.emit('sfx', { name: 'gecko-growl', x: 90 * T, gain: 0.8, rate: 0.7 });
        }
      } else if (b.mode === 'lift') {
        if (--b.mt <= 0) { b.mode = 'sweep'; b.claw.lift = false; g.emit('sfx', { name: 'whoosh', x: b.claw.x, gain: 0.9 }); }
      } else if (b.mode === 'sweep') {
        const c = b.claw;
        c.x -= CLAW_V * DT;
        const box = { x: c.x, y: c.y - 2.5 * T, w: 4 * T, h: 2.5 * T };
        if (!p.hidden && p.invuln === 0 && ov(box, pb)) b.hit(1, c.x + 4 * T);
        if (c.x < 28 * T) { b.mode = 'rest'; b.mt = 110 + (b.rng() * 50 | 0); b.claw = null; }
      }
      if (p.grounded && feet(p) <= TOP.feet * T + 1 && p.cx >= TOP.x0 * T && p.cx <= TOP.x1 * T) b.nextPhase();
      return;
    }

    // phase 3: the wave
    if (b.mode === 'watch') {
      const onTop = p.state === 'ground' && feet(p) <= TOP.feet * T + 1 && p.cx >= TOP.x0 * T && p.cx <= TOP.x1 * T;
      const kicked = g.fx.some((e) => e.f === g.frame && e.type === 'kick');
      if (onTop && kicked && p.listening && !p.hidden) {
        b.mode = 'waveBack'; b.mt = 110; b.waveF = g.frame;
        g.emit('sfx', { name: 'crinkle', x: E.x, gain: 0.6, rate: 0.8 });
        g.toast(TEXT.npcs.barty.wave, 150);
      } else if (kicked && onTop && !p.listening) {
        g.toast('A kick? How rude. (Hold {listen} too: a slow, polite wave.)', 150);
      }
    } else if (b.mode === 'waveBack') {
      if (--b.mt <= 0) {
        b.mode = 'friend';
        // the Cloak: an item card like a pickup (game.give would rebuild the room and this fight)
        if (!p.has('cloak')) { p.give('cloak'); g.card = { item: 'cloak', f: g.frame }; g.hold = 40; g.emit('item', { item: 'cloak', x: p.cx, y: p.y }); }
        g.emit('dialog', { lines: lines('after').map((t) => ['barty', t]), id: 'barty-after' });
        ensure(g).barty = true; // befriended: the Carrier's hoard corner (he is far too big to move in)
        g.emit('recruit', { id: 'barty' }); // [fixer] meta-run: the gift toast and an autosave
        // [polish-T] the gift toast is meta-run's (recruit): one toast, not two
        g.levelComplete = true; b.done = true; b.friend = true;
      }
    }
  },
  after(b, g) {
    b.beard = false;
    if (!b.friend) return;
    if (!b.ledge) perch(b, g, true); // the wave just ended: his back is a perch
    // resting on his head (~10 frames, still) he shrugs you back up toward the summit; hold Down to stay
    const p = g.player;
    const onHead = p.state === 'ground' && Math.abs(p.y + p.h - 18 * T) < 2 && p.cx >= 80 * T && p.cx < 83 * T;
    const onBack = p.state === 'ground' && Math.abs(p.y + p.h - 20 * T) < 2 && p.cx >= 84 * T && p.cx < 91 * T;
    if ((onHead || onBack) && !b.perchSaid) { b.perchSaid = true; g.toast(lines('perch'), 150); }
    b.perchT = onHead && Math.abs(p.vx) < 5 && !g.inp?.held?.down ? (b.perchT || 0) + 1 : 0;
    if (b.perchT >= 10) { b.perchT = 0; b.liftT = 44; p.facing = -1; p.bounce(4, g.ctx); g.emit('sfx', { name: 'crinkle', x: p.cx, gain: 0.4, rate: 1.2 }); }
    if (b.liftT > 0) { // the shrug carries you left over the summit, unless you steer
      b.liftT--;
      const h = g.inp?.held || {};
      if (p.state === 'air' && !h.left && !h.right) p.vx = Math.min(p.vx, -120); else if (p.state !== 'air') b.liftT = 0;
    }
  },

  // ---------------------------------------------------------------- drawing (render only)
  // [#81 follow-up] behind the hoard: his shadow on the back wall (a fixed spot) while he's out of view (phases 1-2)
  drawBack(b, c, r) { if (!b.done && !b.friend && b.phase < 3) presence(b, c, r.t); },
  draw(b, c, r) {
    const t = r.t, g = b.game, p = g.player;
    const img = (k) => S.get(IMG[k]);
    for (const k in IMG) img(k); // start loading every part
    c.save();
    // the basking lamp's pool of warm light over the summit
    const lx = 76 * T, ly = 2 * T;
    const lamp = c.createRadialGradient(lx, ly + 300, 30, lx, ly + 300, 760);
    lamp.addColorStop(0, 'rgba(255,190,110,0.30)'); lamp.addColorStop(1, 'rgba(255,170,90,0)');
    c.fillStyle = lamp; c.fillRect(lx - 800, ly, 1600, 1100);
    c.fillStyle = '#3A2A1E'; c.beginPath(); c.ellipse(lx, ly + 150, 70, 34, 0, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,214,140,0.95)'; c.beginPath(); c.ellipse(lx, ly + 152, 46, 12, 0, 0, 7); c.fill();

    const fight = !b.done && !b.friend;
    // the head bob (head and beard together, within the art's neck seam): a looking bob in the gloom, an
    // upset one in the fight, a steady lift while he stares, a slow basking nod as a friend
    const bobRaw = b.friend ? 3 + Math.sin(t / 40) * 3
      : b.phase === 1 ? (Math.floor(t / 150) % 2 ? Math.abs(Math.sin(t / 6)) * 9 : 0)
      : b.mode === 'watch' ? 8 + Math.abs(Math.sin(t / 7)) * 3 : b.mode === 'lift' ? 9 + Math.sin(t / 3) * 2 : Math.abs(Math.sin(t / 7)) * 5;
    const bob = Math.min(BOB, bobRaw);
    const dark = fight && b.phase === 1 ? 0.5 : fight && b.phase === 2 ? 0.15 : 0;

    if (fight && b.phase === 1) { // the gloom he lies in
      const gl = c.createRadialGradient(86 * T, 20 * T, 80, 86 * T, 20 * T, 760);
      gl.addColorStop(0, 'rgba(18,12,10,0.55)'); gl.addColorStop(1, 'rgba(18,12,10,0)');
      c.fillStyle = gl; c.fillRect(86 * T - 800, 20 * T - 800, 1600, 1600);
    }

    // the forefoot: lifted for the rake's tell, then raked down through the hoard as the slide starts
    let leg = 0;
    if (b.mode === 'lift' && b.claw) leg = 0.45 * Math.min(1, (1 - b.mt / Math.max(1, b.tellFrames)) * 3) + Math.sin(t / 3) * 0.03;
    else if (b.mode === 'sweep' && b.claw) { const f = (90 * T - b.claw.x) / (CLAW_V * DT); leg = f < 5 ? 0.45 - 0.11 * f : -0.1 + 0.16 * Math.abs(Math.sin((f - 5) / 7)); } // a rake, then he keeps pawing the hoard down

    // after the wave: the wave pose (beard black, paling), held a moment, then he settles back to bask
    const since = b.waveF >= 0 ? g.frame - b.waveF : 1e9;
    const waveA = b.mode === 'waveBack' ? Math.min(1, since / 8) : b.friend ? Math.max(0, Math.min(1, (200 - since) / 30)) : 0;
    if (waveA < 1) {
      c.save(); c.globalAlpha = 1 - waveA;
      const black = b.beard;
      const lay = (k) => { const im = img(k); if (im) c.drawImage(dim(im, dark), 0, 0, 1360, 442); return im; };
      c.translate(LIE.x, LIE.y); c.scale(LIE.k, LIE.k);
      const body = lay(black ? 'bodyBlack' : 'body');
      if (!body) { c.fillStyle = '#C98A45'; c.beginPath(); c.ellipse(680, 300, 640, 110, 0, 0, 7); c.fill(); }
      // at the rake's tell he rears and his beard puffs out (head and beard swell about the neck)
      const puff = b.mode === 'lift' && b.claw ? 1.07 + Math.sin(t / 3) * 0.015 : 1;
      c.save(); c.translate(0, -bob / LIE.k); c.translate(230, 260); c.scale(puff, puff); c.translate(-230, -260); lay('head'); lay(black ? 'beardBlack' : 'beard'); c.restore();
      c.save(); c.translate(LEG.x, LEG.y); c.rotate(leg); c.translate(-LEG.x, -LEG.y); lay('foreleg'); c.restore();
      c.restore();
    }
    if (waveA > 0) {
      // [#81 review] at the lying dragon's scale (its head and body depth match: 12 T wide), feet on the row-22 tier
      const w = 12 * T, x = 79.2 * T, y = 15.5 * T;
      const pale = b.friend ? 1 : Math.max(0, Math.min(1, (since - 20) / 70));
      const a = img('wave'), bp = img('wavePale');
      c.save();
      if (a && pale < 1) { c.globalAlpha = waveA; c.drawImage(a, x, y, w, w * a.height / a.width); }
      if (bp && pale > 0) { c.globalAlpha = waveA * pale; c.drawImage(bp, x, y, w, w * bp.height / bp.width); }
      c.restore();
    }

    const ex = EYE_D.x, ey = EYE_D.y - bob;
    if (fight && b.phase === 1) {
      // the gaze: a beam from his eye to a bright patch on the hoard (what he is looking at)
      const gx = b.gaze ?? gazeAngle(b), gy = surfaceAt(gx);
      const hot = b.spotT > 0 || b.mode === 'hear';
      const col = hot ? '232,90,60' : '255,214,120';
      const bg2 = c.createLinearGradient(ex, ey, gx, gy);
      bg2.addColorStop(0, `rgba(${col},0.05)`); bg2.addColorStop(1, `rgba(${col},0.26)`);
      c.fillStyle = bg2; c.beginPath(); c.moveTo(ex, ey); c.lineTo(gx - HALF, gy); c.lineTo(gx + HALF, gy); c.closePath(); c.fill();
      const pg = c.createRadialGradient(gx, gy - 30, 10, gx, gy - 30, HALF * 1.2);
      pg.addColorStop(0, `rgba(${col},0.45)`); pg.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = pg; c.beginPath(); c.ellipse(gx, gy - 30, HALF * 1.2, 90, 0, 0, 7); c.fill();
      c.strokeStyle = `rgba(${col},0.7)`; c.lineWidth = 3; c.setLineDash([8, 10]);
      c.beginPath(); c.ellipse(gx, gy - 4, HALF, 16, 0, 0, 7); c.stroke(); c.setLineDash([]);
      // his eye glints in the gloom (and blinks)
      const glow = c.createRadialGradient(ex, ey, 4, ex, ey, 70);
      glow.addColorStop(0, `rgba(${hot ? '255,120,80' : '255,200,110'},0.75)`); glow.addColorStop(1, 'rgba(255,190,100,0)');
      c.fillStyle = glow; c.beginPath(); c.arc(ex, ey, 70, 0, 7); c.fill();
      if ((t % 260) < 8) { c.fillStyle = '#6B4524'; c.beginPath(); c.ellipse(ex, ey, 21, 19, 0, 0, 7); c.fill(); c.strokeStyle = '#2A1A10'; c.lineWidth = 2; c.beginPath(); c.moveTo(ex - 19, ey); c.lineTo(ex + 19, ey); c.stroke(); }
      else { c.fillStyle = 'rgba(255,250,230,0.95)'; c.beginPath(); c.arc(ex + 6, ey - 7, 4, 0, 7); c.fill(); }
    }
    // phase 2, the rake's tell: the hoard shifts under his lifted foot
    if (b.claw && b.claw.lift) {
      const k = Math.min(1, (1 - b.mt / Math.max(1, b.tellFrames)) * 2);
      for (let i = 0; i < 6; i++) coin(c, 77.2 * T + i * 13, 20 * T - 5 - Math.abs(Math.sin(t / 4 + i * 1.3)) * 7, 8, i, t / 6 + i);
      // ...and all along your tier the coins start to shiver: something is coming down it
      for (let x = 30 * T; x < 80 * T; x += 3 * T) {
        const sy = surfaceAt(x);
        if (sy < b.claw.y - T || sy > b.claw.y + T / 2) continue;
        for (let i = 0; i < 3; i++) coin(c, x + i * 17, sy - 7 - Math.abs(Math.sin(t / 3 + i * 2.1 + x)) * 6 * k, 8, i + (x / T | 0), t / 5 + i);
      }
    }
    // phase 2: the slide of coins, buttons and caps (the claw box: 4 x 2.5 T at your height, right to left).
    // It comes out from under his foot; where the hoard stands higher than its line it is a shiver over the top.
    if (b.claw && !b.claw.lift) { stream(c, b.claw, t); slide(c, b.claw, t, r); }
    // your wave: little motion arcs by the cricket
    if (b.waveF >= 0 && g.frame - b.waveF < 60) {
      c.strokeStyle = 'rgba(244,235,221,0.85)'; c.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(p.cx + 4, p.y - 6, 14 + i * 8, -2.4, -0.7); c.stroke(); }
    }
    c.restore();
    return true;
  },
});

// [#81] one piece of the hoard, tumbling (spin): a coin, a button or a bottle cap (render only)
const BUTTONS = ['#B8473C', '#3E6C8C', '#E8DCC0', '#5B7F4A'];
function coin(c, x, y, rad, i, spin) {
  const kind = i % 3, sx = Math.max(0.18, Math.abs(Math.cos(spin)));
  c.save(); c.translate(x, y); c.scale(sx, 1);
  c.lineWidth = 2.2;
  if (kind === 0) { // a coin
    c.fillStyle = i % 2 ? '#D6A24A' : '#B9BDC4'; c.strokeStyle = i % 2 ? '#7A5320' : '#5E6670';
    c.beginPath(); c.arc(0, 0, rad, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(0, 0, rad * 0.68, 0, 7); c.stroke();
  } else if (kind === 1) { // a button
    c.fillStyle = BUTTONS[i % 4]; c.strokeStyle = '#3A2A1E';
    c.beginPath(); c.arc(0, 0, rad, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#3A2A1E'; for (const d of [-1, 1]) { c.beginPath(); c.arc(d * rad * 0.3, 0, rad * 0.14, 0, 7); c.fill(); }
  } else { // a bottle cap, crimped
    c.fillStyle = i % 2 ? '#B03A2E' : '#C9CDD2'; c.strokeStyle = '#3A2A1E';
    c.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, rr = k % 2 ? rad : rad * 0.86; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.stroke();
  }
  c.restore();
}
const PIECES = constant(Array.from({ length: 34 }, (_, i) => ({ u: (i * 0.618034) % 1, v: (i * 0.381966 + 0.13) % 1, r: 9 + ((i * 7) % 6) })));
function slide(c, claw, t, r) {
  const x0 = claw.x, W = 4 * T, H = 2.5 * T;
  const surf = surfaceAt(x0 + W / 2), buried = surf < claw.y - T;
  const base = buried ? surf : claw.y, hk = buried ? 0.3 : 1;
  c.save();
  c.beginPath(); c.rect(0, 0, 81 * T, 40 * T); c.clip(); // out from under his foot (cols 80+ are behind him)
  if (!buried) { // its shadow, a dust cloud kicked up behind it, speed streaks, and a warm wash of the heap
    c.fillStyle = 'rgba(40,26,14,0.32)'; c.beginPath(); c.ellipse(x0 + W * 0.45, base - 2, W * 0.6, 10, 0, 0, 7); c.fill();
    const dc = c.createRadialGradient(x0 + W * 0.8, base - H * 0.5, 10, x0 + W * 0.8, base - H * 0.5, W * 0.9);
    dc.addColorStop(0, 'rgba(226,196,140,0.55)'); dc.addColorStop(1, 'rgba(226,196,140,0)');
    c.fillStyle = dc; c.beginPath(); c.ellipse(x0 + W * 0.9, base - H * 0.45, W * 0.9, H * 0.6, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,236,190,0.7)'; c.lineWidth = 2.5;
    for (let k = 0; k < 4; k++) { const yy = base - H * (0.2 + k * 0.2); const sx = x0 + W * (0.75 + 0.1 * Math.sin(t * 0.5 + k)); c.beginPath(); c.moveTo(sx, yy); c.lineTo(sx + 50 + k * 12, yy); c.stroke(); }
    c.fillStyle = 'rgba(196,140,62,0.6)'; c.strokeStyle = 'rgba(70,46,22,0.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, base);
    for (let k = 0; k <= 12; k++) { const u = k / 12; c.lineTo(x0 + u * W, base - H * 0.8 * Math.sin(Math.PI * Math.pow(u, 0.7))); }
    c.closePath(); c.fill(); c.stroke();
  }
  PIECES.forEach((q, i) => {
    const h = H * hk * Math.sin(Math.PI * Math.pow(q.u, 0.7));
    const x = x0 + q.u * W + Math.sin(t * 0.2 + i) * 3;
    const y = base - q.r - h * q.v - Math.abs(Math.sin(t * 0.35 + i * 1.7)) * 5 * hk;
    coin(c, x, y, q.r * (buried ? 0.8 : 1), i, t * 0.25 + i);
  });
  // a trail of strays settling behind it
  for (let j = 0; j < 6; j++) { c.globalAlpha = 0.8 - j * 0.12; coin(c, x0 + W + 14 + j * 20, base - 6 - Math.abs(Math.sin(t * 0.3 + j)) * 3, 6, j + 1, t * 0.1 + j); }
  c.globalAlpha = 1;
  c.restore();
  if (!buried && t % 4 === 0) r.fx.dust(x0 + 20, base - 10);
}

// [#81 follow-up] the pour: coins, buttons and caps kicked up from under his raking foot and tumbling down the hoard's
// steps to the slide's front (drawing only; the hit box is the slide). Pieces flow right to left along the surface.
function stream(c, claw, t) {
  const front = Math.min(79 * T, claw.x + 2 * T), len = 79.5 * T - front;
  if (len <= 0) return;
  const n = Math.min(40, Math.ceil(len / 26));
  for (let i = 0; i < n; i++) {
    const d = ((t * 7 + i * 53.7) % len + len) % len;            // distance travelled from his foot
    const x = 79.5 * T - d;
    const kick = d < 1.2 * T ? Math.sin((d / (1.2 * T)) * Math.PI) * 30 : 0; // flung up over the summit's shoulder
    const y = (d < 1.2 * T ? 21.6 * T - (21.6 * T - 20 * T) * (d / (1.2 * T)) : surfaceAt(x)) - 7 - kick - Math.abs(Math.sin(t * 0.3 + i * 1.9)) * 9;
    c.globalAlpha = 0.95; coin(c, x, y, 9 + (i * 5) % 5, i, t * 0.3 + i);
  }
  c.globalAlpha = 1;
  // his raking foot throws up a spray where it digs in
  for (let i = 0; i < 5; i++) { const a = t * 0.4 + i * 1.3; coin(c, 80 * T - 10 - (a * 11 % 40), 21.6 * T - 10 - Math.abs(Math.sin(a)) * 26, 6, i + 2, a); }
}
// [#81 follow-up, review] while he's out of view (you're far down the hoard) the basking lamp throws his shadow onto the
// back wall above the climb, at a fixed spot (room px, not tied to the camera): it comes into view as you climb and fades
// out once his real head is in view. His eye glints in it (red when he has seen or heard you); at the rake's tell the
// shadow's foot lifts and its beard flares. Drawn behind the hoard (drawBack, render only).
const SHADOW = constant({ x: 63 * T, y: 10 * T, k: LIE.k * 1.5 }); // head over the climb (cols ~63-69, rows ~10-17), clear of the steps
const SIL = new Map();
function silhouette(im) {
  if (SIL.has(im.src)) return SIL.get(im.src);
  let out = im;
  try {
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
    const g = cv.getContext('2d'); g.drawImage(im, 0, 0);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = '#140C08'; g.fillRect(0, 0, im.width, im.height);
    out = cv;
  } catch { /* node */ }
  SIL.set(im.src, out);
  return out;
}
function presence(b, c, t) {
  const img = (k) => S.get(IMG[k]), ex = EYE_D.x;
  const cam = b.game.camera;
  if (!cam || !Number.isFinite(cam.vw)) return;
  const off = ex - (cam.x + cam.vw) + T;        // how far his real eye is past the view's right edge (px)
  if (off <= 0) return;
  const k = Math.min(1, off / (2 * T));         // fades in as he leaves the view (gone while his real head shows)
  const tell = b.mode === 'lift' || b.mode === 'hear' || b.spotT > 0;
  const flare = tell ? 1.12 + Math.sin(t / 3) * 0.03 : 1;
  const s = SHADOW.k, top = SHADOW.y;
  c.save();
  c.globalAlpha = 0.42 * k;
  c.translate(SHADOW.x, top); c.scale(s, s);
  const lay = (key) => { const im = img(key); if (im) c.drawImage(silhouette(im), 0, 0, 1360, 442); };
  lay('body');
  c.save(); c.translate(150, 170); c.scale(flare, flare); c.translate(-150, -170); lay('head'); lay('beardBlack'); c.restore();
  const leg = b.mode === 'lift' ? 0.5 + Math.sin(t / 3) * 0.04 : b.mode === 'sweep' ? -0.1 + 0.16 * Math.abs(Math.sin(t / 7)) : 0;
  c.save(); c.translate(LEG.x, LEG.y); c.rotate(leg); c.translate(-LEG.x, -LEG.y); lay('foreleg'); c.restore();
  c.restore();
  // the eye at the edge, glinting (red when he has seen or heard you)
  const eyX = SHADOW.x + 179 * s, eyY = top + 53 * s;
  c.save(); c.globalAlpha = k;
  const gl = c.createRadialGradient(eyX, eyY, 3, eyX, eyY, 60);
  gl.addColorStop(0, tell ? 'rgba(255,110,70,0.9)' : 'rgba(255,205,110,0.85)'); gl.addColorStop(1, 'rgba(255,190,100,0)');
  c.fillStyle = gl; c.beginPath(); c.arc(eyX, eyY, 60, 0, 7); c.fill();
  if ((t % 260) >= 8) { c.fillStyle = 'rgba(255,248,225,0.95)'; c.beginPath(); c.arc(eyX + 4, eyY - 5, 5, 0, 7); c.fill(); }
  c.restore();
}
