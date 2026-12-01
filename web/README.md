# Mankatha website (revamp)

Static site for mankathavvt.com, built with [Astro](https://astro.build). Every page is plain HTML, so content shows without JavaScript. JavaScript only adds menus, animations, the lightbox, the video modal and form sending.

## Commands

```powershell
npm install        # first time only
npm run dev        # local preview at http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the built dist/ locally
```

Deploy by uploading `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, or the current host).

**Preview on GitHub Pages:** every push to `main` runs `.github/workflows/deploy.yml`, which builds with `PAGES_BASE=/manga_rewamp` and publishes to https://tetra-vi.github.io/manga_rewamp/. That copy adds the sub-folder to every link and is marked `noindex`. A plain `npm run build` is unaffected and targets www.mankathavvt.com.

## Where things live

| What | Where |
|---|---|
| Contact details, nav, team, gallery list, form endpoints | `src/data/site.ts` |
| Pages (one file per URL) | `src/pages/` |
| News posts (Markdown) | `src/content/updates/` (copy an existing file to add a post) |
| Photos (auto-converted to WebP at build) | `src/assets/photos/`, `src/assets/team/` |
| Logo | `public/brand/logo.svg`, the original file, unmodified. It has white lettering, so the header and footer show it on a navy badge. Do not recolour it. |
| Tab icon | `public/favicon.svg` is the logo's own emblem (original artwork, cropped) on a navy tile. `favicon-32.png`, `apple-touch-icon.png` and `icon-512.png` are PNG copies of it. |
| Colours, fonts, buttons, cards | `src/styles/global.css` |
| Animations, hover effects, colour tones, blobs, marquee | `src/styles/lively.css` (all motion turns off for visitors who ask their device for reduced motion) |
| Menus, forms, lightbox, counters | `src/scripts/site.ts` |
| Old URL redirects (`/care/*` etc.) | `astro.config.mjs` |

## Forms

Forms post to the same three Google Apps Script endpoints as the old site, with the same field names (`Name`, `Email`, `PhoneNumber`, `Subject`, `Message` …), so the existing Google Sheets keep working. Extra fields (interest, country, amount, help areas) are folded into `Subject`/`Message`.

## Adding an update

Create `src/content/updates/my-post.md`:

```md
---
title: Post title
date: 2027-01-15
category: Farm   # Farm | Company | Community | Announcements
cover: farming11 # a photo name from src/assets/photos (no extension)
summary: One sentence shown on cards and in search results.
---

Post body in Markdown.
```
