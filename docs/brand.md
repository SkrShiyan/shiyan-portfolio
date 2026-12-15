# Brand rules for the portfolio

Source: Shiyan's brand decisions, 10 to 11 Dec 2026. Monogram and wordmark are still drafts; everything else here is decided.

## Name and labels

- Public name: **Shiyan SKR**. Legal name **Shiyan Sriskantharasa** only in the footer copyright, CV, contracts and invoices.
- Descriptor: **Brand & Visual Designer**. "Storyteller" is fine in copy; never "Visual storyteller".
- Location: not shown on the website (Shiyan's decision, 15 Dec 2026).
- Internal only, never shown: "Creativity x Technology x Business".
- Not a public service: packaging, offset printing, prepress.
- Text logo until the monogram is final: **SHIYAN SKR.** with the full stop in burgundy.
- Signature shape: the chat bubble, three round corners and one sharp corner (sharp bottom-right = his voice, bottom-left = the client). Use it loosely on buttons, tags, cards. Tokens `--bubble` / `--bubble-them` in `global.css`.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| black | #000000 / near-black surfaces | main background of the portfolio (dark version) |
| white | #FFFFFF | text on dark, light "paper" sections |
| burgundy | #6D001A | signature only: main button, links, the dot, one highlight per section |
| greys | derived from black/white | borders, muted text |

- About 95% black and white. Burgundy is never a large background behind text on the dark theme, and never body-text colour on black (too low contrast): use it as a fill with white text on top.
- Premium gradients are approved: use sparingly (hero glow, contact band), never behind paragraphs.
- Light version (white ground) is for CV, proposals, decks and print.

## Type

- Headings: **Montserrat** (700, 800).
- Text and UI: **Inter** (400, 500, 600).
- Sentence case everywhere. No letter-spaced all-caps labels.

## Voice

- Plain, specific, first person, conversational. No hype, no generic AI phrases, no fake stories.
- One call to action per section. Not "DM me".
- Show thinking, not the whole playbook.

## Imagery

- No single fixed imagery style (he works across styles). Real project images from Sanity.
- Portrait: transparent cut-out, arms crossed, black hoodie (`public/images/shiyan3-*.webp`, data in `src/data/hero.js`). No glow box or filters behind it.
- Tool logos: official files only (`src/assets/tools`, sources in `SOURCES.md`). Never redraw a brand's logo.
