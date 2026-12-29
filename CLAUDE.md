# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server
npm run build      # production build to dist/
npm run preview    # serve the built dist/ locally
npm run lint       # ESLint (flat config) with --fix
npm run format     # Prettier --write over src/ + tests/
npm test           # Vitest (single run); npm run test:watch for watch mode
```

Run a single test file: `npx vitest run tests/useLocale.spec.js`.

## Stack

Vue 3 (SFCs, `<script setup>` only) + Vue Router 4 + Vite 7. No TypeScript, no Pinia.
- **Tailwind CSS v4** via `@tailwindcss/vite` — configured entirely in `src/style.css`
  (`@import 'tailwindcss'`, `@theme inline`, design tokens on `:root`). No `tailwind.config.js`.
- **Fonts** are self-hosted via `@fontsource-variable/*`, imported in `main.js`. Tokens
  `--font-display` (Space Grotesk — headings, big numerals) and `--font-sans` (Inter — body/UI)
  live on `:root`; `style.css` applies display to `h1..h4`/`.font-display` and sans to `body`.
  Don't add Google Fonts `@import`s back into component styles.
- **shadcn-vue** components under `src/components/ui/` (built on `reka-ui`). `components.json`
  holds the shadcn-vue CLI config. These files are generated/vendored — ESLint ignores them,
  don't hand-edit unless updating the primitive itself.
- Icons: `@iconify/vue` (`<Icon icon="mdi:..." />`). shadcn's default lucide is not installed.
- Tests: Vitest + `@vue/test-utils`, jsdom env, `tests/setup.js` stubs `fetch` and clears
  `localStorage` before each test. Config lives in `vite.config.js` (`test` block).
- `@` is aliased to `src/` (vite.config.js + jsconfig.json). Existing code still uses
  relative imports; `@/...` is used inside `src/components/ui/`.

## Architecture

SPA. Routes in `src/router/router.js`: `/` → `views/Home.vue` (eager), `/projects` and the
catch-all 404 are lazy-imported. `App.vue` renders `<ControlsBar />` + `<router-view />` and
calls `useTheme()` once so the saved background color applies on load regardless of route.
Hosted on Cloudflare Pages (`jheremydev.pages.dev`), which serves `index.html` as the SPA
fallback on its own (there is no `404.html`). `netlify.toml` 301-redirects the old
`jheremydev.netlify.app` to the new address; `vercel.json` is kept for Vercel.

### Home page = bento grid of cards

`Home.vue` owns a 12-column CSS grid (`.bento-grid`) and places one card component per cell,
assigning span/placement via wrapper classes (`.card-about`, `.card-github`, …). Responsive
breakpoints (992px → 6 cols, 640px → 1 col) live in `Home.vue`'s scoped styles. To add or move
a card: edit both the template placement and the matching `grid-column: span N` rule.

Card components live in `src/components/cards/`. Each is self-contained (own fetch logic, own
scoped styles). `components/ui/BaseCard.vue` is the shared shell (rounded corners, shadow,
hover lift, `bg` prop). Most cards wrap their content in `<BaseCard>`.

### ControlsBar

`src/components/ControlsBar.vue` is a fixed floating cluster (top-right, on every route) with
two shadcn-vue controls: a language toggle (`Button`) and a background-color picker
(`DropdownMenu` of swatches). It is the primary UI for both features; `LanguageCard` in the
bento grid is a second entry point to the same shared locale state.

### Composables (`src/composables/`)

Plain functions returning refs/computed. External APIs are called directly from the browser
(no backend, no API keys).

- `useLocale.js` — module-level `es`/`en` state backed by `localStorage['portfolio-locale']`,
  with an inline flat `dictionary`. `t` is a computed of the active dictionary. **All UI chrome
  goes through `t`**; project titles/descriptions in `Projects.vue` are intentionally left in
  Spanish (author content, not chrome). Exposes `locale`, `toggleLang`, `setLocale`, `t`.
- `useTheme.js` — module-level background color backed by `localStorage['portfolio-bg-color']`,
  applied by setting the `--bg-color` CSS variable on `<html>` (body reads it). `BG_PRESETS`
  is the swatch list. This is the **only** place that mutates the global background — cards
  must not touch `document.body.style`.
- `useWeather.js` — Open-Meteo weather for a hardcoded Lima lat/long; also drives the
  time-of-day `period` that `SkyScene.vue` draws as SVG. Clears its clock interval on unmount. (Replaced the
  old `useWeatherChat.js`, which had a half-implemented chatbot.)
- `useDiscord.js` — Discord presence via `api.lanyard.rest` (hardcoded user ID). Returns raw
  `presence`; the human-readable label is translated in `DiscordCard.vue` via `t`.
- `useLastfm.js` — now-playing track via `api-lastfm.onrender.com` (separate personal
  service); polls on an interval and clears it on unmount.

### Data that lives in source

- Projects list: `src/data/projects.js` (exported `projects` array used by `views/Projects.vue`).
  Screenshots are imported from `src/assets/projects/<slug>/`; a project with `image: ''` renders
  a letter placeholder. Filter chips derive their tech list from the `stack` arrays.
- Project pages (`/projects/:slug`, `views/ProjectDetail.vue`): one file per project in
  `src/data/casos/` (sistema-de-gestion, cuotero, finanzas, cafe-central, lotiva), registered in the
  `casos` map of the view and linked from `projects.js` with `caseRoute`. Sections without data
  are hidden; gallery items with `phone: true` go in their own uncropped row, `full: true` spans
  the whole row. Add each new page to `public/sitemap.xml`. Lotiva's repo is private: no repo
  links and never name its client company.
- CV: edit `cv/cv-jheremy-conca.html` and `cv/cv-jheremy-conca-en.html` (one A4 page each; the
  CvCard downloads the one for the current locale) and regenerate both PDFs in `public/`
  with `node cv/generar-pdf.mjs` (needs Playwright). Check it stays on one page (`pdfinfo`).
- Project cards: on touch screens (`hover: none`) the buttons are always shown below the image,
  since the hover overlay can't be used there.
- Tech stack icons: `src/constants/techIcons.js`.

## Conventions

- Comments and UI copy are in Spanish; keep that when editing. Commit messages are Spanish too.
- Prettier: no semicolons, single quotes, trailing commas, 80 col (`.prettierrc.json`). Run
  `npm run format` after edits.
- The `overrides` block in `package.json` pins `@tanstack/virtual-core` to `3.17.8` because
  the registry tarball for the version reka-ui otherwise resolves (3.17.9) currently 404s.
  Remove it once upstream is fixed.
- `package.json` `name` is `jheremyxv`.
- Social previews (1200×630): `public/og-inicio.jpg` for the site and `public/og/<slug>.jpg` for each
  project page, generated with `node og/generar-og.mjs` from `og/paginas.mjs`. `index.html` references
  them with absolute `https://jheremydev.pages.dev/` URLs, as Open Graph requires. Social bots don't run
  JS, so the `paginasDeProyecto` plugin in `vite.config.js` writes `dist/projects/<slug>.html` (served by
  Cloudflare Pages at `/projects/<slug>`) with that project's title, description, URL and image. When a
  project page is added or its summary changes, update `og/paginas.mjs` and regenerate the images.
- Assets by absolute path (e.g. `/retrato.webp`, `/x.png`) resolve from `public/`;
  assets `import`ed in script resolve from `src/assets/` through Vite.
