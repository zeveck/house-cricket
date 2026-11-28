// [request 29, issue #62] Hiding-spot pictures at house scale (1 tile = 2.5 cm, a cricket's height):
// design/changes/req29-hides-springs.md section 2. Read by render.js (drawHideSpot, the roof over the hidden
// cricket), room-art.js (the preload, which asset-weight counts) and the tools (decor-check, hide-shots). No sim reads it.
//
// Per picture (art/props/<name>.png, measured into art/hide-mouths.json, fractions of the picture):
//   h            drawn height (tiles; a spot's `artH` overrides it)
//   aspect       width / height
//   mouth        the opening's left and right; its middle is drawn over the hitbox's middle (`anchor` overrides:
//                the kept pictures stay centred as before)
//   mouthTop / mouthBottom  the opening's top and bottom; the picture is drawn again over the hidden cricket, minus
//                its dark opening, so the cricket shows only in the opening (render.js drawHideFront)
//   sink         px the picture's foot sits below the floor's top (default 3)
//   top          its silhouette's height in each tenth of its width, left to right (fractions of h; decor-check)
// Per kind (data names only the kind: `art: 'sock-cuff'`):
//   variants     the pictures a room's spots of that kind take in turn, left to right (a name that is a picture but
//                not a kind, 'paper-crumple-b', is drawn as itself)
//   family       scenery of that family keeps 8 tiles from a spot of the kind (decor-check)
export const HIDE_ART = {
  'sock-cuff': { h: 1.6, aspect: 2.657, mouth: [0.076, 0.459], mouthTop: 0.398, mouthBottom: 0.891, family: 'sock-long', variants: ['sock-cuff', 'sock-cuff-b'], top: [0.82, 0.96, 0.96, 0.98, 1, 0.96, 0.8, 0.8, 0.66, 0.58] }, // an ankle sock dropped in a heap: its open cuff
  'sock-cuff-b': { h: 1.6, aspect: 2.61, mouth: [0.531, 0.914], mouthTop: 0.43, mouthBottom: 0.917, top: [0.57, 0.82, 0.98, 1, 0.99, 0.91, 0.93, 0.89, 0.81, 0.67] },
  'pen-cup': { h: 2.4, aspect: 1.669, mouth: [0.189, 0.58], mouthTop: 0.101, mouthBottom: 0.968, top: [0.31, 0.73, 0.92, 0.96, 0.98, 0.99, 0.99, 1, 0.99, 0.91] }, // a tin pen pot tipped on its side
  'jar-lid': { h: 1.25, aspect: 2.674, mouth: [0.083, 0.924], mouthTop: 0.339, mouthBottom: 0.972, variants: ['jar-lid', 'jar-lid-b'], top: [0.83, 1, 0.99, 0.97, 0.93, 0.88, 0.81, 0.73, 0.63, 0.51] }, // a jar lid, upside down, propped on a dried pea or a button
  'jar-lid-b': { h: 1.25, aspect: 2.598, mouth: [0.06, 0.914], mouthTop: 0.334, mouthBottom: 0.968, top: [0.93, 1, 0.99, 0.96, 0.92, 0.87, 0.81, 0.73, 0.63, 0.51] },
  'paint-lid': { h: 1.25, aspect: 2.642, mouth: [0.091, 0.928], mouthTop: 0.342, mouthBottom: 0.975, top: [0.8, 1, 1, 0.97, 0.93, 0.88, 0.82, 0.74, 0.64, 0.52] }, // a small paint tin's lid, propped on a chip of wood
  'paper-crumple': { h: 1.75, aspect: 2.159, mouth: [0.293, 0.715], mouthTop: 0.576, mouthBottom: 0.961, top: [0.46, 0.66, 0.77, 0.95, 1, 0.99, 0.87, 0.74, 0.64, 0.42] }, // a crumpled paper napkin (-b: a child's crumpled drawing)
  'paper-crumple-b': { h: 1.75, aspect: 2.123, mouth: [0.29, 0.719], mouthTop: 0.565, mouthBottom: 0.957, top: [0.35, 0.65, 0.77, 0.93, 1, 0.98, 0.88, 0.77, 0.58, 0.37] },
  'bread-crust': { h: 1.35, aspect: 2.843, mouth: [0.185, 0.807], mouthTop: 0.348, mouthBottom: 0.888, top: [0.52, 0.74, 0.88, 0.97, 1, 1, 0.97, 0.89, 0.75, 0.52] }, // a curled toast crust, arching
  'pasta-shell': { h: 1.6, aspect: 1.528, mouth: [0.164, 0.84], mouthTop: 0.504, mouthBottom: 0.916, top: [0.55, 0.69, 0.82, 0.94, 0.99, 1, 0.95, 0.87, 0.75, 0.63] }, // a jumbo pasta shell, open side to us
  'coal-lumps': { h: 1.6, aspect: 2.131, mouth: [0.27, 0.76], mouthTop: 0.57, mouthBottom: 0.97, top: [0.56, 0.76, 0.86, 1, 0.99, 0.96, 0.93, 0.81, 0.75, 0.45] }, // three lumps of coal fallen together
  'strap-loop': { h: 1.5, aspect: 2.541, mouth: [0.599, 0.964], mouthTop: 0.298, mouthBottom: 0.877, top: [0.52, 0.56, 0.64, 0.71, 0.89, 0.98, 1, 0.99, 0.94, 0.78] }, // a trunk strap's end lying in a loop
  'sheet-fold': { h: 1.6, aspect: 2.58, mouth: [0.259, 0.699], mouthTop: 0.555, mouthBottom: 0.942, top: [0.38, 0.56, 0.77, 0.92, 0.99, 0.99, 0.91, 0.78, 0.58, 0.33] }, // a fold in a fallen dust sheet's hem
  'coin-tent': { h: 1.75, aspect: 1.547, mouth: [0.188, 0.775], mouthTop: 0.05, mouthBottom: 0.953, top: [0.57, 0.77, 0.91, 0.99, 1, 0.99, 0.95, 0.84, 0.67, 0.42] }, // two old coins leaning together
  'rug-ruck': { h: 1.25, aspect: 3.821, mouth: [0.374, 0.65], mouthTop: 0.53, mouthBottom: 0.941, top: [0.56, 0.56, 0.61, 0.83, 1, 1, 0.84, 0.61, 0.57, 0.57] }, // a ruck in the Rug's rug
  // kept (request 24 and the tank): drawn as before, centred, at the spot's artH
  'rug-corner': { h: 1.05, aspect: 2.508, mouth: [0.5, 0.8], mouthTop: 0.12, mouthBottom: 0.9, anchor: 0.5, sink: 4, top: [0.76, 0.8, 0.85, 0.9, 0.95, 0.98, 0.99, 0.94, 0.78, 0.54] },
  'rug-fringe': { h: 0.9, aspect: 2.807, mouth: [0.1, 0.9], mouthTop: 0.35, mouthBottom: 1, anchor: 0.5, sink: 4, top: [0.93, 0.96, 0.99, 0.98, 0.94, 0.95, 0.98, 0.97, 0.91, 0.93] }, // no opening: the tassels cover you
  'hide-log': { h: 0.85, aspect: 1.969, mouth: [0.62, 0.94], mouthTop: 0.28, mouthBottom: 0.97, sink: 4, top: [0.75, 0.89, 0.96, 0.98, 0.99, 0.99, 0.98, 0.98, 0.94, 0.8] }, // Duchess's tanks only; its mouth over the spot, so the hidden cricket (and its peek in the escape) shows in it
};

