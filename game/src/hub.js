// The Cricket Carrier: the hub room. A plastic keeper on the Bedroom floor whose painting
// ("shell") changes at 3, 6 and 9 rescues, with one painted object per arrival in its own slot,
// residents who wander and bob and talk when you come close, and facilities you walk up to
// (Enter: ↓, issue #27) to use. The player moves with the normal physics in an invisible tile room that matches
// the painting; hub.draw() paints the room instead of the renderer's platform painter.
import { CRICKETS } from '../data/crickets.js';
import * as S from './sprites.js';
import { line } from './lines.js';
import { arrived, rescueCount, shellStage, RECRUITS, NOT_CRICKETS, ensure } from './meta.js';

export const HUB_ZONE_ID = 'carrier';
const FLOOR = 600, SHELF = 360; // tile tops (feet) of the floor and the shelf

// ---- the invisible rooms (one per shelf layout) ----
function grid(stage) {
  const rows = [];
  for (let y = 0; y < 18; y++) {
    let r = '';
    for (let x = 0; x < 32; x++) {
      let ch = '.';
      if (x <= 3 || x >= 28 || y <= 4 || y >= 15) ch = '#';
      if (stage >= 1 && y === 9 && x >= 4 && x <= 27) ch = '=';
      if (stage === 1 && ((y === 13 && (x === 10 || x === 11)) || (y === 11 && (x === 7 || x === 8)))) ch = '=';
      if (stage >= 2 && ((y === 13 && (x === 11 || x === 12)) || (y === 11 && (x === 10 || x === 11)))) ch = '=';
      r += ch;
    }
    rows.push(r);
  }
  return rows;
}
export const HUB_ZONE = {
  id: HUB_ZONE_ID, n: 100, name: 'The Carrier', bg: 'carrier',
  palette: ['#C9A46A', '#F2C46D', '#8FB35A', '#3B4A7A'],
  start: { room: 'carrier-0' },
  rooms: [0, 1, 2].map((st) => ({ id: `carrier-${st}`, name: 'The Carrier', x: 300 + st * 3, y: 300, grid: grid(st), entities: [{ type: 'start', x: 27, y: 14 }] })),
};
export const hubRoomFor = (stage) => `carrier-${Math.min(2, stage)}`;
export const isHubRoom = (id) => typeof id === 'string' && id.startsWith('carrier-');

