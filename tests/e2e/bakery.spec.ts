import { expect, test, type Page } from '@playwright/test';

// /tiem-banh/: three demo designs sharing one catalogue (52 cakes) and one filter engine.
const TOTAL = 52;

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  return errors;
}

/** The page fits the viewport. Mobile Chrome widens the layout viewport to fit overflowing content, so compare against
 *  the configured viewport, not innerWidth. */
async function expectFits(page: Page) {
  const width = page.viewportSize()!.width;
  const doc = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth));
  expect(doc, 'page should not be wider than the screen').toBeLessThanOrEqual(width + 1);
}

const cards = (page: Page) => page.locator('[data-bk-grid] .bk-card');

test('bakery index links the three designs', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('tiem-banh/');
  for (const href of ['am/', 'vui/', 'tinh/'])
    await expect(page.locator(`a[href$="/tiem-banh/${href}"]`)).toBeVisible();
  await expectFits(page);
  expect(errors).toEqual([]);
});

for (const path of ['am/', 'vui/', 'tinh/']) {
  test(`bakery ${path} shows every cake, fits the screen, and searches without accents`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(`tiem-banh/${path}`);
    await expect(cards(page)).toHaveCount(TOTAL);
    await expectFits(page);
    await page.locator('[data-bk-search]').fill('be gai cong chua');
    await expect(cards(page)).toHaveCount(5);
    await expect(page).toHaveURL(/q=be\+gai\+cong\+chua/);
    expect(errors).toEqual([]);
  });
}

test('bakery filters combine, live in the URL and survive a reload', async ({ page }) => {
  await page.goto('tiem-banh/am/');
  await page.locator('[data-bk-set="chu-de:khung-long"]').first().click();
  await expect(cards(page)).toHaveCount(4);
  const opt = page.locator('.bk-opt[data-facet="kieu"][data-value="mini"]');
  if (!(await opt.isVisible())) await page.locator('[data-bk-filters-toggle]').click(); // phone: filters sit in a drawer
  await opt.click();
  await expect(cards(page)).toHaveCount(1);
  await expect(page).toHaveURL(/chu-de=khung-long&kieu=mini/);
  await page.reload();
  await expect(cards(page)).toHaveCount(1);
  await page.locator('.bk-active [data-bk-clear]').click();
  await expect(cards(page)).toHaveCount(TOTAL);
});

test('bakery finder narrows the album in three taps', async ({ page }) => {
  await page.goto('tiem-banh/vui/');
  await page.locator('.vui-choice[data-value="be-gai"]').click();
  await page.locator('.vui-choice[data-value="sinh-nhat"]').click();
  await page.locator('.vui-choice[data-value="300-500"]').click();
  await expect(page).toHaveURL(/cho-ai=be-gai&dip=sinh-nhat&gia=300-500/);
  await expect(cards(page)).toHaveCount(6);
  await expectFits(page);
});

test('bakery search suggests a theme from a nickname', async ({ page }) => {
  await page.goto('tiem-banh/tinh/');
  await page.locator('[data-bk-search]').fill('dino');
  const pick = page.locator('[data-bk-suggest] [data-bk-pick="chu-de:khung-long"]');
  await expect(pick).toBeVisible();
  await pick.click();
  await expect(page).toHaveURL(/chu-de=khung-long/);
  await expect(cards(page)).toHaveCount(4);
});

test('bakery cake dialog opens from a card and from a shared link', async ({ page }) => {
  await page.goto('tiem-banh/am/?banh=M002');
  const dialog = page.locator('dialog.bk-dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('h2')).toHaveText('Vương miện ngọc trai');
  await expect(dialog.locator('.bk-similar li')).toHaveCount(4);
  // A similar cake replaces the content in place.
  const next = dialog.locator('.bk-similar [data-cake]').first();
  const id = await next.getAttribute('data-cake');
  await next.click();
  await expect(page).toHaveURL(new RegExp(`banh=${id}`));
  await dialog.locator('.bk-d-close button').click();
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/banh=/);
});

