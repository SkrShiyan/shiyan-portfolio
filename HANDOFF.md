# Handoff: read this first

This file is for whichever Claude account or device picks up the portfolio next. Update it at the end of every session.

## Where things are

- **Code:** this repo, github.com/SkrShiyan/shiyan-portfolio (branch `main`). Every push deploys automatically.
- **Live site:** https://shiyan-skr.pages.dev (Cloudflare Pages project `shiyan-skr`, account skrshiyan@gmail.com).
- **Content:** Sanity project `dgq0a4k0`, dataset `production` (public read).
- **Plan:** `docs/site-plan.md` (version 2, approved direction).
- **Brand rules:** `docs/brand.md`. **Website copy and project list:** `docs/content.md`.
- **Decisions:** `docs/decisions.md`. **What happened each session:** `docs/session-log.md`.
- **Prompts to start a new chat:** `docs/start-prompt.md`.
- **Notes for Claude:** `CLAUDE.md`.

## Status (15 Dec 2026)

- Version 1 is live: eye-dive hero, concept-1 body, official tool logos, Sanity content.
- Version 2 plan is **approved as the direction**, not built yet. Still need from Shiyan: hero line (A/B/C or his own), numbers (design since 2019, freelance since 2020?), client names/logos permission, real quotes. Full list: `docs/site-plan.md` section 13.
- Shiyan works from two Claude accounts and several devices. Work from one account at a time: pull first, push when done, update this file.

## How Shiyan likes to work

- For design work: lay out the plan in chat and wait for his approval before building or editing a design.
- Short answers, one decision at a time, recommend and let him choose.
- He is a designer: show visuals (screenshots) when asking for design decisions.

## Brand decisions to respect

- Public: "Shiyan SKR", "Brand & Visual Designer". Legal name only in the footer.
- Colours: about 95% black and white, burgundy #6D001A as the signature accent. Premium gradients approved, used sparingly.
- Fonts: Montserrat (headings) + Inter (text).
- Monogram and wordmark are on hold; use the text logo "SHIYAN SKR." with a burgundy dot.
- "Creativity x Technology x Business" is internal only.
- Packaging is not a public service line.
- Company (araCreate Lanka) projects only after company approval (phase 2). The Culture Cafe is internal only, never public.

## Open items

- Instagram / Meta Business Suite logos: Meta requires accepting its brand terms before download; ask Shiyan.
- Sanity freelance dates say Jan 2021 to Jan 2025; Shiyan said freelancing since 2020 and ongoing. Ask before editing Sanity.
- HATTTRIK Studio is not in Sanity yet.
- Sanity publish does not trigger a rebuild yet (needs a Cloudflare deploy hook + Sanity webhook; ask first).

## Next step

Build session 1 (foundation) from `docs/site-plan.md` section 14: brand tokens, layout shell, nav, footer, remove Lenis and the pinned hero, new one-screen hero. Show Shiyan the hero plan in chat before building it.