// ---- arrival objects: where each sits (stage 1-3 layout; stage 0 has no shelf) ----
// place: floor | shelf (feet line) | hang (top y) | wall (bottom y) | flat (on the floor front; bottom y optional)
// [polish-V] every object has its own slot (stage 9: nothing overlaps): the floor row runs 240-1048 (the
// climbing-wall poster leans on the left glass, inside it; the crack and Pip's spawn are at the right),
// the shelf row 172-1108, the hanging things under the shelf clear of the painted ladder and of the floor
// row's tops. npc: where that resident stands (x; at its stall's edge, or on its own home).
const OBJ = {
  stripe: { img: 'chalk-track', place: 'flat', x: 640, h: 56, w: 430 },
  katy:   { img: 'leaf-hammock', place: 'flat', x: 930, h: 136, bottom: 664, hammock: true }, // [issue 45] it has its own twig posts: it stands on the floor's front edge (right, in front of the post and the soil tray, under the walking line), not hung in mid-air under the shelf. [request 24] about 2.5 crickets long (the sling ~150 px), drawn in three layers (leaf-hammock-posts / -back / -front: a cricket lies between the sling's back and its front lip) and in front of the floor row
  frost:  { img: 'thermometer-strip', place: 'hang', x: 900, top: 400, h: 108 },
  rin:    { img: 'bamboo-bell', place: 'hang', x: 818, top: 388, h: 112 },
  jam:    { img: 'wall-run-lane', place: 'wall', x: 184, bottom: 596, h: 190 },
  chip:   { img: 'feeder-cup-bed', place: 'floor', x: 275, h: 58 },
  rolo:   { img: 'crumb-shop', place: 'floor', x: 362, h: 86, facility: 'shop', npc: 388 },
  hump:   { img: 'bottle-cap-drum', place: 'floor', x: 461, h: 46 },
  dot:    { img: 'clinic', place: 'floor', x: 542, h: 74, facility: 'clinic', npc: 580 },
  duo:    { img: 'dice-stack', place: 'floor', x: 646, h: 79 },
  glim:   { img: 'stage', place: 'floor', x: 732, h: 83, facility: 'stage', npc: 761 },
  peeper: { img: 'pond', place: 'floor', x: 832, h: 48, npc: 832 },
  shelly: { img: 'post', place: 'floor', x: 916, h: 83, facility: 'post', npc: 946 },
  digby:  { img: 'soil-tray', place: 'floor', x: 1040, h: 38 }, // [request 24] 1014 -> 1040: clear of Katy's hammock's right post (the crack is at 1102)
  mote:   { img: 'matchbox-bunk', place: 'shelf', x: 208, h: 74 },
  page:   { img: 'library', place: 'shelf', x: 300, h: 95, facility: 'library', npc: 319 },
  lumen:  { img: 'lamp', place: 'shelf', x: 408, h: 106, facility: 'maptable', npc: 434 },
  weft:   { img: 'hammocks', place: 'shelf', x: 523, h: 91, facility: 'weaver', npc: 551 },
  crumb:  { img: 'trainer', place: 'shelf', x: 652, h: 82, facility: 'trainer', npc: 690 },
  soot:   { img: 'lookout-tower', place: 'shelf', x: 768, h: 125, npc: 768 },
  velvet: { img: 'echo-map', place: 'shelf', x: 867, h: 86, facility: 'echo', npc: 901 },
  beep:   { img: 'doorbell', place: 'shelf', x: 973, h: 62, npc: 973 }, // up on the shelf, as a smoke alarm should be
  barty:  { img: 'hoard-corner', place: 'shelf', x: 1069, h: 84 },
};
const CRACK = { x: 1102, y: FLOOR };
// [request 24] Katy's hammock: where a cricket lies in it (image px of the 431x311 art: the sling's low point, just
// under its cord), its press zone (its right half, beside it on the floor line: clear of the crack's 1062-1142), and
// the sway (a shear about the tie line, so the ends stay on the ties; the posts don't move)
const HAMMOCK = { lieX: 214, lieY: 206, tieY: 100, zone: 30, zoneDx: 76 }; // zone: x 976-1036 (Shelly's Post reaches 975, the crack starts at 1062)
const FACILITY_NAME = { shop: 'npcs.rolo.facility', library: 'npcs.page.facility', maptable: 'npcs.lumen.facility', clinic: 'npcs.dot.facility', weaver: 'npcs.weft.facility', trainer: 'npcs.crumb.facility', stage: 'npcs.glim.facility', post: 'npcs.shelly.facility', echo: 'npcs.velvet.facility' };

// where an object is drawn in a given stage: {x, y (bottom), w, h, baseline (feet), level}
function slot(id, stage) {
  const o = OBJ[id]; const img = S.get(`carrier/${o.img}.webp`);
  const ar = img ? img.width / img.height : 1;
  let h = o.h, w = o.w || h * ar, x = o.x, bottom, baseline = FLOOR, level = 'floor';
  switch (o.place) {
    case 'floor': bottom = FLOOR + 8; break;
    case 'flat': bottom = o.bottom ?? FLOOR + 44; break;
    case 'shelf':
      if (stage === 0) { h *= 0.8; w *= 0.8; bottom = FLOOR - 6; baseline = FLOOR; level = 'back'; }
      else { bottom = SHELF + 10; baseline = SHELF; level = 'shelf'; }
      break;
    case 'hang': bottom = o.top + h; break;
    case 'wall': bottom = o.bottom; break;
    default: bottom = FLOOR;
  }
  return { x, y: bottom, w, h, baseline, level };
}

