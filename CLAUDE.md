# Notes for Claude

**Start every session by reading `HANDOFF.md`, then `docs/site-plan.md`, `docs/brand.md`, `docs/content.md`, and the newest entries of `docs/session-log.md` and `docs/decisions.md`.** End every session by updating `HANDOFF.md`, `docs/session-log.md` (and `docs/decisions.md` if anything was decided), then pushing to `main`.

Shiyan works from two Claude accounts and several devices; this repo is the only shared memory between them. Anything decided in chat must be written here.

- Owner: Shiyan SKR (public name), Shiyan Sriskantharasa (legal). Brand & visual designer (no location on the site).
- Stack: Astro 5 static, Sanity (dgq0a4k0 / production, public dataset), CSS + Web Animations + view transitions (no GSAP/Lenis), Cloudflare Pages.
- Version 2 is live: black/white + burgundy #6D001A, Montserrat + Inter. `/` = cinematic hero only (src/components/Hero.astro); `/work/` = about, client bar, projects, services, process, contact; zoom + dissolve between them. See HANDOFF.md for the current state.
- Tokens live in src/styles/global.css. Photo and eye point in src/data/hero.js. Official tool logos in src/assets/tools (sources in SOURCES.md).
- For design work, plan in chat and wait for Shiyan's approval before building.
- Phase 2: company (araCreate) projects, only after company approval. Never publish projects with publicationApproved = false.
- Keep every page readable without JavaScript and under prefers-reduced-motion.
- Copy voice: plain, specific, no hype.
