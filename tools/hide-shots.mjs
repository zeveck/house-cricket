#!/usr/bin/env node
// [request 29, issue #62] Screenshots of every hiding spot (design/changes/req29-hides-springs.md section 7, hiding
// spots): the cricket beside it (1.5 tiles left, standing, the outline showing) and hidden in it (↓, then about 40
// frames tucked), as full frames and as crops around the spot (crop-*.png, for the contact sheets), plus the special
// frames (the vacuum over a hidden cricket, the save crack and a hiding crack in one frame).
//   node tools/hide-shots.mjs --url http://127.0.0.1:8173/ --out .gamegen/req29b [--size 1920x959] [--only ROOM,ROOM]
//     (--only also takes the special frames in those rooms)
//     [--one]   one spot of each kind in each room, hidden only (the phone-size set); [--from NAME] resume at a spot
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ZONES } from '../game/data/rooms/index.js';
import { Room } from '../game/src/world.js';
import { hidePicOf, hideBox, CODE_HIDES } from '../game/data/hide-art.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const url = opt('--url', 'http://127.0.0.1:8173/'), session = opt('--session', 'hides');
const size = opt('--size', '1920x959'), [W, H] = size.split('x').map(Number);
const only = opt('--only', '') ? new Set(opt('--only').split(',')) : null, one = args.includes('--one'), from = opt('--from', null);
const out = path.resolve(root, opt('--out', '.gamegen/req29b'), size);
mkdirSync(out, { recursive: true });
const cli = (...a) => execFileSync('playwright-cli', [`-s=${session}`, ...a], { cwd: root, encoding: 'utf8', maxBuffer: 64 << 20, timeout: 900000 });

// every release hiding spot, what it draws and a crop box around it (tiles)
const SPOTS = [];
const seenKind = new Set();
for (const z of ZONES) {
  if (typeof z.n === 'number' && z.n >= 98) continue;
  for (const def of z.rooms) {
    if (only && !only.has(def.id)) continue;
    const room = new Room(def, z);
    for (const e of room.entities.filter((q) => q.type === 'hide')) {
      const pic = hidePicOf(e, room.entities), mid = e.x + (e.w || 1) / 2;
      if (one) { const k = `${def.id} ${pic.replace(/-b$/, '')}`; if (seenKind.has(k)) continue; seenKind.add(k); }
      const b = CODE_HIDES.has(pic) ? { x0: mid - 0.8, x1: mid + 0.8, top: e.y + 0.4 } : hideBox(e, pic);
      SPOTS.push({ name: `${def.id}-${e.x}-${e.y}`, room: def.id, mid, y: e.y, pic, crop: [Math.min(b.x0, mid - 3.2) - 1, Math.min(b.top, e.y - 1.2) - 1.2, Math.max(b.x1, mid + 1) + 1, e.y + 1.8] });
    }
  }
}
if (from) SPOTS.splice(0, Math.max(0, SPOTS.findIndex((q) => q.name === from)));
const SPECIAL_ALL = [
  { name: 'special-bath-door-save-and-crack', room: 'bath-door', x: 22, y: 15, hide: false },
  { name: 'special-rug-vacuum-over-ruck-20', room: 'liv-rug', x: 21, y: 15, hide: true, vacuum: true },
  { name: 'special-rug-vacuum-over-corner-41', room: 'liv-rug', x: 42, y: 15, hide: true, vacuum: true, clear: 42 }, // (the vacuum starts at 46: moved off, it comes back over)
  { name: 'special-tank-log-hidden', room: 'tank-sand', x: 58.5, y: 15, hide: true, frames: [300, 900, 1500, 2100, 2700, 3500, 4500, 6000] }, // Duchess comes, snaps, sniffs
  { name: 'special-pen-pot-walk-past', room: 'stu-globe', x: 30.5, y: 15, hide: false },
];
const SPECIAL = one ? [] : only ? SPECIAL_ALL.filter((q) => only.has(q.room)) : SPECIAL_ALL;