// a tiny deterministic hash for resident wander
const hash = (s) => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };

export class Hub {
  constructor(opts) {
    this.opts = opts; // {ui, onFacility(kind, ownerId), onCrack(), onSing(), sfx(name), toast(text)}
    this.active = false; this.residents = []; this.queue = []; this.pops = []; this.fade = null;
  }
  // Called after game.startAt(hub room). returnCrack: where "Back" goes.
  enter(game, returnCrack) {
    const m = ensure(game);
    this.active = true; game.inCarrier = true; this.game = game; this.rest = null;
    this.returnCrack = returnCrack || this.returnCrack || null;
    this.t = 0;
    const stage = shellStage(rescueCount(game));
    if (m.shellShown == null) m.shellShown = stage;
    this.shell = m.shellShown;
    // arrivals not yet shown pop in one by one
    this.queue = arrived(game).filter((id) => !m.shown.includes(id));
    this.queueT = 50;
    this.buildResidents(game);
    S.preload([0, 1, 2, 3].map((i) => `bg/carrier/shell-${i}${i === 0 && game.rescued?.has('stripe') ? '-asleep' : ''}.webp`));
    S.preload(Object.values(OBJ).map((o) => `carrier/${o.img}.webp`));
    S.preload(['posts', 'back', 'front'].map((l) => `carrier/leaf-hammock-${l}.webp`)); // [request 24]
  }
  leave(game) { this.active = false; game.inCarrier = false; this.opts.ui.extraPrompt = null; this.rest = null; }
  buildResidents(game) {
    const shown = new Set(ensure(game).shown);
    this.residents = [];
    for (const id of Object.keys(CRICKETS)) {
      if (id !== 'pip' && !game.rescued.has(id)) continue;
      if (!shown.has(id) && id !== 'pip') continue;
      const r = hash(id);
      this.residents.push({ id, kind: 'cricket', x: 240 + r * 800, y: FLOOR, dir: r > 0.5 ? 1 : -1, wait: Math.floor(r * 120), speed: 30 + r * 30 });
    }
    for (const id of [...RECRUITS, ...NOT_CRICKETS, 'barty']) {
      if (!shown.has(id) || id === 'barty') continue;
      const s = slot(id, this.shell);
      const off = id === 'beep' ? 0 : (s.x > 640 ? -1 : 1) * (s.w / 2 + 18);
      const x = this.shell >= 1 && OBJ[id].npc != null ? OBJ[id].npc : s.x + off; // [polish-V] its own spot (stage 0: beside its thing)
      this.residents.push({ id, kind: 'npc', x, y: s.baseline, home: x, dir: -1, wait: 0, speed: 0 });
    }
  }
  objectsShown(game) { return ensure(game).shown.filter((id) => OBJ[id]); }

