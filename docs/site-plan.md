# Shiyan SKR portfolio: version 2 plan

Status: **approved as the direction on 15 Dec 2026.** Still open: hero line, numbers, client strip (see section 13). Not built yet.
Version 1 (eye-dive hero, live at shiyan-skr.pages.dev) is replaced by this plan.

## 1. The goal in one line

A calm, fast, high-quality portfolio where a business owner understands in five seconds **who Shiyan is, what he does, proof that he does it well, and how to hire him**, and where every project is easy to open, browse and leave.

## 2. What changes from version 1, and why

| Version 1 | Version 2 | Why |
| --- | --- | --- |
| Long pinned hero (480vh) with dolly zoom and eye dive | One-screen hero, no pinning | Pinned scroll and auto-scroll felt like the page took control; clients want to reach the work fast |
| Auto-scroll that takes over the wheel | Native scrolling everywhere | Nothing should ever feel stuck, especially on phones |
| Lenis smooth-scroll library on all devices | Browser's own scrolling | Native scroll is the smoothest on touch screens and plays well with carousels |
| Case studies built from Sanity blocks in any order | One fixed case-study template, filled from Sanity fields | Every project reads the same way, so it is easy to compare and scan |
| Temporary red brand | Shiyan's decided brand: black, white, burgundy #6D001A, Montserrat + Inter | Matches the rest of his personal brand |
| Services as text tiles in the hero | Real tool logos kept (small, in About) and services in their own section | Hero stays focused on him and the work |

What stays: Astro + Sanity + Cloudflare Pages, the GitHub repo, the official tool logos, the portrait photo, the Sanity project content, the `/project.html?slug=` redirect.

## 3. Positioning and labels (to approve)

- **Name:** Shiyan SKR (legal name Shiyan Sriskantharasa only in the footer copyright).
- **Descriptor under the name:** Brand & Visual Designer.
- **Location line:** Based in Batticaloa, Sri Lanka. Working with clients anywhere. (Local-first, not local-only.)
- **Hero line, pick one** (positioning line was on hold; must not start with "I turn"):
  - A. Brand identities with a story behind them.
  - B. Brand and visual design from Sri Lanka, made to work anywhere.
  - C. Clear, considered brands for businesses ready to be taken seriously.
- **Services (public):** Brand identity · Social media design · Websites (design and build) · Print and marketing materials · Presentation decks. Packaging is not listed as a service (it can still appear inside a brand project).
- **Internal only, never on the site:** "Creativity x Technology x Business".
- **Numbers:** only real ones. "Designing since 2019, freelancing since 2020" (confirm), number of brands shipped (count from Sanity once approved).
- **Tone:** plain, specific, first person, no hype words, one call to action per section.

## 4. Visual system (from the brand decisions of 10 to 11 Dec)

- **Colour:** about 95% black and white. Burgundy #6D001A is the signature: the main button, links, the dot after "SHIYAN SKR.", one highlight per section. On black, burgundy text is too dark to read, so use it as a fill (button, dot, underline) and use white text on it.
- **Theme:** dark site (black background) for the portfolio, with white "paper" sections for case-study reading where images need a neutral ground.
- **Gradients:** the approved premium gradients, used sparingly (hero glow, contact band). Never behind body text.
- **Type:** Montserrat for headings (700/800), Inter for text (400/500/600). Scale: 64–96 hero, 40–56 section, 24–28 card titles, 17–18 body, 14 labels. Sentence case labels, no letter-spaced capitals.
- **Grid:** 12 columns, 1240px max, 24px gutters; phone single column with 16px sides.
- **Shapes:** 16px radius on cards and images, 999px on buttons. One radius for each job, not everywhere.
- **Monogram/wordmark:** on hold. Use the text logo "SHIYAN SKR." with the burgundy dot until the monogram is final; swapping it later is one file.

## 5. Site map

1. **Home** `/`
2. **Work** `/work/` (all projects, with filters)
3. **Case study** `/work/<slug>/` (one fixed template)
4. **Brand concepts** `/concepts/` (the "Make a Brand" Friday series and Batikfly; fictional work clearly labelled)
5. **About** `/about/`
6. **Contact** `/contact/` (also a band at the bottom of every page)

Navigation: SHIYAN SKR. (home) · Work · Concepts · About · **Start a project** (burgundy button). On phones: a simple full-screen menu, no animation longer than 250ms.

## 6. Home page, section by section

1. **Hero (one screen, never pinned)**
   - Left: name, descriptor, chosen hero line, two buttons: "See the work" and "Start a project".
   - Right: the portrait on a soft burgundy-to-black glow; 4–6 official tool logo tiles float gently around it (CSS only, they do not fly away).
   - Load motion under 1 second: text rises, portrait fades up. Nothing waits for scrolling.
   - Phone: name, line, buttons, then portrait below; tiles hidden.
