// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Normal builds target the real domain at its root.
// The GitHub Pages preview sets PAGES_BASE (e.g. "/manga_rewamp") and PAGES_SITE, because a
// project site lives in a sub-folder: tetra-vi.github.io/manga_rewamp/.
const PAGES_BASE = (process.env.PAGES_BASE || '').replace(/\/+$/, '');
const SITE = process.env.PAGES_SITE || 'https://www.mankathavvt.com';

/**
 * Pages and data use root-relative links ("/about", "/brand/logo.svg"). Astro prefixes its own
 * assets with `base`, but not hand-written links, so for the sub-folder build this step adds
 * the prefix to every root-relative URL in the finished HTML and the web manifest.
 */
function prefixRootLinks(base) {
  const fix = (url) =>
    url.startsWith('/') && !url.startsWith('//') && url !== base && !url.startsWith(`${base}/`) ? base + url : url;
  const fixSrcset = (v) => v.split(',').map((part) => part.replace(/^(\s*)(\S+)/, (_, sp, u) => sp + fix(u))).join(',');
  const html = (s) =>
    s
      .replace(/\b(href|src|action|poster)="([^"]*)"/g, (_, a, u) => `${a}="${fix(u)}"`)
      .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${fixSrcset(v)}"`)
      .replace(/(http-equiv="refresh" content="\d+;\s*url=)([^"]*)"/g, (_, pre, u) => `${pre}${fix(u)}"`);
  const files = async (dir) => {
    const out = [];
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) out.push(...(await files(p)));
      else out.push(p);
    }
    return out;
  };
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        for (const f of await files(root)) {
          if (f.endsWith('.html')) {
            const s = await readFile(f, 'utf8');
            const out = html(s);
            if (out !== s) await writeFile(f, out);
          } else if (f.endsWith('.webmanifest')) {
            const m = JSON.parse(await readFile(f, 'utf8'));
            m.start_url = fix(m.start_url || '/');
            m.icons = (m.icons || []).map((i) => ({ ...i, src: fix(i.src) }));
            await writeFile(f, JSON.stringify(m, null, 2) + '\n');
          }
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: PAGES_BASE || '/',
  trailingSlash: 'ignore',
  integrations: [
    // Leave the redirect-only legacy URLs out of the sitemap.
    sitemap({ filter: (page) => !/\/(care|career|donate|services)(\/|$)/.test(new URL(page).pathname) }),
    ...(PAGES_BASE ? [prefixRootLinks(PAGES_BASE)] : []),
  ],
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
