# CLAUDE.md — YouthMappers AGU prototype

Rules for coding agents (Claude Code / Codex) working in this repository.

## What this is
An independent Astro static-site prototype for the YouthMappers AGU website renewal.
The current official site (`furuhashilab/youthmappers4agu`) must never be modified from here.

## Commands
- Node >= 22.22.1 (`.nvmrc`). `npm ci` · `npm run dev` · `npm run build` · `npm run preview`
- `npm run check:types` · `npm run check:links [-- --external]` · `npm run test:smoke` (needs preview + Chrome)
- `npm run medium:candidates <MediumArchive clone>` — lists unreviewed Youth posts; verifies Medium URLs

## Hard rules
- Never commit, push, create repos or deploy without explicit approval from the user.
- Never invent members, activities, places, numbers, awards, contacts or Medium articles.
  Unverified items go to the TODO list in `IMPLEMENTATION_REPORT.md`, not to the UI.
- Places on maps: `src/data/places.geojson`, `status: "verified"` only, each with a `source`.
  kind = base (Sagamihara Campus, confirmed 2026-11-29) | venue | area. For online mapathons the
  area is the mapped range (HOT project AOI), never the participants' location.
- Activity records: one file per event in `src/content/news/`; several articles → `sources`.
  Generate Medium URLs from the archive metadata — never type or guess them.
- Do not say SNS accounts accept inquiries unless `inboxConfirmed` is set in `site.ts`.
- No dummy forms/links. GitHub Issues (prototype repo) = website bug reports only.
- Medium images are not used until rights/portrait consent are recorded in ASSET_CREDITS.md.
- No AI-generated images presented as activity photos. No API keys / paid services.

## Architecture
- Content lives in `src/content/news/*.md` and `src/data/*` (JSON/GeoJSON/`site.ts`).
  Pages read them through `src/lib/content.ts` (validates cross references, de-duplicates
  sources) and `src/lib/places.ts` (zod-validated, verified only) — never import
  `places.geojson` directly. About's 沿革 = records with `milestone: true`.
- All internal URLs go through `url()` in `src/lib/url.ts` (GitHub Pages sub-path).
  `site`/`base` come from `SITE_URL`/`BASE_PATH` env (set by the deploy workflow).
- Maps: `src/scripts/map-style.ts` (shared style, local Natural Earth GeoJSON, no glyphs),
  `src/scripts/maplibre.ts` (lazy load + worker URL). Build-time SVG fallbacks in
  `src/lib/globe-svg.ts` (flat maps share one land path via `<WorldDefs />`). Hero globe:
  `CENTER` constant drives both the SVG and MapLibre. MapLibre CSS is injected at runtime —
  do not import it statically (Astro would hoist it into <head> and block rendering).

## Design system
- Tokens: `src/styles/global.css` (`@theme` + `:root`). Themes: `.theme-dark | .theme-light | .theme-mist`.
- Colours: ink `#08090B`, white, mist `#F5F5F7`, slate; green is the only accent
  (`#007A53` on light, `#3CC48F` on dark). Orange `#F26B2A` is for the base map pin only.
- Type: Inter Variable + the OS Japanese font (no self-hosted Noto; see report › Performance).
  Use `.t-display`, `.t-h2`, `.t-h3`, `.t-lede`. English section titles get a Japanese lede.
- Avoid: gradients as decoration, card-everything, heavy shadows, emoji UI, per-section
  scroll animations. One orchestrated motion moment (hero load); respect reduced motion.
