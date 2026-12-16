// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteAvailability } from './siteAvailability.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://radhiarrazzaaq.com',
  integrations: [sitemap({
    filter: (page) => {
      const path = new URL(page).pathname;
      if (!siteAvailability.caseStudies && (path.startsWith('/work/') || path.startsWith('/id/work/'))) return false;
      if (!siteAvailability.blog && (path.startsWith('/blog/') || path.startsWith('/id/blog/'))) return false;
      return true;
    },
  })],
  // The old /portfolio pages are folded into the case study.
  redirects: {
    '/portfolio': '/work/healthcare-saas/',
    '/id/portfolio': '/id/work/healthcare-saas-id/',
  },
  i18n: {
    locales: ['en', 'id'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
