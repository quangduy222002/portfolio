// Records a client demo of /studio/ (Floorwise) as docs/demo/floorwise-demo.mp4 (1920×1080, with a soundtrack).
// Usage: npm run build -w @meridian/web && node scripts/record-demo.mjs   (needs ffmpeg on PATH for the .mp4)
// Claude's answers are fixed ones served in place of the Anthropic API, so every take is the same.
import { chromium } from '@playwright/test';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readdirSync, writeFileSync } from 'node:fs';

const OUT = 'docs/demo';
const RAW = `${OUT}/raw`;
// --vertical records a 1080×1920 take for Instagram Stories and TikTok, with the app in its phone layout.
// --short makes a ~30 s cut (import played fast, then AI planning, night lighting and the walk), for Stories.
const SHORT = process.argv.includes('--short');
const VERTICAL = SHORT || process.argv.includes('--vertical');
const [W, H] = VERTICAL ? [540, 960] : [1920, 1080]; // CSS pixels
const SCALE = VERTICAL ? 2 : 1; // video pixels per CSS pixel
const NAME = SHORT ? 'floorwise-story' : VERTICAL ? 'floorwise-demo-vertical' : 'floorwise-demo';
const URL = 'http://localhost:4321/portfolio/studio/';
const BRIEF =
  'A home for a young couple: a master bedroom with a desk and wardrobe, and an open kitchen, living and dining';

// The fixed "AI" answers for the sample flat (plan metres). The partition at x 5.64 runs from the bathroom corner to the
// facade, giving a master bedroom with the east windows and the balcony, and a kitchen-living by the entrance.
const HOME = {
  walls: [{ from: [5.64, 3.5], to: [5.64, 7.74] }],
  doors: [{ at: [5.64, 4.25], width: 0.8 }],
  rooms: [
    { at: [3, 5.5], name: 'Living & kitchen' },
    { at: [7.2, 3.5], name: 'Master bedroom' },
  ],
  summary:
    'The bedroom takes the quiet east side with the balcony; kitchen, dining and living share the entrance side and the north light.',
};
const ROOMS = {
  'Living & kitchen': [
    { type: 'kitchen', x: 1.19, z: 5.25, rot: 270 },
    { type: 'dining', x: 2.12, z: 2.75, rot: 0 },
    { type: 'pendant', x: 2.12, z: 2.75, rot: 0 },
    { type: 'sofa', x: 2.95, z: 5.85, rot: 270 },
    { type: 'tv', x: 5.36, z: 5.85, rot: 90 },
    { type: 'rug', x: 4.1, z: 5.85, rot: 90 },
    { type: 'coffee', x: 4.1, z: 5.85, rot: 90 },
    { type: 'lamp', x: 2.75, z: 7.35, rot: 0 },
    { type: 'plantPalm', x: 5.1, z: 7.2, rot: 0 },
    { type: 'shoe', x: 2.0, z: 7.46, rot: 180 },
    { type: 'ceilingLight', x: 4.0, z: 5.85, rot: 0 },
  ],
  'Master bedroom': [
    { type: 'bed', x: 7.3, z: 3.15, rot: 0 },
    { type: 'nightstand', x: 6.15, z: 2.31, rot: 0 },
    { type: 'nightstand', x: 8.45, z: 2.31, rot: 0 },
    { type: 'rug', x: 7.3, z: 4.1, rot: 0 },
    { type: 'wardrobe', x: 6.0, z: 6.4, rot: 270 },
    { type: 'desk', x: 9.1, z: 3.95, rot: 90 },
    { type: 'chair', x: 8.5, z: 3.95, rot: 90 },
    { type: 'plant', x: 7.75, z: 7.3, rot: 0 },
    { type: 'ceilingLight', x: 7.2, z: 4.6, rot: 0 },
  ],
  Bathroom: [
    { type: 'shower', x: 5.14, z: 2.55, rot: 0 },
    { type: 'toilet', x: 3.52, z: 2.45, rot: 270 },
    { type: 'sink', x: 4.1, z: 3.21, rot: 180 },
  ],
  Balcony: [
    { type: 'armchairRattan', x: 8.8, z: 5.6, rot: 90 },
    { type: 'plant', x: 9.0, z: 7.3, rot: 0 },
  ],
};
// Rooms come back one after another, so the home fills up on screen.
const ROOM_DELAY = { 'Living & kitchen': 1200, 'Master bedroom': 2200, Bathroom: 3000, Balcony: 3600 };

