// Browser smoke test against `npm run preview` (Chrome via playwright-core). No screenshots.
// Usage: npm run build && npm run preview  (other terminal)  →  npm run test:smoke
import { chromium } from 'playwright-core';
import { readFile } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321/youthmappers4agu_prototype/';
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`); };

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pages = ['', 'about/', 'activities/', 'impact/', 'news/', 'resources/', 'contact/', 'news/2025-01-yoron-mapathon/'];

// 1. Direct access, overflow and console errors at four widths.
for (const width of [320, 390, 768, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const bad = [];
  for (const p of pages) {
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (res.status() !== 200 || overflow > 0) bad.push(`${p || '/'}:${res.status()}/+${overflow}px`);
  }
  ok(`${width}px: 8 pages return 200 with no horizontal overflow`, bad.length === 0, bad.join(', '));
  ok(`${width}px: no console errors`, errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

// 2. Home shows the latest records first.
await page.goto(BASE, { waitUntil: 'networkidle' });
const latest = await page.$$eval('#news-h ~ * [data-news-item] time, section[aria-labelledby="news-h"] [data-news-item] time', (els) => els.map((e) => e.getAttribute('datetime')));
ok('Home: 3–4 latest records, newest first', latest.length >= 3 && latest.length <= 4 && latest.every((d, i) => i === 0 || d <= latest[i - 1]), latest.join(', '));
ok('Home: newest record is from 2025–2026', latest[0] >= '2025-01-01', latest[0]);

// 3. News filters (category + year, query string).
await page.goto(BASE + 'news/?cat=disaster', { waitUntil: 'networkidle' });
const cats = await page.$$eval('[data-news-item]:not([hidden])', (els) => els.map((e) => e.dataset.cat));
ok('News: ?cat=disaster shows only disaster records', cats.length > 0 && cats.every((c) => c.split(' ').includes('disaster')), `${cats.length} shown`);
await page.click('[data-filter="year"] button[data-value="2026"]');
const yrs = await page.$$eval('[data-news-item]:not([hidden])', (els) => els.map((e) => `${e.dataset.year}:${e.dataset.cat}`));
ok('News: year 2026 + disaster combine (AND)', yrs.every((y) => y.startsWith('2026:') && y.includes('disaster')), yrs.join(', ') || '0 shown (empty state)');
const emptyShown = await page.$eval('[data-empty]', (e) => !e.hidden);
ok('News: empty state appears only when nothing matches', emptyShown === (yrs.length === 0));

// 4. Map data ↔ list ↔ GeoJSON consistency.
const geo = JSON.parse(await readFile(new URL('../src/data/places.geojson', import.meta.url), 'utf8'));
const verified = geo.features.filter((f) => f.properties.status === 'verified').map((f) => f.properties.id).sort();
await page.goto(BASE + 'impact/', { waitUntil: 'networkidle' });
const listed = (await page.$$eval('#impact [data-place]', (els) => els.map((e) => e.dataset.place))).sort();
ok('Impact: list shows exactly the verified places', JSON.stringify(listed) === JSON.stringify(verified), `${listed.length}/${verified.length}`);
const mapPlaces = await page.$eval('#impact [data-impact-map]', (e) => JSON.parse(e.dataset.places).map((p) => p.properties.id).sort());
ok('Impact: map data == list', JSON.stringify(mapPlaces) === JSON.stringify(listed));
const served = await (await page.request.get(BASE + 'geojson/places.geojson')).json();
ok('Served places.geojson == verified places', JSON.stringify(served.features.map((f) => f.properties.id).sort()) === JSON.stringify(verified));
const unverified = geo.features.filter((f) => f.properties.status !== 'verified').map((f) => f.properties.name);
let leaks = [];
for (const p of pages) { await page.goto(BASE + p); const t = await page.textContent('body'); leaks.push(...unverified.filter((n) => t.includes(n)).map((n) => `${p}:${n}`)); }
ok('Unverified places never appear in page text', leaks.length === 0, leaks.join(', '));
await page.goto(BASE + 'impact/', { waitUntil: 'networkidle' });
await page.click('#impact [data-place-btn="yoron"]');
const yoronLinks = await page.$$eval('#impact-body-yoron a', (as) => as.map((a) => a.getAttribute('href')));
ok('Impact: Yoron links to its activity records', yoronLinks.some((h) => h.includes('2025-01-yoron-mapathon')) && yoronLinks.some((h) => h.includes('2025-04-international-humanitarian-mapathon')), yoronLinks.join(', '));

// 5. Globe motion control and prefers-reduced-motion in both directions.
async function globe(reduced) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.waitForSelector('[data-globe-toggle]:not([hidden])', { timeout: 15000 }).catch(() => {});
  return { ctx, p };
}
// Media-query change events arrive asynchronously; wait for the button state instead of sleeping.
const pressedBecomes = (p, v) => p.waitForFunction((v) => document.querySelector('[data-globe-toggle]')?.getAttribute('aria-pressed') === v, v, { timeout: 3000 }).then(() => true, () => false);
{
  const { ctx, p } = await globe(false);
  const visible = await p.isVisible('[data-globe-toggle]');
  ok('Globe: control visible when the live globe is shown', visible);
  ok('Globe: starts rotating (aria-pressed=false)', (await p.getAttribute('[data-globe-toggle]', 'aria-pressed')) === 'false');
  await p.focus('[data-globe-toggle]'); await p.keyboard.press('Enter');
  ok('Globe: Enter key pauses (aria-pressed=true, label 再開)', (await p.getAttribute('[data-globe-toggle]', 'aria-pressed')) === 'true' && (await p.textContent('[data-globe-toggle]')).includes('再開'));
  await p.keyboard.press('Space');
  ok('Globe: Space key resumes', (await p.getAttribute('[data-globe-toggle]', 'aria-pressed')) === 'false');
  await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(800);
  ok('Globe: user choice wins over a later OS change', (await p.getAttribute('[data-globe-toggle]', 'aria-pressed')) === 'false');
  await ctx.close();
}
{
  const { ctx, p } = await globe(true);
  ok('Reduced motion at load: paused and button says 再開', (await p.getAttribute('[data-globe-toggle]', 'aria-pressed')) === 'true' && (await p.textContent('[data-globe-toggle]')).includes('再開'));
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  ok('reduce → no-preference: rotation resumes and button syncs', await pressedBecomes(p, 'false'));
  await p.emulateMedia({ reducedMotion: 'reduce' });
  ok('no-preference → reduce: rotation stops and button syncs', await pressedBecomes(p, 'true'));
  await ctx.close();
}

// 6. Medium links on a record page point to medium.com/furuhashilab.
await page.goto(BASE + 'news/2025-04-international-humanitarian-mapathon/', { waitUntil: 'networkidle' });
const med = await page.$$eval('.src-list a', (as) => as.map((a) => a.href));
ok('Record page lists its Medium sources', med.length >= 5 && med.every((h) => h.startsWith('https://medium.com/furuhashilab/')), `${med.length} sources`);

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
process.exit(failed.length ? 1 : 0);
