// Checks every href/src in dist/*.html. Internal links must map to a built file under the
// base path; with --external, external URLs are requested too (HEAD, then GET fallback).
// Usage: npm run build && npm run check:links [-- --external]
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = (process.env.BASE_PATH ?? '/youthmappers4agu_prototype').replace(/\/$/, '');
const DIST = new URL('../dist/', import.meta.url).pathname;
const external = process.argv.includes('--external');

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else if (p.endsWith('.html')) yield p;
  }
}
const exists = async (p) => { try { const s = await stat(p); return s.isDirectory() ? exists(join(p, 'index.html')) : true; } catch { return false; } };

const bad = [], ext = new Map();
let count = 0;
for await (const file of walk(DIST)) {
  const html = await readFile(file, 'utf8');
  const page = file.replace(DIST, '/');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    count++;
    if (/^(mailto:|#|data:)/.test(url)) continue;
    if (/^https?:/.test(url)) { if (!ext.has(url)) ext.set(url, page); continue; }
    const [path] = url.split('#')[0].split('?');
    if (!path.startsWith(BASE + '/')) { bad.push(`${page}: not under base path → ${url}`); continue; }
    if (!(await exists(join(DIST, decodeURIComponent(path.slice(BASE.length)))))) bad.push(`${page}: missing → ${url}`);
  }
}
if (external) {
  // Bot-blocked hosts (verified another way, see below) and pages that exist only after the next push.
  const skip = /(^https:\/\/(www\.)?(x|instagram|facebook)\.com|medium\.com|furuhashilab\.github\.io\/youthmappers4agu_prototype|github\.com\/furuhashilab\/youthmappers4agu_prototype\/blob\/)/;
  const skipped = [];
  for (const [url, page] of ext) {
    if (skip.test(url)) { skipped.push(url); continue; }
    let status = 0;
    // tasks.hotosm.org answers 403 to scripts; check the project through the public API instead.
    const hot = url.match(/^https:\/\/tasks\.hotosm\.org\/projects\/(\d+)/);
    const target = hot ? `https://tasking-manager-production-api.hotosm.org/api/v2/projects/${hot[1]}/?as_file=false&abbreviated=true` : url;
    try { status = (await fetch(target, { method: hot ? 'GET' : 'HEAD', redirect: 'follow' })).status; if (status >= 400 && !hot) status = (await fetch(url, { redirect: 'follow' })).status; } catch (e) { status = e.cause?.code ?? e.message; }
    if (!(status >= 200 && status < 400)) bad.push(`${page}: ${status} → ${url}`);
  }
  console.log(`${skipped.length} external URLs not requested (bot-blocked SNS/Medium, or not pushed yet). Medium URLs are verified against the archive with npm run medium:candidates.`);
}
console.log(`${count} links checked, ${ext.size} unique external${external ? ' (requested)' : ' (skipped; use --external)'}.`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('All links OK.');
process.exit(0); // keep-alive sockets from fetch() would otherwise hold the process open
