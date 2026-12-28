# Fair Squares Website

The official website for [Fair Squares](https://fair-squares.nl) — a community-owned affordable-housing fund in development. It aims for rents at least 20% below market and a capped rental return of around 3%, with members deciding which homes to fund.

This is an informational, fully static site. The interactive prototype lives at [proto.fair-squares.nl](https://proto.fair-squares.nl/).

## Pages

- `/` — the model: hero, housing-crisis numbers, how it works, interactive impact calculator
- `/how-it-works` — the five-step funding journey, process flowchart, and walkthrough video
- `/housing-stats` — EU housing cost overburden data (Eurostat EU-SILC, sourced on-page)
- `/about` — mission, team & advisors, milestones
- `/whitepaper` — the full whitepaper with table of contents
- `/find-us` — contact: email, LinkedIn, GitHub

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint over `src/` and `next.config.ts` |
| `npm run type-check` | `next typegen` + `tsc --noEmit` |
| `npm test` | Calculator and housing-data tests (`tests/`) |

`lint`, `type-check`, `test` and `build` are the correctness checks. Share images are generated at build time from `src/lib/ogCard.tsx`.

## Tech stack

- **Next.js 16** (App Router, React 19) — every route is statically prerendered
- **Tailwind CSS v4** — CSS-first config; all design tokens live in `src/app/globals.css` (`@theme`)
- **Brand**: Nexa (display) + DM Sans (body) via `next/font`; teal `#39A6A3` / magenta `#BF1363` / anthracite `#231E23` / mint `#DEEEEA`
- **Deployment**: Vercel

The design system, architecture notes, content rules, and the Eurostat data-refresh recipe are documented in [CLAUDE.md](./CLAUDE.md).

## Environment variables

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional; defaults to the production URL |
| `NEXA_FONTS_URL`, `NEXA_FONTS_TOKEN` | Production only: private storage that holds `NexaHeavy.woff2` and `NexaBlack.otf`, read with a bearer token |

## Fonts

Headings use Nexa, a commercial font that is not included here. Without it, the site builds with DM Sans headings instead. If you have a licence, put the two files in `src/fonts/files/`, which git ignores.

## Licence

The code is under the [Apache License 2.0](./LICENSE). The Fair Squares name and logo, the illustrations in `public/images/`, and the website text are not covered by it, and all rights are reserved. See [NOTICE](./NOTICE).

## Housing data

All EU housing statistics come from `src/lib/housingData.ts` (Eurostat EU-SILC overburden rates × national populations, with sources cited on the pages that use them). See CLAUDE.md for the API recipe to refresh the data when Eurostat publishes a new survey year.
