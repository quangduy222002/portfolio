import { FACETS, PALETTES, fold, option, type Cake, type FacetId, type Option } from './catalog';

/**
 * Reads the shop's cake list from a Google Sheet published as CSV, so staff add and edit cakes in a spreadsheet instead
 * of code. Columns are matched by name, with or without accents, in any order (docs/tiem-banh-google-sheet.md):
 *   Mã · Tên · Chủ đề · Dành cho · Dịp · Kiểu · Giá · Tầng · Màu · Ảnh · Ghi chú
 * Tags may be written as their labels ("Công chúa, Kỳ lân") or ids. Rows higher up count as more popular.
 * Themes come from their own tab (themesFromCsv): Tên · Biểu tượng · Từ khoá · Ảnh, so the shop can add one ("Hello
 * Kitty") without code.
 */

/** RFC 4180 CSV: quoted fields may hold commas, quotes ("") and line breaks. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += ch;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim()));
}

const COLUMNS: Record<string, string[]> = {
  id: ['ma', 'ma banh'],
  name: ['ten', 'ten banh'],
  'chu-de': ['chu de'],
  'cho-ai': ['danh cho', 'cho ai'],
  dip: ['dip'],
  kieu: ['kieu', 'kieu banh', 'loai'],
  price: ['gia', 'gia tu'],
  tiers: ['tang', 'so tang'],
  palette: ['mau', 'mau sac'],
  image: ['anh', 'hinh', 'hinh anh', 'link anh'],
  note: ['ghi chu', 'mo ta'],
};

const PALETTE_NAMES: Record<string, string> = {
  hong: 'pink',
  tim: 'lilac',
  'xanh mint': 'mint',
  'xanh duong': 'sky',
  do: 'red',
  nau: 'cocoa',
  vang: 'lemon',
  'xanh ngoc': 'teal',
  kem: 'cream',
  trang: 'cream',
  'xanh dam': 'navy',
  'xanh la': 'green',
};

/** "450", "450k", "450.000", "450.000đ", "1,25tr" → price in thousands of đồng. */
export function parsePrice(raw: string) {
  const s = fold(raw).replace(/\s/g, '');
  const tr = /^(\d+(?:[.,]\d+)?)(tr|trieu)/.exec(s);
  if (tr) return Math.round(Number(tr[1]!.replace(',', '.')) * 1000);
  const n = Number(s.replace(/[^\d]/g, ''));
  if (!n) return 0;
  return n >= 10000 ? Math.round(n / 1000) : n;
}

/** Labels or ids, separated by commas or semicolons, matched without accents. Unknown words are dropped. */
function tags(f: FacetId, raw: string) {
  const opts = FACETS.find((x) => x.id === f)!.options;
  return raw
    .split(/[,;\n]/)
    .map((w) => fold(w.trim()))
    .filter(Boolean)
    .map((w) => opts.find((o) => o.id === w || fold(o.label) === w || o.id === w.replace(/\s+/g, '-'))?.id)
    .filter((id): id is string => !!id);
}

/** A Google Drive share link shows a page, not an image; its thumbnail endpoint serves the picture itself. */
export function imageUrl(raw: string) {
  const url = raw.trim();
  if (!/^https:\/\//i.test(url)) return undefined;
  const drive = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/.exec(url);
  return drive ? `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1000` : url;
}

/** Header row → a reader for named columns (accents, case and spacing ignored). */
function table(text: string, columns: Record<string, string[]>) {
  const [head, ...rows] = parseCsv(text);
  const names = (head ?? []).map((h) => fold(h.trim()).replace(/\s+/g, ' '));
  const at = Object.fromEntries(
    Object.entries(columns).map(([k, aliases]) => [k, names.findIndex((n) => aliases.includes(n))]),
  );
  const cell = (r: string[], key: string) => (at[key]! >= 0 ? (r[at[key]!] ?? '').trim() : '');
  return { rows, cell };
}

/** "Hello Kitty" → "hello-kitty": the theme's id in links (?chu-de=hello-kitty). */
export const slug = (s: string) =>
  fold(s)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function themesFromCsv(text: string): Option[] {
  const { rows, cell } = table(text, {
    id: ['ma', 'ma chu de'],
    label: ['ten', 'ten chu de', 'chu de'],
    icon: ['bieu tuong', 'icon', 'emoji'],
    keywords: ['tu khoa', 'tu khoa tim kiem'],
    image: ['anh', 'anh bia', 'hinh'],
  });
  const seen = new Set<string>();
  const out: Option[] = [];
  // Theme names and icons are put into the page as HTML: drop the characters that could make them markup.
  const plain = (v: string) => v.replace(/[<>"]/g, '');
  for (const r of rows) {
    const label = plain(cell(r, 'label'));
    const id = slug(cell(r, 'id') || label);
    if (!label || !id || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      label,
      icon: plain(cell(r, 'icon')) || '🎂',
      keywords: fold(cell(r, 'keywords')).replace(/[,;]/g, ' ') || undefined,
      image: imageUrl(cell(r, 'image')),
    });
  }
  return out;
}

export function cakesFromCsv(text: string): Cake[] {
  const { rows, cell } = table(text, COLUMNS);

  const seen = new Set<string>();
  const cakes: Cake[] = [];
  rows.forEach((r, i) => {
    const id = cell(r, 'id').toUpperCase();
    const name = cell(r, 'name');
    const price = parsePrice(cell(r, 'price'));
    if (!id || !name || !price || seen.has(id)) return; // a row needs a unique code, a name and a price
    seen.add(id);
    const chuDe = tags('chu-de', cell(r, 'chu-de'));
    const kieu = tags('kieu', cell(r, 'kieu'))[0] ?? 'kem-tuoi';
    const tiers = Math.min(3, Math.max(1, Number(cell(r, 'tiers')) || 1)) as 1 | 2 | 3;
    const pal = PALETTE_NAMES[fold(cell(r, 'palette'))] ?? fold(cell(r, 'palette'));
    cakes.push({
      id,
      name,
      'chu-de': chuDe,
      'cho-ai': tags('cho-ai', cell(r, 'cho-ai')),
      dip: tags('dip', cell(r, 'dip')),
      kieu,
      price,
      tiers,
      palette: PALETTES[pal] ?? PALETTES.cream!,
      icon: (chuDe[0] && option('chu-de', chuDe[0])?.icon) || '🎂',
      popular: rows.length - i,
      image: imageUrl(cell(r, 'image')),
      note: cell(r, 'note') || undefined,
    });
  });
  return cakes;
}
