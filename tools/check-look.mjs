#!/usr/bin/env node
// Checks game/data/look (the render-only look overlay): every room id exists, every object region
// is inside the room and covers solid tiles, and prints each region's solid coverage; [issue #67] `back` items
// are known painters inside the room, and a chain hangs from a solid tile. Also prints a
// room's grid with region letters so you can see what a region paints:
//   node tools/check-look.mjs                 (all rooms: problems only)
//   node tools/check-look.mjs --show bed-bedtop   (the grid with region letters A, B, C...)
//   node tools/check-look.mjs --grid kit-stove    (just the grid, with column numbers)
import { ZONES } from '../game/data/rooms/index.js';
import { LOOK } from '../game/data/look/index.js';
import { ASSET_FILES } from '../game/data/assets.js';
const FILES = new Set(ASSET_FILES);

const args = process.argv.slice(2);
const show = args.includes('--show') ? args[args.indexOf('--show') + 1] : null;
const onlyGrid = args.includes('--grid') ? args[args.indexOf('--grid') + 1] : null;
const rooms = new Map();
for (const z of ZONES) for (const r of z.rooms) rooms.set(r.id, r);
const SOLID = new Set(['#', 'G', 'C', 's', '%']);
const OBJ = new Set(['appliance', 'porcelain', 'wood', 'fabric', 'cardboard', 'terracotta', 'metal', 'brick', 'paper', 'glass', 'stone', 'stair']);
let bad = 0;
const ruler = (w) => '    ' + Array.from({ length: w }, (_, i) => (i % 10 === 0 ? String((i / 10) % 10) : ' ')).join('') + '\n    ' + Array.from({ length: w }, (_, i) => i % 10).join('');

if (onlyGrid) {
  const r = rooms.get(onlyGrid);
  if (!r) { console.log('no room', onlyGrid); process.exit(1); }
  console.log(ruler(r.grid[0].length));
  r.grid.forEach((row, y) => console.log(String(y).padStart(3) + ' ' + row));
  process.exit(0);
}
for (const [id, L] of Object.entries(LOOK)) {
  const r = rooms.get(id);
  if (!r) { console.log(`?? ${id}: no such room`); bad++; continue; }
  const H = r.grid.length, W = r.grid[0].length;
  (L.paint || []).forEach((p, i) => {
    const tag = String.fromCharCode(65 + (i % 26));
    if (p.obj && !OBJ.has(p.obj)) { console.log(`!! ${id} ${tag}: unknown obj '${p.obj}'`); bad++; }
    if (!p.obj && !p.kind) { console.log(`!! ${id} ${tag}: needs obj or kind`); bad++; }
    const w = p.w || 1, h = p.h || 1;
    if (p.x < 0 || p.y < 0 || p.x + w > W || p.y + h > H) { console.log(`!! ${id} ${tag}: outside the room (${W}x${H})`); bad++; }
    let n = 0;
    for (let y = p.y; y < p.y + h; y++) for (let x = p.x; x < p.x + w; x++) if (SOLID.has(r.grid[y]?.[x])) n++;
    if (!n) { console.log(`!! ${id} ${tag} (${p.obj || p.kind} ${p.x},${p.y} ${w}x${h}): no solid tiles`); bad++; }
    else if (show === id || args.includes('-v')) console.log(`   ${id} ${tag} ${p.obj || p.kind} ${p.x},${p.y} ${w}x${h}: ${Math.round((100 * n) / (w * h))}% solid`);
  });
  // [issue #67] back: things painted behind the platforms (a leg run down to the floor, a board, a chain)
  (L.back || []).forEach((p, i) => {
    const tag = `back ${i}`;
    if (p.pic) { // [issue #71] a picture behind the platforms: inside the room, its file served
      if (!(p.w > 0) || !(p.h > 0) || p.x < -1 || p.y < -1 || p.x + p.w > W + 1 || p.y + p.h > H + 1) { console.log(`!! ${id} ${tag}: back picture ${p.pic} outside the room (${W}x${H})`); bad++; }
      if (!FILES.has(`props/${p.pic}.webp`)) { console.log(`!! ${id} ${tag}: no picture props/${p.pic}.webp`); bad++; }
    } else if (p.obj) {
      if (!OBJ.has(p.obj)) { console.log(`!! ${id} ${tag}: unknown obj '${p.obj}'`); bad++; }
      if (p.x < 0 || p.y < 0 || p.x + p.w > W || p.y + p.h > H) { console.log(`!! ${id} ${tag}: outside the room (${W}x${H})`); bad++; }
    } else if (p.chain) {
      const [x, y0, y1] = p.chain;
      if (!(y1 > y0) || x < 0 || x > W || y0 < 0 || y1 > H) { console.log(`!! ${id} ${tag}: bad chain`); bad++; }
      else if (!SOLID.has(r.grid[y0 - 1]?.[Math.floor(x)])) { console.log(`!! ${id} ${tag}: the chain hangs from nothing (no solid tile over ${Math.floor(x)},${y0})`); bad++; }
    } else if (p.bail) {
      const [x0, x1, y] = p.bail;
      if (!(x1 > x0) || x0 < 0 || x1 > W || y < 0 || y > H) { console.log(`!! ${id} ${tag}: bad bail`); bad++; }
    } else if (p.stand) { // [issue #70 review] a low wire stand under jars: its feet on a solid floor row
      const [x0, x1, y0, y1] = p.stand;
      if (!(x1 > x0) || !(y1 > y0) || x0 < 0 || x1 > W || y0 < 0 || y1 >= H) { console.log(`!! ${id} ${tag}: bad stand`); bad++; }
      else for (const x of [Math.floor(x0), Math.ceil(x1) - 1]) if (!SOLID.has(r.grid[y1]?.[x])) { console.log(`!! ${id} ${tag}: a foot at ${x} stands on nothing (row ${y1})`); bad++; }
    } else { console.log(`!! ${id} ${tag}: needs pic, obj, chain, bail or stand`); bad++; }
  });
  if (show === id) {
    const g = r.grid.map((row) => row.split(''));
    (L.paint || []).forEach((p, i) => { const tag = String.fromCharCode(65 + (i % 26)); for (let y = p.y; y < p.y + (p.h || 1); y++) for (let x = p.x; x < p.x + (p.w || 1); x++) if (g[y] && SOLID.has(r.grid[y][x]) && /[#GCs%]/.test(g[y][x])) g[y][x] = tag; });
    console.log(ruler(W));
    g.forEach((row, y) => console.log(String(y).padStart(3) + ' ' + row.join('')));
  }
}
console.log(bad ? `${bad} problem(s)` : `look ok: ${Object.keys(LOOK).length} rooms`);
process.exit(bad ? 1 : 0);
