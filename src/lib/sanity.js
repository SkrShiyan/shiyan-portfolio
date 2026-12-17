// Sanity content, fetched once at build time.
// The dataset is public, so no token is needed.
// Set SANITY_SNAPSHOT=1 to build from src/data/snapshot.json (offline previews).
import snapshot from '../data/snapshot.json';

export const SANITY = {
  projectId: import.meta.env.SANITY_PROJECT_ID || 'dgq0a4k0',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
};

const PUBLISHED = `!(_id in path("drafts.**"))`;

const PROJECT_FIELDS = `
  title, "slug": slug.current, category, type, year, role, description, outcome, featured, order,
  "thumb": thumbnail.asset->url, "thumbAlt": thumbnail.alt,
  "thumbDim": thumbnail.asset->metadata.dimensions{width, height},
  "blocks": contentBlocks[]{
    _type, heading, body, caption, layout, columns, side, videoUrl, alt,
    "img": image.asset->url,
    "dim": image.asset->metadata.dimensions{width, height},
    "images": coalesce(images, slides)[]{
      "url": asset->url, alt, caption, title,
      "dim": asset->metadata.dimensions{width, height}
    }
  }`;

const QUERY = `{
  "settings": *[_type == "siteSettings" && ${PUBLISHED}][0]{
    title, aboutLead, aboutParagraphs, skills, contactHeadline, contactText,
    email, phoneForWhatsApp, linkedinUrl, instagramUrl
  },
  "experience": *[_type == "experience" && ${PUBLISHED}] | order(order asc){
    title, company, startLabel, endLabel, description, current
  },
  "services": *[_type == "service" && active != false && ${PUBLISHED}] | order(order asc){ title, description },
  "projects": *[_type == "project" && ${PUBLISHED} && publicationApproved != false && featured != false]
    | order(order asc, _createdAt asc){ ${PROJECT_FIELDS} }
}`;

let cache;

