/**
 * /tiem-banh/: the sample catalogue and the search behind all three designs. Pure data and functions, no DOM, so every
 * design filters the same way. The bakery (Tiệm Bánh Mây) and its cakes are made up for the demo; a real shop swaps in
 * its own list and photos.
 */

export type FacetId = 'chu-de' | 'cho-ai' | 'dip' | 'kieu' | 'gia';

export interface Option {
  id: string;
  label: string;
  /** Emoji shown on theme tiles and finder buttons, and drawn on the cake. */
  icon?: string;
  /** Extra words customers type for this option ("elsa", "dino"); they only feed search. */
  keywords?: string;
  /** Cover photo for a theme tile (from the shop's sheet). */
  image?: string;
}

export interface Facet {
  id: FacetId;
  label: string;
  options: Option[];
}

export interface Palette {
  bg: string;
  cake: string;
  cream: string;
  accent: string;
}

export interface Cake {
  id: string;
  name: string;
  'chu-de': string[];
  'cho-ai': string[];
  dip: string[];
  kieu: string;
  /** Lowest price in thousands of đồng (the 16 cm size). */
  price: number;
  tiers: 1 | 2 | 3;
  palette: Palette;
  icon: string;
  /** Higher sorts first under "Phổ biến". */
  popular: number;
  /** A photo of the cake (from the shop's sheet); without one the cake is drawn. */
  image?: string;
  /** The shop's own note for this cake, shown in the cake dialog. */
  note?: string;
}

export { SHOP } from './config';

export const PALETTES: Record<string, Palette> = {
  pink: { bg: '#fde4ea', cake: '#f6b3c4', cream: '#fff6f8', accent: '#e0567a' },
  lilac: { bg: '#ece4fb', cake: '#c7b2ee', cream: '#fbf8ff', accent: '#8a63d2' },
  mint: { bg: '#dff3ea', cake: '#9fd8bf', cream: '#f6fffb', accent: '#2f9b73' },
  sky: { bg: '#e0eefb', cake: '#9cc6ef', cream: '#f7fbff', accent: '#2f74c0' },
  red: { bg: '#fbe2dc', cake: '#e8796a', cream: '#fff7f4', accent: '#c23b2e' },
  cocoa: { bg: '#f1e6da', cake: '#a87456', cream: '#f8efe6', accent: '#5b3a28' },
  lemon: { bg: '#fdf3d4', cake: '#f4d27a', cream: '#fffbef', accent: '#c48a12' },
  teal: { bg: '#d9f1f1', cake: '#7ccacb', cream: '#f4ffff', accent: '#1f8b8d' },
  cream: { bg: '#f4eee4', cake: '#e8dcc8', cream: '#fffdf8', accent: '#9a7b52' },
  navy: { bg: '#dfe3f2', cake: '#4b5a8f', cream: '#eef1fb', accent: '#e8b84a' },
  green: { bg: '#e2f0dc', cake: '#7fb56b', cream: '#f7fff3', accent: '#c23b2e' },
};

