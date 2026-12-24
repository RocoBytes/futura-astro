import { defineConfig } from '@playwright/test';

// Not 4321: `pnpm dev` uses it
const PORT = 4322;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { baseURL },
  webServer: {
    command: `pnpm build && pnpm sirv dist --port ${PORT}`,
    url: baseURL,
    // A running server may hold an older build, so always start from a fresh one.
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    {
      name: 'desktop',
      use: {
        viewport: { width: 1440, height: 900 },
        // Software WebGL, so the 3D scene also runs on machines without a GPU.
        launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
      },
    },
    {
      name: 'phone',
      use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    },
  ],
});
