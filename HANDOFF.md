# Handoff: read this first

This file is for whichever Claude account or device picks up the portfolio next. Update it at the end of every session.

## Where things are

- **Code:** this repo, github.com/SkrShiyan/shiyan-portfolio (branch `main`). Every push deploys automatically.
- **Live site:** https://shiyan-skr.pages.dev (Cloudflare Pages project `shiyan-skr`, account skrshiyan@gmail.com).
- **Pages:** `/` hero only, `/work/` everything else, `/work/<slug>/` case studies.
- **Content:** Sanity project `dgq0a4k0`, dataset `production` (public read).
- **Plan:** `docs/site-plan.md` (version 2, approved direction).
- **Brand rules:** `docs/brand.md`. **Website copy and project list:** `docs/content.md`.
- **Decisions:** `docs/decisions.md`. **What happened each session:** `docs/session-log.md`.
- **Prompts to start a new chat:** `docs/start-prompt.md`.
- **Notes for Claude:** `CLAUDE.md`.

## Status (15 Dec 2026, end of day)

Version 2 is live and in progress. Two pages now:

- **`/` (hero only, one screen, no footer):** `src/components/Hero.astro`. Arms-crossed cut-out (`public/images/shiyan3-*.webp`), BRAND / DESIGNER type walls in perspective, a logo-construction grid in the background, floating tool tiles and drawn bits (layers panel, colour wheel, pen path, ruler, camera, laptop…) and bubble tags (#branding #logo #social #web). Name + role lead, tagline "Brand identities with a story behind them." is small. Dolly-in on load.
- **Going to the work:** a scroll, swipe, arrow key or "See the work" zooms into the scene (~0.5s) and the page dissolves into `/work/` (cross-document view transition, CSS in `global.css` `.dive-in` / `.dive-out`, flavour set by `pagereveal` in `Base.astro`). At the very top of `/work/`, scrolling up dissolves back and the hero pulls out. `/work/` is prerendered from the hero (speculation rules). Chrome/Edge show the dissolve; other browsers just change page.
- **`/work/` (`src/pages/work/index.astro`):** About first (dark: intro, 3 stat cards that count up, tool pills, experience timeline with "Now" roles pulsing) → client running bar (`src/components/ClientBar.astro`) → projects on white (first card full width, the rest equal halves; numbered, bubble-cornered covers, wipe reveal, a "View" bubble that follows the pointer; filter chips All/Branding/Web/Concepts) → services → process → contact as a chat.
- **Bubble shape** (Shiyan's signature: three round corners, one sharp) is a token in `global.css` (`--bubble`, `--bubble-them`) and is used on buttons, tags, chips, stat cards, covers.
- GSAP and Lenis are gone. Location (Batticaloa) is removed from the site on Shiyan's request.

Shiyan works from two Claude accounts and several devices. Work from one account at a time: pull first, push when done, update this file.

## How Shiyan likes to work

- For design work: lay out the plan in chat and wait for his approval before building or editing a design.
- Short answers, one decision at a time, recommend and let him choose.
- He is a designer: show visuals (screenshots) when asking for design decisions.
- He wants docs (this file, session log, decisions) updated only when he says so.

## Brand decisions to respect

- Public: "Shiyan SKR", "Brand & Visual Designer". Legal name only in the footer. No location on the site.
- Colours: about 95% black and white, burgundy #6D001A as the signature accent. Premium gradients approved, used sparingly.
- Fonts: Montserrat (headings) + Inter (text).
- Monogram and wordmark are on hold; use the text logo "SHIYAN SKR." with a burgundy dot.
- "Creativity x Technology x Business" is internal only.
- Packaging is not a public service line.
- Company (araCreate Lanka) projects only after company approval (phase 2). The Culture Cafe is internal only, never public.

## Open items

- **Client logos for the running bar:** none exist in the repo or Sanity. The bar shows brand names until files are added to `src/assets/clients/` named by project slug (e.g. `healsprout.svg`). Shiyan to send logos and confirm each client is OK to show (araCreate projects need company approval).
- More work planned on `/work/` (Shiyan: "we have to work on more"). Ask him what is next.
- Docs `site-plan.md` still describes the earlier plan (native scrolling, no scroll-jacking); Shiyan has since chosen the auto zoom between two pages. Treat this file and `decisions.md` as newer.
- Touch swipe on a real phone not tested yet.
- Instagram / Meta Business Suite logos: Meta requires accepting its brand terms before download; ask Shiyan.
- Sanity freelance dates say Jan 2021 to Jan 2025; Shiyan said freelancing since 2020 and ongoing (the site hardcodes the correct dates). Ask before editing Sanity.
- HATTTRIK Studio is not in Sanity yet.
- Sanity publish does not trigger a rebuild yet (needs a Cloudflare deploy hook + Sanity webhook; ask first).

## Next step

Continue on `/work/` with Shiyan (he will say what). Before building design changes, show the plan in chat; he often says "push directly" for small tweaks.