export const FACETS: Facet[] = [
  {
    id: 'chu-de',
    label: 'Chủ đề',
    options: [
      { id: 'cong-chua', label: 'Công chúa', icon: '👑', keywords: 'elsa nang tien vuong mien princess' },
      { id: 'ky-lan', label: 'Kỳ lân', icon: '🦄', keywords: 'unicorn ngua pony' },
      { id: 'khung-long', label: 'Khủng long', icon: '🦖', keywords: 'dino dinosaur' },
      { id: 'sieu-anh-hung', label: 'Siêu anh hùng', icon: '🦸', keywords: 'nguoi nhen spiderman sieu nhan avengers' },
      { id: 'xe', label: 'Xe & ô tô', icon: '🚗', keywords: 'oto xe hoi xe cuu hoa may xuc' },
      { id: 'gau', label: 'Gấu & thú cưng', icon: '🧸', keywords: 'gau bong meo cun con vat' },
      { id: 'hoa', label: 'Hoa', icon: '🌸', keywords: 'hoa hong tulip flower' },
      { id: 'cau-vong', label: 'Cầu vồng', icon: '🌈', keywords: 'sac mau rainbow' },
      { id: 'dai-duong', label: 'Đại dương', icon: '🐠', keywords: 'ca map baby shark nang tien ca bien' },
      { id: 'bong-da', label: 'Bóng đá', icon: '⚽', keywords: 'the thao football' },
      { id: 'trai-tim', label: 'Trái tim', icon: '❤️', keywords: 'tinh yeu heart' },
      { id: 'vu-tru', label: 'Vũ trụ', icon: '🚀', keywords: 'phi hanh gia ten lua hanh tinh' },
      { id: 'trai-cay', label: 'Trái cây', icon: '🍓', keywords: 'dau tay xoai trai cay tuoi' },
      { id: 'giang-sinh', label: 'Giáng sinh', icon: '🎄', keywords: 'noel ong gia christmas' },
      { id: 'toi-gian', label: 'Tối giản', icon: '✨', keywords: 'don gian sang trong hien dai' },
    ],
  },
  {
    id: 'cho-ai',
    label: 'Dành cho',
    options: [
      { id: 'be-gai', label: 'Bé gái', icon: '👧' },
      { id: 'be-trai', label: 'Bé trai', icon: '👦' },
      { id: 'nguoi-lon', label: 'Người lớn', icon: '🧑' },
      { id: 'nguoi-yeu', label: 'Người yêu', icon: '💑', keywords: 'vo chong ban gai ban trai' },
      { id: 'ong-ba', label: 'Bố mẹ & ông bà', icon: '👵', keywords: 'bo me ong ba mung tho' },
    ],
  },
  {
    id: 'dip',
    label: 'Dịp',
    options: [
      { id: 'sinh-nhat', label: 'Sinh nhật', icon: '🎂' },
      { id: 'thoi-noi', label: 'Thôi nôi & đầy tháng', icon: '🍼', keywords: 'day thang' },
      { id: 'ky-niem', label: 'Kỷ niệm', icon: '💍', keywords: 'ngay cuoi anniversary' },
      { id: 'ngay-phu-nu', label: '8/3 & 20/10', icon: '💐', keywords: '8-3 20-10 phu nu' },
      { id: 'le-tet', label: 'Lễ & Tết', icon: '🎉', keywords: 'noel tet trung thu khai truong' },
    ],
  },
  {
    id: 'kieu',
    label: 'Kiểu bánh',
    options: [
      { id: 'kem-tuoi', label: 'Kem tươi' },
      { id: 'mousse', label: 'Mousse' },
      { id: 'tao-hinh', label: 'Tạo hình' },
      { id: 'banh-tang', label: 'Bánh tầng' },
      { id: 'mini', label: 'Bánh mini (bento)', keywords: 'bento nho' },
      { id: 'cupcake', label: 'Set cupcake', keywords: 'banh nho set' },
    ],
  },
  {
    id: 'gia',
    label: 'Ngân sách',
    options: [
      { id: 'duoi-300', label: 'Dưới 300k' },
      { id: '300-500', label: '300k – 500k' },
      { id: '500-1000', label: '500k – 1 triệu' },
      { id: 'tren-1000', label: 'Trên 1 triệu' },
    ],
  },
];

export const facet = (id: FacetId) => FACETS.find((f) => f.id === id)!;
export const option = (f: FacetId, id: string) => facet(f).options.find((o) => o.id === id);

export function priceBand(price: number) {
  return price < 300 ? 'duoi-300' : price < 500 ? '300-500' : price < 1000 ? '500-1000' : 'tren-1000';
}

/** The facet values one cake carries (price becomes its band). */
export function values(cake: Cake, f: FacetId): string[] {
  if (f === 'gia') return [priceBand(cake.price)];
  if (f === 'kieu') return [cake.kieu];
  return cake[f];
}