try { cli('close'); } catch { /* not open */ }
cli('open', url);
cli('run-code', 'async page => { await page.waitForFunction(() => window.__game, null, { timeout: 60000 }); }');
cli('resize', String(W), String(H));
cli('press', 'Enter');
const code = `async page => {
  const spots = ${JSON.stringify(SPOTS)}, special = ${JSON.stringify(SPECIAL)}, OUT = ${JSON.stringify(out)}, TILE = 40, ONE = ${one};
  const log = [];
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', (r) => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  await page.waitForTimeout(600);
  // clearAt: a creature that starts within 7 tiles of that x (a beetle's patrol on the spot, the vacuum) is moved 14
  // tiles off before the first frame (a test set-up only: the shots are of the picture, not the sneak)
  // (frozen while the room's art arrives and it is rebuilt, then the creatures are moved, then it runs)
  const go = async (room, x, y, clearAt = null) => {
    await page.evaluate(([room, x, y]) => {
      const R = window.__renderer;
      if (!R.__wrapped) { const o = R.draw.bind(R); R.draw = (g, v) => { if (g && g.room) window.__G = g; return o(g, v); }; R.__wrapped = true; }
      window.__game.freeze();
      window.__game.goToRoom(room, { x, y, items: ['booties', 'floss', 'raft', 'glider', 'band'], party: ['pip'] });
    }, [room, x, y]);
    await page.waitForTimeout(clearAt != null ? 1000 : 0);
    await page.evaluate((mid) => {
      if (mid != null && window.__G) for (const e of window.__G.enemies || []) { const c = (e.x + e.w / 2) / 40; if (Math.abs(c - mid) < 7) e.x += (c < mid ? -14 : 14) * 40; }
      window.__game.unfreeze();
    }, clearAt);
  };
  // a box in tiles -> page px: through the camera, onto the game canvas where it sits on the page (a phone's or a
  // boss room's view is not the whole window)
  const clip = async (b) => {
    const { cam, r } = await page.evaluate(() => {
      const cv = [...document.querySelectorAll('canvas')].sort((p, q) => q.width * q.height - p.width * p.height)[0];
      const q = cv.getBoundingClientRect();
      return { cam: window.__game.camera(), r: { x: q.left, y: q.top, w: q.width, h: q.height } };
    });
    const kx = r.w / cam.vw, ky = kx; // square pixels (the view's height may be cut by the window: hFrac)
    const x0 = r.x + (b[0] * TILE - cam.x) * kx, y0 = r.y + (b[1] * TILE - cam.y) * ky;
    const x = Math.max(0, x0), y = Math.max(0, y0);
    return { x, y, width: Math.max(8, Math.min(${W} - x, x0 + (b[2] - b[0]) * TILE * kx - x)), height: Math.max(8, Math.min(${H} - y, y0 + (b[3] - b[1]) * TILE * ky - y)) };
  };
  const state = () => page.evaluate(() => { const G = window.__G, p = G?.player; return p ? { room: G.room.id, state: p.state, x: +(p.cx / 40).toFixed(2), hidden: p.hidden } : null; });
  const hideNow = async () => { await page.keyboard.press('ArrowDown'); await page.waitForTimeout(1100); };
  await go(spots[0]?.room || 'bed-rug', spots[0]?.mid || 10, spots[0]?.y || 15); await page.waitForTimeout(2500); // warm
  for (const s of spots) {
    if (!ONE) {
      await go(s.room, s.mid - 1.5, s.y, s.mid);
      await page.waitForTimeout(1300);
      await page.screenshot({ path: OUT + '/' + s.name + '-beside.png' });
      await page.screenshot({ path: OUT + '/crop-' + s.name + '-beside.png', clip: await clip(s.crop) }).catch(() => log.push(s.name + ': no beside crop (off screen)'));
    }
    await go(s.room, s.mid, s.y, s.mid);
    await page.waitForTimeout(1100);
    await hideNow();
    const st = await state();
    await page.screenshot({ path: OUT + '/' + s.name + '-hidden.png' });
    await page.screenshot({ path: OUT + '/crop-' + s.name + '-hidden.png', clip: await clip(s.crop) }).catch(() => log.push(s.name + ': no hidden crop (off screen)'));
    log.push(s.name + ' ' + s.pic + ': ' + JSON.stringify(st));
  }
  for (const s of special) {
    await go(s.room, s.x, s.y, s.clear ?? null);
    await page.waitForTimeout(1300);
    if (s.hide) for (let i = 0; i < 20; i++) { // (a script may hold the cricket a moment: press until hidden)
      if (await page.evaluate(() => window.__G.player.hidden)) break;
      await page.keyboard.press('ArrowDown'); await page.waitForTimeout(150);
    }
    if (s.frames) { // a strip in time after hiding
      let at = 0;
      for (const f of s.frames) { await page.waitForTimeout(f - at); at = f; await page.screenshot({ path: OUT + '/' + s.name + '-' + f + '.png' }); }
      log.push(s.name + ': ' + JSON.stringify(await state()));
      continue;
    }
    if (s.vacuum) { // wait for the vacuum to reach the spot (up to 25 s)
      for (let i = 0; i < 100; i++) {
        const over = await page.evaluate(() => { const G = window.__G, p = G.player, v = (G.enemies || []).find((e) => e.type === 'vacuum'); return !!(v && p.hidden && v.x < p.x + p.w && v.x + v.w > p.x); });
        if (over) break;
        await page.waitForTimeout(250);
      }
      await page.waitForTimeout(150);
    }
    if (s.wait) await page.waitForTimeout(s.wait);
    await page.screenshot({ path: OUT + '/' + s.name + '.png' });
    log.push(s.name + ': ' + JSON.stringify(await state()));
  }
  return JSON.stringify({ log, errors });
}`;
const res = cli('run-code', code);
const m = res.match(/\{\\?"log[\s\S]*\}/);
writeFileSync(path.join(out, 'log.txt'), res);
console.log(res.slice(-3000));
try { cli('close'); } catch { /* closed */ }
