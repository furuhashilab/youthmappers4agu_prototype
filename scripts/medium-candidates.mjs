// Lists Youth-related Medium posts from a local clone of furuhashilab/MediumArchive4furuhashilab
// that are NOT yet attached to any activity record, and verifies that every Medium URL used in
// src/content/news/*.md exists in the archive. It never writes or publishes content: a person
// reviews the candidates, classifies them in CONTENT_AUDIT.md and writes/updates the Markdown.
//
// Usage:
//   git clone --depth 1 https://github.com/furuhashilab/MediumArchive4furuhashilab ../MediumArchive
//   node scripts/medium-candidates.mjs ../MediumArchive [--since 2026-01-01] [--json]
//
// Designed so a scheduled GitHub Action could later run it and open an Issue/PR with the list
// (human approval stays mandatory).
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const args = process.argv.slice(2);
const archive = args.find((a) => !a.startsWith('--'));
if (!archive) { console.error('usage: node scripts/medium-candidates.mjs <archive-clone> [--since YYYY-MM-DD] [--json]'); process.exit(1); }
const since = args.includes('--since') ? args[args.indexOf('--since') + 1] : '2023-01-01';
const asJson = args.includes('--json');

const TAGS = /^(youth|youthmappers|youthmappersagu|youthmappresagu|mapathon|crisismapping|crisis-mapping|sotm|state-of-the-map|hot-tasking-manager|hotosm|hot)$/i;
const TEXT = /youth ?mappers|ユースマッパーズ|youth[①②12]|youth週報|マッパソン|mapathon|クライシスマッピング|crisis mapping|tasking manager|state of the map|sotm|マッピングパーティ/i;

async function loadArchive() {
  const posts = [];
  for (const y of await readdir(join(archive, 'posts'))) {
    for (const f of await readdir(join(archive, 'posts', y))) {
      if (!f.endsWith('.md')) continue;
      const s = await readFile(join(archive, 'posts', y, f), 'utf8');
      const m = s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) continue;
      const meta = {};
      for (const line of m[1].split('\n')) {
        const i = line.indexOf(':');
        if (i < 0) continue;
        const k = line.slice(0, i).trim(), v = line.slice(i + 1).trim();
        try { meta[k] = JSON.parse(v); } catch { meta[k] = v.replace(/^"|"$/g, ''); }
      }
      posts.push({ ...meta, body: m[2], file: `posts/${y}/${f}` });
    }
  }
  return posts;
}

async function usedUrls() {
  const dir = new URL('../src/content/news/', import.meta.url).pathname;
  const urls = new Map();
  for (const f of await readdir(dir)) {
    const s = await readFile(join(dir, f), 'utf8');
    for (const [, u] of s.matchAll(/url:\s*(https:\/\/medium\.com\/\S+)/g)) urls.set(u, f);
  }
  return urls;
}

const posts = await loadArchive();
const used = await usedUrls();
const archiveUrls = new Set(posts.map((p) => p.medium_url));

const missing = [...used].filter(([u]) => !archiveUrls.has(u));
const candidates = posts
  .filter((p) => (p.published_at ?? '') >= since)
  .filter((p) => (p.tags ?? []).some((t) => TAGS.test(t)) || TEXT.test(`${p.title}\n${p.body}`))
  .filter((p) => !used.has(p.medium_url))
  .map((p) => ({ publishedAt: p.published_at.slice(0, 10), title: p.title, url: p.medium_url, tags: p.tags ?? [], file: p.file }))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

if (asJson) {
  console.log(JSON.stringify({ since, candidates, missingFromArchive: missing.map(([u, f]) => ({ url: u, file: f })) }, null, 2));
} else {
  console.log(`Archive posts: ${posts.length}. Medium URLs used in news: ${used.size}.`);
  console.log(missing.length ? `\n✗ ${missing.length} Medium URL(s) in news/ not found in the archive:\n${missing.map(([u, f]) => `  ${f}: ${u}`).join('\n')}` : '✓ Every Medium URL in news/ exists in the archive.');
  console.log(`\nUnreviewed Youth-related candidates since ${since}: ${candidates.length}`);
  for (const c of candidates.slice(0, 60)) console.log(`  ${c.publishedAt}  ${c.title}\n             ${c.url}`);
  if (candidates.length > 60) console.log(`  … ${candidates.length - 60} more (use --json)`);
  console.log('\nNext: classify each candidate in CONTENT_AUDIT.md (掲載可能 / 要確認 / 対象外) before adding it to src/content/news/.');
}
process.exit(missing.length ? 1 : 0);