// [name, chủ đề, dành cho, dịp, kiểu, giá từ (k), tầng, bảng màu]
type Row = [string, string, string, string, string, number, (1 | 2 | 3)?, string?];
const ROWS: Row[] = [
  ['Công chúa váy hồng', 'cong-chua', 'be-gai', 'sinh-nhat', 'tao-hinh', 450, 1, 'pink'],
  ['Vương miện ngọc trai', 'cong-chua toi-gian', 'be-gai nguoi-lon', 'sinh-nhat', 'kem-tuoi', 380, 1, 'cream'],
  ['Lâu đài công chúa 2 tầng', 'cong-chua', 'be-gai', 'sinh-nhat thoi-noi', 'banh-tang', 1250, 2, 'pink'],
  ['Nàng tiên băng giá', 'cong-chua', 'be-gai', 'sinh-nhat', 'tao-hinh', 520, 1, 'sky'],
  ['Kỳ lân sừng vàng', 'ky-lan', 'be-gai', 'sinh-nhat', 'tao-hinh', 480, 1, 'lilac'],
  ['Kỳ lân cầu vồng', 'ky-lan cau-vong', 'be-gai', 'sinh-nhat', 'kem-tuoi', 360, 1, 'lilac'],
  ['Kỳ lân mây hồng 2 tầng', 'ky-lan', 'be-gai', 'thoi-noi sinh-nhat', 'banh-tang', 1100, 2, 'pink'],
  ['Set cupcake kỳ lân', 'ky-lan', 'be-gai', 'sinh-nhat', 'cupcake', 240, 1, 'lilac'],
  ['Khủng long xanh lá', 'khung-long', 'be-trai', 'sinh-nhat', 'tao-hinh', 460, 1, 'mint'],
  ['Khủng long núi lửa', 'khung-long', 'be-trai', 'sinh-nhat', 'kem-tuoi', 390, 1, 'green'],
  ['Thế giới khủng long 2 tầng', 'khung-long', 'be-trai', 'sinh-nhat thoi-noi', 'banh-tang', 1150, 2, 'mint'],
  ['Bento khủng long mini', 'khung-long', 'be-trai', 'sinh-nhat', 'mini', 190, 1, 'mint'],
  ['Siêu anh hùng nhện đỏ', 'sieu-anh-hung', 'be-trai', 'sinh-nhat', 'tao-hinh', 490, 1, 'red'],
  ['Khiên siêu anh hùng', 'sieu-anh-hung', 'be-trai', 'sinh-nhat', 'kem-tuoi', 370, 1, 'sky'],
  ['Biệt đội anh hùng 2 tầng', 'sieu-anh-hung', 'be-trai', 'sinh-nhat', 'banh-tang', 1200, 2, 'red'],
  ['Xe cứu hoả', 'xe', 'be-trai', 'sinh-nhat', 'tao-hinh', 470, 1, 'red'],
  ['Ô tô đua xanh', 'xe', 'be-trai', 'sinh-nhat', 'kem-tuoi', 350, 1, 'sky'],
  ['Máy xúc công trường', 'xe', 'be-trai', 'sinh-nhat thoi-noi', 'tao-hinh', 510, 1, 'lemon'],
  ['Gấu nâu ôm bánh', 'gau', 'be-gai be-trai', 'thoi-noi sinh-nhat', 'tao-hinh', 430, 1, 'cocoa'],
  ['Gấu trắng thôi nôi', 'gau', 'be-gai be-trai', 'thoi-noi', 'kem-tuoi', 340, 1, 'cream'],
  ['Mèo con tai hồng', 'gau', 'be-gai', 'sinh-nhat', 'mini', 210, 1, 'pink'],
  ['Cún con 2 tầng', 'gau', 'be-trai be-gai', 'thoi-noi', 'banh-tang', 980, 2, 'lemon'],
  ['Set cupcake thú cưng', 'gau', 'be-gai be-trai', 'sinh-nhat', 'cupcake', 260, 1, 'cocoa'],
  ['Vườn hoa hồng', 'hoa', 'nguoi-lon ong-ba', 'sinh-nhat ngay-phu-nu', 'kem-tuoi', 420, 1, 'pink'],
  ['Hoa tulip pastel', 'hoa', 'nguoi-lon nguoi-yeu', 'ngay-phu-nu sinh-nhat', 'kem-tuoi', 390, 1, 'lilac'],
  ['Giỏ hoa cupcake', 'hoa', 'nguoi-lon', 'ngay-phu-nu', 'cupcake', 280, 1, 'pink'],
  ['Bento hoa nhí', 'hoa toi-gian', 'nguoi-yeu nguoi-lon', 'ngay-phu-nu ky-niem', 'mini', 180, 1, 'cream'],
  ['Hoa mẫu đơn mừng thọ', 'hoa', 'ong-ba', 'sinh-nhat', 'banh-tang', 1050, 2, 'red'],
  ['Cầu vồng sắc màu', 'cau-vong', 'be-gai be-trai', 'sinh-nhat', 'kem-tuoi', 340, 1, 'lemon'],
  ['Mây và cầu vồng 3 tầng', 'cau-vong', 'be-gai', 'thoi-noi', 'banh-tang', 1600, 3, 'sky'],
  ['Cá mập con', 'dai-duong', 'be-trai', 'sinh-nhat', 'tao-hinh', 440, 1, 'teal'],
  ['Nàng tiên cá', 'dai-duong cong-chua', 'be-gai', 'sinh-nhat', 'tao-hinh', 530, 1, 'teal'],
  ['Đáy biển 2 tầng', 'dai-duong', 'be-trai be-gai', 'sinh-nhat', 'banh-tang', 1180, 2, 'teal'],
  ['Sân bóng xanh', 'bong-da', 'be-trai nguoi-lon', 'sinh-nhat', 'tao-hinh', 460, 1, 'green'],
  ['Áo đấu số 10', 'bong-da', 'nguoi-lon be-trai', 'sinh-nhat', 'kem-tuoi', 380, 1, 'red'],
  ['Trái tim nhung đỏ', 'trai-tim', 'nguoi-yeu', 'ky-niem ngay-phu-nu', 'mousse', 360, 1, 'red'],
  ['Tim hồng kỷ niệm', 'trai-tim', 'nguoi-yeu', 'ky-niem', 'kem-tuoi', 330, 1, 'pink'],
  ['Bento tim nhỏ', 'trai-tim', 'nguoi-yeu', 'ky-niem ngay-phu-nu', 'mini', 170, 1, 'red'],
  ['Phi hành gia', 'vu-tru', 'be-trai', 'sinh-nhat', 'tao-hinh', 500, 1, 'navy'],
  ['Hành tinh xoay', 'vu-tru', 'be-trai nguoi-lon', 'sinh-nhat', 'mousse', 420, 1, 'navy'],
  ['Tên lửa 2 tầng', 'vu-tru', 'be-trai', 'sinh-nhat', 'banh-tang', 1080, 2, 'navy'],
  ['Dâu tây kem tươi', 'trai-cay', 'nguoi-lon ong-ba', 'sinh-nhat', 'kem-tuoi', 320, 1, 'pink'],
  ['Mousse xoài chanh dây', 'trai-cay', 'nguoi-lon', 'sinh-nhat ky-niem', 'mousse', 390, 1, 'lemon'],
  ['Trái cây nhiệt đới', 'trai-cay', 'nguoi-lon ong-ba', 'sinh-nhat le-tet', 'kem-tuoi', 360, 1, 'lemon'],
  ['Cây thông Noel', 'giang-sinh', 'be-gai be-trai nguoi-lon', 'le-tet', 'tao-hinh', 450, 1, 'green'],
  ['Ông già tuyết', 'giang-sinh', 'be-trai be-gai', 'le-tet', 'kem-tuoi', 340, 1, 'red'],
  ['Set cupcake Giáng sinh', 'giang-sinh', 'nguoi-lon', 'le-tet', 'cupcake', 250, 1, 'green'],
  ['Kem bơ tối giản', 'toi-gian', 'nguoi-lon', 'sinh-nhat ky-niem', 'kem-tuoi', 290, 1, 'cream'],
  ['Mousse socola đen', 'toi-gian', 'nguoi-lon nguoi-yeu', 'sinh-nhat ky-niem', 'mousse', 380, 1, 'cocoa'],
  ['Trắng ngà 3 tầng', 'toi-gian hoa', 'nguoi-yeu nguoi-lon', 'ky-niem', 'banh-tang', 1900, 3, 'cream'],
  ['Mừng thọ ông bà', 'toi-gian', 'ong-ba', 'sinh-nhat le-tet', 'kem-tuoi', 410, 1, 'lemon'],
  ['Bento chữ viết tay', 'toi-gian', 'nguoi-yeu nguoi-lon', 'sinh-nhat ky-niem', 'mini', 160, 1, 'cream'],
];

