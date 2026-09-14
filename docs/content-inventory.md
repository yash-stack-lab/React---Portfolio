# Content Inventory — yashkashti.me

**Source of truth:** `index.html` (+ `assets/img/*` filenames, `CNAME`). Read at commit `e7adfc5`.
**Status:** Read-only extraction. Nothing modified.
**Rule applied:** Nothing invented. Every item below is either **verbatim** (quoted from the source), **inferred** (marked ⚠️, logically derived but not stated), or **missing** (marked ❌ — deliberately left blank rather than guessed).

> **Vision limitation (as in the audit):** certificate images were not machine-readable this session. Certificate titles are taken from the descriptive file names; issuers/dates/credential IDs are flagged whether they were confirmable from the page itself (they were not — the page only shows images).

---

## 1. Personal Introduction

| Field | Content |
|---|---|
| Name (hero) | **Yash Kashti** |
| Full name (About) | **Yash Vitthal Kashti** |
| Rotating role labels | Student · Developer · Coder |
| Resume tagline (verbatim) | *"Goal oriented and focused computer science student with an eye for detail. Intermediate knowledge of programming languages like C, C++, Python and Django Framework"* |
| Location | Nagpur, Maharashtra, India |
| Domain | yashkashti.me (`CNAME`) |

---

## 2. About

Identity facts (only what the page states):

- **Birthday:** 25 January 2001 (verbatim — Age/star sign are NOT stated; do not compute/invent)
- **Degree:** B.E (Final Year) *(at time of writing; B.E block is dated 2019–2023)*
- **Email:** yashkashti@gmail.com
- **Mobile:** +91 8007416963
- **City:** Nagpur, Maharashtra, India
- **Zip-Code:** 441107

### Unpublished prose (commented out in HTML — candidates for the rebuild)

Paragraph A (was intended for the About section):
> *"I've always been a problem solver, an independent introvert, and a technophile obsessed with the latest devices. I'm familiar with a variety of programming languages, including C, C++, Python, and SQL, but I'm always adding new skills to my repertoire."*

Paragraph B (also commented out):
> *"I have also worked tirelessly on my communication abilities and teamwork skills. Being a fast learner, I quickly pick up knowledge related to my subject. I have a genuine desire to achieve, excel and evolve."*

These are real authored content, currently not rendered.

---

## 3. Skills (with self-reported levels)

| Skill | Level (as displayed) |
|---|---|
| HTML | 90% |
| C | 70% |
| C++ | 70% |
| Python | 75% |
| CSS | 70% |
| Bootstrap | 80% |
| SQL | 70% |
| Django | 70% |

⚠️ Percentages are the site's own representation. No years-of-experience, no skill descriptions, no proficiency context beyond the numbers.

---

## 4. Technologies

Technologies explicitly named anywhere on the page:

| Technology | Where it appears |
|---|---|
| HTML | Skills (90%) |
| CSS | Skills (70%) |
| Bootstrap | Skills (80%) |
| C | Skills (70%) + resume tagline |
| C++ | Skills (70%) + resume tagline |
| Python | Skills (75%) + resume tagline |
| SQL | Skills (70%) + commented About text |
| Django | Skills (70%) + resume tagline |
| Django (again) | Inferred ⚠️ from Notey repo name `Django-Notey` (not from page copy) |

❌ **Not stated anywhere:** JavaScript, Node, React, Git, databases (name of any RDBMS), deployment platforms, testing tools, IDEs. The current site never mentions JavaScript despite being a web portfolio. Do not add these to the rebuild without confirming with the owner.

---

## 5. Experience

**No professional experience content exists** on the page. There is no work-history section and no role/company entries.

What exists instead in the Resume section is **Education**:

| Qualification | Years | Institution (verbatim, incl. original spelling) |
|---|---|---|
| Bachelor of Engineering in Computer Science and Engineering | 2019 – 2023 | S.B Jain Institute of Technology, Management & Reserach, Nagpur ⚠️ verbatim "Reserach" |
| HSC | 2017 – 2019 | Major Hemant Jakate Institute of Science & Commerece, Nagpur ⚠️ verbatim "Commerece" |
| SSC | 2017 | Saraswat Public School, Saoner , Nagpur |

---

## 6. Projects

| # | Name | Category (as labeled) | Link |
|---|---|---|---|
| 1 | Herb House | Mini Project | https://www.github.com/kashtiyash/Herb-House-Deployed |
| 2 | Notey | Personal Project | https://www.github.com/kashtiyash/Django-Notey |
| 3 | BlogBux | Personal Project | https://www.github.com/kashtiyash/BlogBux |