// The shop's Google Sheet: the template in docs/ must read back as exactly the built-in sample cakes.
// eslint-disable-next-line no-empty-pattern -- Playwright requires the fixtures argument to be destructured
test('bakery sheet template reads back as the sample cakes', async ({}, info) => {
  test.skip(info.project.name !== 'desktop', 'pure parsing, once is enough');
  const { readFileSync } = await import('node:fs');
  const { cakesFromCsv, parsePrice, imageUrl } = await import('../../apps/web/src/scripts/bakery/sheet');
  const { CAKES } = await import('../../apps/web/src/scripts/bakery/catalog');
  const sheet = cakesFromCsv(readFileSync('docs/tiem-banh-mau-banh.csv', 'utf8'));
  expect(sheet).toHaveLength(CAKES.length);
  for (const [i, c] of sheet.entries()) {
    const want = CAKES[i]!;
    expect([c.id, c.name, c['chu-de'], c['cho-ai'], c.dip, c.kieu, c.price, c.tiers, c.palette]).toEqual([
      want.id,
      want.name,
      want['chu-de'],
      want['cho-ai'],
      want.dip,
      want.kieu,
      want.price,
      want.tiers,
      want.palette,
    ]);
  }
  expect([parsePrice('450k'), parsePrice('450.000đ'), parsePrice('1,25tr'), parsePrice('abc')]).toEqual([
    450, 450, 1250, 0,
  ]);
  expect(imageUrl('https://drive.google.com/file/d/AbC_1-2/view?usp=sharing')).toBe(
    'https://drive.google.com/thumbnail?id=AbC_1-2&sz=w1000',
  );
  expect(imageUrl('javascript:alert(1)')).toBeUndefined();
  // Quoted cells, a missing price and a duplicate code.
  const odd = cakesFromCsv(
    'ma,ten,gia,chu de\nA1,"Bánh ""đặc biệt"", 2 tầng",300k,"cong chua, Khủng Long"\nA2,Thiếu giá,,\nA1,Trùng,200,\n',
  );
  expect(odd.map((c) => [c.id, c.name, c.price, c['chu-de']])).toEqual([
    ['A1', 'Bánh "đặc biệt", 2 tầng', 300, ['cong-chua', 'khung-long']],
  ]);
});

// eslint-disable-next-line no-empty-pattern -- Playwright requires the fixtures argument to be destructured
test('bakery themes tab reads back as the built-in themes, and new themes need no code', async ({}, info) => {
  test.skip(info.project.name !== 'desktop', 'pure parsing, once is enough');
  const { readFileSync } = await import('node:fs');
  const { themesFromCsv, cakesFromCsv, slug } = await import('../../apps/web/src/scripts/bakery/sheet');
  const { facet, setThemes } = await import('../../apps/web/src/scripts/bakery/catalog');
  // A sheet theme's code is made from its name ("Xe ô tô" → xe-o-to), so links use readable codes.
  const builtIn = facet('chu-de').options.map((o) => [slug(o.label), o.label, o.icon]);
  const themes = themesFromCsv(readFileSync('docs/tiem-banh-mau-chu-de.csv', 'utf8'));
  expect(themes.map((o) => [o.id, o.label, o.icon])).toEqual(builtIn);

  const own = themesFromCsv('Tên,Biểu tượng,Từ khoá\nHello Kitty,🐱,"mèo, kitty"\n<b>Lạ</b>,,\nHello Kitty,🐈,\n');
  expect(own.map((o) => [o.id, o.label, o.icon])).toEqual([
    ['hello-kitty', 'Hello Kitty', '🐱'],
    ['bla-b', 'bLạ/b', '🎂'],
  ]);
  const saved = facet('chu-de').options;
  setThemes(own);
  try {
    expect(cakesFromCsv('Mã,Tên,Giá,Chủ đề\nK1,Mèo hồng,300k,hello kitty\n')[0]!['chu-de']).toEqual(['hello-kitty']);
  } finally {
    setThemes(saved);
  }
});