/** Claude's (fixed) answer to one request, by what the request asks for. */
function answer(system) {
  if (system.includes('planning the interior of a home')) return HOME;
  const name = /The room "([^"]+)"/.exec(system)?.[1] ?? '';
  return { items: ROOMS[name] ?? [], summary: `${name} furnished.` };
}

// Caption bar, title card and a visible cursor, kept in the top layer (above modal dialogs) as manual popovers.
function overlay() {
  addEventListener('DOMContentLoaded', () => {
    const css = document.createElement('style');
    css.textContent = `
      .demo-ov{position:fixed;inset:auto;margin:0;border:0;padding:0;background:none;overflow:visible;pointer-events:none}
      #demoCap{left:50%;bottom:44px;transform:translateX(-50%);background:rgba(17,19,23,.88);color:#fff;
        font:600 min(30px,5vw)/1.3 Inter,system-ui,sans-serif;padding:.55em 1em;border-radius:14px;
        width:max-content;max-width:88vw;text-align:center;
        transition:opacity .35s;opacity:0}
      #demoCap.on{opacity:1}
      #demoCard{inset:0;width:100vw;height:100vh;background:#111317;color:#fff;display:grid;place-content:center;
        text-align:center;font-family:Inter,system-ui,sans-serif;transition:opacity .6s}
      #demoCard h1{font-size:min(88px,14vw);margin:0 0 12px;letter-spacing:-.02em}
      #demoCard p{font-size:min(34px,5.4vw);margin:0 8vw;color:#b9c0cc}
      /* Portrait: keep the caption clear of the Stories/TikTok buttons along the bottom. */
      @media (max-aspect-ratio: 1/1){#demoCap{bottom:14vh}}
      /* The app's own toasts sit where the caption is and say the same: keep them (the script waits on them) unseen. */
      .toast{opacity:0 !important}
      #demoCard.off{opacity:0}
      #demoDot{left:0;top:0;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;
        background:rgba(37,99,235,.35);border:3px solid #2563eb;box-shadow:0 2px 8px rgba(0,0,0,.3);transition:transform .12s}
      #demoDot.down{transform:scale(.7);background:rgba(37,99,235,.7)}`;
    document.head.append(css);
    const mk = (id, html = '') => {
      const el = document.createElement('div');
      el.id = id;
      el.className = 'demo-ov';
      el.popover = 'manual';
      el.innerHTML = html;
      document.body.append(el);
      el.showPopover();
      return el;
    };
    const card = mk('demoCard', '<h1>Floorwise</h1><p>From an architect’s drawing to a furnished 3D home</p>');
    const cap = mk('demoCap');
    const dot = mk('demoDot');
    const raise = () => {
      for (const el of [card, cap, dot]) {
        el.hidePopover();
        el.showPopover();
      }
    };
    addEventListener('mousemove', (e) => (dot.style.translate = `${e.clientX}px ${e.clientY}px`), true);
    addEventListener(
      'mousedown',
      () => {
        dot.classList.add('down');
        window.demoClick?.();
      },
      true,
    );
    addEventListener('mouseup', () => dot.classList.remove('down'), true);
    // Dialogs opened by the app join the top layer above us: lift the overlay back over them.
    new MutationObserver(() => requestAnimationFrame(raise)).observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['open'],
    });
    window.demo = {
      say: (t) => {
        cap.textContent = t;
        cap.classList.toggle('on', !!t);
      },
      card: (title, sub) => {
        if (title) card.innerHTML = `<h1>${title}</h1><p>${sub}</p>`;
        card.classList.toggle('off', !title);
      },
    };
  });
}

/**
 * A royalty-free soundtrack synthesised here: a calm 96 bpm loop (pads, plucked arpeggio, bass, soft kick) with a
 * click at each `clicks` time (s). Returns a 16-bit stereo WAV.
 */