2. **Clients strip:** logos or names of brands he has worked with (Littleflies, Grace Zone, HealSprout, Chai Spot, Cane & Crush, AANIVER), greyscale, one row, gently scrolling marquee that pauses on hover. Only with client permission.
3. **Selected work:** 4 to 6 featured projects as large cards, all covers 16:10, two per row on desktop, one on phone. Each card: cover, project name, one-line result, tags (Branding, Web, Social). Hover: cover zooms 3%, "View project" appears. Click: goes to the case-study page (a real page, not an overlay). Button under the grid: "All work".
4. **What I do:** the five services as rows (title, one sentence, typical deliverables, link to a project that shows it).
5. **How a project runs:** four short steps: Talk · Direction · Design · Hand-over. Each one sentence. Answers "what happens if I hire him".
6. **Brand concepts teaser:** the newest 3 "Make a Brand" concepts in a horizontal row (native scroll-snap, arrows on desktop, swipe on phone). Link: "See all concepts".
7. **Kind words:** real client quotes only. Hidden until at least two exist.
8. **Contact band:** "Have a project in mind?" + email, WhatsApp, a short form (name, email, what you need, budget range optional). Reply time line.
9. **Footer:** text logo, nav, social (Instagram shiyan.etc, Facebook, LinkedIn), copyright with legal name, logo credits.

## 7. Work page

- Filter chips: All · Branding · Logo · Web · Social · Print. Instant, no reload, URL keeps the filter (`/work/?f=web`) so it can be shared.
- Same card as the home page. Ordered by Sanity `order` field.
- Company (araCreate) projects arrive in phase 2 under a label "With araCreate Lanka", only after approval.

## 8. Case study template (every project, same order)

1. Title + one-line result
2. Full-width cover image
3. Fact strip: Client · Year · My role · Services · Live link (if any)
4. Overview (2–3 sentences)
5. The challenge (what the client needed, what made it tricky)
6. The approach (2–3 key decisions, each with one strong image)
7. The work: gallery of deliverables. Grid of images; click opens a full-screen viewer (swipe, arrow keys, Esc to close). Carousels from Sanity (like the 12-page LittleFlies guidelines) show as a swipeable row inside the page.
8. The outcome (what changed; a quote if there is one)
9. Next project (large link) + contact band

Images: Sanity CDN, right size per screen, modern formats, blurred low-res preview while loading (Sanity gives one for free), nothing jumps when images load.

## 9. Concepts page

- Grid of brand concepts (cover = first slide). Clear label: "Brand concept · fictional brand".
- Each concept opens a page with the full carousel as a swipeable viewer plus 2–3 lines on the idea.

## 10. About page

- Portrait, short story (self-taught since 2019, freelancing since 2020, Lead Graphic Designer at araCreate Lanka, HATTTRIK Studio founder), what he believes about good brands (3 short points), tools row with the official logos, experience timeline, CV download.

## 11. Motion and smoothness rules

- No scroll-jacking, no pinned sections, no auto-scroll. The browser scrolls; the site never fights it.
- One reveal per section: fade + 16px rise, 400ms, once. Off for people who turn animations off.
- Hover states on everything clickable; buttons react in under 150ms.
- Page changes: Astro View Transitions (built in, free): the clicked card's image grows into the case-study cover. Falls back to a normal page load.
- Carousels: native CSS scroll-snap (no carousel library), arrows on desktop, swipe on touch, keyboard arrows. Never trap vertical scrolling.
- Performance budget: under 2.5s to show the main content on a mid-range phone on 4G; under 80 KB of JavaScript; hero image under 150 KB; Lighthouse 90+ on all four scores.

## 12. Sanity changes (content model)

Add to `project`: `client`, `services` (tags), `result` (one line), `challenge`, `approach` (list of heading + text + image), `outcome`, `liveUrl`, `gallery` (images), `testimonial` (quote + name + role), `featured`, `order`. Keep the old `contentBlocks` as a fallback until every project is moved over.
New types: `concept` (title, date, idea, slides), `testimonial`, `clientLogo` (with a "permission given" switch), `siteSettings` additions (hero line, numbers, CV file).
Existing projects: copy their text and images into the new fields (can be done with the Sanity connection).

## 13. What Shiyan needs to give

1. Pick the hero line (A, B, C or his own).
2. Confirm numbers: design since 2019? freelance since 2020? brands count.
3. Client permission for the logo strip.
4. Any real client quotes (WhatsApp messages are fine with permission).
5. HATTTRIK as a project? Freelance dates in Sanity to fix (Sanity still says Jan 2021 to Jan 2025).
6. Make a Brand concepts to include (slides as images).
7. Decision on Instagram/Meta logos (Meta requires accepting its brand terms).
8. CV PDF for download (optional).
9. Domain: stay on shiyan-skr.pages.dev or buy shiyanskr.com (about $10 a year).

## 14. Build order (one session each, any account)

1. **Foundation:** brand tokens (colours, Montserrat + Inter), layout shell, nav, footer, remove Lenis and the pinned hero, new hero.
2. **Work:** Sanity schema update + move existing content, work page with filters, case-study template with gallery viewer.
3. **The rest:** concepts, about, contact form, clients strip, process, SEO (titles, share images), 404.
4. **Polish and launch:** phone testing, speed budget, accessibility pass, domain, Sanity auto-rebuild webhook.

## 15. References to study (borrow the idea, not the look)

- Clear-to-hire structure: portfolios that say who they design for, show the work early and link to live work.
- Brand-designer portfolios that show the brand rules (colours, type, spacing), not only the logo: Julie Aabye.
- Hero sentence that carries the positioning: Tyra Bounxouaysana.
- Crediting agency work cleanly: Daniel Brokstad.
- Motion quality (browse on Awwwards, Portfolio Honors category, 2026): Adcker, Artiom Yakushev, Paul Dunbar Selected Work, Simonholm.studio, Studio Namma.