  // ---- one fixed update (before game.update) ----
  update(game, f) {
    if (!this.active) return;
    this.t++;
    const m = ensure(game), p = game.player, ui = this.opts.ui;
    // arrivals
    if (this.queue.length && --this.queueT <= 0) {
      const id = this.queue.shift();
      m.shown.push(id);
      const stage = shellStage(rescueCount(game));
      if (CRICKETS[id] && stage > this.shell) { this.fade = { from: this.shell, to: stage, f: 0 }; this.shell = stage; m.shellShown = stage; this.opts.toast(line('carrier.grew')); }
      if (OBJ[id]) { const s = slot(id, this.shell); this.pops.push({ x: s.x, y: s.y - s.h / 2, f: 0 }); }
      this.opts.sfx('arrive');
      const name = CRICKETS[id]?.name || line(`npcs.${id}.name`);
      this.opts.toast(line(id === 'barty' ? 'carrier.gift' : 'carrier.arrive', { name })); // [fixer] Barty sends a gift
      this.buildResidents(game);
      this.queueT = 80;
      if (!this.queue.length && rescueCount(game) >= 9 && !m.damperOpen) this.singPending = 60;
    }
    if (this.singPending && --this.singPending <= 0) { this.singPending = 0; this.opts.onSing(); }
    if (this.fade) { this.fade.f++; if (this.fade.f > 90) this.fade = null; }
    for (const pp of this.pops) pp.f++;
    this.pops = this.pops.filter((pp) => pp.f < 50);
    // residents wander and bob
    for (const r of this.residents) {
      if (r.kind !== 'cricket' || r.inHammock || r.returning) continue;
      if (r.wait > 0) { r.wait--; continue; }
      r.x += r.dir * r.speed / 60;
      if (r.x < 190 || r.x > 1080) { r.dir *= -1; r.x = Math.max(190, Math.min(1080, r.x)); }
      if (hash(r.id + Math.floor(this.t / 37)) < 0.02) { r.wait = 60 + Math.floor(hash(r.id + this.t) * 120); if (hash(r.id + 'd' + this.t) < 0.5) r.dir *= -1; }
    }
    // [request 24] resting in Katy's hammock: any movement hops out (↓, the press that put you in, doesn't)
    const ham = this.objectsShown(game).includes('katy') ? slot('katy', this.shell) : null;
    if (this.rest && (!ham || this.rest.id !== p.id || f.held?.left || f.held?.right || f.pressed?.jump || f.pressed?.upJump || f.pressed?.up || f.pressed?.kick || f.pressed?.chirp)) { this.rest = null; this.opts.sfx('hop'); }
    this.updateKaty(game, ham);
    // what's in reach: facilities, the crack, someone to talk to
    const feet = p.y + p.h;
    let near = null;
    if (Math.abs(p.cx - CRACK.x) < 40 && Math.abs(feet - CRACK.y) < 30) near = { kind: 'crack', label: 'Leave the Carrier' };
    if (!near) for (const id of this.objectsShown(game)) {
      const o = OBJ[id]; if (!o.facility) continue;
      const s = slot(id, this.shell);
      if (Math.abs(p.cx - s.x) < s.w / 2 + 14 && Math.abs(feet - s.baseline) < 34) { near = { kind: 'facility', facility: o.facility, owner: id, label: line(FACILITY_NAME[o.facility]) }; break; }
    }
    // [request 24] the hammock's own press zone, after the crack and the facilities (it never reaches the crack's)
    if (!near && ham && !this.rest && Math.abs(p.cx - (ham.x + HAMMOCK.zoneDx)) < HAMMOCK.zone && Math.abs(feet - FLOOR) < 30) near = { kind: 'rest', label: 'Rest' };
    this.talk = null;
    for (const r of this.residents) {
      if (r.id === p.id) continue;
      if (Math.abs(p.cx - this.spotOf(r).x) < 60 && Math.abs(feet - r.y) < 34) { this.talk = r; break; }
    }
    ui.extraPrompt = near && p.grounded ? ['enter', near.label] : null; // [issue #27] Enter: ↓
    this.near = near;
    if (near && p.grounded && f.pressed.enter) this.use(near);
  }
  use(near) {
    if (!near) return;
    if (near.kind === 'crack') this.opts.onCrack();
    else if (near.kind === 'rest') this.startRest();
    else this.opts.onFacility(near.facility, near.owner);
  }
  // [request 24] hop into Katy's hammock (Katy, if she's lying in it, hops out to make room)
  startRest() {
    const g = this.game; if (!g) return;
    this.rest = { id: g.player.id, f: this.t };
    const k = this.residents.find((r) => r.id === 'katy' && r.kind === 'cricket');
    if (k && k.inHammock) { k.inHammock = false; k.x = slot('katy', this.shell).x - 100; k.dir = -1; k.wait = 150; k.hopT = this.t; }
    this.opts.sfx('hop');
    this.opts.ui.extraPrompt = null; this.near = null;
  }
  // Katy lies in her hammock while she's home (and isn't the one you're playing, and you aren't in it): after
  // making room she wanders a little, then climbs back in once you're up and away
  updateKaty(game, ham) {
    const k = this.residents.find((r) => r.id === 'katy' && r.kind === 'cricket');
    if (!k) return;
    const free = ham && !this.rest && game.player.id !== 'katy';
    if (!free) { k.returning = false; if (k.inHammock) { k.inHammock = false; k.x = (ham ? ham.x : k.x) - 100; k.wait = 90; } return; }
    if (k.inHammock) return;
    if (k.backT == null) k.backT = 0;
    k.backT = Math.abs(game.player.cx - ham.x) > 110 ? k.backT + 1 : 0;
    if (k.home == null) { k.inHammock = true; k.home = true; return; } // the Carrier opens with her in it
    if (k.backT > 120 && !k.returning) k.returning = true;
    if (k.returning) { // she walks back to it, then climbs in
      const dx = ham.x - k.x; k.wait = 0; k.dir = Math.sign(dx) || k.dir;
      if (Math.abs(dx) <= 2) { k.inHammock = true; k.returning = false; k.backT = 0; k.hopT = this.t; }
      else k.x += Math.sign(dx) * Math.min(Math.abs(dx), (k.speed || 40) / 60);
    }
  }
  tapPrompt() { if (this.near) this.use(this.near); }
  // where a resident is (Katy in her hammock: lying in it)
  spotOf(r) {
    if (!r.inHammock || !this.game) return { x: r.x, y: r.y };
    const s = slot('katy', this.shell), k = s.h / 311;
    return { x: s.x - s.w / 2 + HAMMOCK.lieX * k, y: s.y - s.h + HAMMOCK.lieY * k };
  }
  // [request 24] Katy's hammock in three layers, drawn at the object's origin (its bottom centre): the posts, then the
  // sling's back, whoever lies in it (you, resting, or Katy), and the sling's front lip over them. The sling sways
  // (a shear about the tie line), more with someone in it. Returns false while its layers load (the whole art then).
  drawHammock(c, renderer, game, s) {
    const L = ['posts', 'back', 'front'].map((l) => S.get(`carrier/leaf-hammock-${l}.webp`));
    if (L.some((im) => !im)) return false;
    const k = s.h / 311, x0 = -s.w / 2, y0 = -s.h, tie = y0 + HAMMOCK.tieY * k;
    const who = this.rest ? game.player.id : this.residents.find((r) => r.id === 'katy' && r.inHammock) ? 'katy' : null;
    const sh = (who ? 0.05 : 0.018) * Math.sin(this.t / (who ? 34 : 50));
    c.drawImage(L[0], x0, y0, s.w, s.h);
    c.save(); c.translate(0, tie); c.transform(1, 0, sh, 1, 0, 0); c.translate(0, -tie);
    c.drawImage(L[1], x0, y0, s.w, s.h);
    if (who) {
      const lx = x0 + HAMMOCK.lieX * k, ly = y0 + HAMMOCK.lieY * k, f = this.rest ? (game.player.facing || 1) : -1;
      renderer.drawCricketAt?.(c, who, lx, ly + 2, f, { pose: 'idle', t: 0, vx: 0, scale: 0.92, rot: f * 0.06 });
    }
    c.drawImage(L[2], x0, y0, s.w, s.h);
    c.restore();
    if (who) { // a soft "z" or two drifting up
      c.save(); c.font = '700 15px Nunito, "Trebuchet MS", sans-serif'; c.textAlign = 'center';
      for (let i = 0; i < 2; i++) {
        const ph = ((this.t + i * 45) % 90) / 90, zx = x0 + HAMMOCK.lieX * k + 18 + ph * 14, zy = y0 + HAMMOCK.lieY * k - 26 - ph * 30;
        c.globalAlpha = Math.sin(ph * Math.PI) * 0.8; c.fillStyle = '#F4EBDD'; c.strokeStyle = 'rgba(62,42,32,.6)'; c.lineWidth = 2;
        c.strokeText('z', zx, zy); c.fillText('z', zx, zy);
      }
      c.restore();
    }
    return true;
  }
  bubbleText(game, r) {
    const stage = this.shell;
    if (r.kind === 'cricket') { const l = line(`crickets.${r.id}.carrier`); return Array.isArray(l) ? l[Math.min(stage, l.length - 1)] : l; }
    return line(`npcs.${r.id}.carrier`);
  }

