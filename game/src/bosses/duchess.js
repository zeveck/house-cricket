// [builder A] Duchess, leopard gecko (Bedroom, bed-lair): AVOID. Design: "The ten gecko
// encounters" 1 and house.js LAIRS.duchess.
// She stalks the sand of her old tank. When you're in front of her on the floor her tail tip
// wiggles (the tell) and she lunges at where you stood. Stand behind a sand berm (or on it) so she
// lunges into it: her snout sticks (4 s in phase 1, then 3 s) and her body is a platform: hop on the
// berm, run along her back, jump to the rock and kick a pull tab on the feeder cup Stripe hid in (the
// lid snapped shut on him; the tabs are outside, issue 52).
//   Phase 1 (teach): one tell, one lunge. Kick tab 1 (left side of the cup).
//   Phase 2 (twist): she feints: a tell, a pause, a second tell, then the lunge. Tab 2 (right side).
//   Phase 3 (climax): two lunges in a row (the second tell 0.6 s after the first lunge; a first lunge
//   into a berm glances off, [fixer]). Tab 3
//   (the front); the cup tips and Stripe hops out (rescue).
// Only her snout hurts (1 heart); her body and tail are harmless. Hidden in the hide log, she
// can't see you. Losing restarts the phase (base.js). Room: data/rooms/zone-01.js bed-lair.
import { TILE as T, DT, FPS } from '../../data/movement.js';
import { makeBoss } from './base.js';
import * as S from '../sprites.js';
import { FEEDER } from './tank.js';
import { K } from '../physics.js';
import { constant } from '../world.js'; // [issue 11] frozen module constants: a rewind shares them

const ov = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const LEN = 360;                       // nose to tail, px
const BODY = LEN * 0.62;               // nose to the tail's root
const FLOOR = 16 * T, ROCK = { x0: 28 * T, x1: 36 * T, top: 12 * T };
const BERM_L = 22 * T, BERM_R = 42 * T; // the berms' inner faces (where a snout sticks)
const TABS = constant([{ x: 30.5 * T }, { x: 33.5 * T }, { x: 32 * T }]);
const CUP_X = 32 * T;
const STEP = constant({ c0: 24, c1: 27, x: 26.85 * T }); // [issue 61] the tipped cup after the rescue: its solid columns and the drawing's middle
const STUCK = constant([0, 4 * FPS, 3 * FPS, 3 * FPS]), LUNGE = 12 * T;  // [issue 52] 4 s stuck in phase 1 (the first lesson), 3 s after; 12 tiles/s
const SPEED = constant([0, 3.0, 3.4, 3.8]);       // stalk speed per phase, tiles/s
const HOME = 32 * T;                   // [issue 46] where she dozes after the fight: the middle of her rock

function nose(b) { return b.x + b.facing * BODY / 2; }
function floorAt(x) { return x > ROCK.x0 - 20 && x < ROCK.x1 + 20 ? ROCK.top : FLOOR; }
// [issue 52] Drawing her on the rock's edge (render, and the bite box's height): floorAt lifts her whole
// body onto the rock while her middle is within 20 px of it, so half of her hung in the air 4 tiles up.
// She tips over the edge instead, about the rock's corner: the end over the floor dips (nose down going
// off, tail down climbing on), by up to about 30 degrees, scaled by how high she is.
function tilt(b) {
  const k = Math.max(0, Math.min(1, (FLOOR - b.y) / (FLOOR - ROCK.top)));
  if (k <= 0) return null;
  const right = b.x > (ROCK.x0 + ROCK.x1) / 2, edge = right ? ROCK.x1 : ROCK.x0, out = right ? 1 : -1;
  const hang = (b.x - edge) * out + BODY / 2;          // how far the body reaches past the edge
  if (hang <= 0) return null;
  const a = out * 0.5 * Math.min(1.2, hang / (BODY / 2)) * k;
  return { x: edge, y: b.y, a };
}
function headDip(b, n) { // how far the tilt lowers the head (px, down is +)
  const t = tilt(b);
  return t ? (n - t.x) * Math.sin(t.a) : 0;
}
function setPlat(b, g, on) {
  const row = 14;
  if (b.plat) { for (let c = b.plat[0]; c <= b.plat[1]; c++) if (g.grid.at(c, row) === 3) g.grid.set(c, row, 0); b.plat = null; g.gridVersion++; }
  if (!on) return;
  const a = Math.round((b.x - BODY / 2) / T), z = Math.round((b.x + BODY / 2) / T) - 1;
  const lo = Math.max(1, b.facing < 0 ? a : Math.max(a, 36)), hi = Math.min(62, b.facing < 0 ? Math.min(z, 27) : z);
  for (let c = lo; c <= hi; c++) if (g.grid.at(c, row) === 0) g.grid.set(c, row, 3);
  b.plat = [lo, hi]; g.gridVersion++;
}

