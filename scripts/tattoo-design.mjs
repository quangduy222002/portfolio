// Traces one of Mikey's real tattoo designs (his line art) into clean data for the /tattoo/ forearm scene.
//   node scripts/tattoo-design.mjs
// Output: apps/web/src/assets/tattoo-design/{design.png, tip.json}
//   design.png  G = ink coverage, R = coverage × drawing time (0 → 1): the shader reads time = R / G.
//   tip.json    where the needle is at each of TIP_STEPS moments, in 0–1 image coordinates.
// The drawing is small and its lines pixel-stepped, so they are not copied pixel for pixel: each line is thinned to its
// centre, smoothed and straightened, then redrawn at one even width. Solid areas (the lenses, the wine)
// stay solid with smoothed edges. Lines are drawn in pen order (nearest next stroke), solid areas fill in after them.
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Mikey's line art for the cat with sunglasses and a glass of wine (the tattoo in post DdskOZ4M5vK), trimmed to the ink.
const SRC = 'apps/web/src/assets/tattoo-design/source.jpg';
const OUT = 'apps/web/src/assets/tattoo-design';
const S = 3.4; // the drawing is small: trace it at ~1000 px wide
const TIP_STEPS = 400;
const PEN_UP = 24; // px of "travel" counted between strokes

const trimmed = await sharp(SRC)
  .trim({ threshold: 40 })
  .extend({ top: 6, bottom: 6, left: 6, right: 6, background: '#fff' })
  .toBuffer({ resolveWithObject: true });
const w = Math.round(trimmed.info.width * S);
const h = Math.round(trimmed.info.height * S);
const n = w * h;
const { data: grey } = await sharp(trimmed.data)
  .resize(w, h, { kernel: 'lanczos3' })
  .greyscale()
  .blur(1.2)
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });

const N8 = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
];
const at = (m, x, y) => (x >= 0 && y >= 0 && x < w && y < h ? m[y * w + x] : 0);

// ---- 1. ink mask, minus specks ----
// Ink is whatever is clearly darker than the skin around it (faint, thin lines included), then small breaks are closed.
const { data: skin } = await sharp(grey, { raw: { width: w, height: h, channels: 1 } })
  .blur(30)
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });
let mask = new Uint8Array(n);
for (let i = 0; i < n; i++) mask[i] = grey[i] < skin[i] - 38 || grey[i] < 105 ? 1 : 0; // faint lines, or solid black
mask = dropSmall(mask, 80);
const grown = chamfer(invert(mask)); // distance to ink, for pixels outside it
const closed = new Uint8Array(n);
for (let i = 0; i < n; i++) closed[i] = grown[i] <= 2.5 ? 1 : 0;
const shrink = chamfer(closed);
for (let i = 0; i < n; i++) mask[i] = shrink[i] > 2.5 || mask[i] ? 1 : 0;

// ---- 2. split solid areas from lines: an opening keeps only regions much thicker than a line ----
const inside = chamfer(mask); // distance to the nearest non-ink pixel
const solidSeed = new Uint8Array(n);
for (let i = 0; i < n; i++) solidSeed[i] = inside[i] >= 8 ? 1 : 0;
const toSeed = chamfer(invert(dropSmall(solidSeed, 300))); // thick spots where lines meet are not solid areas
const solid = new Uint8Array(n);
for (let i = 0; i < n; i++) solid[i] = toSeed[i] <= 9 ? 1 : 0; // grown back (and over pores) to full size
const toSolid = chamfer(invert(solid));
const lines = new Uint8Array(n);
for (let i = 0; i < n; i++) lines[i] = mask[i] && toSolid[i] > 3 ? 1 : 0;

// One even stroke width: the median thickness of the photo's lines.
const skeleton = thin(lines);
const widths = [];
for (let i = 0; i < n; i++) if (skeleton[i]) widths.push(inside[i]);
widths.sort((a, b) => a - b);
const STROKE = Math.max(3, Math.round((widths[widths.length >> 1] ?? 4) * 2 - 2)); // chamfer overshoots by ~1px a side

// ---- 3. centre lines → smoothed, straightened polylines in pen order ----
// The photo's lines shake (skin texture, hand, healing): average hard, keep only the points that bend the line, then
// draw a smooth curve through them. Nearly straight runs collapse to one straight segment.
const paths = order(trace(skeleton).map((p) => spline(simplify(smooth(smooth(p, 8), 8), 2.2), 2)));

