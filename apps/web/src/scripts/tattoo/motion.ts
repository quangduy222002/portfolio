/** Small DOM motion for /tattoo/: magnetic buttons, the cursor's label, and the style pills that filter the grid. */

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** `[data-magnetic]` elements lean toward a nearby pointer and spring back when it leaves. */
export function initMagnetic() {
  if (still() || !finePointer()) return;
  for (const el of document.querySelectorAll<HTMLElement>('[data-magnetic]')) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.3}px ${(e.clientY - r.top - r.height / 2) * 0.4}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  }
  // The cursor ring shows the hovered element's `data-cursor` text ("Xem" over a photo).
  const label = document.querySelector<HTMLElement>('#cursor span');
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as Element | null)?.closest?.('[data-cursor]');
    if (label) label.textContent = t?.getAttribute('data-cursor') ?? '';
  });
}

/**
 * Style pills fall into a pile when the grid comes into view, can be dragged around, and filter the grid when tapped
 * (a tap is a press that barely moved). One style at a time; tapping the active one shows everything again.
 */
export function initPills(pit: HTMLElement, count: HTMLElement) {
  const pills = [...pit.querySelectorAll<HTMLButtonElement>('.pill')];
  const items = [...document.querySelectorAll<HTMLElement>('#work .grid > li')];
  const total = count.textContent;
  let active: string | null = null;

  const filter = (style: string | null) => {
    active = style;
    let shown = 0;
    for (const li of items) {
      const on = !style || (li.dataset.tags ?? '').split('|').includes(style);
      li.hidden = !on;
      if (on) shown++;
    }
    for (const p of pills) p.setAttribute('aria-pressed', String(p.dataset.style === style));
    count.textContent = style ? `${shown} hình ${style} · bấm hình nào là ra bài trên IG` : total;
  };

  // Resting pile: spread across the pit's floor, alternate pills nudged up and tilted, as if they had just landed.
  const place = () => {
    const width = pit.clientWidth;
    let x = 0;
    let row = 0;
    pills.forEach((p, i) => {
      const w = p.offsetWidth;
      if (x + w > width) {
        x = 0;
        row++; // a full row stacks the next ones on top, like a pile
      }
      p.dataset.x = String(x);
      p.dataset.y = String(pit.clientHeight - p.offsetHeight - row * (p.offsetHeight + 4) - (i % 2 ? 10 : 0));
      p.dataset.r = String(((i * 37) % 24) - 12);
      x += w + 8;
      if (!p.dataset.moved) p.style.translate = `${p.dataset.x}px ${p.dataset.y}px`;
      if (!p.dataset.moved) p.style.rotate = `${p.dataset.r}deg`;
    });
  };
  place();
  addEventListener('resize', place);

  // Drop in once, staggered, with a bounce, when the pit scrolls into view.
  if (!still()) {
    pit.classList.add('waiting');
    new IntersectionObserver((entries, io) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      pit.classList.remove('waiting');
      pills.forEach((p, i) =>
        p.animate(
          [
            { translate: `${p.dataset.x}px -160px`, rotate: `${Number(p.dataset.r) * 4}deg`, offset: 0 },
            { translate: `${p.dataset.x}px ${p.dataset.y}px`, rotate: `${p.dataset.r}deg`, offset: 0.62 },
            { translate: `${p.dataset.x}px ${Number(p.dataset.y) - 18}px`, offset: 0.8 },
            { translate: `${p.dataset.x}px ${p.dataset.y}px`, rotate: `${p.dataset.r}deg`, offset: 1 },
          ],
          { duration: 900, delay: i * 90, easing: 'cubic-bezier(.3,0,.4,1)', fill: 'backwards' },
        ),
      );
    }).observe(pit);
  }

  for (const p of pills) {
    let start: { x: number; y: number; px: number; py: number } | null = null;
    let moved = 0;
    p.addEventListener('pointerdown', (e) => {
      const [px, py] = (p.style.translate || '0px 0px').split(' ').map(parseFloat) as [number, number];
      start = { x: e.clientX, y: e.clientY, px, py };
      moved = 0;
      p.setPointerCapture(e.pointerId);
      p.classList.add('grab');
    });
    p.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      moved = Math.max(moved, Math.hypot(dx, dy));
      if (moved < 6) return;
      // Kept inside the pit so a pill can't be lost off screen.
      const x = Math.min(pit.clientWidth - p.offsetWidth, Math.max(0, start.px + dx));
      const y = Math.min(pit.clientHeight - p.offsetHeight, Math.max(0, start.py + dy));
      p.style.translate = `${x}px ${y}px`;
      p.style.rotate = `${Math.max(-25, Math.min(25, dx * 0.15))}deg`;
      p.dataset.moved = '1';
    });
    const end = () => {
      start = null;
      p.classList.remove('grab');
    };
    p.addEventListener('pointerup', end);
    p.addEventListener('pointercancel', end);
    // Keyboard and taps arrive as clicks; a drag also ends in a click, which is ignored.
    p.addEventListener('click', () => {
      const dragged = moved >= 6;
      moved = 0; // a later keyboard press must not look like the end of this drag
      if (dragged) return;
      filter(active === p.dataset.style ? null : (p.dataset.style ?? null));
    });
  }
}
