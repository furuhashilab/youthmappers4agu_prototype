// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site: https://<owner>.github.io/<repo>/
// Override with SITE_URL / BASE_PATH when the repo or domain changes.
const site = process.env.SITE_URL ?? 'https://furuhashilab.github.io';
const base = process.env.BASE_PATH ?? '/youthmappers4agu_prototype';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    worker: { format: 'es' },
    build: { chunkSizeWarningLimit: 1200 }, // maplibre-gl is lazy-loaded; its size is expected
  },
});
