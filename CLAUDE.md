# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run dev:turbo    # Start dev server with Turbopack
npm run build        # Production build
npm run start        # Serve the production build locally
npm run lint         # ESLint via next lint
```

No test suite is configured.

## Architecture

Personal website built with **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**. One content page plus a separate `/impressum` route.

**Data layer**: all site copy lives in `lib/data.ts` as typed `as const` values: `site` (identity, contact, URLs), `links` (nav), `profileText`, `focusAreas`, `project`, `timeline` (entries may carry `points` bullets), `skillGroups`. This is the only file to edit for content changes. The source of truth for facts and numbers is the master CV (`freelance/cv/Paul_Hermann_Freelancer-Profil.html`): keep the site in line with it, minus the excluded details below.

**Components**: every component is a Server Component except `components/header.tsx`. `components/section.tsx` is the shared wrapper that renders the eyebrow, heading, and section `id`. Sections: `Hero → Profil → Projekt → Werdegang → Kompetenzen → Kontakt`.

**Section scroll tracking**: `useActiveSection` in `lib/hooks.ts` runs a single `IntersectionObserver` inside the header over a narrow band in the middle of the viewport, and keeps the last match so the highlight does not flicker between sections. Section IDs derive from `links`, so renaming a section means editing `links` plus the matching component call.

**Routing**: hash-based navigation on the single content page (`#profil`, `#projekt`, `#werdegang`, `#kompetenzen`, `#kontakt`), plus `/impressum`.

**Design system**: dark navy (`navy`) for surfaces and headings, steel blue (`steel`) as the accent, slate for body text. Both scales are defined in `tailwind.config.ts`. No animation library: the only motion is a `fade-up` keyframe on the hero, and `globals.css` disables it under `prefers-reduced-motion`. Deliberately no skill bars and no scroll-triggered animation.

**SEO**: metadata lives in `app/layout.tsx` (German, `lang='de'`, `metadataBase` from `site.url`). `app/opengraph-image.tsx` generates the OG image at build time via `next/og`. `app/sitemap.ts` and `app/robots.ts` are generated too. The Person JSON-LD schema sits in `app/page.tsx`.

## Content rules

The site positions Paul Hermann for the DACH B2B market. When editing copy, keep to these constraints:

- The Boostopia project is presented as a **production online marketplace**. Never frame it as a gaming or boosting platform: no link to boostopia.gg, no mention of gaming, League of Legends, Riot, or Discord in the Boostopia texts. Discord as an OAuth provider in the skills list is fine (Paul, 12/2026).
- No PostgreSQL or other unproven skills; relational experience is listed as "SQL (SQLite, SQL Server)" as in the CV.
- No availability or freelance signal beyond "Remote, vereinzelt vor Ort", and no phone number (both stay in the CV).
- No revenue or rate figures. The only monetary figure is the Boostopia payment volume as in the CV ("100.000 €+ abgewickelte Zahlungen", Paul, 12/2026); label it as payments processed, never as revenue.
- Do not name the current employer, and do not include internal or unpublished details.
- No availability, hours, part-time, "available for hire", or rate statements.
- No em-dashes; use commas or periods.
- No junior vocabulary: not "passionate", "learning", "aspiring", "journey".
- Content language is German.

## Assets

`public/` currently holds only `portrait.jpg` (the hero photo) and `favicon.ico`. The site has no downloadable CV: the page itself is the CV. The freelance profile PDF is kept off the public site by design and shared directly in outreach instead.

Everything under `public/` is publicly reachable whether or not the site links to it, so check before adding a file. The previous CV PDF and project screenshots were removed for this reason: they carried employer branding and gaming context that the rules above exclude.

## Deployment

Vercel, connected to the GitHub repo. A push to `main` triggers a production deploy, other branches get preview deployments. No environment variables are needed. Changing the domain means updating `site.url` in `lib/data.ts`, which feeds `metadataBase`, canonicals, the sitemap, and robots.
