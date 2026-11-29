// Shared queries so every page sorts, filters and labels activity records the same way.
import { getCollection, type CollectionEntry } from 'astro:content';
import { places, placeById } from './places';

export type NewsEntry = CollectionEntry<'news'>;

/** Published activity records, newest first (by activity date). */
export async function getNews() {
  const all = await getCollection('news', (n) => !n.data.draft && n.data.status === 'verified');
  const acts = new Set((await getActivities()).map((a) => a.id));
  // Validate cross references at build time.
  const seen = new Map<string, string>();
  for (const n of all) {
    for (const a of n.data.activities) if (!acts.has(a)) throw new Error(`news/${n.id}: unknown activity "${a}"`);
    for (const p of n.data.places) if (!placeById(p)) throw new Error(`news/${n.id}: unknown or unverified place "${p}"`);
    for (const s of n.data.sources) {
      if (s.scope === 'roundup') continue;
      const prev = seen.get(s.url);
      if (prev && prev !== n.id) throw new Error(`Source ${s.url} is attached to both news/${prev} and news/${n.id}`);
      seen.set(s.url, n.id);
    }
  }
  return all.sort((a, b) => +b.data.date - +a.data.date);
}

export async function getActivities() {
  return (await getCollection('activities')).sort((a, b) => a.data.order - b.data.order);
}

export async function activityTitles() {
  return Object.fromEntries((await getActivities()).map((a) => [a.id, a.data.title])) as Record<string, string>;
}

export const relationLabel = { chapter: 'YouthMappers AGU', members: 'メンバーが参加', lab: '古橋研究室の活動' } as const;

/** Records that reference each place — used by the maps and the Impact list. */
export async function recordsByPlace() {
  const news = await getNews();
  return Object.fromEntries(places.map((p) => [p.properties.id, news.filter((n) => n.data.places.includes(p.properties.id))]));
}

export const yearOf = (n: NewsEntry) => n.data.date.getFullYear();