const pts = []; // every vertex with its drawing time, for the needle path
let total = 0;
paths.forEach((p, k) => {
  if (k) total += PEN_UP;
  p.forEach((q, i) => {
    if (i) total += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]);
    pts.push({ x: q[0], y: q[1], d: total });
  });
});
for (const p of pts) p.t = p.d / total;

// ---- 4. render the lines: short pieces coloured by drawing time, on black ----
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#000"/>`;
svg += `<g stroke-width="${STROKE}" stroke-linecap="round" fill="none">`;
let v = 0; // index into pts of the current path's first vertex
for (const p of paths) {
  for (let i = 1; i < p.length; i++) {
    const [a, b] = [p[i - 1], p[i]];
    const [ta, tb] = [pts[v + i - 1].t, pts[v + i].t];
    const pieces = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3));
    for (let j = 0; j < pieces; j++) {
      const t0 = j / pieces;
      const t1 = (j + 1) / pieces;
      const r = Math.round((ta + (tb - ta) * t1) * 255); // ink appears once the needle reaches the piece's end
      svg += `<line x1="${(a[0] + (b[0] - a[0]) * t0).toFixed(1)}" y1="${(a[1] + (b[1] - a[1]) * t0).toFixed(1)}" x2="${(a[0] + (b[0] - a[0]) * t1).toFixed(1)}" y2="${(a[1] + (b[1] - a[1]) * t1).toFixed(1)}" stroke="rgb(${r},255,0)"/>`;
    }
  }
  v += p.length;
}
svg += '</g></svg>';
const { data: drawn } = await sharp(Buffer.from(svg)).raw().toBuffer({ resolveWithObject: true });
const ch = drawn.length / n;

// ---- 5. solid areas: smoothed edges, filled just after the line that borders them ----
const { data: soft } = await sharp(Buffer.from(solid.map((v) => v * 255)), {
  raw: { width: w, height: h, channels: 1 },
})
  .blur(6) // solid edges as smooth as the redrawn lines
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });
const solidCover = new Float32Array(n);
for (let i = 0; i < n; i++) solidCover[i] = Math.min(1, Math.max(0, (soft[i] / 255 - 0.42) / 0.16));
const solidTime = new Float32Array(n).fill(-1);
let front = [];
for (let i = 0; i < n; i++)
  if (drawn[i * ch + 1] > 128) {
    solidTime[i] = drawn[i * ch] / drawn[i * ch + 1];
    front.push(i);
  }
while (front.length) {
  const next = [];
  for (const i of front) {
    const [x, y] = [i % w, (i / w) | 0];
    for (const [dx, dy] of N8) {
      const j = (y + dy) * w + x + dx;
      // Spread through the photo's ink as well, so solid areas the redrawn lines don't touch still get a time.
      if (!(at(solidCover, x + dx, y + dy) || at(mask, x + dx, y + dy)) || solidTime[j] >= 0) continue;
      solidTime[j] = Math.min(1, solidTime[i] + 0.00012); // the fill spreads out quickly from its outline
      next.push(j);
    }
  }
  front = next;
}

// Each solid area then fills as one ripple from the point its outline reached first.
const seenSolid = new Uint8Array(n);
for (let i = 0; i < n; i++) {
  if (seenSolid[i] || solidCover[i] <= 0) continue;
  const comp = [i];
  seenSolid[i] = 1;
  for (let k = 0; k < comp.length; k++) {
    const [x, y] = [comp[k] % w, (comp[k] / w) | 0];
    for (const [dx, dy] of N8) {
      const j = (y + dy) * w + x + dx;
      if (at(solidCover, x + dx, y + dy) > 0 && !seenSolid[j]) {
        seenSolid[j] = 1;
        comp.push(j);
      }
    }
  }
  const first = comp.reduce((a, b) => (solidTime[b] >= 0 && (solidTime[a] < 0 || solidTime[b] < solidTime[a]) ? b : a));
  const t0 = Math.max(0, solidTime[first]);
  const ripple = [first];
  const depth = new Map([[first, 0]]);
  for (let k = 0; k < ripple.length; k++) {
    const [x, y] = [ripple[k] % w, (ripple[k] / w) | 0];
    for (const [dx, dy] of N8) {
      const j = (y + dy) * w + x + dx;
      if (at(solidCover, x + dx, y + dy) > 0 && !depth.has(j)) {
        depth.set(j, depth.get(ripple[k]) + 1);
        ripple.push(j);
      }
    }
  }
  for (const j of comp) solidTime[j] = Math.min(1, t0 + (depth.get(j) ?? 0) * 0.0004);
}

