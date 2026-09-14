# Portfolio Audit — yashkashti.me

**Audited:** 2026-09-13
**Scope:** Full repository (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `assets/vendor/*`, `assets/img/*`, `_config.yml`, `CNAME`)
**Status:** Read-only audit. Nothing was modified.

> **Limitation:** Pixel-level image contents could not be machine-verified (no vision model available in this session). Image descriptions below are inferred from file names and are self-descriptive.

---

## 1. Current Architecture

| Aspect | Finding |
|---|---|
| Type | Static single-page website (not an SPA, no router) |
| Stack | Plain HTML5 + CSS3 + vanilla JavaScript (no build step, no package.json, no tests) |
| Template origin | BootstrapMade **"iPortfolio"** free template (identifiable by class schema: `nav-menu`, `scrollto`, `mobile-nav-toggle`, `back-to-top`, `.typed`, Waypoint-powered skills bars, `#header` fixed sidebar layout, AOS init block in `main.js`) |
| Content model | All content hard-coded inline in `index.html` (~425 lines) |
| Hosting | GitHub Pages — `CNAME` → `yashkashti.me`; `_config.yml` sets `jekyll-theme-cayman` (stale: the site is plain static HTML, Jekyll theme is not actually applied) |
| Git | 5 commits on `main` (`first commit` → CNAME → index updates). No CI, no branches, no releases |

```
D:\Portfolio\
├── index.html                 ← entire site (header, nav, 6 sections, footer)
├── _config.yml                ← stale Jekyll theme config (harmless)
├── CNAME                      ← yashkashti.me
├── docs\portfolio-audit.md    ← this file
└── assets\
    ├── css\style.css          ← custom styles (~655 lines)
    ├── js\main.js             ← custom JS (~168 lines)
    ├── img\                   ← 10 images (4 referenced, 3 referenced via CSS/HTML, 3 orphaned)
    └── vendor\                ← 9 libraries, full distributions (min + unmin + source maps + demo pages)
```

---

## 2. Pages

Single page. Section-anchor architecture (`#hero`, `#about`, `#skills`, `#resume`, `#certificates`, `#contact`). There are no other HTML files.

---

## 3. Sections (content inventory — source of truth)

### Hero (`#hero`)
- Name: **Yash Kashti**
- Rotating typed roles: **Student, Developer, Coder** (Typed.js)
- Background image: `assets/img/Captur234e.PNG` (photo/screenshot, name suggests a screen capture), CSS `background: url(...) top center / cover`, dark overlay via `#hero:before` (rgba(5,13,24,0.3))

### Sidebar header (`#header`, fixed)
- Profile photo `yashk.jpg`, name link, social icons →
  - GitHub: `https://github.com/kashtiyash`
  - Instagram: `https://www.instagram.com/yash_kashti`
  - LinkedIn: `https://www.linkedin.com/in/yash-kashti-23748a202/`

### About (`#about`)
- Photo: `yashk.jpg` (reused)
- Full name: **Yash Vitthal Kashti**
- Facts list:
  - Birthday: 25 January 2001
  - Degree: B.E (Final Year)
  - Email: yashkashti@gmail.com
  - Mobile: +91 8007416963
  - City: Nagpur, Maharashtra, India
  - Zip-Code: 441107
- **Commented-out content exists** (2 paragraphs about being a problem-solver, introvert, technophile, C/C++/Python/SQL, communication/teamwork, fast learner). Not rendered today, but real content worth preserving during rebuild.

### Skills (`#skills`) — 8 progress bars
HTML 90% · C 70% · C++ 70% · Python 75% · CSS 70% · Bootstrap 80% · SQL 70% · Django 70%

### Resume (`#resume`)
- Tagline: "Goal oriented and focused computer science student with an eye for detail. Intermediate knowledge of programming languages like C, C++, Python and Django Framework"
- **Education**
  - Bachelor of Engineering in Computer Science and Engineering, 2019–2023 — S.B Jain Institute of Technology, Management & Research, Nagpur (note: source says "Reserach" — typo)
  - HSC, 2017–2019 — Major Hemant Jakate Institute of Science & Commerce, Nagpur (source says "Commerece" — typo)
  - SSC, 2017 — Saraswat Public School, Saoner, Nagpur