function soundtrack(seconds, clicks) {
  const SR = 44100;
  const n = Math.ceil(seconds * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const beat = 60 / 96;
  const bar = beat * 8; // one chord per two bars of 4/4
  const chords = [
    [48, 55, 59, 64, 67], // Cmaj7
    [45, 52, 55, 60, 64], // Am7
    [41, 48, 52, 57, 60], // Fmaj7
    [43, 50, 55, 59, 62], // G6
  ];
  const add = (start, len, fn, pan = 0) => {
    const a = Math.max(0, Math.floor(start * SR));
    const b = Math.min(n, Math.floor((start + len) * SR));
    for (let i = a; i < b; i++) {
      const v = fn((i - a) / SR);
      L[i] += v * (1 - pan) * 0.5;
      R[i] += v * (1 + pan) * 0.5;
    }
  };
  for (let k = 0; k * bar < seconds; k++) {
    const ch = chords[k % 4];
    const t = k * bar;
    const len = bar + 1.5;
    // Pad: two detuned sines per note, slow swell, overlapping the next chord.
    for (const m of ch.slice(1)) {
      for (const d of [-0.0025, 0.0025]) {
        const f = hz(m) * (1 + d);
        add(
          t,
          len,
          (s) => 0.035 * Math.min(1, s / 1.2) * Math.min(1, (len - s) / 1.5) * Math.sin(2 * Math.PI * f * s),
          d * 200,
        );
      }
    }
    // Bass on the root, one note per bar.
    for (const b of [0, 4]) {
      const f = hz(ch[0] - 12);
      add(
        t + b * beat,
        beat * 4,
        (s) => 0.16 * Math.exp(-s * 0.9) * Math.min(1, s * 80) * Math.sin(2 * Math.PI * f * s),
      );
    }
    // Plucked arpeggio in eighths, panned left and right.
    const pattern = [1, 2, 3, 4, 3, 2, 4, 3];
    for (let e = 0; e < 16; e++) {
      const f = hz(ch[pattern[e % 8]] + 12);
      const start = t + (e * beat) / 2;
      if (start < 4) continue; // let the intro breathe
      add(
        start,
        1.2,
        (s) => 0.06 * Math.exp(-s * 5) * (Math.sin(2 * Math.PI * f * s) + 0.3 * Math.sin(4 * Math.PI * f * s)),
        e % 2 ? 0.5 : -0.5,
      );
    }
    // Soft kick on beats 1 and 3.
    for (let q = 0; q < 8; q += 2) {
      if (t + q * beat < 8) continue;
      add(
        t + q * beat,
        0.35,
        (s) => 0.22 * Math.exp(-s * 14) * Math.sin(2 * Math.PI * (45 * s + 2 * (1 - Math.exp(-s * 30)))),
      ); // 105→45 Hz sweep
    }
  }
  // Echo on the music (dotted eighth), before the clicks go in.
  const dly = Math.floor(beat * 0.75 * SR);
  for (let i = dly; i < n; i++) {
    L[i] += R[i - dly] * 0.25;
    R[i] += L[i - dly] * 0.25;
  }
  // UI clicks: a short bright tick with a little noise.
  for (const c of clicks) {
    add(c, 0.04, (s) => 0.35 * Math.exp(-s * 160) * (Math.sin(2 * Math.PI * 1900 * s) + 0.4 * (Math.random() * 2 - 1)));
  }
  // Fade in and out, normalise to -1 dBFS.
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const s = i / SR;
    const g = Math.min(1, s / 1.5, (seconds - s) / 3);
    L[i] *= g;
    R[i] *= g;
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  const norm = 0.89 / (peak || 1);
  const buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(L[i] * norm * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(R[i] * norm * 32767), 46 + i * 4);
  }
  return buf;
}

