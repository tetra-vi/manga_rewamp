# Mankatha revamp — Proposed sitemap

> **Status: APPROVED (2026-12-01) — full sitemap.** The lean alternative at the bottom is kept for reference only.

Based on [SITE_AUDIT.md](SITE_AUDIT.md). Goals: clean URLs (drop `/care`), split the overloaded About page, give Services real content, make "how to invest/join" one obvious path, and add the transparency material the current site only promises.

## Primary navigation (6 items + CTA)

```
Home | About ▾ | The Farm | Participate ▾ | Updates | Contact      [ Get involved ]
```

## Full tree

```
/                              Home
│
├── /about                     About Mankatha (overview: who we are, registration card, purpose/vision/mission)
│   ├── /about/model           Our model — shares, 60/40 split, profit use, assets, core values
│   ├── /about/governance      Governance — steering committee, 12 promoters, directors, banking rules
│   ├── /about/people          Our people — team & directors
│   ├── /about/journey         Journey — idea → registration → phases 1–4 → where we are now
│   └── /about/heritage        Heritage — Varunakulathan & 1505–1619 timeline
│
├── /farm                      The Farm (replaces empty Services) — 5-acre site overview
│   ├── /farm/cultivation      Fruit trees, coconut, palmyra, teak, areca, banana    [Operating]
│   ├── /farm/poultry          Free-range poultry, sheds, 1–2k bird capacity          [Prepared]
│   └── /farm/opportunities    Ready-to-start ventures (pig, broiler, feed, oils…)    [Open to partners]
│                              + value-added products                                 [Under discussion]
│
├── /participate               How to participate — hub comparing all routes
│   ├── /participate/shareholders   Become a shareholder — rules, 1 Jan–31 Mar window, application/enquiry
│   ├── /participate/membership     Permanent Basic Members
│   └── /participate/partners       ABG investor · Joint Venture · Products & Service Delivery
│
├── /transparency              Transparency & reports — company facts, AGM, audited accounts,
│                              progress reports (downloadable), document request form
│
├── /updates                   Updates — progress posts & news
│   ├── /updates/[slug]        Single update
│   └── /gallery               Photos (farming, fishing, events) + video
│
├── /get-involved              Get involved hub
│   ├── /volunteer             Volunteer + form
│   ├── /careers               Careers + "Serve as a Director" + open application form
│   └── /support               Support / pledge (current Donate) + bank-safety promise
│
├── /contact                   Contact details, form, map, WhatsApp
├── /faq                       FAQ (shares, eligibility, abroad, safety, giving)
│
└── Legal (footer only)
    ├── /privacy               Privacy policy (forms collect personal data)
    ├── /terms                 Terms of use
    └── /disclaimer            Investment & "not a registered charity" disclaimer
```

## Footer

- **About:** Overview · Model · Governance · People · Heritage
- **Take part:** Shareholders · Partners · Volunteer · Careers · Support
- **Info:** The Farm · Updates · Transparency · FAQ · Contact
- **Legal:** Privacy · Terms · Disclaimer
- Contact block, hours, social/WhatsApp, language switch (EN / தமிழ்)

## Key decisions

1. **Rename Services → The Farm.** The company doesn't sell services; visitors want to see what's on the land. Status badges (Operating / Prepared / Under discussion) carry over from the current home carousel.
2. **One "Participate" path.** Share rules, membership and the ABG/JVP/PSD routes are currently scattered across About, Contact FAQ and Home. Put them under one hub with a clear CTA.
3. **New Transparency page.** Home promises "full documents available on request". This page backs that up and builds trust with shareholders abroad.
4. **New Updates section.** "15+ months operating" goes out of date fast. Dated progress posts keep the site current and give a reason to come back.
5. **Donate → Support.** The site states it is "not a registered charity", so "Support / pledge" avoids implying tax-deductible charitable giving.
6. **Legal pages + disclaimer.** These are needed because the site discusses share investment and collects personal data.
7. **Tamil version (`/ta/...`).** It suits the Valvai diaspora audience. i18n is already scaffolded in the current build.
8. **Redirects.** 301 `/care/*` and the broken bare paths (`/about`, `/donate` …) to the new URLs.

## Old → new mapping

| Old | New |
|---|---|
| `/`, `/care` | `/` |
| `/care/about` | `/about` (+ sub-pages) |
| `/care/services` | `/farm` |
| `/care/volunteer` | `/volunteer` |
| `/care/career` | `/careers` |
| `/care/contact` | `/contact` |
| `/care/donate` | `/support` |

## Lean alternative (if content/time is limited)

`/` · `/about` (single long page with anchors, as today) · `/farm` · `/participate` · `/get-involved` (volunteer + careers + support as sections) · `/contact` (+ FAQ) · legal pages. Add Updates and Transparency later.