- **Projects**
  1. **Herb House** — Mini Project — marketplaces for nurseries & Ayurvedic stores to sell herbs/products. GitHub: `https://www.github.com/kashtiyash/Herb-House-Deployed`
  2. **Notey** — Personal Project — multi-user note-sharing web app. GitHub: `https://www.github.com/kashtiyash/Django-Notey`
  3. **BlogBux** — Personal Project — multi-user blog web app. GitHub: `https://www.github.com/kashtiyash/BlogBux`

### Certificates (`#certificates`)
Four click-to-open images (inline `onclick="window.open(this.src)"`):
1. `SQL HackerRank Intermediate.png` (1.08 MB) — SQL (Intermediate), HackerRank
2. `Python Spoken Tutorial.png` (300 KB) — Python, Spoken Tutorial (IIT Bombay)
3. `spoken_tut.png` (298 KB) — second Spoken Tutorial certificate (specific title not machine-verifiable; assume Python-related module)
4. `Python Intermediate Datacamp.png` (317 KB) — Python Intermediate, DataCamp

### Contact (`#contact`)
- GitHub: kashtiyash → `https://github.com/kashtiyash`
- Email: yashkashti@gmail.com → `mailto:yashkashti@gmail.com`
- LinkedIn: yash-kashti-23748a202
- Instagram: yash_kashti → `https://www.instagram.com/in/yash_kashti/` ⚠️ **URL inconsistency:** header uses `/yash_kashti`, contact uses `/in/yash_kashti/` — one of these is wrong/mis-linked.

### Footer
- `© Copyright Yash Kashti`
- Back-to-top button (fixed, appears after 100px scroll)

---

## 4. Components (ad-hoc, template-derived)

- Fixed sidebar (profile photo + socials + nav) with off-canvas mobile variant
- Mobile hamburger toggle (an `<i>` element, not a `<button>`)
- Typed.js rotating hero text
- Waypoint-triggered skill-bar fill animation
- Certificate cards (image + crude click-to-open)
- Contact info cards
- Back-to-top button
- AOS scroll-reveal animations (`fade-up`, `fade-down`, `zoom-in`, `zoom-in-down` across sections)

---

## 5. Assets

### Images (`assets/img/`, 10 files)
| File | Size | Status |
|---|---|---|
| `SQL HackerRank Intermediate.png` | 1.08 MB | Used (certificate) — massively oversized |
| `Python Spoken Tutorial.png` | 300 KB | Used (certificate) |
| `spoken_tut.png` | 298 KB | Used (certificate) |
| `Python Intermediate Datacamp.png` | 317 KB | Used (certificate) |
| `Captur234e.PNG` | 170 KB | Used (hero background via CSS) |
| `yashk.jpg` | 184 KB | Used twice (sidebar + about) |
| `Yash.png` | 4 KB | Used as favicon |
| `Capture.PNG` | 210 KB | **Orphaned** (no references) |
| `Capture23.PNG` | 167 KB | **Orphaned** (no references) |
| `Captur1e.PNG` | 223 KB | **Orphaned** (no references) |

- Format issues: all photos/certs are large PNG or unoptimized JPG. No WebP/AVIF, no responsive `srcset`, no `width`/`height` attributes, no `loading="lazy"`.
- Reused image (`yashk.jpg`) loads twice — no browser dedupe benefit across `img` tags without caching nuance; fine but unoptimized.

### Fonts
- Google Fonts `<link>` in `<head>`: Open Sans + Raleway + Poppins (multiple weights, `?family=` query, no `display=swap`, no preconnect).
- **Duplicate:** `style.css` also `@import`s Montserrat from Google Fonts. → Two font request chains, double render-blocking, and the CSS `@import` was never in the HTML `<link>` set. Actual rendering font is Montserrat (loaded via CSS import) with Poppins fallbacks — a mess.

