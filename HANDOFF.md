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

## Status (17 Dec 2026, end of day)

Version 2 is live. Two pages plus case studies:

- **`/` (hero only):** `src/components/Hero.astro`. Cut-out portrait, BRAND / DESIGNER walls, floating tools, dolly-in. A scroll, swipe, arrow key or "See the work" zooms and dissolves into `/work/`.
- **`/work/` (`src/pages/work/index.astro`), top to bottom:**
  - About (dark): "Hi, I'm Shiyan" is the page's h1; text, count-up stats, tool pills on the left; "Where I've worked" timeline on the right. A small "↑ Intro" link above "About" goes back to `/`. Going back by scrolling up needs a long, firm wheel scroll at the very top (laptop only); phones and keys never jump.
  - "Brands I've designed for" running bar (`ClientBar.astro`), on white: one box per brand; logo if `src/assets/clients/<slug>.svg|png|webp` exists (only Heal Sprout now), otherwise a dashed placeholder box with the name.
  - Selected work (white): first card full width (21:9), the other six 3 per row (4:3), 2 per row on phones. Each card: number, name, type, a one-line hook (first sentence of the Sanity description), tags, year. Filter chips show counts (All 7 · Branding 6 · Web 1 · Concepts 1); `?f=web` works as a link.
  - Card covers are moving to "logo on a nice background": set `card: { logo, bg }` for a slug in `src/data/cases.js`. Only Heal Sprout has it; the rest use the Sanity cover photo until Shiyan sends logos.
  - Services: "Four ways I can help." as 2×2 cards: Logo & brand identity · Social media & content · Websites · Decks, docs & digital design. Items as tags; "See examples →" filters the work (branding, web). No print services. Copy source: `docs/content.md`.
  - Process (four steps) → Contact as a chat.
- **Case studies (`src/components/CaseStudy.astro`, `src/pages/work/[slug].astro`):**
  - Top: two columns, title and facts left, a 1:1 square visual right. Square = `head: { logo, bg }` in `cases.js` if set (Heal Sprout: the mark on cream), else the Sanity cover cropped square. Shiyan will make 2000×2000 "logo on a minimal background" squares for every project.
  - A chapter bar (chips + Share), chapters from Sanity content blocks; visuals fit the window (`--fit`). Click any image: a light pop-up that grows from the thumbnail; click again to close.
  - Draggable rails (`.rail[data-drag]`) with free drag and momentum, no snapping (LittleFlies guidelines).
  - "More projects" at the end of every case study: pinned row that moves sideways as you scroll down.
  - Per-project extras live in `src/data/cases.js` keyed by slug and render in the chapter with the matching id (story, the-idea, sketch, colour, applications, client).
- **LittleFlies:** guidelines drag rail, post + carousel templates in one section (2 slides visible), website chapter with laptop and phone screenshots and a Visit button.
- **Heal Sprout (fully built):** story (fishbowl photo + name meaning) → the idea (interactive mark parts) → sketch → vertical and horizontal logos → colour swatches (click copies hex) → brand applications in one window (tote bag large, storefront + 4 mockups) → what the client said (quote bubbles beside the WhatsApp screenshot, names blurred). The client is never named; quotes credit "Client, Heal Sprout".
- **Core logo sources:** `brand-files/<project>/` (not served by the site). Heal Sprout: mark, mark-parts, logo-horizontal, logo-vertical. Keep only core logo SVGs there, not mockups. The repo is public.
- **Sanity:** the build reads the live API (`api.sanity.io`, not the CDN) so edits show on the next build. Writes use the Sanity CLI login token (`~/.config/sanity/config.json`); never print it.

Shiyan works from two Claude accounts and several devices. Work from one account at a time: pull first, push when done, update this file.

## How Shiyan likes to work

- For design work: lay out the plan in chat and wait for his approval before building or editing a design.
- Short answers, one decision at a time, recommend and let him choose.
- He is a designer: show visuals (screenshots) when asking for design decisions.
- He wants docs (this file, session log, decisions) updated only when he says so.
- The portfolio is personal: never write portfolio notes or files into the araCreate shared brain.

## Brand decisions to respect

- Public: "Shiyan SKR", "Brand & Visual Designer". Legal name only in the footer. No location on the site.
- Colours: about 95% black and white, burgundy #6D001A as the signature accent. Premium gradients approved, used sparingly.
- Fonts: Montserrat (headings) + Inter (text).
- Monogram and wordmark are on hold; use the text logo "SHIYAN SKR." with a burgundy dot.
- "Creativity x Technology x Business" is internal only.
- Packaging is not a public service line.
- Company (araCreate Lanka) projects only after company approval (phase 2). The Culture Cafe is internal only, never public.

## Open items

- **Logos from Shiyan:** for the other six projects: (1) a card cover logo + background colour (`card` in `cases.js`), (2) a 2000×2000 header square (`head`), (3) a brand-bar logo (`src/assets/clients/<slug>.svg`), (4) core SVGs for `brand-files/<project>/`.
- About text still says "the printed pieces"; print was dropped from Services. Ask if he wants it changed.
- The Heal Sprout Instagram post tags the client; not linked on the site. Ask before adding.
- Other case studies (Grace Zone, Chai Spot, Cane & Crush, AANIVER, Batikfly) still use the plain template; plan each like Heal Sprout when he asks.
- Touch swipe on a real phone not tested yet.
- Instagram / Meta Business Suite tool logos: need Meta's brand terms; ask Shiyan.
- Sanity freelance dates say Jan 2021 to Jan 2025; the site hardcodes 2020 to now. Ask before editing Sanity.
- HATTTRIK Studio is not in Sanity yet.
- Sanity publish does not trigger a rebuild yet (needs a Cloudflare deploy hook + Sanity webhook; ask first).
- `docs/site-plan.md` describes the earlier plan; treat this file and `decisions.md` as newer.
- The claude.ai browser pane cannot open the live site (organisation policy); preview locally with `npx astro build && npx astro preview --port 4329`.

## Next step

Ask Shiyan what is next. Likely: drop in logos as he sends them, then give the next case study the Heal Sprout treatment. Show the plan in chat before building; he often says "push directly" for small tweaks.
