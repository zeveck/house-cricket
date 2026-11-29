#!/usr/bin/env node
// [request 29, issue #63] Screenshots of every spring (design/changes/req29-hides-springs.md section 7, springs):
// the coil at rest, a real bounce frame by frame (the sim frozen and stepped: __game.freeze / step), standing on it
// with ↓ held, the armchair's and Gargy's seats, and the look-alike sweep. Writes PNGs to --out (one folder per size)
// and frame crops (strip-*.png) that tools/../.gamegen strips are assembled from.
//   node tools/spring-shots.mjs --url http://127.0.0.1:8173/ --out .gamegen/req29a [--size 1920x959] [--session springs]
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const url = opt('--url', 'http://127.0.0.1:8173/'), session = opt('--session', 'springs');
const size = opt('--size', '1920x959'), [W, H] = size.split('x').map(Number);
const out = path.resolve(root, opt('--out', '.gamegen/req29a'), size);
mkdirSync(out, { recursive: true });
const cli = (...a) => execFileSync('playwright-cli', [`-s=${session}`, ...a], { cwd: root, encoding: 'utf8', maxBuffer: 64 << 20, timeout: 600000 });

// shots: kind 'still' (room, x, y tiles, wait ms, hold: a key held from before the drop), 'bounce' (drop onto a
// spring and capture frames f after the landing, with crops around the spring: [x0, y0, x1, y1] tiles)
const SHOTS = [
  { name: 'att-coil-rest-beside', room: 'att-insulation', x: 25, y: 33 },
  { name: 'att-coil-bounce', room: 'att-insulation', x: 27.5, y: 29, bounce: 0, frames: [-1, 1, 2, 5, 9, 16, 30], crop: [24, 28.5, 31.5, 34.6] },
  { name: 'att-coil-standing', room: 'att-insulation', x: 27.5, y: 31, hold: 'ArrowDown', wait: 1600, crop: [24, 29.5, 31.5, 34.6] },
  { name: 'att-duct-and-coil', room: 'att-insulation', x: 18, y: 33 },
  { name: 'armchair-rest', room: 'liv-armchair', x: 23.5, y: 33 },          // [issue #78] the real chair's seat, by the crack
  { name: 'armchair-floor-sweep', room: 'liv-armchair', x: 13.5, y: 51 },        // the floor between the pot and the chair
  { name: 'armchair-bounce', room: 'liv-armchair', x: 31, y: 30, bounce: 0, frames: [-1, 1, 2, 5, 9, 12, 16, 24], crop: [14, 23, 48, 36.5] },
  { name: 'armchair-standing', room: 'liv-armchair', x: 31, y: 32, hold: 'ArrowDown', wait: 1600, crop: [14, 23, 48, 36.5] },
  { name: 'gargy-seats-rest', room: 'liv-lair', x: 5, y: 15 },
  { name: 'gargy-seat-bounce', room: 'liv-lair', x: 19, y: 11, bounce: 0, frames: [-1, 1, 2, 5, 9, 12, 16, 24], crop: [9, 9, 53, 16.5] },
  { name: 'gargy-phase3-shoved', room: 'liv-lair', x: 5, y: 15, phase: 3, wait: 4000 },
  { name: 'hall-pillow-hill', room: 'hall-floor', x: 50, y: 33 },
  { name: 'stair-foot-pillow-hill', room: 'stair-foot', x: 36, y: 33 },
];

