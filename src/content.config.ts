import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string(), internal: z.boolean().optional() });

// News: one Markdown file per report in src/content/news/
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // Shown when the exact day is not known (e.g. "2020年").
    dateLabel: z.string().optional(),
    category: z.enum(['活動報告', 'マッパソン', '国際交流', '発表', '制作', '翻訳', '教育', 'お知らせ']),
    summary: z.string(),
    // Related activity ids from src/data/activities.json — the report then also appears on Activities.
    activities: z.array(z.string()).default([]),
    // Medium article URL (optional). Add it later without touching any page.
    medium: z.string().url().optional(),
    image: z.string().optional(), // file name in src/assets/news/ (optional)
    draft: z.boolean().default(false),
    links: z.array(link).default([]),
    source: z.string(),
  }),
});

const activities = defineCollection({
  loader: file('./src/data/activities.json'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    titleEn: z.string(),
    summary: z.string(),
    points: z.array(z.string()),
    places: z.array(z.string()),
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
