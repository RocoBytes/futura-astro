import { test as base, expect } from '@playwright/test';

interface Fixtures {
  /** Page errors, plus console errors raised by our own origin. */
  localErrors: string[];
}

export const test = base.extend<Fixtures>({
  // Third parties get an empty answer, so results do not depend on Google or Meta.
  context: async ({ context, baseURL }, use) => {
    const origin = new URL(baseURL!).origin;
    await context.route(
      (url) => url.protocol.startsWith('http') && url.origin !== origin,
      (route) => route.fulfill({ status: 200, body: '' }),
    );
    await use(context);
  },

  localErrors: [
    async ({ page, baseURL }, use) => {
      const origin = new URL(baseURL!).origin;
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        const { url } = message.location();
        if (message.type() === 'error' && (!url || url.startsWith(origin))) errors.push(message.text());
      });
      await use(errors);
    },
    { auto: true },
  ],
});

export { expect };
