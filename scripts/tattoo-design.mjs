// Turns a photo of one of Mikey's real tattoos into the data the /tattoo/ forearm scene inks by scroll.
//   node scripts/tattoo-design.mjs
// Output: apps/web/src/assets/tattoo-design/{design.png, tip.json}
//   design.png  G = ink coverage, R = coverage × drawing time (0 → 1): the shader reads time = R / G.
//   tip.json    where the needle is at each of TIP_STEPS moments, in 0–1 image coordinates.
// Drawing time is the distance travelled *along the ink* from where each stroke starts, so lines grow from their
// starting point the way a needle would draw them; separate strokes are drawn left to right, top to bottom.
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const SRC = 'apps/web/src/assets/tattoo/DdskOZ4M5vK.jpg'; // cat with sunglasses and a glass of wine
const CROP = { left: 350, top: 450, width: 510, height: 430 };
const OUT = 'apps/web/src/assets/tattoo-design';
const SCALE = 2; // texture resolution over the crop
const TIP_STEPS = 400;

const { data, info } = await sharp(SRC).extract(CROP).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const n = w * h;

// Coverage from brightness: skin is ~180, ink ~40; a soft ramp keeps antialiased edges.
const cover = new Float32Array(n);
for (let i = 0; i < n; i++) cover[i] = Math.min(1, Math.max(0, (150 - data[i]) / 80));
const ink = (i) => cover[i] > 0.4;

const neighbours = (i) => {
  const x = i % w;
  const out = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
  ]) {
    const nx = x + dx;
    const ny = ((i / w) | 0) + dy;
    if (nx >= 0 && ny >= 0 && nx < w && ny < h) out.push([ny * w + nx, Math.hypot(dx, dy)]);
  }
  return out;
};

// Connected strokes, dropping specks (skin pores, hair).
const comp = new Int32Array(n).fill(-1);
const strokes = [];
for (let i = 0; i < n; i++) {
  if (!ink(i) || comp[i] >= 0) continue;
  const id = strokes.length;
  const px = [i];
  comp[i] = id;
  for (let k = 0; k < px.length; k++)
    for (const [j] of neighbours(px[k]))
      if (ink(j) && comp[j] < 0) {
        comp[j] = id;
        px.push(j);
      }
  strokes.push(px);
}
const kept = strokes.filter((s) => s.length >= 25);
// Draw order: by the stroke's top-left-most pixel, left to right in columns of ~1/6 of the width.
const start = (s) => s.reduce((a, b) => ((a % w) + (a / w) * 0.3 < (b % w) + (b / w) * 0.3 ? a : b));
kept.sort((a, b) => {
  const [sa, sb] = [start(a), start(b)];
  const col = (i) => Math.floor(((i % w) / w) * 6);
  return col(sa) - col(sb) || ((sa / w) | 0) - ((sb / w) | 0);
});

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

// Distance along the ink from each stroke's start (Dijkstra, 8-neighbour steps).
const dist = new Float64Array(n).fill(Infinity); // 64-bit: a rounded-down float32 would fail the stale-entry check
let offset = 0;
const time = new Float32Array(n).fill(-1);
for (const s of kept) {
  const id = comp[s[0]];
  const s0 = start(s);
  dist[s0] = 0;
  const queue = heap();
  queue.push(0, s0);
  let maxD = 0;
  while (queue.size()) {
    const [d, i] = queue.pop();
    if (d > dist[i]) continue;
    maxD = Math.max(maxD, d);
    for (const [j, c] of neighbours(i)) {
      if (comp[j] !== id || d + c >= dist[j]) continue;
      dist[j] = d + c;
      queue.push(d + c, j);
    }
  }
  for (const i of s) time[i] = offset + dist[i];
  offset += maxD + 20; // a short pen-up between strokes
}
for (let i = 0; i < n; i++) if (time[i] >= 0) time[i] /= offset;

// Edge pixels (soft coverage, not part of a stroke) take the time of the nearest stroke pixel.
let frontier = [];
for (let i = 0; i < n; i++) if (time[i] >= 0) frontier.push(i);
for (let pass = 0; pass < 3; pass++) {
  const next = [];
  for (const i of frontier)
    for (const [j] of neighbours(i))
      if (time[j] < 0 && cover[j] > 0.05) {
        time[j] = time[i];
        next.push(j);
      }
  frontier = next;
}

const tex = Buffer.alloc(n * 4);
for (let i = 0; i < n; i++) {
  const c = time[i] >= 0 ? cover[i] : 0;
  tex[i * 4] = Math.round(c * time[i] * 255);
  tex[i * 4 + 1] = Math.round(c * 255);
  tex[i * 4 + 3] = 255;
}

// Needle path: at each moment, the stroke pixel drawn then that is closest to where the needle just was.
const byStep = Array.from({ length: TIP_STEPS }, () => []);
for (let i = 0; i < n; i++)
  if (ink(i) && time[i] >= 0) byStep[Math.min(TIP_STEPS - 1, (time[i] * TIP_STEPS) | 0)].push(i);
let at = start(kept[0]);
const tip = byStep.map((px) => {
  if (px.length) at = px.reduce((a, b) => (sq(a) < sq(b) ? a : b));
  return [+((at % w) / w).toFixed(4), +(((at / w) | 0) / h).toFixed(4)];
  function sq(i) {
    return ((i % w) - (at % w)) ** 2 + (((i / w) | 0) - ((at / w) | 0)) ** 2;
  }
});

await mkdir(OUT, { recursive: true });
await sharp(tex, { raw: { width: w, height: h, channels: 4 } })
  .resize(w * SCALE, h * SCALE, { kernel: 'cubic' })
  .png()
  .toFile(`${OUT}/design.png`);
await writeFile(`${OUT}/tip.json`, JSON.stringify({ aspect: +(w / h).toFixed(4), tip }) + '\n');
console.log(`${kept.length} strokes (${strokes.length - kept.length} specks dropped), ${w}×${h} → ${OUT}`);
