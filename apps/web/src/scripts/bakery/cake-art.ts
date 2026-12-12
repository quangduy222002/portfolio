import type { Cake } from './catalog';

/**
 * Draws a cake as an SVG string from its palette, tiers, kind and theme icon: stand-in pictures for the demo, built in
 * code so the page ships no photos. A real shop replaces this with its own photos.
 */

/** One iced tier: a cylinder with a lighter top and a scalloped cream rim. */
function tier(cx: number, base: number, w: number, h: number, c: Cake['palette'], drip: boolean) {
  const rx = w / 2;
  const ry = Math.max(6, w * 0.12);
  const top = base - h;
  const scallops = Math.max(5, Math.round(w / 14));
  let rim = '';
  for (let i = 0; i < scallops; i++) {
    const x = cx - rx + (w / scallops) * (i + 0.5);
    rim += `<circle cx="${x.toFixed(1)}" cy="${(top + ry * 0.9).toFixed(1)}" r="${(w / scallops / 2).toFixed(1)}" fill="${c.cream}"/>`;
  }
  const dripPath = drip
    ? `<path d="M${cx - rx} ${top} ${Array.from({ length: scallops }, (_, i) => {
        const x0 = cx - rx + (w / scallops) * i;
        const len = h * (0.25 + ((i * 7) % 5) * 0.08);
        return `L${(x0 + w / scallops / 2).toFixed(1)} ${(top + len).toFixed(1)} L${(x0 + w / scallops).toFixed(1)} ${top}`;
      }).join(' ')} Z" fill="${c.accent}" opacity=".85"/>`
    : '';
  return `<g>
    <ellipse cx="${cx}" cy="${base}" rx="${rx}" ry="${ry}" fill="${c.cake}"/>
    <rect x="${cx - rx}" y="${top}" width="${w}" height="${h}" fill="${c.cake}"/>
    <ellipse cx="${cx}" cy="${base}" rx="${rx}" ry="${ry}" fill="#000" opacity=".06"/>
    ${dripPath}
    <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${c.cream}"/>
    ${rim}
  </g>`;
}

export function cakeArt(cake: Cake, label = cake.name, { dark = false } = {}) {
  const attr = (s: string) => s.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);
  // A cake with a photo shows the photo; the drawing is the stand-in until the shop has one.
  if (cake.image)
    return `<img class="bk-photo" src="${attr(cake.image)}" alt="${attr(label)}" loading="lazy" decoding="async">`;
  const p = cake.palette;
  const drip = cake.kieu === 'kem-tuoi' || cake.kieu === 'mousse';
  let body = '';
  let topY: number;
  if (cake.kieu === 'cupcake') {
    // Three cupcakes in a row: a fluted case and a swirl each.
    for (const [x, s] of [
      [62, 0.9],
      [100, 1.05],
      [138, 0.9],
    ] as const) {
      const w = 34 * s;
      body += `<path d="M${x - w / 2} 128 L${x + w / 2} 128 L${x + w / 2.6} 160 L${x - w / 2.6} 160 Z" fill="${p.accent}" opacity=".9"/>
        <ellipse cx="${x}" cy="${128 - 6 * s}" rx="${w / 1.7}" ry="${13 * s}" fill="${p.cream}"/>
        <ellipse cx="${x}" cy="${128 - 17 * s}" rx="${w / 2.4}" ry="${10 * s}" fill="${p.cake}"/>
        <circle cx="${x}" cy="${128 - 28 * s}" r="${5 * s}" fill="${p.accent}"/>`;
    }
    topY = 92;
  } else {
    const mini = cake.kieu === 'mini';
    const sizes =
      cake.tiers === 3
        ? [
            [124, 34],
            [92, 30],
            [62, 28],
          ]
        : cake.tiers === 2
          ? [
              [120, 42],
              [82, 36],
            ]
          : [mini ? [86, 40] : [128, 56]];
    let base = 158;
    for (const [w, h] of sizes) {
      body += tier(100, base, w!, h!, p, drip && base === 158);
      base -= h!;
    }
    topY = base;
  }
  // Sprinkles on the front of the cake, fixed per cake so the picture is the same on every visit.
  let dots = '';
  if (cake.kieu !== 'cupcake' && cake.kieu !== 'mousse') {
    const seed = Number(cake.id.slice(1));
    for (let i = 0; i < 7; i++) {
      const x = 52 + ((seed * 13 + i * 29) % 96);
      const y = 128 + ((seed * 7 + i * 11) % 24);
      dots += `<rect x="${x}" y="${y}" width="6" height="2.4" rx="1.2" fill="${i % 2 ? p.accent : p.cream}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`;
    }
  }
  // slice: in a non-square frame the background fills it and the cake stays centred.
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label.replace(/"/g, '&quot;')}" xmlns="http://www.w3.org/2000/svg">
    ${
      dark
        ? // Dark studio: a soft pool of the cake's own colour behind it, a dark marble plate.
          `<defs><radialGradient id="glow-${cake.id}"><stop offset="0" stop-color="${p.bg}" stop-opacity=".34"/><stop offset="1" stop-color="${p.bg}" stop-opacity="0"/></radialGradient></defs>
    <rect width="200" height="200" fill="#1c1815"/>
    <circle cx="100" cy="110" r="96" fill="url(#glow-${cake.id})"/>
    <ellipse cx="100" cy="166" rx="84" ry="14" fill="#2c2621"/>
    <ellipse cx="100" cy="166" rx="84" ry="14" fill="none" stroke="#c9a46a" stroke-opacity=".45"/>`
        : `<rect width="200" height="200" fill="${p.bg}"/>
    <circle cx="100" cy="104" r="78" fill="#fff" opacity=".45"/>
    <ellipse cx="100" cy="166" rx="84" ry="14" fill="#fff"/>
    <ellipse cx="100" cy="166" rx="84" ry="14" fill="none" stroke="#000" stroke-opacity=".06"/>`
    }
    ${body}${dots}
    <text x="100" y="${topY - 4}" text-anchor="middle" font-size="${cake.kieu === 'cupcake' ? 26 : 34}" dominant-baseline="auto">${cake.icon}</text>
  </svg>`;
}
