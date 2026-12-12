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