// Kinds drawn in code, with no picture file: every caller that turns a hide's art into a file skips these.
// 'crack': a split in the floor (render.js drawCrack), the default for a hide with no art.
export const CODE_HIDES = new Set(['crack']);

// a hiding spot's kind: its art ('none' and no art are the crack); a Mote-only spot has none
export const hideArtOf = (e, small = e?.type === 'hideSmall' || !!e?.small) => {
  if (small) return e?.art && e.art !== 'none' ? e.art : null;
  return !e?.art || e.art === 'none' ? 'crack' : e.art;
};
const isHide = (e) => e.type === 'hide' || e.type === 'hideSmall';
// the picture a spot draws: its kind's variants in turn along the room (left to right, then top to bottom)
export function hidePicOf(e, entities = []) {
  const kind = hideArtOf(e);
  if (!kind || CODE_HIDES.has(kind)) return kind;
  const vs = HIDE_ART[kind]?.variants;
  if (!vs || vs.length < 2) return kind;
  const same = entities.filter((q) => isHide(q) && hideArtOf(q) === kind).sort((a, b) => a.x - b.x || a.y - b.y);
  const i = Math.max(0, same.findIndex((q) => q === e || (q.x === e.x && q.y === e.y)));
  return vs[i % vs.length];
}
// where a spot's picture is drawn (tiles): its box and its opening, for a spot entity (e.x, e.y, e.w) drawing pic
export function hideBox(e, pic) {
  const a = HIDE_ART[pic];
  if (!a) return null;
  const h = e.artH || a.h, w = h * a.aspect, f = (x) => (e.flip ? 1 - x : x);
  const m0 = Math.min(f(a.mouth[0]), f(a.mouth[1])), m1 = Math.max(f(a.mouth[0]), f(a.mouth[1]));
  const anchor = a.anchor ?? (m0 + m1) / 2, cx = e.x + (e.w || 1) / 2, x0 = cx - anchor * w, foot = e.y + 1;
  const prof = a.top ? (e.flip ? [...a.top].reverse() : a.top) : null;
  // its silhouette as boxes, one per tenth of its width (tiles), for what must stay clear of it
  const parts = prof ? prof.map((t, k) => [x0 + (k * w) / 10, foot - t * h, x0 + ((k + 1) * w) / 10, foot]) : [[x0, foot - h, x0 + w, foot]];
  return { h, w, x0, x1: x0 + w, top: foot - h, foot, mouth: [x0 + m0 * w, x0 + m1 * w], mouthTop: foot - h + a.mouthTop * h, parts };
}
