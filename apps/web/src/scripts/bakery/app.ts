import {
  CAKES,
  FACETS,
  SHOP,
  cakeById,
  counts,
  facet,
  fold,
  option,
  priceLabel,
  readState,
  results,
  setCakes,
  setThemes,
  similar,
  values,
  writeState,
  type Cake,
  type FacetId,
  type Sort,
  type State,
} from './catalog';
import { cakeArt } from './cake-art';
import { cakesFromCsv, themesFromCsv } from './sheet';

/**
 * The catalogue UI shared by the three /tiem-banh/ designs. Each page lays out its own markup and marks the parts with
 * data attributes; this wires them up the same way everywhere:
 *   [data-bk-search] input · [data-bk-facets] filter groups · [data-bk-grid] list · [data-bk-count] · [data-bk-active]
 *   [data-bk-sort] select · [data-bk-suggest] list under the search (optional) · [data-bk-filters-toggle] (mobile)
 *   [data-bk-set="facet:value"] anywhere: show only that value, then scroll to [data-bk-scroll] if given.
 * State lives in the URL (?chu-de=cong-chua&cho-ai=be-gai&banh=M001), so staff can send a customer a ready list.
 */

export interface Options {
  /** Which filter groups to render, in order. */
  facets?: FacetId[];
  /** Start every group folded (dropdown style). */
  collapsed?: boolean;
  /** Cake pictures on a dark studio background (the dark design). */
  dark?: boolean;
}

