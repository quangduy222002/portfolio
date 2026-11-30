/**
 * Ink-bleed seams between dark and light sections: an SVG ink edge (turbulence-displaced) whose drips run further
 * as the seam crosses the screen. Plain DOM, no three.js, so it runs with the first paint.
 */
export function initBleeds() {
  const seams = [...document.querySelectorAll<HTMLElement>('.bleed')].map((el) => ({
    el,
    body: el.querySelector<SVGRectElement>('.bleed-body')!,
    drips: [...el.querySelectorAll<SVGRectElement>('.bleed-drip')].map((d) => ({ d, max: Number(d.dataset.len) })),
  }));
  if (!seams.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let queued = false;
  const update = () => {
    queued = false;
    for (const s of seams) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      // 0 when the seam enters at the bottom of the screen, 1 when it reaches the top third.
      const p = still ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)));
      s.body.setAttribute('height', String(40 + p * 50));
      for (const { d, max } of s.drips) d.setAttribute('height', String(40 + p * max));
    }
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}