### Icon fonts (redundant)
- **boxicons** (`boxicons.min.css` + full font files incl. SVG/woff/woff2/ttf/eot) — used only for 6 nav icons + header GitHub icon.
- **bootstrap-icons** (full `bootstrap-icons.css` + woff2/woff + a 2000-glyph demo `index.html` shipped in vendor) — used for chevrons, contact icons, toggle, back-to-top.
- Two competing icon systems for ~15 total icons.

---

## 6. CSS Structure

- One custom file (`style.css`, 655 lines), block-commented per section (Back-to-top, Header, Nav, Hero, Sections, About, Skills, Resume, Certificates, Contact, Breadcrumbs, Footer).
- Blue-on-dark sidebar theme (`#040b14` / `#149ddd` accent) — recognizable iPortfolio palette.
- **Dead CSS:** `.breadcrumbs` rules (no breadcrumbs markup in HTML); `#hero h2` media-query rules (no `h2` in hero); `#footer .credits` (no credits markup).
- Layout relies on Bootstrap grid + Bootstrap utilities classes inline in HTML.
- Vendor CSS loaded: `bootstrap.min.css`, `bootstrap-icons.css`, `boxicons.min.css`, `aos.css`, `glightbox.min.css` (unused), `swiper-bundle.min.css` (unused). Ships full unminified + RTL + utilities + source maps that are never served.
- Custom section quirks: `padding-bottom: 200px` on `.certificates` and `.contact` (odd leftover padding), fixed footer cleared to static under 1199px, hero is `100vh` with `background-attachment: scroll`.

---

## 7. JavaScript Behavior

### Custom (`assets/js/main.js` — 168 lines, IIFE)
- Scroll spy / active nav-link highlighting (`scrollY + 200` boundary logic)
- Smooth scroll to anchors with offset (`window.scrollTo({behavior:'smooth'})`, manual)
- Back-to-top visibility toggle
- Mobile nav toggle (body class flip + icon swap `bi-list` ↔ `bi-x`)
- Hash-link scroll on page load
- Typed.js hero typewriter init
- Waypoint-triggered skill bar width animation (reads `aria-valuenow`)
- AOS init (`duration: 1000`, `once: true`)

### Vendor scripts loaded (9)
| Script | Used? |
|---|---|
| `aos.js` | ✅ Used (`data-aos` attributes) |
| `bootstrap.bundle.min.js` | ⚠️ Marginal (grid is CSS-only; no modal/collapse components in markup) |
| `typed.min.js` | ✅ Used |
| `waypoints/noframework.waypoints.js` | ✅ Used (skills) |
| `glightbox.min.js` | ❌ **Dead load** — no `.glightbox` markup |
| `isotope.pkgd.min.js` | ❌ **Dead load** — no portfolio grid |
| `purecounter.js` | ❌ **Dead load** — no counters |
| `swiper-bundle.min.js` | ❌ **Dead load** — no sliders |
| `php-email-form/validate.js` | 💥 **404 — referenced but file does not exist** |

### Inline JS in HTML
- Certificate images: `onclick="window.open(this.src)"` (inline, inaccessible, not keyboard-operable, popup behavior).

---

## 8. Animations

- **AOS** scroll reveals (fade/zoom variants) — extra 70 KB lib for CSS-transition effects
- **Typed.js** typewriter for hero roles — extra ~28 KB lib for a rotation effect buildable in CSS/IntersectionObserver
- **Waypoints** for skill-bar fill — extra lib for one IntersectionObserver
- CSS hover transitions on nav/social/cards

---

## 9. Responsive Behavior

- Desktop: fixed 300px sidebar, content offset `margin-left: 300px`.
- ≤1199px: sidebar slides off-canvas (`left: -300px`), hamburger (`d-xl-none`) toggles `mobile-nav-active` body class.
- Bootstrap grid handles column stacking; certificates stack below 992px.
- Rough edges: fixed footer becomes static with `padding-right: 20px 15px` (invalid shorthand usage); `100vh` hero with short content can clip on small landscape screens.

---

## 10. External Dependencies

