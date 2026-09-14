# Information Architecture — Portfolio Rebuild (react 19 + TypeScript)

**Inputs:** `docs/portfolio-audit.md`, `docs/content-inventory.md`
**Goal:** A portfolio whose primary focus is the person's **actual work** — honest to the content that exists, structured to absorb the gaps the owner will supply, and free of template/portfolio clichés.
**Status:** Design only. Nothing implemented.

---

## 1. Design Principles (drawn from the audit)

1. **Work first.** Every page either shows work, explains work, or leads to work. No dead-end decorative sections.
2. **Honesty over theater.** The source contains 3 projects, 8 self-rated skills, 4 certificates, 0 work roles, 0 achievements. The IA must render a *clean, confident* site from that — and gracefully hide fields that have no data. Never fabricate.
3. **One job per page.** If a page can't state its job in one sentence, it doesn't exist.
4. **Narrative arc over filesystem.** The pages exist to tell: WHO I AM → WHAT I BUILD → WHAT I HAVE BUILT → HOW I THINK → HOW I WORK → HOW TO CONTACT ME.
5. **Content is data.** All copy lives in typed data modules; the case-study template is a data-driven renderer, so adding a 4th project later = adding a data entry, not a page.
6. **Lean tech.** Client-rendered React, one router, lazy-loaded routes, no CMS, no backend. GitHub Pages–compatible.

---

## 2. The Story Arc → Page Mapping

| Story beat | Content it maps to (existing + gap) | Primary surface |
|---|---|---|
| **WHO I AM** | Name, role labels (Student/Developer/Coder), resume tagline, About facts, the 2 commented-out bio paragraphs (recoverable real prose) | **Home hero → About** |
| **WHAT I BUILD** | 8 self-rated skills grouped by domain; certificates as evidence | **Capabilities** (Home teases 3–4 chips) |
| **WHAT I HAVE BUILT** | 3 projects (Herb House, Notey, BlogBux) + verbatim descriptions + GitHub links | **Work index → Case studies** (Home features 2–3) |
| **HOW I THINK** | His own words in the commented prose: *problem solver, fast learner, curiosity, "genuine desire to achieve"* | **Lab / Experiments** + "How I think" block inside About |
| **HOW I WORK** | Education timeline (B.E. 2019–23, HSC, SSC — the only experience data), certifications, self-directed project practice | **Experience** |
| **HOW TO CONTACT ME** | Email, mobile, city, 3 social URLs (Instagram URL needs fixing) | **Contact** (Home ends with a contact CTA band) |

The six beats are a **reading order**, not necessarily six pages. pages are consolidated below.

---

## 3. Page Inventory & Routing

All routes below `BrowserRouter` with lazy loading. GitHub Pages note: client-side deep links need a `404.html` shim that re-serves `index.html` (keeps clean URLs; alternatively hash routing — **recommend shim**, cleaner URLs).

| Route | Page | Job (one sentence) | Content readiness* |
|---|---|---|---|
| `/` | **Home** | Show who he is and prove the work in one scroll; route to every other page. | Ready (copy exists) |
| `/work` | **Work** | Index of every project; the canonical "what I have built" list. | Ready (3 projects, titles + descriptions verbatim) |
| `/work/:slug` | **Project Case Study** (template × 3) | One project's full story: problem → solution → build → link. | ⚠️ Scaffold ready; problem/solution/tech/role need owner/repo input |
| `/about` | **About** | WHO I AM + HOW I THINK, in his own words. | Ready (bio paragraphs recoverable; principles derivable) |
| `/experience` | **Experience** | HOW I WORK: education path, credentials, current status — the honest journey so far. | ⚠️ Education + certs exist; no work history (render as journey, not as fake roles) |
| `/capabilities` | **Capabilities** | WHAT I BUILD, grouped by domain, with evidence. | Ready (8 skills) — repurposed from cliché bars |
| `/lab` | **Experiments / Lab** | HOW I THINK, demonstrated through small real experiments. | ❌ Empty by design — owner populates; page ships with honest placeholder state |
| `/contact` | **Contact** | HOW TO CONTACT ME with the least friction. | Ready (email, mobile, socials, city) |
| `*` | **404** | Land a dead link gracefully and route back to work. | Required for GH Pages client routing |

\* *Ready = all copy exists today in the source; ⚠️ = structure designed, key narrative fields must come from owner/repos; ❌ = new, intentionally empty until the owner produces real content.*

**Decision rationale for page count:** 8 routes ≠ 8 nav items (see §4). Each route has a distinct job; none duplicates another. Explicitly **not** built: services, testimonials, clients, blog, stats counters, gallery — the source has no content for them and they'd be "unnecessary sections."

---

## 4. Navigation & Linking Model

### Primary nav (4 items — the top-level decisions)
`[logo → /]` **Work** · **About** · **Lab** · **Contact**

