# mankathavvt.com — Full Content & Resource Audit

Captured 2026-12-01 from https://www.mankathavvt.com/. Local mirror of the built site (HTML, JS/CSS bundles, all 75 image assets, ~28 MB) is in [original-site/](original-site/).

---

## 1. Tech stack & structure

| Item | Detail |
|---|---|
| Build | Vite + React SPA (`/assets/index-*.js` 228 KB, `vendor-*.js` 395 KB) |
| Routing | react-router v6 |
| Styling | Tailwind CSS, Framer Motion animations (`reducedMotion: "user"`) |
| i18n | react-i18next set up, but only a stub (`en` title + leftover `fr` "Bienvenue à React…") |
| Forms backend | 3 Google Apps Script web-app endpoints (contact, volunteer/career, donate pledge) |
| Embeds | YouTube video `eRBkr3NN2-E`, Google Maps embed (Modern Market, Valvettithurai) |
| SEO | Title "Mankatha - Building Prosperity & Community", one meta description. **No robots.txt, no sitemap** (both return index.html), no OG/Twitter tags, empty manifest icons, no favicon |
| Intro | Full-screen splash/intro animation with "Skip intro ›" button on first load |

### Routes (from bundle)
| Path | Page |
|---|---|
| `/` and `/care` | Home |
| `/care/about` | About |
| `/care/services` | Services |
| `/care/volunteer` | Volunteer |
| `/care/career` | Career |
| `/care/contact` | Contact |
| `/care/donate` | Donate |
| `*` | Redirect → `/` |

### ⚠️ Bugs found
- **Broken links:** Footer "Explore" links and many CTAs point to `/about`, `/services`, `/volunteer`, `/career`, `/contact`, `/donate` (without `/care`). These hit the `*` catch-all and silently redirect to Home. Only the header nav uses the correct `/care/*` paths. Affected: footer nav, "Ask a question", "Request governance documents →", "How to participate", "Contact us", "Join us now".
- **Placeholder content live on Home governance section:** "Registration no. PV 000000" (real: PV00301318); "Explain share classes, minimum holding and voting rights here in plain language."; "How directors are appointed…" — template text never replaced.
- **Services page is nearly empty** — only a hero + the "Work already underway" stats block.
- Counters render "0" until scrolled into view (fine for users, bad for crawlers/no-JS).
- Gallery "Recent events" tab just reuses two images from the "Images" tab; duplicate `id: 6` entries in team & gallery data.
- Team credentials have typos ("finacial", "Accountan", "Book keepers,institute").
- Contact/donate message limited to 200 chars.

---

## 2. Global elements

**Header nav:** Home · About · Services · Volunteer · Career · Contact · phone icon (tel) · **Donate** button

**Pre-footer CTA:** "Let's make a difference together" — "Invest, partner or volunteer — every hand helps Valvettithurai grow." → Join us now / Call us

**Footer**
- Mission: "We are committed to cultivating a self-sustaining, thriving community in Valvettithurai — built on unity, good governance and strong leadership, for lasting social benefit and trust."
- Hotline: +94 77 116 4071 · WhatsApp: wa.me/94771164071
- Address: No 11, Modern Market, Valvettithurai, Jaffna, Sri Lanka
- Email: mankathavvt@gmail.com
- Hours: Mon–Fri 8.00 am – 6.00 pm; Sat–Sun closed
- Large vertical "M A N K A T H A" wordmark; © 2026 Mankatha Pvt Ltd; Back to top

---

## 3. Page content