| Dep | Type | Notes |
|---|---|---|
| Google Fonts | 2 request chains | `<link>` (Open Sans/Raleway/Poppins) + CSS `@import` (Montserrat) — duplicates work, both render-blocking, no `display=swap`, no preconnect |
| Bootstrap 5.1.x | CSS + JS (bundle) | Grid used; JS mostly unused |
| AOS 2.x | CSS + JS | Scroll reveal |
| Typed.js | JS | Hero typewriter |
| Waypoints (no-framework) | JS | Skill bars |
| GLightbox | CSS + JS | Unused |
| Isotope | JS | Unused |
| Swiper | CSS + JS | Unused |
| PureCounter | JS | Unused |
| Boxicons | Icon font | 6 nav icons |
| Bootstrap Icons | Icon font | ~10 icons |

No package manager, no CDN hashes/SRI, no version pinning beyond what the vendor copies contain.

---

## 11. SEO

- ✅ `<title>` present, single `h1` (hero), `lang="en"`, viewport meta
- ❌ **Merits immediate fixes in rebuild:**
  - `meta description` empty; `meta keywords` empty
  - No Open Graph / Twitter Card tags (no social share preview)
  - No JSON-LD structured data (Person/Profile is a natural fit)
  - No canonical URL
  - No robots.txt / sitemap.xml (single page — low value but trivial)
  - Images have missing/degenerate alt text (`alt=""`, `alt="image"`)
  - No `display=swap` fonts, LCP image (`Captur234e.PNG`) is 170 KB PNG background
  - Certificate images are text/scanned content with no `alt` describing the certification (missed searchable content)

---

## 12. Accessibility

| Issue | Severity |
|---|---|
| Social links are icon-only (`<i>`) with no `aria-label` and a misleading class `twitter` | High |
| Mobile nav toggle is an `<i>` element with `outline:none !important` — not focusable, not keyboard-operable, no `aria-expanded` / `aria-controls` | High |
| Certificate images: inline `onclick` with `window.open` — mouse-only, no keyboard path, no link semantics, no alt text | High |
| Progress bars: have `role="progressbar"` + `aria-valuenow/min/max` but **no accessible name** (label sits outside the role element) | Medium |
| Icons throughout render as unlabeled content; no `aria-hidden="true"` anywhere | Medium |
| No skip-to-content link | Medium |
| Focus styles: rely on Bootstrap defaults; toggle explicitly kills outline | Medium |
| Decorative `<hr id="name-line">` used as divider | Low |
| Contrast/typography not verified (dark `#040b14` sidebar with `#a8a9b4` nav text is borderline) | Medium |
| No reduced-motion handling for AOS/Typed/scroll animations | Medium |
| Likely mixed-language content (no `lang` on individual items where needed) | Low |

---

## 13. Performance

- **Render-blocking waterfall:** 6 vendor CSS + custom CSS + 2 Google Fonts chains all block first paint; 8 vendor JS (4 dead) + custom JS block parsing (all classic scripts, no `defer`/`module`).
- **Payload waste:** full Bootstrap bundle, unused GLightbox/Isotope/Swiper/PureCounter (~600+ KB combined unminified), two icon fonts, full bootstrap-icons glyph set.
- **Images:** certificate PNGs 298 KB–1.08 MB each — no compression, no responsive formats, no lazy loading, no dimension attributes (layout shift risk on certificates + about photo).
- **Hero LCP:** background PNG 170 KB, no preload.
- **Fonts:** two loading strategies for the same purpose; render-blocking both; no preconnect.
- **Good:** no jQuery, no framework overhead, tiny custom JS/CSS, site is otherwise static and cache-friendly on GitHub Pages.
- **No measurement exists** (no Lighthouse config/CI). Estimated current state: poor performance score due to blocking scripts + images; accessibility/SEO scores degraded by the issues above.

---

## 14. Reusable Content (for the rebuild)

Everything in §3 (name, roles, about facts, 8 skills with percentages, 3 educations with dates, 3 projects with descriptions + GitHub URLs, 4 certificates, 4 contact channels, 3 social URLs). Plus:

