import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string(), internal: z.boolean().optional() });

// One source article (Medium post, university news, …). The URL is the identity used for
// de-duplication — the same article must not be attached to two activity records.
const source = z.object({
  title: z.string(),
  url: z.url(),
  publishedAt: z.coerce.date().optional(), // article publication date (≠ activity date)
  publisher: z.string().default('古橋研究室 Medium'),
  // "roundup" = an article that covers several events (year-end timeline, university news).
  // Only roundups may be attached to more than one record.
  scope: z.enum(['event', 'roundup']).default('event'),
});

// Activity records: one Markdown file per activity/event in src/content/news/.
// Several articles about the same event go into `sources`, never into separate files.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    // Activity date. `date` is used for sorting only; show `dateLabel`, which states what is
    // actually known (e.g. "2025年1月"). Never invent a day that the sources do not give.
    date: z.coerce.date(),
    dateEnd: z.coerce.date().optional(),
    datePrecision: z.enum(['day', 'month', 'year']),
    dateLabel: z.string(),
    // First id = primary category. Ids come from src/data/activities.json.
    activities: z.array(z.string()).min(1),
    summary: z.string(),
    // Place ids from src/data/places.geojson (target areas, venues).
    places: z.array(z.string()).default([]),
    // chapter = YouthMappers AGU hosted / took part as a chapter; members = Youth members took
    // part; lab = Furuhashi Lab activity with AGU members in roles.
    relation: z.enum(['chapter', 'members', 'lab']),
    // Only "verified" records are published. "needs-review" stays in the repo for later.
    status: z.enum(['verified', 'needs-review']).default('verified'),
    sources: z.array(source).default([]),
    links: z.array(link).default([]),
    featured: z.boolean().default(false), // eligible for the Home "latest" list
    milestone: z.boolean().default(false), // shown in About › 沿革
    auditId: z.string().optional(), // row in CONTENT_AUDIT.md
    image: z.string().optional(), // file in src/assets/ (only rights-cleared images; see ASSET_CREDITS.md)
    imageAlt: z.string().optional(),
    imageCredit: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const activities = defineCollection({
  loader: file('./src/data/activities.json'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    titleEn: z.string(),
    summary: z.string(),
    home: z.boolean(),
  }),
});

const works = defineCollection({
  loader: file('./src/data/works.json'),
  schema: z.object({
    year: z.string(),
    kind: z.string(),
    title: z.string(),
    summary: z.string(),
    credit: z.string().optional(),
    image: z.string().optional(),
    license: z.string(),
    links: z.array(link),
  }),
});

export const collections = { news, activities, works };
