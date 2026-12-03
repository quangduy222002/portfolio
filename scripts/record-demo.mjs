// Records a ~75 s client demo of /studio/ (Floorwise) as docs/demo/floorwise-demo.mp4 (1920×1080).
// Usage: npm run build -w @meridian/web && node scripts/record-demo.mjs   (needs ffmpeg on PATH for the .mp4)
// The "Furnish with AI" answer is a fixed layout served in place of the Anthropic API, so every take is the same.
import { chromium } from '@playwright/test';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readdirSync, renameSync, writeFileSync } from 'node:fs';

const OUT = 'docs/demo';
const RAW = `${OUT}/raw`;
const W = 1920;
const H = 1080;
const URL = 'http://localhost:4321/portfolio/studio/';

// The fixed "AI" layout for the open living/kitchen room of the sample flat (plan metres, see the room's walls).
const LAYOUT = {
  summary:
    'Kitchen and dining sit by the entrance and the north windows; the living group faces a TV wall with east light from the side, leaving a clear route to the balcony.',
  items: [
    { type: 'kitchen', x: 1.19, z: 5.25, rot: 270 },
    { type: 'dining', x: 2.12, z: 2.9, rot: 0 },
    { type: 'pendant', x: 2.12, z: 2.9, rot: 0 },
    { type: 'tv', x: 7.3, z: 2.33, rot: 0 },
    { type: 'sofa', x: 6.9, z: 5.0, rot: 180 },
    { type: 'rug', x: 6.9, z: 4.25, rot: 0 },
    { type: 'coffee', x: 6.9, z: 3.95, rot: 0 },
    { type: 'armchair', x: 8.85, z: 3.6, rot: 90 },
    { type: 'lamp', x: 9.1, z: 2.4, rot: 0 },
    { type: 'plant', x: 5.95, z: 2.4, rot: 0 },
    { type: 'bookshelfLow', x: 4.6, z: 7.46, rot: 180 },
    { type: 'plantPalm', x: 7.55, z: 7.15, rot: 0 },
    { type: 'shoe', x: 2.4, z: 7.46, rot: 180 },
    { type: 'ceilingLight', x: 6.9, z: 3.9, rot: 0 },
    { type: 'ceilingLight', x: 4.3, z: 5.8, rot: 0 },
  ],
};