  // ---- drawing (instead of renderer.draw while in the Carrier) ----
  draw(renderer, game) {
    const c = renderer.ctx, cam = game.camera;
    renderer.t++;
    c.setTransform(renderer.scale, 0, 0, renderer.scale, 0, 0);
    c.fillStyle = '#2A201A'; c.fillRect(0, 0, 1280, 720);
    c.save();
    c.scale(cam.zoom, cam.zoom);
    c.translate(-Math.round(cam.x), -Math.round(cam.y));
    // [request 24] stage 0's painting shows Duchess's tank (as far-a): awake until Stripe is home, asleep after
    const shellImg = (n) => S.get(`bg/carrier/shell-${n}${n === 0 && game.rescued?.has('stripe') ? '-asleep' : ''}.webp`);
    const base = this.fade ? shellImg(this.fade.from) : shellImg(this.shell);
    if (base) c.drawImage(base, 0, 0, 1280, 720);
    else { c.fillStyle = '#7C88A8'; c.fillRect(0, 0, 1280, 720); }
    if (this.fade) { const im = shellImg(this.fade.to); if (im) { c.globalAlpha = Math.min(1, this.fade.f / 90); c.drawImage(im, 0, 0, 1280, 720); c.globalAlpha = 1; } }
    // steps up to the shelf (stage 1: little matchstick planks; stage 2+ climbs the painted ladder)
    if (this.shell === 1) {
      c.fillStyle = '#B98A55'; c.strokeStyle = '#5A3E26'; c.lineWidth = 2;
      for (const [x, y] of [[400, 520], [280, 440]]) { c.beginPath(); c.roundRect ? c.roundRect(x, y, 80, 10, 4) : c.rect(x, y, 80, 10); c.fill(); c.stroke(); }
    }
    // the crack in the corner
    // a split in the plastic: a dark jagged slit with a warm glint (the wall cavity beyond)
    c.fillStyle = 'rgba(30,22,18,.9)'; c.strokeStyle = 'rgba(242,196,109,.75)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(CRACK.x - 9, CRACK.y + 6); c.lineTo(CRACK.x - 5, CRACK.y - 18); c.lineTo(CRACK.x - 9, CRACK.y - 30); c.lineTo(CRACK.x - 2, CRACK.y - 46); c.lineTo(CRACK.x + 3, CRACK.y - 30); c.lineTo(CRACK.x + 1, CRACK.y - 16); c.lineTo(CRACK.x + 7, CRACK.y + 6); c.closePath(); c.fill(); c.stroke();
    // arrival objects, back to front
    const order = { hang: 0, wall: 1, shelf: 2, back: 2, flat: 3, floor: 4, hammock: 5 }; // [request 24] the hammock stands nearest, in front of the floor row
    const lv = (x) => (x.o.hammock ? 'hammock' : x.s.level === 'back' ? 'back' : x.o.place);
    const objs = this.objectsShown(game).map((id) => ({ id, s: slot(id, this.shell), o: OBJ[id] })).sort((a, b) => (order[lv(a)] - order[lv(b)]) || a.s.x - b.s.x);
    const drawObj = ({ s, o }) => {
      const img = S.get(`carrier/${o.img}.webp`);
      if (!img) return;
      const pop = this.pops.find((pp) => Math.abs(pp.x - s.x) < 1);
      const k = pop ? Math.min(1, pop.f / 14) * (1 + Math.sin(Math.min(1, pop.f / 14) * Math.PI) * 0.18) : 1;
      c.save(); c.translate(s.x, s.y); c.scale(k, k);
      if (!o.hammock || !this.drawHammock(c, renderer, game, s)) c.drawImage(img, -s.w / 2, -s.h, s.w, s.h);
      c.restore();
    };
    for (const ob of objs) if (!ob.o.hammock) drawObj(ob); // the hammock comes after the residents (it stands nearest)
    for (const ob of objs) if (ob.o.hammock) drawObj(ob); // [request 24] in front of the floor row, behind the residents (Shelly at her post, Peeper stay in view)
    // residents
    for (const r of this.residents) {
      if (r.id === game.player.id && r.kind === 'cricket') continue;
      if (r.inHammock) continue; // [request 24] drawn lying in it (drawHammock)
      const bob = Math.abs(Math.sin((this.t + hash(r.id) * 100) / 9)) * 3;
      if (r.kind === 'cricket') {
        const moving = r.wait <= 0;
        renderer.drawCricketAt?.(c, r.id, r.x, r.y - (moving ? bob : 0), r.dir, { pose: moving ? 'run' : 'idle', t: renderer.t + hash(r.id) * 50, vx: moving ? r.speed * r.dir : 0, scale: 0.9 });
      } else {
        const talking = this.talk === r && Math.floor(this.t / 8) % 2;
        const img = S.get(`sprites/npcs/${r.id}${talking ? '-talk' : ''}.webp`) || S.get(`sprites/npcs/${r.id}.webp`);
        if (img) { const h = r.id === 'velvet' ? 60 : 46, w = h * img.width / img.height; c.save(); c.translate(r.x, r.y - bob * 0.6); c.scale(r.x > game.player.cx ? -1 : 1, 1); c.drawImage(img, -w / 2, -h + 4, w, h); c.restore(); }
      }
    }
    if (!this.rest) renderer.drawPlayer?.(c, game); // [request 24] resting: drawn lying in the hammock
    // sparkles where arrivals pop in
    for (const pp of this.pops) {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2, d = 10 + pp.f * 2.2;
        c.fillStyle = ['#F2C46D', '#C8564B', '#8FB35A', '#7C98C4'][i % 4]; c.globalAlpha = Math.max(0, 1 - pp.f / 50);
        c.beginPath(); c.arc(pp.x + Math.cos(a) * d, pp.y + Math.sin(a) * d, 4, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    }
    // a speech bubble over whoever is close
    if (this.talk) { const sp = this.spotOf(this.talk); this.drawBubble(c, sp.x, sp.y - (this.talk.kind === 'npc' ? 64 : 48), this.bubbleText(game, this.talk), cam); } // [polish-V] cam: clear of the buttons/HUD
    c.restore();
    renderer.drawTransition?.(c, game);
  }
  // o (issue 42, the sound holes' bubble; the Carrier passes none): {view: clamp to the camera's view, and keep off the
  // HUD and thumb buttons on any screen; k: size; wrap: the text width; portrait: an image beside the text; alpha}.
  // text: a string, or paragraphs (an array). The tail points at (x, y + 10); in view mode, a bubble with no room
  // above flips below with its tail up.
  drawBubble(c, x, y, text, cam = null, o = {}) {
    if (!text) return;
    const k = o.k || 1, wrapW = (o.wrap || 240) * k, lh = 21 * k, gapH = 6 * k;
    c.font = `700 ${17 * k}px Nunito, "Trebuchet MS", sans-serif`;
    const lines = [];
    (Array.isArray(text) ? text : [text]).forEach((para, pi) => {
      if (pi) lines.push(null); // a paragraph gap
      const words = String(para).split(' '); let cur = '';
      for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > wrapW && cur) { lines.push(cur); cur = w; } else cur = t; }
      if (cur) lines.push(cur);
    });
    const port = o.portrait || null, ps = port ? 56 * k : 0, pg = port ? 10 * k : 0;
    const textH = lines.reduce((h, l) => h + (l === null ? gapH : lh), 0);
    const W = Math.max(...lines.filter((l) => l !== null).map((l) => c.measureText(l).width)) + 24 * k + ps + pg, H = Math.max(textH, ps) + 14 * k;
    let bx, by, below = false;
    const view = o.view && cam, m = 8 * k;
    const vx0 = view ? cam.x + m : 150, vx1 = view ? cam.x + cam.vw - m : 1130, vy0 = view ? cam.y + m : -Infinity, vy1 = view ? cam.y + cam.vh - m : Infinity;
    bx = Math.max(vx0, Math.min(vx1 - W, x - W / 2)); by = y - H;
    if (view && by < vy0) { below = true; by = y + (o.under ?? 34 * k); } // no room above: under the hole, tail up
    // [polish-V] on a touch screen (in view mode, any screen), never under a thumb button (slide left of them) or
    // the HUD (slide below it)
    // o.avoid: more rects (the tip card and toasts, kind 'tip'): a bubble over one flips under the hole
    for (const r of [...(o.avoid || []), ...(cam && (cam.touchBias || view) ? cam.avoid || [] : [])]) {
      const a = { x0: (bx - cam.x) / cam.vw, x1: (bx + W - cam.x) / cam.vw, y0: (by - (below ? 10 : 0) - cam.y) / cam.vh, y1: (by + H + (below ? 0 : 10) - cam.y) / cam.vh };
      if (a.x1 <= r.x0 || a.x0 >= r.x1 || a.y1 <= r.y0 || a.y0 >= r.y1) continue;
      if (r.kind === 'tip' && !below) { below = true; by = y + (o.under ?? 34 * k); }
      else if (r.kind === 'btn') bx = cam.x + (r.x0 - 0.01) * cam.vw - W; else by = cam.y + (r.y1 + 0.01) * cam.vh + (below ? 10 : 0);
    }
    if (view && below && by + H > vy1) { below = false; by = y - H; } // no room under it either: above (over a toast) rather than over the cricket
    if (view) { bx = Math.max(vx0, Math.min(vx1 - W, bx)); by = Math.max(vy0, Math.min(vy1 - H, by)); }
    x = Math.max(bx + 14 * k, Math.min(bx + W - 14 * k, x));
    const a0 = c.globalAlpha; if (o.alpha != null) c.globalAlpha = a0 * o.alpha;
    c.fillStyle = 'rgba(244,235,221,.96)'; c.strokeStyle = '#5A4632'; c.lineWidth = 2 * Math.min(k, 1.5);
    c.beginPath(); c.roundRect ? c.roundRect(bx, by, W, H, 12 * k) : c.rect(bx, by, W, H); c.fill(); c.stroke();
    const tl = 7 * k, tt = 10 * k;
    if (below) { c.beginPath(); c.moveTo(x - tl, by + 1); c.lineTo(x, by - tt); c.lineTo(x + tl, by + 1); c.fill(); }
    else { c.beginPath(); c.moveTo(x - tl, by + H - 1); c.lineTo(x, by + H + tt); c.lineTo(x + tl, by + H - 1); c.fill(); }
    if (port) {
      const pw = ps, ph = ps * port.height / port.width;
      c.save(); c.beginPath(); c.roundRect ? c.roundRect(bx + 10 * k, by + 7 * k, pw, ps, 10 * k) : c.rect(bx + 10 * k, by + 7 * k, pw, ps); c.clip();
      c.fillStyle = 'rgba(201,164,106,.35)'; c.fill();
      c.drawImage(port, bx + 10 * k, by + 7 * k + (ps - ph) / 2, pw, ph); c.restore();
    }
    c.fillStyle = '#3E2A20'; c.textAlign = 'left'; c.textBaseline = 'top';
    let ty = by + 8 * k;
    for (const l of lines) { if (l === null) { ty += gapH; continue; } c.fillText(l, bx + 12 * k + ps + pg, ty); ty += lh; }
    c.globalAlpha = a0;
  }
  // for __game.buttons(): canvas-drawn pressables (the facility prompt) in CSS pixels
  buttons() { return this.near ? [{ label: this.near.label, kind: this.near.kind }] : []; }
}
export { OBJ as CARRIER_OBJECTS, slot as carrierSlot };