const split = (s: string) => s.split(' ').filter(Boolean);

/** The cakes on show: the samples below until the shop's sheet loads (setCakes). */
/** Sample photos (openly licensed, credited in /tiem-banh/anh/); the shop's sheet brings its own. */
const PHOTOS = `${import.meta.env?.BASE_URL?.replace(/\/?$/, '/') ?? '/'}tiem-banh/anh/`;

export let CAKES: Cake[] = ROWS.map(([name, themes, who, when, kieu, price, tiers = 1, pal = 'cream'], i) => {
  const chuDe = split(themes);
  const id = `M${String(i + 1).padStart(3, '0')}`;
  return {
    id,
    image: `${PHOTOS}${id.toLowerCase()}.jpg`,
    name,
    'chu-de': chuDe,
    'cho-ai': split(who),
    dip: split(when),
    kieu,
    price,
    tiers,
    palette: PALETTES[pal]!,
    icon: option('chu-de', chuDe[0]!)?.icon ?? '🎂',
    // Deterministic spread so "Phổ biến" is not the authoring order.
    popular: (i * 37) % 53,
  };
});

/** Lower-case, strip Vietnamese marks and đ: "Bé Gái" and "be gai" match. */
export function fold(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
}

const indexOf = (list: Cake[]) =>
  new Map(
    list.map((c) => {
      const words = [c.id, c.name];
      for (const f of FACETS)
        for (const v of values(c, f.id)) {
          const o = option(f.id, v);
          if (o && f.id !== 'gia') words.push(o.label, o.keywords ?? '');
        }
      return [c.id, fold(words.join(' '))];
    }),
  );