export async function getContent() {
  if (cache) return cache;
  if (import.meta.env.SANITY_SNAPSHOT === '1' || process.env.SANITY_SNAPSHOT === '1') {
    cache = normalise(snapshot);
    return cache;
  }
  const { projectId, dataset, apiVersion } = SANITY;
  // live API, not the CDN: builds are rare and must see the latest edits
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sanity responded ${res.status}`);
    const { result } = await res.json();
    cache = normalise(result);
  } catch (err) {
    console.warn(`[sanity] Live fetch failed (${err.message}). Using the snapshot instead.`);
    cache = normalise(snapshot);
  }
  return cache;
}

function normalise(data) {
  const projects = (data.projects || []).filter((p) => p.slug);
  return {
    settings: data.settings || {},
    experience: data.experience || [],
    services: data.services || [],
    work: projects.filter((p) => p.category !== 'concepts'),
    experiments: projects.filter((p) => p.category === 'concepts'),
    projects,
  };
}

// Core content only: the site uses its own layout, not the order of Sanity's blocks.
// A case study as chapters. Each text block opens a chapter; the visual blocks that follow belong to it.
// Visual blocks right after another visual chapter join it (e.g. post templates + carousels = Social).
// A visual block after a chapter that already has its own text + visuals opens a new chapter.
const SHORT = [
  [/story/i, 'Story'], [/sketch/i, 'Sketch'], [/client|said/i, 'Client'], [/the idea|concept/i, 'The idea'],
  [/overview/i, 'Overview'], [/social|post|carousel|instagram/i, 'Social'], [/print/i, 'Print'], [/cover/i, 'Covers'],
  [/web/i, 'Website'], [/guideline/i, 'Guidelines'], [/identity|logo/i, 'Identity'], [/packag/i, 'Packaging'],
  [/application/i, 'Applications'], [/deliverable/i, 'Deliverables'], [/direction/i, 'Direction'], [/colou?r/i, 'Colour'],
  [/evolution/i, 'Evolution'], [/journey/i, 'Journey'], [/experiment/i, 'Experiment'], [/what if/i, 'The idea'],
];
const shortLabel = (h = '') => (SHORT.find(([re]) => re.test(h)) || [null, h.split(/\s+/).slice(0, 2).join(' ')])[1];
const kebab = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function chapters(p) {
  const out = [];
  let cur = null;
  const open = (title, text, fromVisual) => { cur = { title, text, fromVisual, groups: [] }; out.push(cur); };
  for (const b of p.blocks || []) {
    if (b._type === 'textBlock' || (b._type === 'imageTextBlock' && b.body)) {
      open(b.heading || 'Notes', b.body, false);
      if (b._type === 'imageTextBlock' && b.img) cur.groups.push({ kind: 'set', heading: '', images: [{ url: b.img, alt: b.alt || b.heading || '', caption: b.caption || '', dim: b.dim }] });
      continue;
    }
    let g = null;
    if (b._type === 'carouselBlock' && b.images?.length) g = { kind: 'carousel', heading: b.heading || '', images: b.images };
    else if (b._type === 'imageGalleryBlock' && b.images?.length) g = { kind: 'set', heading: b.heading || '', images: b.images };
    else if (b._type === 'singleImageBlock' && b.img) g = { kind: 'set', heading: b.heading || '', images: [{ url: b.img, alt: b.alt || b.heading || '', caption: b.caption || '', dim: b.dim }] };
    else if (b._type === 'videoEmbedBlock' && b.videoUrl) g = { kind: 'video', heading: b.heading || '', url: b.videoUrl, caption: b.caption };
    if (!g) continue;
    const joins = cur && (cur.groups.length === 0 || cur.fromVisual);
    if (!joins) open(g.heading || 'Work', '', true);
    cur.groups.push(g);
  }
  const used = new Set();
  for (const c of out) {
    let label = shortLabel(c.title), id = kebab(label) || 'part', n = 2;
    while (used.has(id)) id = `${kebab(label)}-${n++}`;
    used.add(id);
    Object.assign(c, { label, id });
    for (const g of c.groups) {
      if (!g.images) continue;
      const a = g.images.map((im) => (im.dim ? im.dim.width / im.dim.height : 1));
      g.aspects = a;
      g.landscape = a.every((x) => x > 1.2);
      g.same = a.every((x) => Math.abs(x - a[0]) < 0.02);
    }
  }
  return out;
}

// Sanity image CDN: resize and serve modern formats.
export function img(url, w, opts = {}) {
  if (!url) return '';
  const p = new URLSearchParams({ w: String(w), auto: 'format', fit: 'max', q: String(opts.q || 80) });
  if (opts.h) p.set('h', String(opts.h));
  if (opts.crop) p.set('fit', 'crop');
  if (opts.fm) { p.delete('auto'); p.set('fm', opts.fm); }
  return `${url}?${p}`;
}

export function srcset(url, widths = [480, 800, 1200, 1800, 2400], opts = {}) {
  if (!url) return '';
  // opts.aspect (width / height) crops every size to the same shape
  return widths.map((w) => `${img(url, w, opts.aspect ? { ...opts, h: Math.round(w / opts.aspect), crop: true } : opts)} ${w}w`).join(', ');
}

// "Grace Zone — Food Court Branding" -> name "Grace Zone", tag "Food Court Branding"
export function splitTitle(title = '') {
  const [name, ...rest] = title.split(/\s+[—–-]\s+/);
  return { name: name.trim(), tag: rest.join(' — ').trim() };
}

// Public filter tags for a project (Branding, Web, Concept). Packaging is not a public service line.
export function tagsOf(p) {
  if (p.category === 'concepts') return ['Concept'];
  const tags = ['Branding'];
  if (/web/i.test(p.type || '')) tags.push('Web');
  return tags;
}

// Unique view-transition name for a project's cover (card -> case study).
export const vtName = (slug = '') => `cover-${slug.toLowerCase().replace(/[^a-z0-9-]/g, '-')}`;
