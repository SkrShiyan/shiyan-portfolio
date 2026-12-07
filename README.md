# Shiyan SKR portfolio

Astro static site. Content comes from Sanity (project `dgq0a4k0`, dataset `production`) at build time. Motion uses GSAP and Lenis.

## Run locally
```
npm install
npm run dev          # http://localhost:4321
npm run build        # live content from Sanity
npm run build:snapshot  # offline, from src/data/snapshot.json
```

## Deploy on Cloudflare Pages (free)
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. Environment variable: `NODE_VERSION` = `20`.
4. Save and deploy. You get `https://<name>.pages.dev`.

### Update the site when Sanity content changes
Cloudflare → your project → Settings → Builds → Deploy hooks → create one and copy its URL.
Sanity → manage → API → Webhooks → add a webhook with that URL (trigger on create, update, delete).
Publishing in Sanity then rebuilds the site in about a minute.

## Where things live
- `src/data/hero.js`: hero text, photo path and the eye position for the dive
- `src/styles/global.css`: brand colours and font (one place to rebrand)
- `src/lib/sanity.js`: GROQ query and image helpers
- `src/pages/index.astro`: home (work, experiments, about, contact)
- `src/pages/work/[slug].astro`: case study pages, built from Sanity content blocks
- `public/project.html`: sends old `/project.html?slug=` links to `/work/<slug>/`

## Swapping in the real photo
Put a transparent PNG (about 2500px tall, chest-up, one eye sharp) in `public/images/`, set `photo` in `src/data/hero.js`, and set `eye.x` / `eye.y` to the eye position in % of the image width and height.