try { cli('close'); } catch { /* not open */ }
cli('open', url);
cli('run-code', 'async page => { await page.waitForFunction(() => window.__game, null, { timeout: 60000 }); }');
cli('resize', String(W), String(H));
cli('press', 'Enter');
const code = `async page => {
  const shots = ${JSON.stringify(SHOTS)}, OUT = ${JSON.stringify(out)}, TILE = 40;
  const log = [];
  await page.waitForTimeout(600);
  const warm = true; // the first room after the title fades in: one throw-away visit
  const go = async (s) => {
    await page.evaluate((s) => {
      const R = window.__renderer;
      if (!R.__wrapped) { const o = R.draw.bind(R); R.draw = (g, v) => { if (g && g.room) window.__G = g; return o(g, v); }; R.__wrapped = true; }
      window.__game.unfreeze();
      window.__game.goToRoom(s.room, { x: s.x, y: s.y, items: ['booties', 'floss', 'raft', 'glider', 'band'], party: ['pip'] });
    }, s);
  };
  // a crop box (tiles) to screen px, from the camera
  const clip = async (b) => {
    const cam = await page.evaluate(() => window.__game.camera());
    const k = ${W} / cam.vw;
    const x = Math.max(0, (b[0] * TILE - cam.x) * k), y = Math.max(0, (b[1] * TILE - cam.y) * k);
    return { x, y, width: Math.min(${W} - x, (b[2] - b[0]) * TILE * k), height: Math.min(${H} - y, (b[3] - b[1]) * TILE * k) };
  };
  if (warm) { await go(shots[0]); await page.waitForTimeout(2500); }
  for (const s of shots) {
    await go(s);
    if (s.hold) await page.keyboard.down(s.hold); // held from the drop: lands still (the input reads it after the room starts)
    if (s.phase) { await page.waitForTimeout(300); await page.evaluate((n) => window.__game.setBossPhase(n), s.phase); }
    if (s.bounce == null) {
      await page.waitForTimeout(s.wait ?? 1400);
      await page.screenshot({ path: OUT + '/' + s.name + '.png' });
      if (s.crop) await page.screenshot({ path: OUT + '/strip-' + s.name + '.png', clip: await clip(s.crop) });
      log.push(s.name + ': ' + JSON.stringify(await page.evaluate(() => { const G = window.__G, p = G.player; return { state: p.state, y: Math.round(p.y + p.h), f: G.mech.springs.map((q) => G.mech.t - q.t) }; })));
      if (s.hold) await page.keyboard.up(s.hold);
      continue;
    }
    // a real bounce: let the room load, then freeze and step the sim a frame at a time
    await page.waitForTimeout(250);
    await page.evaluate(() => window.__game.freeze());
    const r = await page.evaluate((i) => { const G = window.__G, sp = G.mech.springs[i]; const t0 = sp.t; let n = 0;
      while (sp.t === t0 && n < 400) { window.__game.step(1); n++; } return { n, f: G.mech.t - sp.t }; }, s.bounce);
    if (r.n >= 400) { log.push(s.name + ': never landed'); continue; }
    // the frame before the touch: rewind is not available, so -1 is shot from a second drop
    let f = r.f;
    for (const want of s.frames) {
      if (want < 0) continue;
      while (f < want) { await page.evaluate(() => window.__game.step(1)); f++; }
      await page.waitForTimeout(120);
      const box = await clip(s.crop);
      await page.screenshot({ path: OUT + '/strip-' + s.name + '-f' + String(f).padStart(2, '0') + '.png', clip: box });
      if (want === 5 || want === 2) await page.screenshot({ path: OUT + '/' + s.name + '-f' + String(f).padStart(2, '0') + '.png' });
    }
    if (s.frames.includes(-1)) { // just before the touch
      await go(s); await page.waitForTimeout(250); await page.evaluate(() => window.__game.freeze());
      await page.evaluate((i) => { const G = window.__G, sp = G.mech.springs[i], t0 = sp.t, p = G.player;
        for (let n = 0; n < 400 && sp.t === t0; n++) { if (p.vy > 0 && sp.y * 40 - (p.y + p.h) < p.vy / 60 * 1.5) break; window.__game.step(1); } }, s.bounce);
      await page.waitForTimeout(120);
      await page.screenshot({ path: OUT + '/strip-' + s.name + '-fbefore.png', clip: await clip(s.crop) });
    }
    log.push(s.name + ': landed after ' + r.n + ' steps');
  }
  await page.evaluate(() => window.__game.unfreeze());
  return log.join('\\n');
}`;
console.log(cli('run-code', code).split('### Result')[1]?.split('###')[0]?.trim());
console.log(cli('console', 'error').split('\n').filter((l) => /error/i.test(l)).slice(0, 10).join('\n') || 'no console errors');
cli('close');