// Caption bar, title card and a visible cursor, kept in the top layer (above modal dialogs) as manual popovers.
function overlay() {
  addEventListener('DOMContentLoaded', () => {
    const css = document.createElement('style');
    css.textContent = `
      .demo-ov{position:fixed;inset:auto;margin:0;border:0;padding:0;background:none;overflow:visible;pointer-events:none}
      #demoCap{left:50%;bottom:44px;transform:translateX(-50%);background:rgba(17,19,23,.88);color:#fff;
        font:600 30px/1.3 Inter,system-ui,sans-serif;padding:16px 30px;border-radius:14px;white-space:nowrap;
        transition:opacity .35s;opacity:0}
      #demoCap.on{opacity:1}
      #demoCard{inset:0;width:100vw;height:100vh;background:#111317;color:#fff;display:grid;place-content:center;
        text-align:center;font-family:Inter,system-ui,sans-serif;transition:opacity .6s}
      #demoCard h1{font-size:88px;margin:0 0 12px;letter-spacing:-.02em}
      #demoCard p{font-size:34px;margin:0;color:#b9c0cc}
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
  args: ['--ignore-gpu-blocklist', '--use-angle=metal'],
});
try {
  const ctx = await browser.newContext({
    viewport: { width: W, height: H },
    recordVideo: { dir: RAW, size: { width: W, height: H } },
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await ctx.newPage();
  const t0 = Date.now(); // the video starts with the page
  const clicks = []; // seconds into the video, for the click sounds
  await page.exposeFunction('demoClick', () => clicks.push((Date.now() - t0) / 1000));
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
    await new Promise((r) => setTimeout(r, 2500)); // let "Arranging the room…" show
    await route.fulfill({
      status: 200,
      headers: { ...cors, 'content-type': 'application/json' },
      body: JSON.stringify({
        id: 'msg_demo',
        type: 'message',
        role: 'assistant',
        model: 'claude-opus-5-5',
        content: [{ type: 'text', text: JSON.stringify(LAYOUT) }],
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
  // Plan metres → screen, for the workspace's first fit of the sample flat at 1920×1080.
  const plan = (x, z) => [x * 90.3 - 15.4, z * 90.3 + 137.6];

  // 1 · Title card while the page loads
  await page.goto(URL);
  await page.locator('#viewer.ready').waitFor({ state: 'attached', timeout: 60_000 });
  await wait(2500);
  await page.evaluate(() => window.demo.card());
  await glide(W / 2, H / 2 + 120, 5);
  await say('Start from the architect’s PDF or DXF drawing');
  await wait(1500);

  // 2 · Sample PDF, pick the floor-plan sheet
  await tap('#sampleBtn');
  await page.locator('#pages .page').first().waitFor({ timeout: 60_000 });
  await say('Every sheet in the set is read');
  await wait(2000);
  await tap('#pages .page');
  await page.locator('#stepSelect').waitFor({ timeout: 60_000 });
  await page.waitForFunction(() => /\d/.test(document.querySelector('#sheet')?.getAttribute('data-view') ?? ''));
  await wait(800);

  // 3 · Box the flat on the sheet
  await say('Box the flat — scale and real dimensions come from the drawing');
  const [s, ox, oy] = (await page.locator('#sheet').getAttribute('data-view')).split(' ').map(Number);
  const bb = await page.locator('#sheet').boundingBox();
  const at = (x, y) => [bb.x + x * s + ox, bb.y - y * s + oy];
  await drag(at(52, 488), at(530, 85), 90);
  await wait(2500);

  // 4 · Detect
  await tap('#detectBtn');
  await say('Reading the drawing…');
  await page.waitForSelector('#app[data-stage=workspace]', { timeout: 60_000 });
  await say('Walls, doors, windows and rooms are found automatically');
  await page.locator('.toast').waitFor({ timeout: 30_000 });
  await wait(4500);

  // 5 · Edit like CAD: draw a partition, then undo it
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

  // 6 · 3D, dollhouse, orbit the camera
  await say('Every change is live in 3D');
  await tap('[data-view=dollhouse]');
  await wait(600);
  await drag([1400, 520], [1650, 500], 80);
  await wait(1500);

  // 7 · Furnish with AI
  await say('AI furnishes a room by how it is used');
  await tap('#aiBtn');
  await page.locator('#aiRoom').selectOption({ index: 0 });
  await page.locator('#aiStyle').selectOption('scandinavian');
  await tap('#aiPrompt');
  await page.locator('#aiPrompt').fill('');
  await page.keyboard.type('Open living, kitchen and dining for a young couple', { delay: 35 });
  await wait(500);
  await tap('#aiGo');
  await page.locator('#aiDlg').waitFor({ state: 'hidden', timeout: 60_000 });
  await page.locator('#plan').press('Escape'); // drop the room selection so its panel doesn't cover the plan
  await wait(3500);

  // 8 · Change the style of the whole home
  await say('Switch the style of the whole home in one click');
  await tap('#styleBtn');
  await wait(800);
  await tap('[data-style=japandi]'); // picking a style closes the dialog
  await wait(2200);
  await tap('#styleBtn');
  await wait(800);
  await tap('[data-style=indochine]');
  await wait(2200);

  // 9 · Lighting: plan the fittings, then dusk and warm light
  await say('See it at night — lighting is planned for you');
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
  await tap('#lightBtn');
  await tap('[data-kelvin="2700"]');
  await wait(1200);
  await page.keyboard.press('Escape');
  await wait(1200);

  // 10 · Walk through
  await say('Walk your client through before anything is built');
  await page.locator('#hour').fill('16');
  await tap('[data-view=walk]');
  await wait(1000);
  // The walk starts facing a wall: turn into the living room first, then step forward.
  await drag([1400, 540], [1150, 540], 90);
  await wait(400);
  await page.keyboard.down('w');
  await wait(2500);
  await page.keyboard.up('w');
  await drag([1400, 540], [1300, 540], 60);
  await wait(1500);
  await page.keyboard.press('Escape');

  // 11 · Export & share
  await say('Export DXF for AutoCAD, SVG or PNG — or share a link');
  await tap('[data-view=dollhouse]');
  await tap('#exportBtn');
  await wait(1500);
  await tap('[data-export=dxf]');
  await wait(1500);
  await page.keyboard.press('Escape');
  await tap('#shareBtn');
  await wait(2000);

  // 12 · End card
  await say('');
  await page.evaluate(() => window.demo.card('Floorwise', 'Import · Detect · Furnish · Walk through · Export'));
  await wait(3500);

  await ctx.close();
  const video = await page.video().path();
  const mp4 = `${OUT}/floorwise-demo.mp4`;
  const wav = `${RAW}/soundtrack.wav`;
  writeFileSync(wav, soundtrack((Date.now() - t0) / 1000 + 1, clicks));
  try {
    execFileSync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      '-i',
      video,
      '-i',
      wav,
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
  } catch {
    renameSync(video, `${OUT}/floorwise-demo.webm`);
    console.log(`ffmpeg not found: saved ${OUT}/floorwise-demo.webm`);
  }
} finally {
  await browser.close();
  server.kill();
}