- **Work** is first = the primary focus mandate.
- **About** holds the person; **Lab** holds the thinking; **Contact** is the terminal goal.
- **Experience** and **Capabilities** are deliberately *not* primary nav items — they are supporting deep-dives, reached via:
  - Home teaser blocks ("journey so far" → Experience; capabilities chips → Capabilities),
  - cross-links inside About ("education path" → Experience; "what I build" → Capabilities),
  - the footer sitemap (full list, see below).
- Rationale: 7 top-level items dilute the message; 4 keeps the decision simple, and the story arc still visits all six beats (they're reachable in 1 click from Home).

### Footer (persistent, complete sitemap)
`Work (all 3 case studies) · About · Experience · Capabilities · Lab · Contact` + socials + © Yash Kashti

### Case-study lateral navigation
Each case study ends with **← All Work** plus **Prev / Next project**, so the Work section is a true browse loop, not a dead end.

### Home CTA flow (design the loop)
Hero → **See the work** (primary) → selected projects → capabilities tease → journey tease → lab tease → **Let's talk** (terminal CTA → `/contact`).

---

## 5. Homepage — Section-by-Section

The homepage is a **curated landing**, not "the whole site on one page." It compresses each beat to a teaser and pushes depth to dedicated pages.

```mermaid
flowchart TD
    A[Hero — WHO I AM] --> B[Selected Work — WHAT I HAVE BUILT]
    B --> C[Capabilities strip — WHAT I BUILD]
    C --> D[How I Think tease — Lab]
    D --> E[Journey tease — Experience]
    E --> F[Contact CTA band]
```

| # | Section | Content (all existing) | Renders | Links to |
|---|---|---|---|---|
| 1 | **Hero** | Name, role line ("Student · Developer · Coder" or owner-approved refinement), resume tagline as the one-liner, background from `Captur234e.PNG` (re-optimized) | always | `/work` (primary CTA), `/contact` (secondary) |
| 2 | **Selected Work** ⭐ primary focus | 2–3 most representative projects — full cards: title, verbatim one-line description, category (Mini/Personal), tech chips (only where data exists), GitHub badge | always | each `/work/:slug` + `/work` |
| 3 | **Capabilities strip** | 4–6 compact chips from the skills set (no fake percentages on Home) — one row, grouped hint | always | `/capabilities` |
| 4 | **How I Think tease (Lab)** | 1–2 real experiment cards *when they exist*; before then, a single honest line ("Small builds and explorations live in the Lab →") | conditional | `/lab` |
| 5 | **Journey tease** | 3 condensed timeline dots (B.E. → degrees → now) | always | `/experience`, `/about` |
| 6 | **Contact CTA band** | Large email (yashkashti@gmail.com) + "Also on GitHub · LinkedIn · Instagram" | always | `/contact`, socials |

**Deliberately absent from Home:** full skills table, all certificates, all projects, contact details beyond email, testimonials, counters, blog feed.

---

## 6. Work Index (`/work`)

**Job:** the canonical "WHAT I HAVE BUILT" — every project, browsable.

- Page H1 + one-line intro ("Three web applications, built end-to-end. Each has a write-up.")
- **Project grid** — all projects (currently 3). Each card:
  - Title, category badge (verbatim: "Mini Project" / "Personal Project")
  - Verbatim one-line description
  - Tech chips — **render only existing data** (today: Notey→Django ⚠️ inferred; Herb House/BlogBux→none; if owner confirms stacks, chips fill in)
  - GitHub icon-link (external) + "Case study →" (internal)
- Optional per-project `featured: true` flag in the data model → first card grows large. **No project is marked featured until the owner picks one** (do not assume Herb House is "the best").
- Empty/blank handling: the grid is responsive; 3 cards today, N tomorrow — degenerate gracefully.

---

## 7. Project Case Study Template (`/work/:slug` × 3)

**Job:** one project's full story. A single **data-driven template** — fields render only when data exists; missing fields are hidden, never placeholder-faked.

**Slugs:** `/work/herb-house`, `/work/notey`, `/work/blogbux`

### Field schema (the content contract for the rebuild)

| Field | Source today | Rendering rule |
|---|---|---|
| `title`, `subtitle` (category) | ✅ verbatim | required |
| `description` (one-liner) | ✅ verbatim | required |
| `problem` (narrative) | ❌ not on page — implied only | optional; render only if owner/repo supplies |
| `solution` (narrative) | ❌ implied only | optional |
| `myRole` (solo/team + responsibilities) | ❌ not stated | optional |
| `timeline` (start–end, effort) | ❌ none | optional |
| `technologies[]` | ⚠️ Notey=Django (repo name); others none | optional chips |
| `links[]` (github, **demo if it exists**) | ✅ GitHub URLs verbatim; ❌ no demo URLs | required for GitHub; demo optional |
| `gallery[]` (screenshots) | ❌ none on site — **3 orphaned `Capture*.PNG` are candidates; owner must verify** | optional |
| `results[]` (measurable) | ❌ none | optional — **never invent metrics** |
| `reflection` (what I learned) | ❌ none | optional (owner-written) |
| `status` (active/maintained/archived) | ❌ none | optional badge |

### Page structure (ordered, with conditional gaps)

1. **Header:** title + category; GitHub link (and demo link when present)
2. **Overview** — the verbatim description, expanded by owner narrative when available
3. **The problem** *(renders only if provided)*
4. **The solution** *(renders only if provided)*
5. **Build / tech** — tech chips + any owner notes
6. **Gallery** *(only if screenshots exist; proper `<figure>`+alt, keyboard-accessible lightbox — replaces the old `window.open`)*
7. **Results** *(only if real numbers exist — hidden today, since none exist)*
8. **Reflection** *(optional)*
9. **Next / Previous case study + ← All Work**

**Honesty rule:** if the owner only supplies "problem" and "solution," sections 6–8 stay hidden. A complete-looking page is never assembled from invented facts.

---

## 8. About (`/about`)

**Job:** WHO I AM + HOW I THINK in his own words.

| Section | Content |
|---|---|
| Portrait + **bio** | Recover the two commented-out paragraphs from `index.html` (real authored prose: problem-solver, introvert, technophile, C/C++/Python/SQL, communication/teamwork, fast learner) — edit lightly for tense/flow, preserve voice. **Owner confirms final copy.** |
| Facts strip | Name (Yash Vitthal Kashti), location (Nagpur, Maharashtra, India), email — retained from source. **Privacy decision:** Birthday (25 Jan 2001) and mobile (+91 …) are currently public on the live site; recommend keeping mobile off the Web and on the Contact page only, pending owner choice. |
| How I think | 3–4 short principles distilled from his own prose (*start from problems; learn fast; build end-to-end; improve constantly*) — phrased as statements the owner approves, not fabricated claims |
| Current status | ⚠️ **Content risk:** site says "B.E (Final Year)" with 2019–2023 — owner must confirm 2026 status (graduated? working? job-seeking?) before this line is written |
| Cross-link row | → Experience (education path), → Capabilities (what I build), → Contact |

---

## 9. Experience (`/experience`)

**Job:** HOW I WORK — the honest journey so far. **There is no work history in the source; this page must never render invented employers or roles.**

| Section | Content | Status |
|---|---|---|
| Intro line | Framing: the path from problem-solver to builder | needs owner line |
| **Education timeline** (primary content) | B.E. CSE **2019–2023** · S.B. Jain Institute…, Nagpur / HSC **2017–2019** · Major Hemant Jakate… / SSC **2017** · Saraswat Public School… — fix spelling ("Reserach", "Commerece") | ✅ verbatim from source |
| **Certifications** (credentials grid) | SQL (Intermediate) — HackerRank · Python — Spoken Tutorial (×2, one module unspecified) · Python Intermediate — DataCamp. Cards show issuer + title; **add dates/credential links only if owner supplies** | ⚠️ titles from filenames; dates/IDs missing |
| "Where I'm headed" | One optional line (owner-written) — future focus, without inventing a career history | optional |
| Design note | The template supports inserting real job entries later (same timeline component — role/company/date/description fields) without restructuring | — |

**Deliberate choice:** experience is framed as *journey + credentials*, not padded with fake "internships/freelance" entries.

---

## 10. Capabilities (`/capabilities`)

**Job:** WHAT I BUILD, grouped honestly — **no fake 90% progress bars.** The old site's percentages are the owner's claims; repurpose them into *stages*, not meters.

| Group | Skills (from source) | Presentation |
|---|---|---|
| Languages & fundamentals | C (70) · C++ (70) · Python (75) · SQL (70) | chips with full names + one-line "used it for" (owner-written) |
| Web & frontend | HTML (90) · CSS (70) · Bootstrap (80) | chips |
| Backend & frameworks | Django (70) | chip (+ Note: Notey repo confirms Django practice) |

**Honesty notes for the rebuild:**
- JavaScript is **not** claimed anywhere in the source — yet a JS/TS portfolio is being built. Owner decides whether to add JS/TypeScript/React to *his* capability list (his call, not ours to assume).
- Percentages → map to stages *("Fluent / Working / Familiar")* or drop entirely — that's a copy decision for the owner; the data layer keeps the original values so nothing is lost.
- **Evidence block:** certificates cross-link here ("why the self-rating is credible" → `/experience`).
- **Tools/workflow:** ❌ no data — reserved slot for owner (Git, editors, hosting, deployment) — hidden until filled.

---

## 11. Experiments / Lab (`/lab`)

**Job:** HOW I THINK — demonstrated, not claimed. A gallery of **small, real** experiments: mini-tools, code explorations, write-ups, visual tests.

- **Content: currently zero.** The page ships with an honest, well-designed idle state: a single line ("A workspace for small experiments — first one landing soon") and the owner's contact CTA. It must **not** be filled with placeholder cards.
- **Experiment card schema** (once content exists):
  - Title · date · status badge (`In progress / Published / Abandoned` — honesty encouraged)
  - What it explored (2–3 lines, owner-written)
  - Link (GitHub repo / gist / live demo) — external
- **Gate:** only real work. An abandoned experiment is fine; a fabricated one is not.
- Why it exists: this is the page that proves **HOW I THINK** (problem-solving, fast learning) with artifacts instead of adjectives — and it gives the site a living, growing dimension that a 3-project archive lacks.

---

## 12. Contact (`/contact`)

**Job:** HOW TO CONTACT ME, minimum friction.

| Element | Content | Note |
|---|---|---|
| Primary CTA | `yashkashti@gmail.com` — large, one tap `mailto:` | ✅ existing |
| Socials | GitHub `kashtiyash` · LinkedIn `yash-kashti-23748a202` · Instagram `yash_kashti` | ✅ existing — **must fix the broken Instagram URL** (`/in/yash_kashti/` vs `/yash_kashti`) |
| Location | Nagpur, Maharashtra, India | ✅ existing |
| Mobile | +91 8007416963 | owner's privacy call (see About) |
| Contact form | **Do not build.** No backend on GH Pages; the old site's form validator was a 404 phantom. Email + socials is the honest, dependency-free answer. | — |
| Availability line | "Open to …" (owner-written, only if true) | optional |

---

## 13. Global / Cross-page IA Elements

- **Semantic landmarks & SEO:** one `h1` per page (Home = hero name; others = page title); per-route `document.title` + meta description + OG/Twitter tags; `canonical`; JSON-LD `Person` on Home/About and `Project`-level structured data on case studies; `sitemap.xml`.
- **A11y contract (inherited from audit):** skip link, `<button>` nav toggle with `aria-expanded`, labeled icon links, `aria-hidden` decorative icons, accessible certificate/project lightbox (no `window.open`), `prefers-reduced-motion` honored.
- **404 page:** one line pointing back to `/work` — required for deep links on GitHub Pages.
- **Content layer:** all of the above rendered from typed data modules (person profile, projects with optional case-study fields, skills, education, certificates, lab entries, contact/socials). Pages = renderers; content = data. This single decision makes the "honest rendering" rules (show only when data exists) mechanically enforceable.
- **Lazy loading:** case-study routes and heavy images load on demand; images get `width`/`height`, `srcset`, `alt`, optimization pass before ship.

---

## 14. Decision Summary — Home vs Dedicated Page

| Content category | Home? | Dedicated page? | Why |
|---|---|---|---|
| Name / role / intro | ✅ Hero | About | Prove-and-route pattern |
| Projects (the work) | ✅ Selected (2–3) | ✅ Work + case studies | Work is the primary focus; detail needs space |
| Skills/capabilities | ✅ Chip strip | ✅ Capabilities | Detail + evidence off Home |
| Education | 🇹 tease (3 timeline dots) | ✅ Experience | Full timeline belongs to the journey page |
| Certifications | ❌ | ✅ Experience | Credentials are secondary proof, not a landing feature |
| Experiments | 🇹 teaser (conditional) | ✅ Lab | Thinking has a home; Home stays lean |
| Contact | ✅ CTA band (email only) | ✅ Contact | Funnel ends in one clear place |
| 404 / footer / global | — | — | Persistent scaffolding across routes |

✅ full section · 🇹 teaser · ❌ absent

---

## 15. Open Decisions for the Owner (required before/at build time — nothing can be invented here)

1. **Current status 2026** (graduated / working / seeking) — changes hero line, About "current status", Contact availability.
2. **Project narratives** — problem → solution → role → timeline for each of the 3 (2 paragraphs each suffice; repos may already contain READMEs).
3. **Tech stacks** for Herb House and BlogBux; confirm Notey stack beyond the repo-name hint.
4. **Featured project** (if any) for the Home "Selected Work" ordering.
5. **Privacy:** keep Birthday + Mobile public or not.
6. **Certification detail** — add dates/credential URLs/verify the second Spoken Tutorial module name (or remove it).
7. **Lab seeding** — pick 1 real experiment to launch the Lab, or leave honest idle state.
8. **JavaScript/TS/React skill listing** — his call, given the rebuild is built with it.
9. **The 3 orphaned images** (`Capture.PNG`, `Capture23.PNG`, `Captur1e.PNG`) — identify or discard; candidates for case-study galleries.

---

*IA design complete. No implementation performed.*