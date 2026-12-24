import { gzipSync } from 'node:zlib';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';

const SCENE_CHUNK = /\/_astro\/scene\.[^/]+\.js$/;
const BUDGET = 180 * 1024;

const live = (page: Page) => page.locator('.fx-hero[data-scene="live"]');
const picker = (page: Page) => page.getByRole('group', { name: 'Ver cada servicio en 3D' });
const pressed = (page: Page) => page.locator('.fx-pick [aria-pressed="true"]');

/** The scene is off but the figure's place stays: the image fills it. */
async function expectImage(page: Page) {
  await expect(live(page)).toHaveCount(0);
  await expect(page.locator('.fx-stage img')).toHaveCSS('opacity', '1');
  await expect(page.locator('.fx-pick')).toBeHidden();
}

/** Phones and reduced motion keep the service cards. */
async function expectCards(page: Page) {
  await expect(live(page)).toHaveCount(0);
  await expect(page.locator('.fx-figure')).toBeHidden();
  await expect(page.locator('.fx-chip')).toHaveCount(6);
  await expect(page.locator('.fx-chips')).toBeVisible();
}

test.describe('desktop', () => {
  test.skip(({ isMobile }) => isMobile, 'The scene never runs on phones');
  // Software WebGL is slow, and several scenes run at once.
  test.slow();

  test('loads after the page and shows the selector', async ({ page, localErrors }) => {
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    await expect(picker(page)).toBeVisible();
    await expect(page.locator('.fx-stage canvas')).toHaveCSS('opacity', '1');
    await expect(pressed(page)).toHaveText('Inteligencia Artificial');
    expect(localErrors).toEqual([]);
  });

  test('sequence moves on by itself', async ({ page }) => {
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    await expect(pressed(page)).toHaveText('SEO y Marketing', { timeout: 30_000 });
  });

  test('selector shows the chosen service and stops the sequence', async ({ page, localErrors }) => {
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    await picker(page).getByRole('button', { name: 'Ciberseguridad' }).click();
    await expect(pressed(page)).toHaveText('Ciberseguridad');
    await expect(picker(page).getByRole('button', { name: 'Reanudar la secuencia' })).toBeVisible();

    for (const name of ['Desarrollo Web', 'SAP Business One', 'Bases de Datos', 'Soluciones TI', 'SEO y Marketing']) {
      await picker(page).getByRole('button', { name }).click();
    }
    await expect(pressed(page)).toHaveCount(1);
    await expect(pressed(page)).toHaveText('SEO y Marketing');
    expect(localErrors).toEqual([]);
  });

  test('pause keeps the current service', async ({ page }) => {
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    await picker(page).getByRole('button', { name: 'Pausar la secuencia' }).click();
    const current = await pressed(page).textContent();
    await page.waitForTimeout(6_000);
    await expect(pressed(page)).toHaveText(current!);
    await picker(page).getByRole('button', { name: 'Reanudar la secuencia' }).click();
    await expect(picker(page).getByRole('button', { name: 'Pausar la secuencia' })).toBeVisible();
  });

  test('WhatsApp button never covers the selector', async ({ page }) => {
    for (const [width, height] of [[1024, 768], [1180, 820], [1280, 720], [1280, 800], [1366, 768], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      await expect(live(page)).toBeVisible({ timeout: 15_000 });
      const whatsapp = (await page.locator('.fx-wa-fab').boundingBox())!;
      const boxes = await page.locator('.fx-pick button').evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().toJSON()));
      const covered = boxes.filter((box) => box.right > whatsapp.x && box.bottom > whatsapp.y && box.y < whatsapp.y + whatsapp.height);
      expect(covered, `${width}x${height}`).toEqual([]);
    }
  });

  test('pause button is on the first screen of a small laptop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('.fx-pick [data-toggle]')).toBeInViewport({ ratio: 1 });
  });

  test('figure stays clear of the selector on small laptops', async ({ page }) => {
    for (const [width, height] of [[980, 800], [1024, 768], [1280, 720], [1366, 768]]) {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const stage = (await page.locator('.fx-stage').boundingBox())!;
      const image = (await page.locator('.fx-stage img').boundingBox())!;
      // The figure takes the middle 70% of the image's height, and 57% of its width
      const [right, bottom] = [image.x + image.width * 0.79, image.y + image.height * 0.85];
      expect(bottom, `${width}x${height}`).toBeLessThanOrEqual(stage.y + stage.height);
      expect(right, `${width}x${height}`).toBeLessThanOrEqual(width);
    }
  });

  test('no point is ever cut by the edge of the canvas', async ({ page }) => {
    await page.addInitScript(() => {
      const [width, height, border] = [380, 330, 4];
      const copy = Object.assign(document.createElement('canvas'), { width, height });
      const context = copy.getContext('2d', { willReadFrequently: true })!;
      const seen = Object.assign(window, { checked: 0, cut: 0 });
      const draw = WebGL2RenderingContext.prototype.drawArrays;
      WebGL2RenderingContext.prototype.drawArrays = function (...args) {
        draw.apply(this, args);
        context.clearRect(0, 0, width, height);
        context.drawImage(this.canvas, 0, 0, width, height);
        const { data } = context.getImageData(0, 0, width, height);
        seen.checked++;
        for (let i = 0; i < width * height; i++) {
          const [x, y] = [i % width, Math.floor(i / width)];
          if (x < border || y < border || x >= width - border || y >= height - border) seen.cut += data[i * 4 + 3];
        }
      };
    });
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    // The next service means the first figure has formed
    await expect(pressed(page)).toHaveText('SEO y Marketing', { timeout: 45_000 });
    const [checked, cut] = await page.evaluate(() => {
      const seen = window as unknown as { checked: number; cut: number };
      return [seen.checked, seen.cut];
    });
    expect(checked).toBeGreaterThan(0);
    expect(cut).toBe(0);
  });

  test('does not draw while off screen', async ({ page }) => {
    await page.addInitScript(() => {
      const draw = WebGL2RenderingContext.prototype.drawArrays;
      Object.assign(window, { draws: 0 });
      WebGL2RenderingContext.prototype.drawArrays = function (...args) {
        (window as unknown as { draws: number }).draws++;
        return draw.apply(this, args);
      };
    });
    const draws = () => page.evaluate(() => (window as unknown as { draws: number }).draws);
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await expect(page.locator('.fx-hero')).not.toBeInViewport();
    await page.waitForTimeout(500);
    const before = await draws();
    expect(before).toBeGreaterThan(0);
    await page.waitForTimeout(1_000);
    expect(await draws()).toBe(before);

    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect.poll(draws).toBeGreaterThan(before);
  });

  test('falls back when conditions change', async ({ page, localErrors }) => {
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });

    await page.setViewportSize({ width: 800, height: 900 });
    await expectCards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(live(page)).toBeVisible({ timeout: 15_000 });

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expectCards(page);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(live(page)).toBeVisible({ timeout: 15_000 });

    await page.locator('.fx-stage canvas').dispatchEvent('webglcontextlost');
    await expectImage(page);
    expect(localErrors).toEqual([]);
  });

  test('waits for a lost context to come back', async ({ page, localErrors }) => {
    await page.goto('/');
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
    const extension = await page
      .locator('.fx-stage canvas')
      .evaluateHandle((canvas: HTMLCanvasElement) => canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!);

    await extension.evaluate((lose) => lose.loseContext());
    await expectImage(page);
    await page.setViewportSize({ width: 800, height: 900 });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(1_000);
    await expectImage(page);
    expect(localErrors).toEqual([]);

    await extension.evaluate((lose) => lose.restoreContext());
    await expect(live(page)).toBeVisible({ timeout: 15_000 });
  });

  test('keeps the image when the scene cannot be downloaded', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.route(SCENE_CHUNK, (route) => route.abort());
    const failed = page.waitForEvent('requestfailed', (request) => SCENE_CHUNK.test(request.url()));
    await page.goto('/');
    await failed;
    await expectImage(page);
    expect(pageErrors).toEqual([]);
  });

  test('scene scripts stay within budget', async ({ page }) => {
    const scripts = new Set<string>();
    page.on('request', (request) => request.resourceType() === 'script' && scripts.add(request.url()));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const without = new Set(scripts);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(live(page)).toBeVisible({ timeout: 15_000 });

    const added = [...scripts].filter((url) => !without.has(url));
    expect(added.some((url) => SCENE_CHUNK.test(url))).toBe(true);
    let size = 0;
    for (const url of added) size += gzipSync(await (await page.request.get(url)).text()).length;
    expect(size).toBeLessThanOrEqual(BUDGET);
  });
});

test.describe('never loads', () => {
  const CASES: Record<string, (page: Page) => Promise<unknown>> = {
    'at 820px': (page) => page.setViewportSize({ width: 820, height: 900 }),
    'with reduced motion': (page) => page.emulateMedia({ reducedMotion: 'reduce' }),
    'with data saver': (page) =>
      page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } })),
    'without WebGL': (page) =>
      page.addInitScript(() => {
        const getContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
          return type.startsWith('webgl') ? null : Reflect.apply(getContext, this, [type, ...rest]);
        } as typeof getContext;
      }),
  };

  for (const [name, prepare] of Object.entries(CASES)) {
    test(name, async ({ page, localErrors, isMobile }) => {
      const requests: string[] = [];
      page.on('request', (request) => requests.push(request.url()));
      await prepare(page);
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(1_000);
      const cards = isMobile || name === 'at 820px' || name === 'with reduced motion';
      await (cards ? expectCards(page) : expectImage(page));
      expect(requests.filter((url) => SCENE_CHUNK.test(url))).toEqual([]);
      expect(localErrors).toEqual([]);
    });
  }
});