const tex = Buffer.alloc(n * 4);
for (let i = 0; i < n; i++) {
  let g = drawn[i * ch + 1] / 255;
  let t = g > 0 ? drawn[i * ch] / drawn[i * ch + 1] : 0;
  if (solidCover[i] > g && solidTime[i] >= 0) [g, t] = [solidCover[i], solidTime[i]];
  tex[i * 4] = Math.round(g * t * 255);
  tex[i * 4 + 1] = Math.round(g * 255);
  tex[i * 4 + 3] = 255;
}

// ---- 6. needle path: interpolate along the ordered vertices ----
const tip = [];
for (let s = 0, j = 0; s < TIP_STEPS; s++) {
  const t = s / (TIP_STEPS - 1);
  while (j < pts.length - 2 && pts[j + 1].t < t) j++;
  const [a, b] = [pts[j], pts[j + 1] ?? pts[j]];
  const f = b.t > a.t ? Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))) : 0;
  tip.push([+((a.x + (b.x - a.x) * f) / w).toFixed(4), +((a.y + (b.y - a.y) * f) / h).toFixed(4)]);
}

await mkdir(OUT, { recursive: true });
await sharp(tex, { raw: { width: w, height: h, channels: 4 } })
  .png()
  .toFile(`${OUT}/design.png`);
await writeFile(`${OUT}/tip.json`, JSON.stringify({ aspect: +(w / h).toFixed(4), tip }) + '\n');
console.log(`${paths.length} strokes at ${STROKE}px, ${w}×${h} → ${OUT}`);

// ---------------------------------------------------------------------------------------------------------------------

function invert(m) {
  return m.map((v) => 1 - v);
}

/** Keeps 8-connected components of at least `min` pixels. */
function dropSmall(m, min) {
  const out = new Uint8Array(n);
  const seen = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (!m[i] || seen[i]) continue;
    const px = [i];
    seen[i] = 1;
    for (let k = 0; k < px.length; k++) {
      const [x, y] = [px[k] % w, (px[k] / w) | 0];
      for (const [dx, dy] of N8) {
        const j = (y + dy) * w + x + dx;
        if (at(m, x + dx, y + dy) && !seen[j]) {
          seen[j] = 1;
          px.push(j);
        }
      }
    }
    if (px.length >= min) for (const p of px) out[p] = 1;
  }
  return out;
}

/** 3-4 chamfer distance (in pixels) from each set pixel to the nearest unset one. */
function chamfer(m) {
  const d = new Float32Array(n);
  for (let i = 0; i < n; i++) d[i] = m[i] ? 1e9 : 0;
  const pass = (fwd) => {
    for (let y = fwd ? 0 : h - 1; fwd ? y < h : y >= 0; y += fwd ? 1 : -1)
      for (let x = fwd ? 0 : w - 1; fwd ? x < w : x >= 0; x += fwd ? 1 : -1) {
        const i = y * w + x;
        if (!d[i]) continue;
        const s = fwd ? -1 : 1;
        for (const [dx, dy, c] of [
          [s, 0, 3],
          [0, s, 3],
          [s, s, 4],
          [-s, s, 4],
        ]) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; // the image edge is not a boundary
          if (d[ny * w + nx] + c < d[i]) d[i] = d[ny * w + nx] + c;
        }
      }
  };
  pass(true);
  pass(false);
  return d.map((v) => v / 3);
}

/** Zhang–Suen thinning to one-pixel centre lines. */
function thin(m) {
  const s = m.slice();
  let changed = true;
  while (changed) {
    changed = false;
    for (const step of [0, 1]) {
      const kill = [];
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (!s[i]) continue;
          const p = [s[i - w], s[i - w + 1], s[i + 1], s[i + w + 1], s[i + w], s[i + w - 1], s[i - 1], s[i - w - 1]];
          const b = p.reduce((a, v) => a + v, 0);
          let a = 0;
          for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) a++;
          const c1 = step ? p[0] * p[2] * p[6] : p[0] * p[2] * p[4];
          const c2 = step ? p[0] * p[4] * p[6] : p[2] * p[4] * p[6];
          if (b >= 2 && b <= 6 && a === 1 && !c1 && !c2) kill.push(i);
        }
      for (const i of kill) s[i] = 0;
      if (kill.length) changed = true;
    }
  }
  return s;
}

/**
 * Walks the skeleton into polylines (end to end, junction to junction, then leftover loops); drops short spurs.
 * A diagonal neighbour only counts when no shared side neighbour is set, so staircases are not mistaken for junctions.
 */