const $ = <T extends Element>(sel: string) => document.querySelector<T>(sel);
const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);
export function mountCatalog(opts: Options = {}) {
  const arts = new Map<string, string>();
  const draw = (c: Cake) =>
    c.image
      ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" decoding="async">`
      : cakeArt(c, c.name, opts);
  const art = (c: Cake) => arts.get(c.id) ?? arts.set(c.id, draw(c)).get(c.id)!;
  const ids = opts.facets ?? FACETS.map((f) => f.id);
  const linked = new URLSearchParams(location.search); // kept: a link may name a theme that only the sheet has
  const state: State = readState(linked);
  const listeners: ((s: State) => void)[] = [];

  const search = $<HTMLInputElement>('[data-bk-search]');
  const facetsEl = $<HTMLElement>('[data-bk-facets]');
  const grid = $<HTMLElement>('[data-bk-grid]')!;
  const countEl = $<HTMLElement>('[data-bk-count]');
  const activeEl = $<HTMLElement>('[data-bk-active]');
  const sortEl = $<HTMLSelectElement>('[data-bk-sort]');
  const suggestEl = $<HTMLElement>('[data-bk-suggest]');

  // ---------- filter groups: rendered once, then only their pressed state and counts change ----------
  function renderFacets() {
    if (!facetsEl) return;
    facetsEl.innerHTML = ids
      .map((id) => {
        const f = facet(id);
        return `<details class="bk-facet" data-facet="${id}"${opts.collapsed ? '' : ' open'}>
          <summary><span>${f.label}</span><b class="bk-facet-n" hidden></b></summary>
          <div class="bk-options" role="group" aria-label="${f.label}">
            ${f.options
              .map(
                (
                  o,
                ) => `<button type="button" class="bk-opt" data-facet="${id}" data-value="${o.id}" aria-pressed="false">
                  ${o.icon ? `<span class="bk-ico" aria-hidden="true">${o.icon}</span>` : ''}<span class="bk-lbl">${o.label}</span><span class="bk-n"></span>
                </button>`,
              )
              .join('')}
          </div>
        </details>`;
      })
      .join('');
  }
  if (facetsEl) {
    renderFacets();
    facetsEl.addEventListener('click', (e) => {
      const b = (e.target as Element).closest<HTMLButtonElement>('.bk-opt');
      if (b) toggle(b.dataset.facet as FacetId, b.dataset.value!);
    });
    if (opts.collapsed) {
      // Dropdown style: opening one group closes the others; a click outside closes them all.
      facetsEl.addEventListener(
        'toggle',
        (e) => {
          const d = e.target as HTMLDetailsElement;
          if (d.open)
            for (const o of facetsEl.querySelectorAll('details[open]')) if (o !== d) o.removeAttribute('open');
        },
        true,
      );
      document.addEventListener('click', (e) => {
        if (!facetsEl.contains(e.target as Node))
          for (const o of facetsEl.querySelectorAll('details[open]')) o.removeAttribute('open');
      });
    }
  }

  // ---------- state changes ----------
  function set(f: FacetId, values: string[]) {
    if (values.length) state.sel[f] = values;
    else delete state.sel[f];
    update();
  }
  function toggle(f: FacetId, v: string) {
    const cur = state.sel[f] ?? [];
    set(f, cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
  }
  function clear() {
    state.sel = {};
    state.q = '';
    if (search) search.value = '';
    update();
  }

  search?.addEventListener('input', () => {
    state.q = search.value;
    renderSuggest();
    window.clearTimeout(searchTimer);
    // Typing re-renders without the card entrance: motion on every keystroke would be noise.
    searchTimer = window.setTimeout(() => update(false), 120);
  });
  let searchTimer = 0;
  if (search) search.value = state.q;
  search?.form?.addEventListener('submit', (e) => {
    e.preventDefault();
    hideSuggest();
    update();
    document.querySelector(search.dataset.bkScroll ?? '')?.scrollIntoView({ behavior: 'smooth' });
  });

  if (sortEl) {
    sortEl.value = state.sort;
    sortEl.addEventListener('change', () => {
      state.sort = sortEl.value as Sort;
      update();
    });
  }

  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const setter = t.closest<HTMLElement>('[data-bk-set]');
    if (setter) {
      e.preventDefault();
      const [f, v] = setter.dataset.bkSet!.split(':') as [FacetId, string];
      set(f, [v]);
      document.querySelector(setter.dataset.bkScroll ?? '')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (t.closest('[data-bk-clear]')) return clear();
    const pill = t.closest<HTMLElement>('[data-bk-remove]');
    if (pill) {
      const [f, v] = pill.dataset.bkRemove!.split(':') as [FacetId, string];
      return toggle(f, v);
    }
    const card = t.closest<HTMLElement>('[data-cake]');
    if (card) openCake(card.dataset.cake!);
    const tog = t.closest('[data-bk-filters-toggle]');
    if (tog && facetsEl) {
      const open = facetsEl.toggleAttribute('data-open');
      tog.setAttribute('aria-expanded', String(open));
    }
  });

  // ---------- search suggestions: themes, recipients and occasions whose name or keywords match ----------
  function renderSuggest() {
    if (!suggestEl) return;
    const q = fold(state.q.trim());
    if (q.length < 1) return hideSuggest();
    const hits: string[] = [];
    for (const f of FACETS) {
      if (f.id === 'gia') continue;
      for (const o of f.options)
        if (fold(`${o.label} ${o.keywords ?? ''}`).includes(q))
          hits.push(
            `<li><button type="button" data-bk-pick="${f.id}:${o.id}">${o.icon ? `<span aria-hidden="true">${o.icon}</span>` : ''}${o.label}<small>${f.label}</small></button></li>`,
          );
    }
    suggestEl.innerHTML = hits.slice(0, 6).join('');
    suggestEl.hidden = hits.length === 0;
  }
  function hideSuggest() {
    if (suggestEl) suggestEl.hidden = true;
  }
  suggestEl?.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-bk-pick]');
    if (!b) return;
    const [f, v] = b.dataset.bkPick!.split(':') as [FacetId, string];
    state.q = '';
    if (search) search.value = '';
    hideSuggest();
    toggle(f, v);
    document.querySelector(search?.dataset.bkScroll ?? '')?.scrollIntoView({ behavior: 'smooth' });
  });
  search?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideSuggest();
  });
  document.addEventListener('click', (e) => {
    if (suggestEl && !suggestEl.contains(e.target as Node) && e.target !== search) hideSuggest();
  });

  // ---------- render ----------
  let loading = false;
  function update(animate = true) {
    if (loading) {
      grid.innerHTML = `<li class="bk-empty bk-loading"><p>Đang tải mẫu bánh…</p></li>`;
      if (countEl) countEl.textContent = '';
      return;
    }
    const list = results(state);
    grid.toggleAttribute('data-enter', animate);
    grid.innerHTML = list.length
      ? list
          .map(
            (c, i) => `<li style="--i:${Math.min(i, 11)}"><button type="button" class="bk-card" data-cake="${c.id}">
              <span class="bk-art">${art(c)}</span>
              <span class="bk-meta"><span class="bk-code">${c.id}</span><span class="bk-name">${esc(c.name)}</span><span class="bk-price">${priceLabel(c)}</span></span>
            </button></li>`,
          )
          .join('')
      : `<li class="bk-empty"><p><strong>Chưa có mẫu nào khớp.</strong> Bỏ bớt một bộ lọc, hoặc nhắn tiệm: bánh nào tiệm cũng làm theo ý bạn được.</p><button type="button" class="bk-btn" data-bk-clear>Xem tất cả ${CAKES.length} mẫu</button></li>`;

    if (countEl) countEl.textContent = `${list.length} mẫu${list.length === CAKES.length ? '' : ` / ${CAKES.length}`}`;
    for (const el of document.querySelectorAll<HTMLElement>('[data-bk-theme-count]'))
      el.textContent = `${CAKES.filter((c) => c['chu-de'].includes(el.dataset.bkThemeCount!)).length} mẫu`;

    if (facetsEl)
      for (const id of ids) {
        const n = counts(state, id);
        const sel = state.sel[id] ?? [];
        const group = facetsEl.querySelector<HTMLElement>(`[data-facet="${id}"]`)!;
        const badge = group.querySelector<HTMLElement>('.bk-facet-n')!;
        badge.hidden = sel.length === 0;
        badge.textContent = String(sel.length);
        for (const b of group.querySelectorAll<HTMLButtonElement>('.bk-opt')) {
          const v = b.dataset.value!;
          const on = sel.includes(v);
          b.setAttribute('aria-pressed', String(on));
          b.querySelector('.bk-n')!.textContent = String(n.get(v) ?? 0);
          b.disabled = !on && !n.get(v);
        }
      }

    if (activeEl) {
      const pills = FACETS.flatMap((f) =>
        (state.sel[f.id] ?? []).map(
          (v) =>
            `<button type="button" class="bk-pill" data-bk-remove="${f.id}:${v}" aria-label="Bỏ lọc ${option(f.id, v)?.label}">${option(f.id, v)?.label}<span aria-hidden="true">×</span></button>`,
        ),
      );
      if (state.q.trim()) pills.unshift(`<span class="bk-pill bk-pill-q">“${esc(state.q.trim())}”</span>`);
      activeEl.innerHTML = pills.length
        ? `${pills.join('')}<button type="button" class="bk-clear" data-bk-clear>Xoá lọc</button>`
        : '';
    }

    const params = writeState(state, new URLSearchParams(location.search));
    const qs = params.toString();
    history.replaceState(null, '', `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`);
    for (const l of listeners) l(state);
  }

  // ---------- cake details ----------
  const dialog = document.createElement('dialog');
  dialog.className = 'bk-dialog';
  dialog.setAttribute('aria-labelledby', 'bk-d-title');
  document.body.append(dialog);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close(); // a click on the backdrop
    const tag = (e.target as Element).closest<HTMLElement>('[data-bk-tag]');
    if (tag) {
      const [f, v] = tag.dataset.bkTag!.split(':') as [FacetId, string];
      dialog.close();
      set(f, [v]);
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  });
  dialog.addEventListener('close', () => {
    const p = new URLSearchParams(location.search);
    p.delete('banh');
    const qs = p.toString();
    history.replaceState(null, '', `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`);
  });

  function openCake(id: string) {
    const c = cakeById(id);
    if (!c) return;
    dialog.dataset.shown = id;
    const tags = (['chu-de', 'cho-ai', 'dip', 'kieu'] as FacetId[]).flatMap((f) =>
      values(c, f).map(
        (v) =>
          `<li><button type="button" data-bk-tag="${f}:${v}">${option(f, v)?.icon ?? ''} ${option(f, v)?.label}</button></li>`,
      ),
    );
    dialog.innerHTML = `
      <form method="dialog" class="bk-d-close"><button aria-label="Đóng">×</button></form>
      <div class="bk-d-art">${art(c)}</div>
      <div class="bk-d-body">
        <p class="bk-code">Mã bánh ${c.id}</p>
        <h2 id="bk-d-title">${esc(c.name)}</h2>
        <p class="bk-d-price">Giá ${priceLabel(c)} <small>(size 16 cm, size lớn hơn tính thêm)</small></p>
        <ul class="bk-tags" aria-label="Thuộc chủ đề">${tags.join('')}</ul>
        <p class="bk-d-note">${c.note ? esc(c.note) : 'Đổi màu, đổi chữ, đổi nhân vật theo ý bạn đều được.'} ${esc(SHOP.leadTime)}.</p>
        <div class="bk-order">
          <button type="button" class="bk-btn" data-bk-contact="zalo" data-cake-order="${c.id}">Đặt mẫu ${c.id} qua Zalo</button>
          <button type="button" class="bk-btn bk-btn-ghost" data-bk-contact="messenger" data-cake-order="${c.id}">Messenger</button>
          <button type="button" class="bk-btn bk-btn-ghost" data-bk-contact="phone" data-cake-order="${c.id}">Gọi tiệm</button>
        </div>
        <p class="bk-d-hint">Tin nhắn có sẵn mã bánh, tiệm biết ngay bạn chọn mẫu nào.</p>
        <h3>Mẫu tương tự</h3>
        <ul class="bk-similar">${similar(c)
          .map(
            (s) =>
              `<li><button type="button" data-cake="${s.id}" aria-label="${esc(s.name)}, ${priceLabel(s)}">${art(s)}<span>${esc(s.name)}</span></button></li>`,
          )
          .join('')}</ul>
      </div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    const p = new URLSearchParams(location.search);
    p.set('banh', id);
    history.replaceState(null, '', `${location.pathname}?${p}${location.hash}`);
  }
  // Cards inside the dialog ("Mẫu tương tự") reuse the document click handler above.

  // ---------- ordering: the message carries the cake code, so nobody has to describe the cake again ----------
  const toast = document.createElement('div');
  toast.className = 'bk-toast';
  toast.setAttribute('role', 'status');
  document.body.append(toast);
  let toastTimer = 0;
  function say(text: string) {
    toast.textContent = text;
    toast.classList.add('on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('on'), 4200);
  }
  // ---------- contact: Zalo, Messenger and call buttons (dialog, contact block, floating bubbles) ----------
  // Zalo links cannot carry a message, so the message (with the cake code) is copied first and the customer pastes it.
  // Messenger takes it in the link. While SHOP.demo is on, nothing opens: a stranger may own a made-up number.
  document.addEventListener('click', async (e) => {
    const btn = (e.target as Element).closest<HTMLElement>('[data-bk-contact]');
    if (!btn) return;
    e.preventDefault();
    const how = btn.dataset.bkContact as 'zalo' | 'messenger' | 'phone';
    const c = cakeById(btn.dataset.cakeOrder ?? '');
    const text = c
      ? `Chào ${SHOP.name}, mình muốn đặt mẫu ${c.id} (${c.name}, ${priceLabel(c)}). Ngày nhận: … Size: … Chữ trên bánh: …`
      : `Chào ${SHOP.name}, mình muốn hỏi đặt bánh.`;
    const target =
      how === 'zalo' && SHOP.zalo
        ? `https://zalo.me/${encodeURIComponent(SHOP.zalo)}`
        : how === 'messenger' && SHOP.messenger
          ? `https://m.me/${encodeURIComponent(SHOP.messenger)}?text=${encodeURIComponent(text)}`
          : how === 'phone' && SHOP.phone
            ? `tel:${SHOP.phone.replace(/[^\d+]/g, '')}`
            : '';
    if (SHOP.demo || !target) {
      const name = { zalo: 'Zalo', messenger: 'Messenger', phone: 'số điện thoại' }[how];
      say(`Bản demo: nút này sẽ mở ${name} của tiệm khi có thông tin thật.`);
      return;
    }
    if (how !== 'phone') {
      try {
        await navigator.clipboard.writeText(text);
        if (how === 'zalo') say('Đã chép tin nhắn. Dán vào khung chat Zalo rồi gửi là xong.');
      } catch {
        /* clipboard blocked: Zalo still opens, the customer types the code */
      }
      window.open(target, '_blank', 'noopener');
    } else location.href = target;
  });

  // ---------- the shop's own themes and cakes from its Google Sheet; the samples stay when it is not set ----------
  const deep = new URLSearchParams(location.search).get('banh');
  const loaded: (() => void)[] = [];
  let ready = false;
  const done = () => {
    ready = true;
    for (const fn of loaded) fn();
  };
  const csv = (url: string) =>
    fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))));
  if (SHOP.sheetCsvUrl) {
    loading = true;
    update(false);
    Promise.all([SHOP.themesCsvUrl ? csv(SHOP.themesCsvUrl) : null, csv(SHOP.sheetCsvUrl)])
      .then(([themesCsv, cakesCsv]) => {
        if (themesCsv) {
          const themes = themesFromCsv(themesCsv);
          if (themes.length) {
            setThemes(themes); // before the cakes: they are matched to themes by name
            const fromLink = readState(linked).sel['chu-de'];
            if (fromLink && !state.sel['chu-de']) state.sel['chu-de'] = fromLink;
          }
        }
        const list = cakesFromCsv(cakesCsv);
        if (!list.length) throw new Error('empty sheet');
        setCakes(list);
        // Links may name themes the sheet no longer has.
        for (const f of ids) {
          const known = new Set(facet(f).options.map((o) => o.id));
          if (state.sel[f]) state.sel[f] = state.sel[f]!.filter((v) => known.has(v));
          if (!state.sel[f]?.length) delete state.sel[f];
        }
        arts.clear();
        loading = false;
        renderFacets();
        done(); // pages redraw their own theme links first, so update() fills in their counts
        update();
        if (deep) openCake(deep);
      })
      .catch(() => {
        loading = false;
        grid.innerHTML = `<li class="bk-empty"><p><strong>Chưa tải được danh sách bánh.</strong> Kiểm tra mạng rồi tải lại trang, hoặc nhắn tiệm để xem mẫu.</p></li>`;
      });
  } else {
    update(false);
    if (deep) openCake(deep);
    ready = true;
  }

  return {
    state,
    set,
    toggle,
    clear,
    onChange(fn: (s: State) => void) {
      listeners.push(fn);
      fn(state);
    },
    /** Runs once the shop's sheet has loaded (not at all for the built-in samples, which the page already shows). */
    onSheet(fn: () => void) {
      if (ready && SHOP.sheetCsvUrl) fn();
      else if (!ready) loaded.push(fn);
    },
    /** A theme's cover: its own photo, else the photo or drawing of its first cake. */
    cover(themeId: string) {
      const img = option('chu-de', themeId)?.image;
      if (img) return `<img src="${esc(img)}" alt="" loading="lazy" decoding="async">`;
      const c = CAKES.find((x) => x['chu-de'].includes(themeId));
      return c ? art(c) : '';
    },
  };
}