export default makeBoss('duchess', { postLines: true, // [playtest] base.rescue() emits geckos.<name>.post
  sfx: ['gecko-chomp', 'gecko-growl', 'unlock'], // [issue 14] the recorded effects the fight plays (src/zone-sfx.js loads them with the zone)
  art: () => ({ props: ['feeder-cup', 'feeder-cup-tipped', 'cup-tab', 'cup-tab-pulled'], crickets: { stripe: ['idle', 'leap'] } }), // [art] what the fight draws (room-art.js loads it before the lair shows)
 
  phases: 3, len: LEN,
  tilt, // [issue 52] tips over the rock's edge (drawing only; base.js)
  start(b, g) {
    setPlat(b, g, false);
    b.pulled = b.pulled || [false, false, false];
    for (let i = 0; i < 3; i++) b.pulled[i] = i < b.phase - 1;
    // [issue 46] Stripe is free: no refight; she dozes on her rock, in her own tank (harmless: done, so
    // tick never runs and nothing bites; no platform). She used to be gone from here and asleep on the dresser.
    if (g.rescued.has(b.cricket)) { b.done = true; b.x = HOME; b.y = ROCK.top; b.facing = 1; b.mode = 'nap'; b.pose = 'sleep'; return; }
    b.x = [0, 42, 24, 38][b.phase] * T; b.facing = b.phase === 2 ? 1 : -1;
    b.y = floorAt(b.x); b.mode = 'stalk'; b.mt = 0; b.cool = b.phase === 1 ? 90 : 50; b.pose = 'walk';
    b.lunges = 0; b.stuck = 0; b.tip = 0;
  },
  tick(b, g) {
    const p = g.player;
    const pb = { x: p.x + 3, y: p.y + 3, w: p.w - 6, h: p.h - 6 };
    const feet = p.y + p.h;
    const onFloorLevel = feet > 13.4 * T;           // on the sand or a berm, not her back or the rock
    const seen = !p.hidden && onFloorLevel && Math.abs(p.cx - b.x) < 13 * T;
    b.y += (floorAt(b.x) - b.y) * 0.25;
    if (b.cool > 0) b.cool--;

    // the pull tabs: kick this phase's tab
    const tab = TABS[b.phase - 1];
    const kb = p.kickBox();
    if (kb && !b.pulled[b.phase - 1] && ov(kb, { x: tab.x - 26, y: ROCK.top - 46, w: 52, h: 46 })) {
      b.pulled[b.phase - 1] = true;
      g.emit('switch', { id: `duchess-tab-${b.phase}`, x: tab.x, y: ROCK.top - 20 });
      g.emit('sfx', { name: 'unlock', gain: 0.7 });
      g.toasts = g.toasts.filter((t) => t.seq !== 'duchess'); // [issue 52] the stuck toast goes with the stick (and before the rescue)
      if (b.phase < 3) g.toast(["Tab one! He can't reach the tabs from inside. Two to go.", 'Tab two! One more.'][b.phase - 1], 150, 'duchess');
      setPlat(b, g, false);
      b.nextPhase();
      return;
    }

    const lungeTo = (aim) => { b.aim = aim; b.noseStart = nose(b); b.mode = 'lunge'; b.pose = 'strike'; b.mt = 0; g.emit('sfx', { name: 'gecko-growl', gain: 0.45, rate: 1.2, x: b.x }); };
    switch (b.mode) {
      case 'stalk': {
        b.pose = 'walk';
        if (!seen) { // pace slowly
          const home = b.facing < 0 ? 10 * T : 54 * T;
          if (Math.abs(home - b.x) < T) b.facing *= -1;
          b.x += b.facing * SPEED[b.phase] * 0.6 * T * DT;
          break;
        }
        const dx = p.cx - b.x;
        b.facing = Math.sign(dx) || b.facing;
        if (Math.abs(dx) > 5.5 * T) b.x += b.facing * SPEED[b.phase] * T * DT;
        else if (b.cool > 0) b.pose = 'idle'; // [issue 26] waiting to strike: still (the run frames don't cycle in place)
        else {
          b.pose = 'idle'; b.aimAt = p.cx; b.mt = b.tell(nose(b), b.y - 70); b.mode = 'tell';
          b.feint = b.phase === 2; b.double = b.phase === 3 ? 1 : 0;
        }
        break;
      }
      case 'tell':
        b.pose = 'idle';
        if (b.telling && b.phase !== 2) b.aimAt = b.aimAt; // aim was taken when the tell began
        if (--b.mt <= 0) {
          if (b.feint) { b.feint = false; b.mode = 'feint'; b.mt = 30; b.pose = 'walk'; break; }
          lungeTo(b.aimAt);
        }
        break;
      case 'feint':           // phase 2: a twitch, a pause... then the real tell
        b.x -= b.facing * 0.6 * T * DT;
        if (--b.mt <= 0) { b.aimAt = p.cx; b.mt = b.tell(nose(b), b.y - 70); b.mode = 'tell'; }
        break;
      case 'lunge': {
        b.mt++;
        const n = nose(b), target = b.aim + b.facing * 0.8 * T;
        const step = Math.min(Math.abs(target - n), LUNGE * DT) * Math.sign(target - n);
        b.x += step;
        // a snout into a berm sticks
        const nn = nose(b);
        // [fixer] phase 3: the first lunge of the pair glances off a berm (she recoils and lunges again
        // 0.6 s later); only the second one sticks. So the double lunge is always seen.
        const hitL = b.facing < 0 && nn <= BERM_L && b.x > BERM_L, hitR = b.facing > 0 && nn >= BERM_R && b.x < BERM_R;
        if ((hitL || hitR) && b.double === 1) {
          b.x = hitL ? BERM_L + BODY / 2 + 0.6 * T : BERM_R - BODY / 2 - 0.6 * T;
          g.emit('dust', { x: nose(b), y: FLOOR - 30 });
          g.emit('sfx', { name: 'gecko-chomp', gain: 0.4, x: b.x });
          b.double = 2; b.aimAt = p.cx; b.mt = Math.min(b.tellFrames, Math.round(0.6 * FPS * (g.gentle ? 1.5 : 1))); b.tell(nose(b), b.y - 70); b.mode = 'tell2'; b.pose = 'idle';
          if (!b.toldDouble) { b.toldDouble = true; g.toast('She bounced off! Here comes the second lunge.', 120); }
          break;
        }
        if (hitL) { b.x = BERM_L + BODY / 2; b.mode = 'stuck'; }
        else if (hitR) { b.x = BERM_R - BODY / 2; b.mode = 'stuck'; }
        if (b.mode === 'stuck') {
          b.mt = STUCK[b.phase]; b.pose = 'strike'; setPlat(b, g, true);
          g.emit('dust', { x: nose(b), y: FLOOR - 30 }); g.emit('land', { x: nose(b), y: FLOOR, hard: true });
          g.emit('sfx', { name: 'gecko-chomp', gain: 0.6, x: b.x });
          // [issue 52] the way up in three steps: hop onto the berm, run along her back, jump to the rock
          // (the whole line the first time; short after; it lasts as long as the stick)
          g.toast(b.toldStuck ? 'Stuck! Up her back, {jump}!' : "She's stuck! Hop onto the berm, run along her back, {jump} up to the cup!", STUCK[b.phase], 'duchess');
          b.toldStuck = true;
          break;
        }
        if (Math.abs(target - nn) < 2 || b.mt > 60) {
          if (b.double === 1) { b.double = 2; b.aimAt = p.cx; b.mt = Math.min(b.tellFrames, Math.round(0.6 * FPS * (g.gentle ? 1.5 : 1))); b.tell(nose(b), b.y - 70); b.mode = 'tell2'; b.pose = 'idle'; }
          else { b.mode = 'recover'; b.mt = 50; b.pose = 'idle'; }
        }
        break;
      }
      case 'tell2':
        if (--b.mt <= 0) lungeTo(b.aimAt);
        break;
      case 'stuck':
        b.pose = 'strike';
        if (b.mt % 20 === 0) g.emit('dust', { x: nose(b), y: FLOOR - 20 });
        if (--b.mt <= 0) { setPlat(b, g, false); g.toasts = g.toasts.filter((t) => t.seq !== 'duchess'); b.mode = 'recover'; b.mt = 45; b.pose = 'idle'; g.emit('sfx', { name: 'gecko-growl', gain: 0.4, x: b.x }); }
        break;
      case 'recover':
        if (--b.mt <= 0) { b.mode = 'stalk'; b.cool = 60; }
        break;
      default: break;
    }
    // only the snout bites. [issue 52] Its box stands where her head is drawn (b.y: the rock top when
    // she's up there, plus the nose-down tilt at its edge; it was pinned to the floor), and it bites
    // only ahead of where her nose started this lunge (a backward lunge never hurts).
    if (b.mode === 'lunge' && p.invuln === 0 && !p.hidden && Math.sign(p.cx - b.noseStart) === b.facing) {
      const n = nose(b), dip = headDip(b, n);
      const head = { x: n - (b.facing > 0 ? 1.4 * T : 0), y: b.y + dip - 1.7 * T, w: 1.4 * T, h: 1.7 * T };
      if (ov(head, pb)) b.hit(1, n);
    }
  },
  after(b, g) { // rescued: the cup lies tipped against the rock (a step), Stripe is out
    // [issue 61] The step is the whole drawn cup: cols 24-27 (the rock is 28 on), rows 14-15, top at
    // its upturned base's near edge. It was a 2x2 SOLID at cols 26-27: a clingable wall in the middle of
    // the drawing, with its left third walk-through. K.PROP: solid, unpainted (the cup is drawn), and
    // never clingable (slick plastic, like the cup Pip started in).
    if (!b.stepDone) {
      b.stepDone = true; setPlat(b, g, false);
      for (let c = STEP.c0; c <= STEP.c1; c++) for (const r of [14, 15]) if (g.grid.at(c, r) === 0) g.grid.set(c, r, K.PROP);
      g.gridVersion++;
      const p = g.player; // never shut a cricket inside it: lift one standing there onto its top
      if (p && p.x < (STEP.c1 + 1) * T && p.x + p.w > STEP.c0 * T && p.y + p.h > 14 * T) { p.y = 14 * T - p.h; if (p.vy > 0) p.vy = 0; }
    }
    b.tip = Math.min(1, (b.tip || 0) + 0.04);
    // [issue 46] a beat where she lost (a sticky snout pulls free), then she trudges back to her rock and
    // dozes there (a good sport). Never bites (tick doesn't run once done) and stands on nothing.
    if (b.mode !== 'home' && b.mode !== 'nap') { b.mode = 'home'; b.mt = 75; b.pose = 'idle'; }
    if (b.mode === 'home') {
      if (b.mt > 0) { b.mt--; b.pose = 'idle'; return; }
      const dx = HOME - b.x;
      if (Math.abs(dx) > 3) { b.facing = Math.sign(dx); b.x += Math.sign(dx) * Math.min(Math.abs(dx), 1.6 * T * DT); b.pose = 'walk'; }
      else { b.x = HOME; b.mode = 'nap'; b.pose = 'sleep'; b.facing = 1; }
      b.y += Math.sign(floorAt(b.x) - b.y) * Math.min(Math.abs(floorAt(b.x) - b.y), 3 * T * DT); // climbs the rock's side at a walk (about 1.3 s), not a hop
    } else b.y += (ROCK.top - b.y) * 0.25;
  },
  // [issue 52] While her snout is stuck, her back is the way up. Ink-edged gold chevrons (the watercolour
  // HUD's look: a dark edge, a gold stroke) show the three steps: one bobbing up over the berm, a row
  // marching along her back (row 14) toward the rock, one bobbing up at the rock's lip. Drawing only.
  drawTop(b, c, r) {
    if (b.mode !== 'stuck' || !b.plat || b.done) return;
    const t = (r?.t || b.t || 0);
    const fromX = b.facing < 0 ? b.plat[0] * T : (b.plat[1] + 1) * T;   // the berm end
    const toX = b.facing < 0 ? ROCK.x0 : ROCK.x1;                       // the rock end
    const dir = Math.sign(toX - fromX), len = Math.abs(toX - fromX);
    const fade = Math.min(1, (STUCK[b.phase] - b.mt) / 12, b.mt / 20);  // in as she sticks, out as she pulls free
    // a chevron pointing along angle a (0 = right, -PI/2 = up), size s, alpha al
    const chev = (x, y, a, s, al) => {
      c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = Math.max(0, fade * al);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(-s * 0.5, -s); c.lineTo(s * 0.5, 0); c.lineTo(-s * 0.5, s);
      c.strokeStyle = 'rgba(60,42,28,0.8)'; c.lineWidth = 9; c.stroke();
      c.strokeStyle = '#F2C46D'; c.lineWidth = 5; c.stroke();
      c.restore();
    };
    const bob = Math.sin(t * 0.15) * 5;
    // 1. up onto the berm (over its top, just before her snout)
    chev(fromX - dir * 0.9 * T, 14 * T - 34 + bob, -Math.PI / 2, 12, 1);
    // 2. along her back: a row of chevrons, a brighter wave running toward the rock
    const n = Math.max(2, Math.round(len / (1.3 * T)));
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, x = fromX + dir * len * u;
      const wave = 0.45 + 0.55 * Math.max(0, Math.cos(((t / 40) - u) * Math.PI * 2));
      chev(x, 14 * T - 22, dir > 0 ? 0 : Math.PI, 10, wave);
    }
    // 3. up onto the rock at its lip
    chev(toX - dir * 10, ROCK.top - 26 + bob, -Math.PI / 2, 13, 1);
  },
  draw(b, c, r) {
    // Stripe's feeding cup on the rock, with its three pull tabs. [issue 6] It's the feeding cup Pip
    // started in (tank.js FEEDER: the same width and stretch), lidded; rescued, it lies upside down
    // against the rock's foot, its base the step (cols 24-27, top at row 14: issue 61).
    const tipped = b.done;
    const lid = S.get('props/feeder-cup.webp');
    const cupH = lid ? FEEDER.w * lid.height / lid.width * FEEDER.stretch : 2.8 * T;
    // (2.45 tiles tall: the near edge of its upturned base is the step's top, where Pip stands)
    if (tipped) { const im = S.get('props/feeder-cup-tipped.webp'); if (im) c.drawImage(im, STEP.x - FEEDER.w / 2, FLOOR + 3 - 2.45 * T, FEEDER.w, 2.45 * T); }
    else {
      if (lid) c.drawImage(lid, CUP_X - FEEDER.w / 2, ROCK.top + 4 - cupH, FEEDER.w, cupH);
      // [issue 13] Stripe, full size on the cup's floor and facing Pip, with a hop up to the lid now
      // and then: at 0.8 scale, floating mid-cup behind the front tab, he read as part of the
      // cup's painted texture and the cup looked empty
      if (r && !b.done) {
        const ht = (b.t || 0) % 150, hop = ht < 22 ? Math.sin(Math.PI * ht / 22) * 0.75 * T : 0;
        const face = b.game?.player && b.game.player.cx > CUP_X ? 1 : -1;
        r.drawCricketAt(c, 'stripe', CUP_X - face * 0.1 * T, ROCK.top - cupH * 0.12 - hop, face, { look: hop ? 'leap' : 'idle' });
      }
      // the tabs hang from the lid's front edge (36% down the lidded picture) over their kick spots;
      // a pulled tab is folded back up over a cracked rim
      const rimY = ROCK.top + 4 - cupH * 0.64;
      TABS.forEach((t, i) => {
        const pulled = b.pulled?.[i];
        const ti = S.get(`props/${pulled ? 'cup-tab-pulled' : 'cup-tab'}.webp`);
        const now = i === b.phase - 1 && !pulled;
        const w = 1.1 * T, h = w * (ti ? ti.height / ti.width : 0.58);
        const x = t.x - w / 2, y = pulled ? rimY - 0.02 * T - h : rimY - 0.24 * T;
        if (ti) { c.save(); c.shadowColor = 'rgba(70,45,20,0.55)'; c.shadowBlur = 5; c.shadowOffsetY = 2; c.drawImage(ti, x, y, w, h); c.restore(); } // a soft shadow: white on the white lid
        if (now && Math.floor(b.t / 20) % 2 === 0) { c.save(); c.strokeStyle = '#F2C46D'; c.lineWidth = 3; c.beginPath(); c.arc(t.x, y + h * 0.6, 18, 0, 7); c.stroke(); c.restore(); }
      });
    }
    // [issue 46] asleep on her rock: the rig's sleep (base.js) and a slow "z", as the dozing geckos have (render.js)
    if (b.mode === 'nap' && r) {
      const t = ((r.t || 0) % 150) / 150;
      c.save(); c.globalAlpha = Math.sin(t * Math.PI) * 0.8; c.fillStyle = '#5A4632'; c.font = `bold ${18 + 10 * t}px "Patrick Hand", sans-serif`;
      c.fillText('z', b.x + b.facing * LEN * 0.3 + 10 * t, b.y - LEN * 0.2 - 30 * t); c.restore();
    }
    return false;             // and the default body (the rig)
  },
});
