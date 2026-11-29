// Captures review/Medium screenshots into ./screenshots using the locally installed Chrome.
// 1) npm run build && npm run preview   2) npm run screenshots
// Optional: BASE_URL=http://localhost:4321/youthmappers4agu_prototype/ npm run screenshots
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321/youthmappers4agu_prototype/';
const OUT = new URL('../screenshots/', import.meta.url);
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome' });
const problems = [];

async function open(path, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => problems.push(`${path} @${width}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && problems.push(`${path} @${width}: ${m.text()}`));
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  // Scroll through once so lazy images and the Impact map initialise.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += height * 0.8) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(150); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(2500); // map fade-in
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) problems.push(`${path} @${width}: horizontal overflow ${overflow}px`);
  return page;
}

// Full-page capture by growing the viewport (Chrome's stitched fullPage mode duplicates
// fixed/WebGL layers). Viewport units are pinned to the original height first.
async function full(page, file, height) {
  await page.addStyleTag({ content: `.hero{min-height:max(40rem, ${height}px)!important}` });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: page.viewportSize().width, height: h });
  await page.waitForTimeout(800);
  await page.screenshot({ path: new URL(file, OUT).pathname });
}

const pages = ['about/', 'activities/', 'impact/', 'news/', 'resources/', 'contact/', 'news/2020-sotm-poster/'];
const slug = (p) => p.replace(/\/$/, '').replace(/\//g, '-');

// Home
let p = await open('', 1440, 900);
await p.screenshot({ path: new URL('01-home-firstview-desktop.png', OUT).pathname });
await p.locator('.globe').screenshot({ path: new URL('04-hero-globe.png', OUT).pathname });
await full(p, '02-home-full-desktop.png', 900); await p.close();
p = await open('', 390, 844);
await p.screenshot({ path: new URL('03-home-firstview-mobile.png', OUT).pathname });
await full(p, '03-home-full-mobile.png', 844); await p.close();
for (const [w, h] of [[768, 1024], [320, 740]]) { p = await open('', w, h); await full(p, `03-home-full-${w}.png`, h); await p.close(); }

// Impact map
p = await open('impact/', 1440, 900);
await p.locator('[data-impact]').scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
await p.locator('[data-impact]').screenshot({ path: new URL('05-impact-map.png', OUT).pathname });
await p.close();

// Sub pages
for (const path of pages) {
  p = await open(path, 1440, 900); await full(p, `10-${slug(path)}-desktop.png`, 900); await p.close();
  p = await open(path, 390, 844); await full(p, `11-${slug(path)}-mobile.png`, 844); await p.close();
}
await browser.close();
console.log(problems.length ? `Problems:\n${problems.join('\n')}` : 'No console errors or horizontal overflow.');
