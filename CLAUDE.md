# CLAUDE.md — YouthMappers AGU prototype

Rules for coding agents (Claude Code / Codex) working in this repository.

## What this is
An independent Astro static-site prototype for the YouthMappers AGU website renewal.
The current official site (`furuhashilab/youthmappers4agu`) must never be modified from here.

## Commands
- `npm ci` · `npm run dev` · `npm run build` · `npm run preview`
- `npm run check:links [-- --external]` — run after every build that touches links/paths
- `npm run screenshots` — needs `npm run preview` running and Google Chrome

## Hard rules
- Never commit, push, create repos or deploy without explicit approval from the user.
- Never invent members, activities, places, numbers, awards, contacts or Medium articles.
  Unverified items go to the TODO list in `IMPLEMENTATION_REPORT.md`, not to the UI.
- Places on maps: `src/data/places.geojson`, `status: "verified"` only, each with a `source`.
- No dummy forms/links. GitHub Issues = website bug reports only, not general contact.
- No AI-generated images presented as activity photos. No API keys / paid services.

## Architecture
- Content lives in `src/content/news/*.md` and `src/data/*` (JSON/GeoJSON/`site.ts`).
  Pages read them through `src/lib/content.ts` and `src/lib/places.ts` — never import
  `places.geojson` directly (that would bypass the verified filter).
- All internal URLs go through `url()` in `src/lib/url.ts` (GitHub Pages sub-path).
  `site`/`base` come from `SITE_URL`/`BASE_PATH` env (set by the deploy workflow).
- Maps: `src/scripts/map-style.ts` (shared style, local Natural Earth GeoJSON, no glyphs),
  `src/scripts/maplibre.ts` (lazy load + worker URL). Build-time SVG fallbacks in
  `src/lib/globe-svg.ts`. Keep the Hero globe `center` and `globeSvg()` rotate in sync.

## Design system
- Tokens: `src/styles/global.css` (`@theme` + `:root`). Themes: `.theme-dark | .theme-light | .theme-mist`.
- Colours: ink `#08090B`, white, mist `#F5F5F7`, slate; green is the only accent
  (`#007A53` on light, `#3CC48F` on dark). Orange `#F26B2A` is for the base map pin only.
- Type: Inter Variable + Noto Sans JP. Use `.t-display`, `.t-h2`, `.t-h3`, `.t-lede`.
- Avoid: gradients as decoration, card-everything, heavy shadows, emoji UI, per-section
  scroll animations. One orchestrated motion moment (hero load); respect reduced motion.
