import { test, expect } from './fixtures';

test('WhatsApp hint waits until the selector is off screen', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones have no selector');
  await page.goto('/');
  await expect(page.locator('.fx-hero[data-scene="live"]')).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(3_000);
  // Not a retrying assertion: the hint also closes by itself
  expect(await page.locator('.fx-wa-hint').count()).toBe(0);
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('.fx-wa-hint')).toBeVisible();
  await expect(page.locator('.fx-wa-hint')).toHaveCount(0, { timeout: 10_000 });
});

for (const [name, width, height] of [
  ['scrolling down to it', 900, 700],
  ['scrolling back up to it', 1440, 900],
] as const) {
  test(`WhatsApp hint closes when ${name} shows the selector`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'Phones have no selector');
    test.slow();
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.locator('.fx-hero[data-scene="live"]')).toBeVisible({ timeout: 15_000 });
    if (width === 1440) await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
    await expect(page.locator('.fx-wa-hint')).toBeVisible();
    await page.locator('.fx-pick').evaluate((selector) => selector.scrollIntoView({ block: 'end', behavior: 'instant' }));
    // Well before the hint closes by itself
    await expect(page.locator('.fx-wa-hint')).toHaveCount(0, { timeout: 1_500 });
  });
}

test('WhatsApp hint opens by itself on pages without the figure', async ({ page }) => {
  await page.goto('/nosotros');
  await expect(page.locator('.fx-wa-hint')).toBeVisible();
  await expect(page.locator('.fx-wa-hint')).toHaveCount(0, { timeout: 10_000 });
});
