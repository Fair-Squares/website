# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The informational website for Fair Squares (a community-owned affordable-housing fund in development) at fair-squares.nl. Next.js 16 App Router + Tailwind CSS v4 (CSS-first config), fully static — every route uses `force-static` and prerenders. Deployed on Vercel. The interactive app lives elsewhere (proto.fair-squares.nl, the "Try the demo" links); this repo is marketing/content only.

## Commands

```bash
npm run dev            # dev server (Turbopack)
npm run build          # production build — the primary correctness check
npm run lint           # eslint on src/ and next.config.ts
npm run type-check     # next typegen && tsc --noEmit
npm test               # calculator and housing-data tests (node --test, needs Node 22.18+)
PORT=3100 npm run start  # serve the production build (3000 is often taken locally)
```

Verify changes with `lint` + `type-check` + `test` + `build`, then exercise the affected pages in a browser against the production server.

## Toolchain constraints

- TypeScript is pinned `~6.0` and ESLint to v9 — required by `eslint-config-next`'s flat config. Don't bump either without checking the lint stack still runs.
- `postcss` is pinned via `overrides` in package.json.

## Architecture

### Design system (source of truth)

The visual design follows the Fair Squares design system (teal `#39A6A3`, magenta `#BF1363`, anthracite ink `#231E23`, mint `#DEEEEA`, off-white `#F7F9F8`).

- **Tokens** live in `src/app/globals.css` under `@theme` (Tailwind v4 CSS-first — there is no tailwind.config file). Color scales: `teal-*`, `magenta-*`, `ink-*`, plus `mint`, `off`, `paper`, `on-dark`.
- **Fonts**: `src/lib/fonts.ts` loads Nexa (local files in `src/fonts/`, display face) and DM Sans (Google, body) via `next/font`. Nexa is commercial and excluded from the Apache licence (see `NOTICE`); exposed as `--font-nexa` / `--font-dm-sans` and consumed through the `font-display` / `font-sans` utilities. Headings use `font-display font-black|font-extrabold`; body is DM Sans by default.
- **Icons**: `src/components/icons.tsx` — inline stroke SVGs (Lucide outlines) that inherit `currentColor`. Add new icons there; do not add an icon library dependency.
- Components use Tailwind arbitrary values that mirror the design's exact pixel values (e.g. `max-w-[1120px]`, `rounded-[22px]`, `text-[15px]`). Match this style; the shared shell (`.fs-dots`, `.fs-range`) is defined in globals.css.

### Pages and components

- Routes: `/` `/how-it-works` `/housing-stats` `/about` `/whitepaper` `/find-us`. Home is composed from `src/components/sections/*`; other pages are mostly self-contained in their `page.tsx`.
- Server components by default. The only client components are `Navigation` (scroll/menu state), `sections/StreetCompare` (before-and-after slider) and `sections/ImpactCalculator` (slider + cost inputs). Keep new work server-side unless it genuinely needs state.
- One job per page: home introduces the model, `/how-it-works` holds the six steps, the calculator (`#calculator`), the technology and the prototype status, `/housing-stats` holds data only, `/about` holds the people and history, `/find-us` says what to write about. Do not repeat a section on two pages.
- Every page exports full `metadata` (twitter card, canonical) and has an `opengraph-image.tsx` beside it, rendered at build time by `src/lib/ogCard.tsx`; don't set `images` in metadata. When adding/removing a page, also update: `src/app/sitemap.ts`, `public/llms.txt`, and nav/footer links. `public/robots.txt` and `llms.txt` deliberately welcome search engines, AI assistants and AI training crawlers. `src/components/JsonLd.tsx` adds schema.org data (organisation in the layout, dataset on `/housing-stats`, article on `/whitepaper`); it must match the visible text. When a page's content changes, update its date in `sitemap.ts`.
- Redirects for removed/legacy URLs live in `next.config.ts` (`/how` → `/how-it-works`, `/docs` → `/whitepaper`). Add a redirect whenever a public URL is removed.

### Housing data

`src/lib/housingData.ts` is the single source of truth for all EU housing-burden statistics (Eurostat EU-SILC overburden rates × populations, with `SOURCES` links rendered on the pages that use them). Never hardcode stats in components — import from here, and keep on-page source citations. To refresh with a newer year, the Eurostat API needs no auth:

```
https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho07a?format=JSON&lang=EN&sinceTimePeriod=<year>
```

(select `rskpovth=TOTAL, age=TOTAL, sex=T`; check the `status` field for break-in-series flags — Denmark, Luxembourg and Slovakia 2025 have one). Populations: dataset `tps00001`. Eurostat revises published years (Denmark 2025 went from 23.4% to 14.7% in December 2026), so recheck before events. The EU comparisons under "Who is hit hardest" on `/housing-stats` come from `ilc_mded01`, `ilc_lvho07d` and `prc_hpi_a`; their exact queries are in the second snapshot. Update `housingData.ts` and the snapshots in `data/` together; the tests compare them.

### Assets

- `public/googleee41d356aa14e94a.html` proves to Google Search Console that we own the site. Do not remove or edit it.
- `public/images/illustrations/` — the hand-drawn brand illustration set (canonical names used by components).
- `public/images/logo-charcoal.png` (light backgrounds) and `logo-light.png` (dark backgrounds) are the current lockups.
- App icons in `public/` (android-chrome, apple-touch, favicons) are generated from the hexagon mark cropped out of `logo-charcoal.png`; `src/app/favicon.ico` is the multi-size ICO.

## Content rules

- **The external docs site is discontinued.** Never link `docs.fair-squares.nl` or reintroduce a `/docs` page; the whitepaper (`/whitepaper`) is the canonical deep-dive. The page is styled JSX in `src/app/whitepaper/page.tsx`.
- Do not state a rent-reduction percentage: that number is not settled. Do not state a return percentage either, in copy, metadata, `llms.txt` or the calculator: say the return is low and capped, never guaranteed. The whitepaper still gives its figure until the owner asks to change it.
- **Technology.** Be open about what decentralised, public and private technology can do, and what it cannot. Do not name the network the prototype runs on, and do not present the model as tied to one.
- Copy voice: sentence case everywhere, inclusive "we"/direct "you", no crypto hype, no emoji. Signature phrasing: "people, not profit", "capped return", "community-owned".
- Contact surfaces: `/find-us` (primary), plus `hello@fair-squares.nl` and LinkedIn. There is no Discord; do not link one. The demo and GitHub org links live in nav/footer.
