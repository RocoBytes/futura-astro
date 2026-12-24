import type { Page } from '@playwright/test';
import { SERVICES } from '../../src/data/services';
import { test, expect } from './fixtures';

const cards = (page: Page) => page.locator('#servicios .fx-svc');

test('each card has its animation, its text and its link, and no tags', async ({ page }) => {
  await page.goto('/');
  await expect(cards(page)).toHaveCount(SERVICES.length);
  for (const [i, { slug, title, description, tags }] of SERVICES.entries()) {
    const card = cards(page).nth(i);
    await expect(card.getByRole('heading', { name: title, exact: true })).toBeAttached();
    await expect(card).toContainText(description);
    await expect(card.getByRole('link')).toHaveAttribute('href', `/servicios/${slug}`);
    await expect(card.locator(`[data-art="${slug}"][aria-hidden="true"] svg`)).toHaveCount(1);
    for (const tag of tags) await expect(card.getByText(tag, { exact: true })).toHaveCount(0);
  }
});

test('animations run on screen only, and can be paused', async ({ page }) => {
  await page.goto('/');
  const states = () =>
    page.locator('#servicios .fx-svc-art').evaluateAll((arts) =>
      arts.map((art) => [...new Set(art.getAnimations({ subtree: true }).map((animation) => animation.playState))].join()),
    );
  const all = (state: string) => SERVICES.map(() => state);
  // Off screen they would only use the processor
  await expect.poll(states).toEqual(all('paused'));
  await page.locator('#servicios').scrollIntoViewIfNeeded();
  await expect.poll(states).toEqual(all('running'));

  await page.getByRole('button', { name: 'Pausar animaciones' }).click();
  expect(await states()).toEqual(all('paused'));
  await page.getByRole('button', { name: 'Reanudar animaciones' }).click();
  expect(await states()).toEqual(all('running'));
});

test('animations are still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const running = await page.locator('#servicios .fx-svc-art').evaluateAll((arts) =>
    arts.flatMap((art) => art.getAnimations({ subtree: true })).filter((animation) => animation.playState === 'running').length,
  );
  expect(running).toBe(0);
  await expect(page.getByRole('button', { name: 'Pausar animaciones' })).toBeHidden();
});

test('text of the animations stays inside its card', async ({ page }) => {
  for (const width of [360, 640, 980, 1200, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const cut = await page.locator('#servicios .fx-svc-art').evaluateAll((arts) =>
      arts.flatMap((art) => {
        const box = art.getBoundingClientRect();
        return [...art.querySelectorAll('text')]
          .filter((text) => {
            const { left, right, top, bottom } = text.getBoundingClientRect();
            return left < box.left || right > box.right || top < box.top || bottom > box.bottom;
          })
          .map((text) => text.textContent);
      }),
    );
    expect(cut, `${width}px`).toEqual([]);
  }
});

/** Value of a style just before, just after and well after each moving part arrives. */
function onArrival(page: Page, art: string, moving: string, arrived: string, target: string, property: string) {
  return page.locator(`[data-art="${art}"]`).evaluate(
    (element, [moving, arrived, target, property]) => {
      const animations = element.getAnimations({ subtree: true });
      animations.forEach((animation) => animation.pause());
      const at = (time: number) => animations.forEach((animation) => (animation.currentTime = time));
      return [...element.querySelectorAll(moving)].map((part) => {
        for (let time = 5_000; time < 15_000; time += 10) {
          at(time);
          const { transform, opacity } = getComputedStyle(part);
          if (opacity !== '1' || transform !== arrived) continue;
          return [-100, 200, 1_100].map((offset) => {
            at(time + offset);
            return getComputedStyle(element.querySelector(target)!).getPropertyValue(property);
          });
        }
        return 'never arrived';
      });
    },
    [moving, arrived, target, property],
  );
}

test('shield turns green when each threat hits it, and back to blue', async ({ page }) => {
  await page.goto('/');
  const [blue, green] = ['rgb(122, 161, 255)', 'rgb(122, 255, 155)'];
  const colors = await onArrival(page, 'ciberseguridad', '.threat', 'matrix(1, 0, 0, 1, 0, 0)', '.shield', 'stroke');
  expect(colors).toEqual(Array(3).fill([blue, green, blue]));
});

test('backup shows a check when each record arrives', async ({ page }) => {
  await page.goto('/');
  const opacities = await onArrival(page, 'bases-de-datos', '.packet', 'matrix(1, 0, 0, 1, 83, 0)', '.saved', 'opacity');
  expect(opacities).toEqual(Array(3).fill(['0', '1', '0']));
});