All labels ("Mini Project", "Personal Project") are verbatim. No dates are shown for any project.

---

## 7. Project Descriptions (verbatim, exactly one sentence each on the page)

- **Herb House:** *"Herb House provides a Marketplace for Nurseries as well as Ayurvedic Stores to sell Herbs and Ayurvedic Products online."*
- **Notey:** *"Notey is Web-App which lets multiple users to share notes online."*
- **BlogBux:** *"BlogBux is Web-App which lets multiple users to write a blog."*

---

## 8. Project Technologies

- **Herb House:** ❌ Not stated on the page. (Repo name `Herb-House-Deployed` reveals nothing about the stack.)
- **Notey:** ⚠️ **Django** — inferred solely from the repo name `Django-Notey`; never stated in page copy.
- **BlogBux:** ❌ Not stated on the page. (Repo name `BlogBux` reveals nothing.)

❌ None of the three projects state databases, frontend tech, hosting, ORMs, or deployment tooling.

---

## 9. Project Links

All three GitHub URLs (verbatim, as written in HTML — note the `www.github.com` host):

- Herb House → `https://www.github.com/kashtiyash/Herb-House-Deployed`
- Notey → `https://www.github.com/kashtiyash/Django-Notey`
- BlogBux → `https://www.github.com/kashtiyash/BlogBux`

❌ No live/demo URLs exist for any project (descriptions all say "online" but no deployed URLs are present).

---

## 10. Contact Information

| Channel | Value (verbatim) |
|---|---|
| Email | yashkashti@gmail.com |
| Mobile | +91 8007416963 |
| Location | Nagpur, Maharashtra, India — Zip 441107 |
| Contact form | ❌ None exists (no form markup; the referenced validator script is a 404) |
| Address (street-level) | ❌ Not present |

---

## 11. Social Links

| Platform | URL (verbatim) | Notes |
|---|---|---|
| GitHub | https://github.com/kashtiyash | Username: `kashtiyash` |
| LinkedIn | https://www.linkedin.com/in/yash-kashti-23748a202/ | Slug: `yash-kashti-23748a202` |
| Instagram (header) | https://www.instagram.com/yash_kashti | |
| Instagram (contact section) | https://www.instagram.com/in/yash_kashti/ | ⚠️ **Discrepancy** — the `/in/` segment matches LinkedIn URL structure, almost certainly wrong. Header and contact sections disagree. Verify against the real account before rebuilding. |

Template artifact to ignore as content: the GitHub link carries `class="twitter"` (leftover from the iPortfolio template) — not meaningful.

---

## 12. Certifications

Presented as clickable images (inline `window.open`). Titles below come from file names.

| # | Certification (from filename) | Issuer | Image asset | Page content beyond image |
|---|---|---|---|---|
| 1 | SQL (Intermediate) | ⚠️ HackerRank (inferred from the widely-known cert title format + filename) | `SQL HackerRank Intermediate.png` (1.08 MB) | ❌ none — no date, no credential URL/ID |
| 2 | Python | ⚠️ Spoken Tutorial (IIT Bombay) | `Python Spoken Tutorial.png` (300 KB) | ❌ none — no date, no credential URL/ID |
| 3 | Python (module unspecified) | ⚠️ Spoken Tutorial (IIT Bombay) | `spoken_tut.png` (298 KB) | ❌ none — which Spoken Tutorial module is not identifiable from the page |
| 4 | Python Intermediate | ⚠️ DataCamp (inferred from filename) | `Python Intermediate Datacamp.png` (317 KB) | ❌ none — no date, no credential URL/ID |

Missing for all four: **completion dates, credential IDs/URLs, and precise course/module titles.** Confirm with the owner or by vision-review of the images before writing certificate copy in the rebuild.

---

## 13. Achievements

❌ **None present.** The page contains no achievements section, no awards, no recognitions, no honors. (Certifications are the closest category and are listed separately above.) Do not invent any.

---

## 14. Other Useful Content