function trace(sk) {
  const nbrs = (i) => {
    const [x, y] = [i % w, (i / w) | 0];
    const out = [];
    for (const [dx, dy] of N8) {
      if (!at(sk, x + dx, y + dy)) continue;
      if (dx && dy && (at(sk, x + dx, y) || at(sk, x, y + dy))) continue;
      out.push((y + dy) * w + x + dx);
    }
    return out;
  };
  const used = new Set();
  const key = (a, b) => (a < b ? `${a}:${b}` : `${b}:${a}`);
  const out = [];
  const walk = (start) => {
    for (const first of nbrs(start)) {
      if (used.has(key(start, first))) continue;
      const path = [start];
      let [prev, j] = [start, first];
      for (;;) {
        used.add(key(prev, j));
        path.push(j);
        const next = nbrs(j).filter((c) => c !== prev && !used.has(key(j, c)));
        if (nbrs(j).length !== 2 || !next.length) break;
        [prev, j] = [j, next[0]];
      }
      const ends = [path[0], path[path.length - 1]].map((i) => nbrs(i).length === 1);
      const spur = ends[0] !== ends[1];
      if (path.length >= (spur ? 14 : 3)) out.push(path.map((i) => [i % w, (i / w) | 0]));
    }
  };
  for (let i = 0; i < n; i++) if (sk[i] && nbrs(i).length !== 2) walk(i);
  for (let i = 0; i < n; i++) if (sk[i]) walk(i); // closed loops have no end or junction
  return out;
}

/** Moving average over ±r points; ends stay put so strokes still meet. */
function smooth(p, r) {
  if (p.length < 3) return p;
  return p.map((q, i) => {
    if (i === 0 || i === p.length - 1) return q;
    const k = Math.min(r, i, p.length - 1 - i);
    let [sx, sy] = [0, 0];
    for (let j = i - k; j <= i + k; j++) {
      sx += p[j][0];
      sy += p[j][1];
    }
    return [sx / (2 * k + 1), sy / (2 * k + 1)];
  });
}

/** Ramer–Douglas–Peucker: straight runs become one straight segment. */
function simplify(p, eps) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p[p.length - 1]];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  let [best, at] = [0, 0];
  for (let i = 1; i < p.length - 1; i++) {
    const d = Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / len;
    if (d > best) [best, at] = [d, i];
  }
  if (best <= eps) return [a, b];
  return [...simplify(p.slice(0, at + 1), eps).slice(0, -1), ...simplify(p.slice(at), eps)];
}

/** Centripetal Catmull–Rom through the points, sampled every `step` px: smooth curves, straight lines stay straight. */
function spline(p, step) {
  if (p.length < 3) return p;
  const out = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const [p0, p1, p2, p3] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    const k = (a, b) => Math.max(1e-3, Math.hypot(b[0] - a[0], b[1] - a[1]) ** 0.5);
    const [t1, t2, t3] = [k(p0, p1), k(p1, p2), k(p2, p3)];
    const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let j = 1; j <= n; j++) {
      const u = j / n;
      // Barry–Goldman form with knots 0, t1, t1+t2, t1+t2+t3, evaluated between p1 and p2.
      const t = t1 + u * t2;
      const lerp = (a, b, ta, tb) => [0, 1].map((c) => ((tb - t) * a[c] + (t - ta) * b[c]) / (tb - ta));
      const a1 = lerp(p0, p1, 0, t1);
      const a2 = lerp(p1, p2, t1, t1 + t2);
      const a3 = lerp(p2, p3, t1 + t2, t1 + t2 + t3);
      const b1 = lerp(a1, a2, 0, t1 + t2);
      const b2 = lerp(a2, a3, t1, t1 + t2 + t3);
      out.push(lerp(b1, b2, t1, t1 + t2));
    }
  }
  return out;
}

/** Pen order: start top-left, then always the nearest loose end, flipping strokes to start there. */
function order(list) {
  const left = list.slice();
  const out = [];
  let pen = [0, 0];
  while (left.length) {
    let [bi, flip, bd] = [0, false, Infinity];
    left.forEach((p, i) => {
      const [s, e] = [p[0], p[p.length - 1]];
      const ds = out.length ? Math.hypot(s[0] - pen[0], s[1] - pen[1]) : s[0] + s[1] * 0.3;
      const de = out.length ? Math.hypot(e[0] - pen[0], e[1] - pen[1]) : e[0] + e[1] * 0.3;
      if (ds < bd) [bi, flip, bd] = [i, false, ds];
      if (de < bd) [bi, flip, bd] = [i, true, de];
    });
    const p = left.splice(bi, 1)[0];
    if (flip) p.reverse();
    out.push(p);
    pen = p[p.length - 1];
  }
  return out;
}
