// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.mankathavvt.com',
  trailingSlash: 'ignore',
  // Leave the redirect-only legacy URLs out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/^\/(care|career|donate|services)(\/|$)/.test(new URL(page).pathname) })],
  // Old URLs from the previous site (and its broken bare links) keep working.
  redirects: {
    '/care': '/',
    '/care/about': '/about',
    '/care/services': '/farm',
    '/services': '/farm',
    '/care/volunteer': '/volunteer',
    '/care/career': '/careers',
    '/career': '/careers',
    '/care/contact': '/contact',
    '/care/donate': '/support',
    '/donate': '/support',
  },
});
