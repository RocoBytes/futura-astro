// OG image capture script — 1200x630px
// Run with: node scripts/capture-og-image.js

import { chromium } from 'playwright';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const outputPath = resolve(__dirname, '../public/og-image.png');

const browser = await chromium.launch({ headless: true });

const context = await browser.newContext({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});

const page = await context.newPage();

await page.goto('http://localhost:9292/og-futura.html', {
  waitUntil: 'networkidle',
});

// Wait 2 seconds for fonts (base64 woff2) and CSS animations to settle
await page.waitForTimeout(2000);

await page.screenshot({
  path: outputPath,
  fullPage: false,
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});

console.log(`Screenshot saved to: ${outputPath}`);

await browser.close();