- **Resurrect candidates:** the two commented-out About paragraphs (`index.html` lines 87, 115) are genuine profile prose — unpublished.
- **Content to fact-check, not invent:** certificate details beyond the recognizable issuers (HackerRank / DataCamp / Spoken Tutorial) were not machine-verifiable in this session; confirm with `yashk` before writing copy.
- **Fix on port:** typo'd institution names ("Reserach", "Commerece"), inconsistent Instagram URL (`/yash_kashti` vs `/in/yash_kashti/`), stale `_config.yml` theme (if Jekyll is dropped, delete or neutralize).
- **Contact precision:** mobile `+91 8007416963` and birthday `25 January 2001` are personal data already public on the current site — preserve as-is per "site is source of truth".

---

## 15. Problems Summary (ranked)

1. **Broken resource:** `assets/vendor/php-email-form/validate.js` referenced → 404 on every load.
2. **Dead vendor weight:** GLightbox, Isotope, Swiper, PureCounter (CSS+JS), Bootstrap JS bundle — loaded, never used. ~600 KB+ of dead render-blocking code.
3. **Duplicate font loading:** two Google Fonts pipelines (`<link>` + `@import`), no optimization flags.
4. **Two icon fonts** for ~16 icons.
5. **Zero SEO:** empty description, no OG/Twitter, no structured data, degenerate alt texts.
6. **Significant a11y gaps:** keyboard-inaccessible nav toggle and certificate viewer, unlabeled icon links, unnamed progressbars, no reduced-motion.
7. **Unoptimized images:** 3 orphaned image files, huge certificate PNGs, no lazy loading / srcset / dimensions.
8. **Inconsistent data:** broken Instagram URL variant; misspelled institution names.
9. **Stale/no tooling:** no package.json, no build, no LSP config, no tests, no CI — everything is copy-paste-edit.
10. **Template debt:** the entire skin is the stock iPortfolio template (sidebar + blue-on-dark palette + AOS/typed stock behaviors) — a custom premium design is a clean break rather than an incremental fix.
11. **Low-level defects:** `.breadcrumbs` dead CSS, `#hero h2` dead rules, `padding-bottom: 200px` quirks, invalid `padding-right: 20px 15px`, inline `onclick` handlers.
12. **Maintainability:** content and markup are fused in one 425-line file; any content change is an HTML edit risk.

---

## 16. Recommendations for React 19 + TypeScript Rebuild (direction only — no implementation yet)

- **Skeleton:** Vite + React 19 + TypeScript, strict mode; single-page, section-based layout (no router needed, or hash-routing if valuable for shareable section URLs).
- **Preserve all content from §3 verbatim** (facts, links, skills percentages, project descriptions); fix only the confirmed inconsistencies (Instagram URL, spelling).
- **Drop nearly everything in `assets/vendor/`**: add Bootstrap/AOS/Typed/Waypoints deps as needed or (better) replace effects with CSS (`@keyframes`, `prefers-reduced-motion`) + `IntersectionObserver` (no dependency).
- **Icons:** one icon set (inline SVG — `react-icons` or a hand-rolled SVG set) instead of two fonts.
- **Fonts:** single self-hosted or optimized Google Fonts load (`display=swap`, `preconnect`, only needed weights).
- **Images:** keep the 4 portrait/cert images; progress them (compression; certificate at readable-but-sane size; `srcset`/`width`/`height`; explicit `alt`; maybe a proper lightbox with keyboard support instead of `window.open`).
- **Architecture:** reasonably flat `components/` (Header, Nav, Hero, About, Skills, Resume, Certificates, Contact, Footer, BackToTop) + `data/` content file(s) as the single source of truth for all copy — the biggest maintainability win.
- **SEO/a11y/perf:** JSON-LD Person schema, OG/Twitter tags, semantic landmarks, accessible nav toggle (`<button>` + `aria-expanded`), labeled progressbars, skip link, focus management, lazy-loaded images, no render-blocking dead code.
- **Deployment:** stays GitHub Pages-compatible (static export) — keep `CNAME`.

---

*Audit complete. No files were modified except the creation of this document.*