| Item | Detail |
|---|---|
| Profile / portrait photo | `assets/img/yashk.jpg` (184 KB, used in sidebar + About) |
| Favicon | `assets/img/Yash.png` (4 KB; also the site icon) |
| Hero background | `assets/img/Captur234e.PNG` (170 KB, used via CSS `background: url(...)`) |
| Footer | *"© Copyright Yash Kashti"* |
| Back-to-top | present, generic |
| Orphaned images ⚠️ | `Capture.PNG` (210 KB), `Capture23.PNG` (167 KB), `Captur1e.PNG` (223 KB) — referenced nowhere; either delete in rebuild or ask the owner what they were for (they may be usable project/cert screenshots) |
| Domain | yashkashti.me |
| Hosting | GitHub Pages (static), `_config.yml` declares a Jekyll theme that is not actually in use |

---

## Per-Project Deep-Dive

### 1. Herb House

| Attribute | Content |
|---|---|
| Name | Herb House |
| Category | Mini Project |
| Description (verbatim) | *"Herb House provides a Marketplace for Nurseries as well as Ayurvedic Stores to sell Herbs and Ayurvedic Products online."* |
| Problem being solved | ⚠️ Not stated explicitly. Implied: nurseries / Ayurvedic stores lack an accessible online channel to sell herbs & Ayurvedic products. |
| Solution | ⚠️ Not detailed. Implied: an online marketplace connecting these sellers with buyers. |
| Technologies | ❌ Missing — not stated on the page |
| Role | ❌ Missing — not stated (only "Mini Project" label) |
| Links | `https://www.github.com/kashtiyash/Herb-House-Deployed` |
| Screenshots / assets | ❌ None on the site (dedicated project images do not exist in `assets/img`) |
| Measurable results | ❌ None stated (no user counts, revenue, scale, or outcomes) |
| Other missing info | Timeline/dates, deployment/demo URL, database & stack details, ownership (solo vs. coursework team) |

### 2. Notey

| Attribute | Content |
|---|---|
| Name | Notey |
| Category | Personal Project |
| Description (verbatim) | *"Notey is Web-App which lets multiple users to share notes online."* |
| Problem being solved | ⚠️ Not stated explicitly. Implied: individuals/groups lack a simple online space to share notes. |
| Solution | ⚠️ Not detailed. Implied: a multi-user web app for sharing notes. |
| Technologies | ⚠️ Django — inferred from the repository name `Django-Notey` only; never stated in page copy |
| Role | ❌ Missing — not stated (solo personal project is implied by label but not explicit) |
| Links | `https://www.github.com/kashtiyash/Django-Notey` |
| Screenshots / assets | ❌ None on the site |
| Measurable results | ❌ None stated |
| Other missing info | Dates, demo URL, database, auth mechanism, deployment, features beyond "share notes" |

### 3. BlogBux

| Attribute | Content |
|---|---|
| Name | BlogBux |
| Category | Personal Project |
| Description (verbatim) | *"BlogBux is Web-App which lets multiple users to write a blog."* |
| Problem being solved | ⚠️ Not stated explicitly. Implied: multiple users need a platform to publish blogs collaboratively. |
| Solution | ⚠️ Not detailed. Implied: a multi-user blogging web app. |
| Technologies | ❌ Missing — not stated on the page; repo name `BlogBux` reveals nothing |
| Role | ❌ Missing — not stated |
| Links | `https://www.github.com/kashtiyash/BlogBux` |
| Screenshots / assets | ❌ None on the site |
| Measurable results | ❌ None stated |
| Other missing info | Dates, demo URL, stack, database, auth, deployment, features beyond "write a blog" |

---

## Gap Summary — what can't be rebuilt from the site alone

| Missing item | Projects affected | How to obtain (do not invent) |
|---|---|---|
| Explicit tech stacks | All 3 | Ask owner / read the GitHub repos |
| Problem & solution narratives | All 3 | Owner interview or README files |
| Role definition (solo/team, responsibilities) | All 3 | Owner interview |
| Project timelines | All 3 | Owner interview |
| Demo/live URLs | All 3 | Owner (check repos for deployed links) |
| Screenshots | All 3 | Owner — 3 orphaned images (`Capture*.PNG`) *might* be these; verify |
| Measurable outcomes | All 3 | Owner — likely none exist (portfolio-grade projects) |
| Certificate dates / credential IDs / exact module titles | All 4 | Owner or image vision-review |
| Work experience | — | None exists on site; owner must supply if desired |
| Achievements/awards | — | None exists on site; owner must supply if desired |
| JavaScript / modern stack presence | — | Confirm with owner before listing any tech not already on the page |

---

*Extraction complete. No existing files were modified; only `docs/content-inventory.md` was created.*