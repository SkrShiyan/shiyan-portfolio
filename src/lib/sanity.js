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
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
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
export function caseData(p) {
  const blocks = p.blocks || [];
  const texts = blocks.filter((b) => b._type === 'textBlock' && b.body).map((b) => ({ heading: b.heading || '', body: b.body }));
  blocks.filter((b) => b._type === 'imageTextBlock' && b.body).forEach((b) => texts.push({ heading: b.heading || '', body: b.body }));
  const images = [];
  const seen = new Set([p.thumb]);
  const add = (url, alt, caption, dim) => { if (url && !seen.has(url)) { seen.add(url); images.push({ url, alt: alt || '', caption: caption || '', dim }); } };
  for (const b of blocks) {
    if (b._type === 'singleImageBlock' || b._type === 'imageTextBlock') add(b.img, b.alt || b.heading, b.caption || b.heading, b.dim);
    if (b._type === 'imageGalleryBlock') (b.images || []).forEach((im) => add(im.url, im.alt, im.caption, im.dim));
  }
  const carousels = blocks
    .filter((b) => b._type === 'carouselBlock' && b.images?.length)
    .map((b) => ({ heading: b.heading || 'Slides', images: b.images }));
  const videos = blocks.filter((b) => b._type === 'videoEmbedBlock' && b.videoUrl).map((b) => ({ heading: b.heading, url: b.videoUrl, caption: b.caption }));
  // one picture per story step: first image of each visual block, else the cover
  const stepImages = blocks
    .map((b) => b.img || b.images?.[0]?.url)
    .filter(Boolean);
  return { texts, images, carousels, videos, stepImages };
}

// Sanity image CDN: resize and serve modern formats.
export function img(url, w, opts = {}) {
  if (!url) return '';
  const p = new URLSearchParams({ w: String(w), auto: 'format', fit: 'max', q: String(opts.q || 80) });
  if (opts.h) p.set('h', String(opts.h));
  if (opts.crop) p.set('fit', 'crop');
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
