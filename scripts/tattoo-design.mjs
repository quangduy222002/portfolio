// Turns a tattoo design (clean black line art on white) into the data the /tattoo/ forearm scene inks by scroll.
//   node scripts/tattoo-design.mjs
// Input:  apps/web/src/assets/tattoo-design/source.png (the line sheet of the tattoo in post DdVble1MaJ3)
// Output: apps/web/src/assets/tattoo-design/{design.png, tip.json}
//   design.png  G = ink coverage, R = coverage × drawing time (0 → 1): the shader reads time = R / G.
//   tip.json    where the needle is at each of TIP_STEPS moments, in 0–1 image coordinates.
// The art is kept exactly as drawn (every line, dot and solid area, anti-aliased edges included). Only the order is
// computed: each connected piece of ink grows outward from its starting point along the ink, the way a needle traces
// it, and the pieces follow one another in pen order (always the nearest one next).
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const DIR = 'apps/web/src/assets/tattoo-design';
const TIP_STEPS = 600;
const PEN_UP = 60; // pixels' worth of time between pieces, while the needle moves

const trimmed = await sharp(`${DIR}/source.png`)
  .flatten({ background: '#fff' })
  .trim({ threshold: 40 })
  .extend({ top: 8, bottom: 8, left: 8, right: 8, background: '#fff' })
  .toBuffer();
const { data: grey, info } = await sharp(trimmed)
  .greyscale()
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const n = w * h;

const cover = new Float32Array(n);
for (let i = 0; i < n; i++) cover[i] = Math.min(1, Math.max(0, (235 - grey[i]) / 200));
const ink = (i) => cover[i] > 0.5;

const N8 = [
  [1, 0, 1],
  [-1, 0, 1],
  [0, 1, 1],
  [0, -1, 1],
  [1, 1, Math.SQRT2],
  [-1, -1, Math.SQRT2],
  [1, -1, Math.SQRT2],
  [-1, 1, Math.SQRT2],
];
function* around(i) {
  const [x, y] = [i % w, (i / w) | 0];
  for (const [dx, dy, c] of N8) {
    const [nx, ny] = [x + dx, y + dy];
    if (nx >= 0 && ny >= 0 && nx < w && ny < h) yield [ny * w + nx, c];
  }
}
const xy = (i) => [i % w, (i / w) | 0];

// Connected pieces of ink (a line, a dot, a solid shape…).
const comp = new Int32Array(n).fill(-1);
const pieces = [];
for (let i = 0; i < n; i++) {
  if (!ink(i) || comp[i] >= 0) continue;
  const px = [i];
  comp[i] = pieces.length;
  for (let k = 0; k < px.length; k++)
    for (const [j] of around(px[k]))
      if (ink(j) && comp[j] < 0) {
        comp[j] = pieces.length;
        px.push(j);
      }
  pieces.push(px);
}

// Distance along the ink from where the needle enters each piece (Dijkstra). 64-bit: a float32 rounded down would
// fail the stale-entry check below.
const dist = new Float64Array(n).fill(Infinity);
function fill(p, start) {
  const queue = heap();
  dist[start] = 0;
  queue.push(0, start);
  let far = start;
  while (queue.size()) {
    const [d, i] = queue.pop();
    if (d > dist[i]) continue;
    if (d > dist[far]) far = i;
    for (const [j, c] of around(i)) {
      if (comp[j] !== p || d + c >= dist[j]) continue;
      dist[j] = d + c;
      queue.push(d + c, j);
    }
  }
  return far; // where the needle leaves the piece
}

// Pen order: start at the top-left-most piece, then always the piece with a pixel closest to where the pen left off.
const order = [];
const left = new Set(pieces.keys());
let pen = null;
while (left.size) {
  let [best, bestPx, bestD] = [-1, -1, Infinity];
  for (const p of left)
    for (const i of pieces[p]) {
      const [x, y] = xy(i);
      const d = pen ? Math.hypot(x - pen[0], y - pen[1]) : x + y * 0.5;
      if (d < bestD) [best, bestPx, bestD] = [p, i, d];
    }
  left.delete(best);
  order.push([best, bestPx]);
  pen = xy(fill(best, bestPx));
}

// Drawing time: every scroll step lays down the same amount of ink. Pixels are ranked piece by piece (pen order) and,
// inside a piece, by distance along the ink; a short pen-up between pieces.
const ranked = [];
for (const [p] of order) {
  const px = pieces[p].slice().sort((a, b) => dist[a] - dist[b]);
  for (let k = 0; k < PEN_UP; k++) ranked.push(-1); // pen up: time passes, nothing is drawn
  ranked.push(...px);
}
const time = new Float32Array(n).fill(-1);
ranked.forEach((i, r) => {
  if (i >= 0) time[i] = r / ranked.length;
});
// Needle: for each moment, the pixel inked then that is nearest to where the needle just was.
const tip = [];
let at = xy(order[0][1]);
for (let s = 0; s < TIP_STEPS; s++) {
  const from = Math.floor((s / TIP_STEPS) * ranked.length);
  const to = Math.floor(((s + 1) / TIP_STEPS) * ranked.length);
  let [near, nd] = [at, Infinity];
  for (let r = from; r < to; r++) {
    if (ranked[r] < 0) continue;
    const [x, y] = xy(ranked[r]);
    const d = Math.hypot(x - at[0], y - at[1]);
    if (d < nd) [near, nd] = [[x, y], d];
  }
  at = near;
  tip.push([+(at[0] / w).toFixed(4), +(at[1] / h).toFixed(4)]);
}

// Anti-aliased edge pixels (some coverage, below the ink threshold) take the time of their inked neighbour.
let front = [];
for (let i = 0; i < n; i++) if (time[i] >= 0) front.push(i);
for (let pass = 0; pass < 3; pass++) {
  const next = [];
  for (const i of front)
    for (const [j] of around(i))
      if (time[j] < 0 && cover[j] > 0.02) {
        time[j] = time[i];
        next.push(j);
      }
  front = next;
}

const tex = Buffer.alloc(n * 4);
for (let i = 0; i < n; i++) {
  const c = time[i] >= 0 ? cover[i] : 0;
  tex[i * 4] = Math.round(c * time[i] * 255);
  tex[i * 4 + 1] = Math.round(c * 255);
  tex[i * 4 + 3] = 255;
}

await mkdir(DIR, { recursive: true });
await sharp(tex, { raw: { width: w, height: h, channels: 4 } })
  .png()
  .toFile(`${DIR}/design.png`);
await writeFile(`${DIR}/tip.json`, JSON.stringify({ aspect: +(w / h).toFixed(4), tip }) + '\n');
console.log(`${pieces.length} pieces of ink, ${w}×${h} → ${DIR}`);

/** Minimal binary min-heap of [priority, value] for Dijkstra. */
function heap() {
  const a = [];
  return {
    size: () => a.length,
    push(p, v) {
      a.push([p, v]);
      for (let i = a.length - 1; i > 0;) {
        const up = (i - 1) >> 1;
        if (a[up][0] <= a[i][0]) break;
        [a[up], a[i]] = [a[i], a[up]];
        i = up;
      }
    },
    pop() {
      const top = a[0];
      const last = a.pop();
      if (a.length) {
        a[0] = last;
        for (let i = 0; ;) {
          const [l, r] = [2 * i + 1, 2 * i + 2];
          let m = i;
          if (l < a.length && a[l][0] < a[m][0]) m = l;
          if (r < a.length && a[r][0] < a[m][0]) m = r;
          if (m === i) break;
          [a[m], a[i]] = [a[i], a[m]];
          i = m;
        }
      }
      return top;
    },
  };
}