mkdirSync(RAW, { recursive: true });
for (const f of readdirSync(RAW)) rmSync(`${RAW}/${f}`);
const server = spawn('node', ['scripts/serve-dist.mjs'], { env: { ...process.env, PORT: '4321' }, stdio: 'ignore' });
const browser = await chromium.launch({
  // New headless mode: no window to squeeze onto the screen, and WebGL runs on the real GPU.
  channel: 'chromium',
  // The forced scale makes the screencast deliver device pixels (1080×1920 for the phone takes).
  args: ['--ignore-gpu-blocklist', '--use-angle=metal', ...(SCALE > 1 ? [`--force-device-scale-factor=${SCALE}`] : [])],
});
try {
  const ctx = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: SCALE,
    // Playwright's recorder films CSS pixels only, so a 2× phone take is filmed with Chrome's screencast instead.
    ...(SCALE === 1 ? { recordVideo: { dir: RAW, size: { width: W, height: H } } } : {}),
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await ctx.newPage();
  const frames = []; // screencast frames: [file, seconds since epoch]
  if (SCALE > 1) {
    const cdp = await ctx.newCDPSession(page);
    cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
      const file = `${RAW}/f${String(frames.length).padStart(6, '0')}.jpg`;
      writeFileSync(file, Buffer.from(data, 'base64'));
      frames.push([file, metadata.timestamp]);
      cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
    });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: W * SCALE, maxHeight: H * SCALE });
  }
  const t0 = Date.now(); // the video starts with the page
  const now = () => (Date.now() - t0) / 1000; // seconds into the recording
  const clicks = []; // when to play a click sound
  const speedups = []; // [from, to, factor]: stretches of the recording played faster
  await page.exposeFunction('demoClick', () => clicks.push(now()));
  await page.addInitScript(overlay);
  // A stand-in key so the app calls the (stubbed) API instead of asking for one.
  await page.addInitScript(() => {
    localStorage.removeItem('floorwise.plan');
    localStorage.setItem('meridian.anthropicKey', 'sk-ant-demo');
  });
  await page.route('https://api.anthropic.com/**', async (route) => {
    const cors = {
      'access-control-allow-origin': '*',
      'access-control-allow-headers': '*',
      'access-control-allow-methods': 'POST, OPTIONS',
    };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const reply = answer(route.request().postDataJSON().system);
    const name = /The room "([^"]+)"/.exec(route.request().postDataJSON().system)?.[1];
    await new Promise((r) => setTimeout(r, name ? (ROOM_DELAY[name] ?? 1000) : 2500)); // let "Planning…" show
    await route.fulfill({
      status: 200,
      headers: { ...cors, 'content-type': 'application/json' },
      body: JSON.stringify({
        id: 'msg_demo',
        type: 'message',
        role: 'assistant',
        model: 'claude-opus-5-5',
        content: [{ type: 'text', text: JSON.stringify(reply) }],
        stop_reason: 'end_turn',
        usage: { input_tokens: 1, output_tokens: 1 },
      }),
    });
  });

  const wait = (ms) => page.waitForTimeout(ms);
  const say = (t) => page.evaluate((t) => window.demo.say(t), t);
  const glide = async (x, y, steps = 30) => {
    await page.mouse.move(x, y, { steps });
  };
  const center = async (sel) => {
    await page.locator(sel).first().scrollIntoViewIfNeeded(); // phone layouts scroll their side panels
    const b = await page.locator(sel).first().boundingBox();
    if (!b) throw new Error(`not visible: ${sel}`);
    return [b.x + b.width / 2, b.y + b.height / 2];
  };
  const tap = async (sel, pause = 250) => {
    await glide(...(await center(sel)));
    await wait(pause);
    await page.mouse.down();
    await wait(90);
    await page.mouse.up();
  };
  const drag = async (from, to, steps = 60) => {
    await glide(...from);
    await page.mouse.down();
    await page.mouse.move(...to, { steps });
    await page.mouse.up();
  };
  // A point in the 3D view, as fractions of its width and height.
  const gl = async (fx, fy) => {
    const b = await page.locator('#gl').boundingBox();
    return [b.x + b.width * fx, b.y + b.height * fy];
  };
  // Phones show one pane at a time: the plan or the 3D view.
  const show = async (pane) => {
    if (VERTICAL && (await page.locator(`[data-show=${pane}]`).getAttribute('aria-pressed')) !== 'true')
      await tap(`[data-show=${pane}]`);
  };
  // Plan metres → screen, for the workspace's first fit of the sample flat at 1920×1080.
  const plan = (x, z) => [x * 90.3 - 15.4, z * 90.3 + 137.6];

  // 1 · Title card while the page loads
  await page.goto(URL);
  await page.locator('#viewer.ready').waitFor({ state: 'attached', timeout: 60_000 });
  await wait(SHORT ? 1800 : 2500);
  await page.evaluate(() => window.demo.card());
  await glide(W / 2, H / 2 + 120, 5);
  const introFrom = now() + 0.8; // the short cut plays the whole import 8× faster
  await say(SHORT ? 'From the architect’s PDF to a 3D home' : 'Start from the architect’s PDF or DXF drawing');
  await wait(1500);

  // 2 · Sample PDF, pick the floor-plan sheet
  await tap('#sampleBtn');
  await page.locator('#pages .page').first().waitFor({ timeout: 60_000 });
  if (!SHORT) await say('Every sheet in the set is read');
  await wait(2000);
  await tap('#pages .page');
  await page.locator('#stepSelect').waitFor({ timeout: 60_000 });
  await page.waitForFunction(() => /\d/.test(document.querySelector('#sheet')?.getAttribute('data-view') ?? ''));
  await wait(800);

  // 3 · Box the flat on the sheet
  if (!SHORT) await say('Box the flat — scale and real dimensions come from the drawing');
  const [s, ox, oy] = (await page.locator('#sheet').getAttribute('data-view')).split(' ').map(Number);
  const bb = await page.locator('#sheet').boundingBox();
  const at = (x, y) => [bb.x + x * s + ox, bb.y - y * s + oy];
  await drag(at(52, 488), at(530, 85), 90);
  // 4 · Detect. Reading the box and detecting busy the page, so the clock starts here and the wait from a second after
  // the box is drawn to the finished plan plays 6× faster in the video.
  const fastFrom = now() + 1;
  await wait(1500);
  if (!SHORT) await say('Reading the drawing…');
  await tap('#detectBtn');
  await page.waitForSelector('#app[data-stage=workspace]', { timeout: 60_000 });
  speedups.push(SHORT ? [introFrom, now(), 8] : [fastFrom, now() - 0.2, 6]);
  await say('Walls, doors, windows and rooms are found automatically');
  await page.locator('.toast').waitFor({ timeout: 30_000 });
  await wait(SHORT ? 1200 : 4500);

  // 5 · Edit like CAD: draw a partition, then undo it (the plan's screen position is the desktop layout's)
  if (!VERTICAL) {
    await say('Edit it like a CAD drawing');
    await tap('[data-tool=wall]');
    await glide(...plan(3.6, 5.2));
    await page.mouse.click(...plan(3.6, 5.2));
    await glide(...plan(3.6, 7.0), 40);
    await page.mouse.click(...plan(3.6, 7.0));
    await page.keyboard.press('Enter');
    await wait(1500);
    await tap('#undoBtn');
    await tap('[data-tool=select]');
    await wait(800);
  }

  // 6 · 3D, dollhouse, orbit the camera
  if (!SHORT) await say('Every change is live in 3D');
  await show('three');
  await tap('[data-view=dollhouse]');
  await wait(600);
  if (!SHORT) {
    await drag(await gl(0.5, 0.45), await gl(0.75, 0.43), 80);
    await wait(1500);
  }

  // 7 · AI plans the rooms of the open flat, then furnishes every one
  await say('Describe the home — AI divides the open flat into rooms');
  const aiFrom = now() + 0.8; // the short cut plays typing and furnishing 2× faster
  await tap('#aiBtn');
  await page.locator('#aiRoom').selectOption('*home');
  await page.locator('#aiStyle').selectOption('japandi');
  await tap('#aiPrompt');
  await page.locator('#aiPrompt').fill('');
  await page.keyboard.type(BRIEF, { delay: SHORT ? 12 : 22 });
  await wait(600);
  await tap('#aiGo');
  await page.locator('#aiDlg').waitFor({ state: 'hidden', timeout: 60_000 });
  await say('Walls and doors go in, then every room is furnished');
  await page.locator('.toast', { hasText: 'quiet east side' }).waitFor({ timeout: 60_000 }); // all rooms done
  await wait(SHORT ? 1000 : 2000);
  await drag(await gl(0.5, 0.45), await gl(0.7, 0.47), 80);
  await wait(SHORT ? 1500 : 2500);
  if (SHORT) speedups.push([aiFrom, now() - 1, 2]);

  // 8 · Change the style of the whole home
  if (!SHORT) {
    await say('Switch the style of the whole home in one click');
    await tap('#styleBtn');
    await wait(800);
    await tap('[data-style=indochine]'); // picking a style closes the dialog
    await wait(2200);
    await tap('#styleBtn');
    await wait(800);
    await tap('[data-style=japandi]'); // back to the home's Japandi for the rest of the film
    await wait(2200);
  }

  // 9 · Lighting: plan the fittings, then dusk and warm light
  await say('See it at night — lighting is planned for you');
  const nightFrom = now() + 1;
  await tap('#lightBtn');
  await wait(700);
  await tap('#lightsAuto');
  await wait(1200);
  await glide(...(await center('#hour')));
  for (let h = 15; h <= 20.5; h += 0.25) {
    await page.locator('#hour').fill(String(h));
    await wait(110);
  }
  await wait(1200);
  if (SHORT) speedups.push([nightFrom, now() - 0.8, 1.6]);
  if (!SHORT) {
    await tap('#lightBtn');
    await tap('[data-kelvin="2700"]');
    await wait(1200);
    await page.keyboard.press('Escape');
    await wait(1200);
  }

  // 10 · Walk through (caption once the view is first-person, so it never sits over the dollhouse)
  await page.locator('#hour').fill('16');
  await say('');
  await tap('[data-view=walk]');
  await wait(1000);
  await say('Walk your client through before anything is built');
  // The walk starts facing a wall: turn into the living room first, then step forward.
  // Turning depends on how far the mouse moves, not on the pane's width: the same 260 px on every layout.
  const [cx, cy] = await gl(0.5, 0.47);
  await drag([cx + 130, cy], [cx - 130, cy], 90);
  await wait(400);
  await page.keyboard.down('w');
  await wait(900);
  await page.keyboard.up('w');
  await wait(1500);
  await say(''); // leaving the walk returns to the dollhouse: don't let the walk caption sit over it
  await wait(300);
  await page.keyboard.press('Escape');

  // 11 · Export & share
  if (!SHORT) {
    await say('Export DXF for AutoCAD, SVG or PNG — or share a link');
    await tap('[data-view=dollhouse]');
    await tap('#exportBtn');
    await wait(1500);
    await tap('[data-export=dxf]');
    await wait(1500);
    await page.keyboard.press('Escape');
    await tap('#shareBtn');
    await wait(2000);
  }

  // 12 · End card
  await say('');
  await page.evaluate(() => window.demo.card('Floorwise', 'Import · Detect · Furnish · Walk through · Export'));
  await wait(SHORT ? 2500 : 3500);
  const end = now(); // closing the page adds blank frames: the edit stops here

  await ctx.close();
  // The video input: Playwright's file, or the screencast frames, each shown until the next one arrives.
  let input = [];
  if (SCALE === 1) input = ['-i', await page.video().path()];
  else {
    const list = `${RAW}/frames.txt`;
    const start = t0 / 1000;
    const lines = frames.map(([file, t], i) => {
      const from = i ? t : start; // the first frame also covers the moments before it
      const to = frames[i + 1]?.[1] ?? start + end;
      return `file '${file.slice(RAW.length + 1)}'\nduration ${Math.max(0.001, to - from).toFixed(4)}`;
    });
    writeFileSync(list, `${lines.join('\n')}\nfile '${frames.at(-1)[0].slice(RAW.length + 1)}'\n`);
    input = ['-f', 'concat', '-safe', '0', '-i', list];
  }
  const mp4 = `${OUT}/${NAME}.mp4`;
  // Cut the recording into plain and sped-up stretches; clicks move to where their moment lands in the edit.
  const segs = [];
  let from = 0;
  for (const [a, b, f] of speedups) {
    if (a > from) segs.push([from, a, 1]);
    segs.push([a, b, f]);
    from = b;
  }
  segs.push([from, Infinity, 1]);
  const remap = (x) => segs.reduce((out, [a, b, f]) => out + Math.max(0, Math.min(x, b) - a) / f, 0);
  const filter = `${segs
    .map(([a, b, f], i) => `[0:v]trim=start=${a}${b < Infinity ? `:end=${b}` : ''},setpts=(PTS-STARTPTS)/${f}[v${i}]`)
    .join(';')};${segs.map((_, i) => `[v${i}]`).join('')}concat=n=${segs.length}:v=1:a=0,fps=30,format=yuv420p[v]`;
  const wav = `${RAW}/soundtrack.wav`;
  writeFileSync(wav, soundtrack(remap(end), clicks.map(remap)));
  try {
    execFileSync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      ...input,
      '-i',
      wav,
      '-filter_complex',
      filter,
      '-map',
      '[v]',
      '-map',
      '1:a',
      '-t',
      String(remap(end)),
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '18',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-shortest',
      '-movflags',
      '+faststart',
      mp4,
    ]);
    console.log(`Saved ${mp4}`);
  } catch (err) {
    console.log(`ffmpeg failed (brew install ffmpeg if it is missing): ${err.message}`);
  }
} finally {
  await browser.close();
  server.kill();
}
