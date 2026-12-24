import { test, expect } from './fixtures';

test('hero keeps its copy and fits every width', async ({ page }) => {
  for (const width of [360, 390, 768, 821, 980, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Soluciones TI para Pymes y empresas.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px`).toBe(true);
    const cut = await page.locator('#inicio :is(h1, p, a, button)').evaluateAll((elements) =>
      elements
        .filter((element) => element.getClientRects().length > 0)
        .filter((element) => {
          const { left, right } = element.getBoundingClientRect();
          return left < 0 || right > innerWidth;
        })
        .map((element) => element.textContent?.trim()),
    );
    expect(cut, `cut off at ${width}px`).toEqual([]);
  }
});

test('quote button opens the modal', async ({ page }) => {
  await page.goto('/');
  // The modal is a client:idle island: clicks before hydration have no listener.
  await page.locator('astro-island[component-url*="ContactModal"]:not([ssr])').waitFor({ state: 'attached' });
  await page.locator('[data-contact]:visible').first().click();
  await expect(page.getByRole('dialog', { name: 'Solicitar cotización' })).toBeVisible();
});
