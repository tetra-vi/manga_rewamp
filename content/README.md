# Site copy — Mankatha revamp

One Markdown file per page, following the approved sitemap ([../reference/SITEMAP_PROPOSAL.md](../reference/SITEMAP_PROPOSAL.md)) and content plan ([../reference/PAGE_CONTENT_PLAN.md](../reference/PAGE_CONTENT_PLAN.md)).

## Conventions

- **Frontmatter** on every file holds `path`, `title` (page H1 / nav label), `seo_title` (≤ 60 chars) and `seo_description` (≤ 155 chars).
- `## Section name` marks one section of the page. Lines in *italics* directly under a heading are **notes for the designer or developer** (layout, images, links). They are not page copy.
- `**Eyebrow:**` is the small label above a heading. `**CTA:**` is a button: `Label → /path`.
- `{{TODO: …}}` marks a fact the Mankatha team still has to supply. These map to the request list in section 4 of the content plan. **Don't publish a page while it still has a TODO marked ★.**
- `{{REVIEW: …}}` marks wording that is drafted but must be approved (legal pages, factual claims).
- Spelling is British English, matching the current site (organise, centre, programme).
- Number style: `Rs. 5,000`, `5 acres`, `450+ fruit trees`, dates as `19 May 2024`.
- Company name: **Mankatha** in body text, **MANKATHA PVT LTD** only in legal and registration contexts. The town is **Valvettithurai** in full the first time on each page, then **Valvai** or **VVT**.

## Files

```
home.md
about/index.md  model.md  governance.md  people.md  journey.md  heritage.md
farm/index.md   cultivation.md  poultry.md  opportunities.md
participate/index.md  shareholders.md  membership.md  partners.md
transparency.md
updates/index.md  updates/_post-template.md
gallery.md
get-involved/index.md  volunteer.md  careers.md  support.md
contact.md
faq.md
legal/privacy.md  terms.md  disclaimer.md
_global.md   (header, footer, CTA band, shared snippets)
```

URLs drop the folder for `get-involved/*` and `legal/*`: `/volunteer`, `/careers`, `/support`, `/privacy`, `/terms`, `/disclaimer`.