### 3.1 Home (`/`)
1. **Hero** — "VALVETTITHURAI · SRI LANKA" / "A shared future, taking root" / "Building sustainable opportunity through shared investment and community purpose." CTAs: Explore our journey (#journey), How to participate (#participate). Slide caption "The coast: Valvettithurai, where it all begins".
2. **Who we are** — "MANKATHA brings local residents and the diaspora together — turning collective effort into land, livelihoods and lasting community development in Valvettithurai." Stats: 2024 company registered · 5 acres land secured · 450+ fruit trees. "Founders — Started by people who call this place home".
3. **Our journey** (5 steps) — 2024 Company registered · Land acquired (5 acres near coast) · Infrastructure (water lines, fencing, groundwork) · Planting (450+ fruit trees) · Pilot farming (poultry, first farming).
4. **Work already underway** — 5 acres · 450+ trees · ✓ Infrastructure completed · ✓ Poultry facilities prepared.
5. **Growth with purpose** (auto-rotating carousel, 5s) — Cultivation *(Operating)*; Poultry *(Prepared — "Clean, purpose-built facilities ready to begin operation.")*; Value-added products *(Under discussion — "Local oils and processed goods being explored for the future.")*. Profit use: Dividends · Reinvestment · Social contribution.
6. **Built together** — Shareholders · Joint ventures · Service partners · Community. Marquee: Shareholders, Diaspora, Farmers, Families, Partners, Fishermen, Youth, Valvettithurai.
7. **Real work, real people** — photo gallery w/ lightbox, 13 farming + 3 fishing photos.
8. **Built on accountability** (governance) — Company facts (name, 2024, *PV 000000 placeholder*, Valvettithurai); Share structure / Board / Reporting (placeholder text); "Request governance documents →".
9. **Take part in the next chapter** — How to participate / Contact us.

### 3.2 About (`/care/about`) — the richest page
In-page sub-nav: Overview · Purpose · Our model · Governance · Journey · Join us · Heritage

- **Hero:** "About Mankatha — A community-oriented private company turning the goodwill of the Valvai diaspora and local residents into lasting development for Valvettithurai." Chips: Registered 19/05/2024 · Reg. No. PV00301318 · Under Companies Act of Sri Lanka.
- **Who we are — "Collective goodwill, legally structured"** (4 paragraphs): private limited company for socio-economic development of Valvai via collective investment; coordinates diaspora + local voluntary effort in a legal framework; invests in immovable assets and profit-generating industries; Sri Lankan and foreign shareholders, capped holdings, "one person, one vote"; earnings → dividends, reinvestment, social contributions to registered Sri Lankan NGOs.
- **Name & registration card:** MANKATHA PVT LTD · 2024 · PV00301318 · 19/05/2024 · Private Limited Company. Quote: "Not merely an investment vehicle, but a structured platform that safeguards collective capital…"
- **Purpose / Vision / Mission / Goals / Commitment tabs.** Purpose = "Why we exist" + 6 points: Structured collective investment · Sustainable economic growth · Balanced profit utilization · Governance with integrity · Asset stewardship · Future community legacy ("Society Trusted Organization"). (Other tabs' content is in the bundle — see `Le=[…]` in index JS.)
- **Our unique model — "Equal ownership, shared prosperity"**
  - 1,000 total shares · Rs. 5,000 per share · max 50 shareholders · 20 shares each
  - Split: 60% Sri Lankan/Dual (600 shares, 30 holders) · 40% Foreign (400 shares, 20 holders)
  - Profit use: Dividends (proportional to investment) · Reinvestment · Social contribution to registered NGOs
  - Assets: Immovable properties · Profit-generating industries · Collective capital (1,000 × Rs. 5,000) · Dedicated corporate banking
  - Core values: Legal integrity · Asset protection · Transparency & accountability · Balanced growth · Community stewardship
- **Governance — "Structured accountability"** (accordion)
  1. *Administrative Steering Committee* (guiding force) — legal integrity, asset protection, governance discipline, future transition to community property.
  2. *Executive Committee — 12 Company Promoters* — founding members who collectively contributed Rs. 1,500,000 and registered as shareholders. New members chosen by the existing 12; preference: the 50 shareholders → Permanent Basic Members → external by shareholder vote; joining incentive published annually.
  3. *Selection of Directors — up to 8* — merit-based; priority to qualified Valvettithurai people outside the shareholder network; must align with constitution; shareholders or external; voluntary or paid.
  4. *Financial Management — Peoples Bank, Valvettithurai* — all money through official corporate account; ≥2 authorised signatories; no unapproved transactions; donations only via official channels; periodic disclosure.
- **Journey — "From a dream to the ground"**
  - The idea: began in a WhatsApp public forum.
  - 19/05/2024: registered (PV00301318), 1,000 shares @ Rs. 5,000, 12 promoters, corporate bank account.
  - Within 1–2 months: 5 acres acquired (~Rs. 20 million), registered in company name.
  - Phase 1 Infrastructure: land clearing, fencing, water distribution, electricity, office, staff quarters.
  - Phase 2 Agricultural value addition: fertilising coconut, cleaning palmyra, renovating two wells, 450+ fruit trees, teak/coconut/areca nut/banana.
  - Phase 3 Cultivation & pilots: land-prep machinery, micro-irrigation, model farm, free-range poultry pilot (50 chicks).
  - Phase 4 Scaling: ~60,000 sq ft, two sheds (60×20 ft, 60×15 ft), capacity 1,000–2,000 chickens, grazing fences.
  - Now: 15+ months operating. Exploring: vacuum-packed value-added products. Ready to start: free-range poultry (1–2k birds), pig farm, broiler farm, feed production, modern agriculture, bulk coconut procurement, coconut & sesame oil production.
- **Community & membership — "Everyone has a place here":** Shareholders · Permanent Basic Members (joined ≤31/12/2025, min Rs. 5,000) · Executive Committee & Directors · Registered Sri Lankan NGOs. Application window **1 Jan – 31 Mar** yearly. Max 20 shares @ Rs. 5,000.
- **Who can join:** ABG — Asset Back Guarantee Investor · JVP — Joint Venture Partner · PSD — Products & Service Delivery Partner.
- **Our people:** Thevarajah Gnanaraj (Coordinator) · S. Aravinthan (LLB, Master in Dev. Eco, PGD Dev. Stu. & Pub. Policy, BSc Acc & Fin Mgt, HNDA, MAAT) · Thevarajah Sivakumarasamy (IAB, IFA-UK) · Kavichelven (Regional Manager, Hutch Telecom) · R. Luxmy (BBA Hons HRM) · Hemaratha (Diploma in English) · N. Luxmy (Diploma in Midwifery).
- **Gallery** — tabs Images / Recent events (6 SVG gallery images).
- **Heritage — "A name rooted in courage":** Varunakulathan, coastal commander under King Sangili Kumaran; timeline 1505 Portuguese arrive → 1519 Sangiliyan (mother from Mangatha, VVT) → 1544 Mannar campaign → 1561 withdraws to Vanni → 1616 Sangili Kumaran last king → 1618 rebellions crushed under Varunakulathan → 1619 king captured 5 June, executed in Goa. Disclaimer: "Shared as cultural heritage. The modern company, founded in 2024, is a separate story."
- **Where we're heading:** expand assets/industries; reach full 50 shareholders (60/40); 20 shares each; reinvest; support registered NGO; explore "Society Trusted Organization". Marquee: Financial discipline · Asset-backed security · Governance balance · Community-centred purpose · Long-term collective growth.
- **Closing:** "Where corporate strength meets community purpose" → Join the journey.

### 3.3 Services (`/care/services`)
Hero "What we grow & build — From a 5-acre farm in Valvettithurai — agriculture, livestock and local production, run as a transparent community company." Chips: 5 acres · 15+ months operating · Open to partners. Then only the "Work already underway" stats block. **No actual service listings.** (`Services_img*.svg` assets exist but are unused here.)

### 3.4 Volunteer (`/care/volunteer`)
Hero "Lend a hand, build a legacy". Ways to help: On the farm · Skills & advice (agri, finance, legal, tech, marketing) · Community outreach · Events & media. Why volunteer: 5 benefits. **Form:** name*, email*, phone, occupation, address, how to help*.

### 3.5 Career (`/care/career`)
Hero "Grow your career, grow Valvai". 6 hover-cards (Real community impact, Keep learning, Like-minded people, Trust & leadership, Grow with us, A clear mission). "Serve as a Director" leadership block (up to 8). Open application, no closing date. **Form:** area of interest (Agriculture / Poultry & livestock / Production / Administration & finance / Other), name*, email*, phone, address, contribution*.

### 3.6 Contact (`/care/contact`)
Hero "Let's talk about Valvai's future". Cards: Hotline, WhatsApp, Email, Office, Hours, "Watch our story" (YouTube modal). **Form:** interest (Shareholder / Partnership / Volunteering / General), name*, email*, phone, subject, message* (200 chars). Map embed. FAQ:
- When can I apply? → 1 Jan – 31 Mar each year.
- How many shares? → Up to 20 @ Rs. 5,000; one person, one vote.
- Can people abroad join? → Yes, 40% (400 shares) for foreign citizens, 60% (600) Sri Lankan/Dual.
- Other ways? → ABG investor, JV partner, Products & Service Delivery partner.

### 3.7 Donate (`/care/donate`)
Hero "Support the Valvai mission". Chips: Official bank account only · Fully recorded. Why: Assets for community · Productive industries · Social development. How giving works: Send pledge → We contact you with bank details → Recorded & reported. Amounts: Rs. 5k / 10k (default) / 25k / 50k / Other. Safety promise: only Peoples Bank VVT corporate account, no personal acceptance. Note: "not a registered charity". **Form:** name*, email*, phone/WhatsApp, country, note (200 chars).

---

## 4. Brand / design tokens

**Fonts:** Outfit (UI/body), Cormorant Garamond (display/serif accents), Inter fallback.

**Palette (by frequency):**
| Role | Hex |
|---|---|
| Deep forest (primary dark/text) | `#0C2117`, `#08190F`, `#13301F` |
| Cream (light bg) | `#F6EEE2`, `#EDE3D2` |
| Peach / sand accent | `#F2C49B`, `#E9B78B`, `#D9A274` |
| Terracotta / copper accent | `#C98A5A`, `#B8703F`, `#D99A6C`, `#8E4F27` |
| Green (status/"operating") | `#2E7D4F`, `#2E6B4A` |

Visual language: dark-green + cream + copper, earthy/agricultural, scroll-triggered reveals, counters, marquees, parallax, rotating carousels.

---

## 5. Resources inventory (`original-site/assets/`)

| Group | Files |
|---|---|
| Logo | `logo-*.svg`, `Footer_icon_1`, `footer_img`, `footer_A_img` |
| Real photos — farming | `Farming1`–`Farming13` .jpg |
| Real photos — fishing | `Fishing1`–`Fishing3` .jpg |
| Team portraits | `About_man`, `About_man1`–`About_man6`, `man1`–`man3` |
| Contact | `Contact_banner.jpg`, `contact_img2.jpg`, `contact_img3.jpg` |
| Gallery / events | `Gallery_img1`–`6`.svg, `Event`, `Event_img2/4/5/6`.svg |
| Hero / section art | `Hero_imgb1/2`, `HeroIcon1–3`, `About_*` svgs, `Services_img`, `Services_img2`, `Volun_img`, `Career_img`, `Donate_bg`, `leadership`, `community-sw`, `Partner`, `Review`, `Testimonial_flower/hand`, `progress_img1–3`, `progress_icon2–3`, `about-1`, `about-arrow_i`, `about-dot_i` |

Note: many `.svg` files are large (likely embedded raster photos inside SVG) — worth converting to optimised WebP/AVIF in the rewamp.

### External endpoints
- Forms (Google Apps Script):
  - `…AKfycbwVtvTc7VktWq0H6CYffT6xnO0sit_xM_X8ALDyHQBcv3PATSlIoI3odfK4ls61Sl82xg/exec` (contact)
  - `…AKfycbwTynHMftIno4W_4OF-T0a2mpPArRSf4o8zS716ijIFRQL4cky1ruDIGQLgHWs4eUCVGg/exec`
  - `…AKfycbzHXLv5gX8r73tG9CIgtGFP3G2NaI1xuJPr_Ui_dbaiJjGQ4IG61OT1GyeBU8-9U_155w/exec`
- YouTube: https://www.youtube.com/embed/eRBkr3NN2-E
- Maps: https://maps.google.com/?q=Modern+Market+Valvettithurai+Jaffna
- WhatsApp: https://wa.me/94771164071

---

## 6. Key facts cheat-sheet
- MANKATHA PVT LTD · PV00301318 · registered 19/05/2024 · Companies Act of Sri Lanka
- 5 acres (~Rs. 20M) · 450+ fruit trees · 15+ months operating · poultry pilot 50 chicks → capacity 1–2k
- 1,000 shares × Rs. 5,000 · 50 holders × 20 shares · 60/40 local/foreign · apply 1 Jan–31 Mar
- 12 promoters (Rs. 1.5M) · up to 8 directors · Peoples Bank VVT · not a registered charity
