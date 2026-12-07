import { defineConfig } from 'astro/config';

// Static site. Content is pulled from Sanity at build time.
// Change `site` once the custom domain is live.
export default defineConfig({
  site: 'https://shiyan-skr.pages.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
