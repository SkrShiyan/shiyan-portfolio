# Shiyan SKR portfolio

Astro static site. Content comes from Sanity (project `dgq0a4k0`, dataset `production`) at build time. Motion is plain CSS, the Web Animations API and view transitions.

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
- `src/data/hero.js`: hero text and photo
- `src/styles/global.css`: brand colours and font (one place to rebrand)
- `src/lib/sanity.js`: GROQ query and image helpers
- `src/pages/index.astro`: hero page (`/`)
- `src/pages/work/index.astro`: about, client bar, projects, services, process, contact (`/work/`)
- `src/components/ClientBar.astro`: client running bar; logos go in `src/assets/clients/<slug>.svg|png`
- `src/pages/work/[slug].astro`: case study pages, built from Sanity content blocks
- `public/project.html`: sends old `/project.html?slug=` links to `/work/<slug>/`

## Swapping the portrait
Export a transparent cut-out as WebP at 900, 1400 and about 1900px wide into `public/images/`, then update `photos` and `ratio` in `src/data/hero.js`.