let haystack = indexOf(CAKES);

/** Replace the themes (the shop's sheet). Call before setCakes: cakes are matched to themes by name. */
export function setThemes(list: Option[]) {
  facet('chu-de').options = list;
}

/** Replace the cakes on show (the shop's sheet) and rebuild the search index. */
export function setCakes(list: Cake[]) {
  CAKES = list;
  haystack = indexOf(list);
}

export type Selection = Partial<Record<FacetId, string[]>>;
export type Sort = 'pho-bien' | 'gia-tang' | 'gia-giam';
export interface State {
  q: string;
  sel: Selection;
  sort: Sort;
}

export const emptyState = (): State => ({ q: '', sel: {}, sort: 'pho-bien' });

/** Every word of the query must appear somewhere in the cake's text (name, code, tags, keywords). */
export function matchesQuery(cake: Cake, q: string) {
  const words = fold(q).split(/\s+/).filter(Boolean);
  const text = haystack.get(cake.id)!;
  return words.every((w) => text.includes(w));
}

/** Options inside a facet are OR (bé gái or bé trai), facets combine with AND. `skip` leaves one facet out (counts). */
export function matches(cake: Cake, s: State, skip?: FacetId) {
  if (!matchesQuery(cake, s.q)) return false;
  for (const f of FACETS) {
    const want = s.sel[f.id];
    if (f.id === skip || !want?.length) continue;
    const have = values(cake, f.id);
    if (!want.some((v) => have.includes(v))) return false;
  }
  return true;
}

export function results(s: State) {
  const list = CAKES.filter((c) => matches(c, s));
  if (s.sort === 'gia-tang') return list.sort((a, b) => a.price - b.price);
  if (s.sort === 'gia-giam') return list.sort((a, b) => b.price - a.price);
  return list.sort((a, b) => b.popular - a.popular);
}

/** How many cakes each option would show, given every other active filter. */
export function counts(s: State, f: FacetId) {
  const out = new Map<string, number>();
  for (const c of CAKES) if (matches(c, s, f)) for (const v of values(c, f)) out.set(v, (out.get(v) ?? 0) + 1);
  return out;
}

/** Cakes sharing the most theme, recipient and occasion tags with this one. */
export function similar(cake: Cake, n = 4) {
  const tags = (c: Cake) => [...c['chu-de'], ...c['cho-ai'], ...c.dip];
  const mine = new Set(tags(cake));
  return CAKES.filter((c) => c.id !== cake.id)
    .map((c) => ({ c, score: tags(c).filter((t) => mine.has(t)).length * 10 + c.popular / 100 }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.c);
}

export const vnd = new Intl.NumberFormat('vi-VN');
export const priceLabel = (c: Cake) => `từ ${vnd.format(c.price * 1000)}đ`;

const SORTS: Sort[] = ['pho-bien', 'gia-tang', 'gia-giam'];

/** URL ⇄ state, so a filtered list ("bé gái, công chúa, dưới 500k") can be sent to a customer as a link. */
export function readState(params: URLSearchParams): State {
  const s = emptyState();
  s.q = params.get('q') ?? '';
  const sort = params.get('sap-xep') as Sort | null;
  if (sort && SORTS.includes(sort)) s.sort = sort;
  for (const f of FACETS) {
    const known = params
      .get(f.id)
      ?.split(',')
      .filter((v) => f.options.some((o) => o.id === v));
    if (known?.length) s.sel[f.id] = known;
  }
  return s;
}

export function writeState(s: State, params = new URLSearchParams()) {
  for (const key of ['q', 'sap-xep', ...FACETS.map((f) => f.id)]) params.delete(key);
  if (s.q.trim()) params.set('q', s.q.trim());
  for (const f of FACETS) if (s.sel[f.id]?.length) params.set(f.id, s.sel[f.id]!.join(','));
  if (s.sort !== 'pho-bien') params.set('sap-xep', s.sort);
  return params;
}

export const cakeById = (id: string) => CAKES.find((c) => c.id === id);
