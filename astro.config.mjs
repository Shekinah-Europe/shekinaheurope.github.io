// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shekinaheurope.org',
  // Emit about.html etc. GitHub Pages serves /about from about.html, and the
  // old site's .html links keep working.
  build: { format: 'file' },
  trailingSlash: 'never',
  redirects: {
    '/privacy_policy': '/privacy',
    '/blog': '/watch',
  },
  integrations: [sitemap()],
});
