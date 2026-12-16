/**
 * Small hero-section motion for the portfolio home: a word that cycles in the headline and a light that follows
 * the pointer over cards. Plain DOM, no three.js, so it is safe to run before first paint.
 */

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Cycles the words in `data-words` inside `el`, blurring one out and the next in. The first word stays in the HTML,
 * so the headline reads correctly without JavaScript; screen readers get a static copy (the element is aria-hidden).
 * Runs only while the element is on screen and the tab is visible.
 */
export function initWordRotator(el: HTMLElement | null, every = 2600) {
  if (!el || reduceMotion()) return;
  const words = (el.dataset.words ?? '').split('|').filter(Boolean);
  if (words.length < 2) return;
  let i = 0;
  let timer = 0;
  let onScreen = false;

  const swap = () => {
    el.classList.add('out');
    window.setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i]!;
      el.classList.remove('out');
      el.classList.add('in');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('in')));
    }, 420);
  };
  const sync = () => {
    const run = onScreen && !document.hidden;
    if (run && !timer) timer = window.setInterval(swap, every);
    else if (!run && timer) {
      clearInterval(timer);
      timer = 0;
    }
  };
  new IntersectionObserver(([e]) => {
    onScreen = !!e?.isIntersecting;
    sync();
  }).observe(el);
  document.addEventListener('visibilitychange', sync);
}

/** Sets `--mx`/`--my` on the `[data-spot]` card under a fine pointer so CSS can draw a light that follows it. */
export function initSpotlight(root: HTMLElement | null) {
  if (!root || matchMedia('(hover: none)').matches) return;
  root.addEventListener(
    'pointermove',
    (e) => {
      const card = (e.target as Element).closest<HTMLElement>('[data-spot]');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}
