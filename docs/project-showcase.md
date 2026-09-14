# Project Showcase System — Case Studies & Work Index

**Portfolio rebuild · React 19 + TypeScript**
**Inputs:** `docs/content-inventory.md` · `docs/information-architecture.md` · `docs/design-system.md`
**Status:** Design only. Nothing implemented.

---

## 1. Goals & Non-Negotiable Rules

1. **The work is the center of the portfolio.** The case study is the deepest expression of it; everything else routes to it.
2. **One reusable template.** A case study is a *rendered data object*, not a bespoke page. Adding a 4th project = adding one data entry.
3. **Presence-driven rendering.** A section is **omitted when its data is absent** — never padded, never shown empty, never faked. This is the same honesty rule as the IA, now enforced at the component level.
4. **Verbatim-first.** Existing copy (titles, one-liners, categories, links) is imported unchanged. Narrative fields (problem, solution, …) come only from the owner or the repos.
5. **Editorial, not tiled.** Case studies follow the Blueprint editorial grammar: hairline rules, mono eyebrows, Fraunces display, 65ch prose column.

**Content status recap (from inventory):** all 3 projects have *title, category label, verbatim description, GitHub link*. No project currently has: confirmed stack, problem/context/solution narrative, architecture, features, screenshots, workflow, implementation detail, challenges, outcomes, or demo URL. Everything narrative-grade is ⚠️ owner/repo-supplied; the system is designed so the pages are complete-looking and honest at today's data level.

---

## 2. Content Contract — The Project Data Model

One TypeScript interface drives the template. **Every field is optional except the four shown as required.** Rendering is field-presence-driven, which mechanically enforces Rule 3.

```ts
interface Project {
  // ── Required (verbatim from source) ───────────────────────────
  slug: string;            // route: '/work/:slug'
  title: string;           // "Herb House"
  category: ScopeCategory; // verbatim label: 'Mini Project' | 'Personal Project'
  summary: string;         // verbatim one-liner (from index.html)
  links: { github?: string }; // GitHub URL verbatim when known

  // ── Optional — renders only when present ──────────────────────
  featured?: boolean;          // owner sets true for at most one project
  domain?: DomainCategory;     // inferred (see §9); owner confirms
  year?: string;               // e.g. '2021' — owner/repo
  order?: number;              // explicit sequencing for prev/next + index

  // Narrative blocks (owner/repo supplied, in authoring order)
  blocks?: CaseStudyBlock[];   // see §3 — the ordered, typed body

  // Derived, never authored: related → computed (see §12)
}
```

**Presence matrix rules:**
- `summary`, `title`, `category`, `links.github` → always render.
- `featured` → exactly one artifact can hold `featured: true`. If none, no featured layout is used.
- `blocks` → the body of the page is an ordered array of typed blocks; a block without data simply isn't in the array.
- If `order` is absent, natural ordering = data-file order, stable and explicit for prev/next.

---

## 3. The Body: Typed Block System

The 16 requested sections are implemented as **seven block kinds**. A case study's body = `blocks: CaseStudyBlock[]`, authored in story order. The template renders a generic section shell for every block (identical editorial grammar), so all pages share rhythm even when content lengths differ.

```ts
type CaseStudyBlock =
  | { kind: 'prose';        eyebrow: string; heading: string; paragraphs: string[]; lead?: boolean }
  | { kind: 'datagrid';     eyebrow: string; heading: string; rows: [label, value][] }
  | { kind: 'features';     eyebrow: string; heading: string; items: { term: string; text: string }[] }
  | { kind: 'diagram';      eyebrow: string; heading: string; svg: string; caption?: string }
  | { kind: 'gallery';      eyebrow: string; heading: string; figures: { src: string; alt: string; caption?: string }[] }
  | { kind: 'linksbar';     eyebrow: string; heading: string; links: { label: string; href: string; type: 'github'|'demo'|'external' }[] }
  | { kind: 'quote';        eyebrow: string; text: string; attribution?: string }; // optional, owner-written only
```

**Universal section shell (from design-system §15):**

```
— 03 · THE PROBLEM ————————————————————————————————————→
[Fraunces display-m]  The problem
[content per kind, column 65ch / rail 4-col as needed]
```

---

## 4. Case-Study Page Anatomy (top → bottom)

```mermaid
flowchart TD
    A[Breadcrumb + eyebrow — mono] --> B[Hero block]
    B --> C[Sticky in-page TOC — only ≥1280px and ≥3 blocks]
    C --> D[Story blocks — the 7 block kinds in authored order]
    D --> E[Links bar — required if any link exists]
    E --> F[Related projects — computed]
    F --> G[Prev / Next row + All work]
```

| Zone | Contents | Render condition |
|---|---|---|
| **A · Breadcrumb** | `Work — 001 — Herb House` in mono (real breadcrumb for SEO + wayfinding) | always |
| **B · Hero** | Eyebrow `Work / 001`, display title (Fraunces), verbatim one-liner (`--type-body-l`, 65ch), **meta rail** (`dl`: Role · Timeline · Status · Stack) rendering only existing `dd`s, action buttons (GitHub, demo if present). Lead visual variant when a hero screenshot exists: hairline-framed 4:3 figure under the text | always / visual conditional |
| **C · TOC** | Sticky right rail (12-col offset): mono numbered anchors to present blocks | **only** `≥1280px` AND ≥3 blocks rendered |
| **D · Body** | Ordered blocks from `project.blocks` — see §3 and §5 | blocks present |
| **E · Links bar** | `linksbar` block — GitHub always (verbatim URL); demo renders only if owner supplies a live URL | links exist |
| **F · Related** | Up to 2 mini rows (title + domain + category) computed by shared category → else order (see §12) | >3 projects total |
| **G · Prev/Next** | Editorial row `← 002 Notey` / `BlogBux 004 →` + `All work` | §11 |

**Skeleton loading:** mirrors the article layout (title bar + 3 prose skeleton blocks + links row) — never a spinner.

---

## 5. The 16 Sections — Individual Specifications

All content is **existing** unless marked ⚠️ (owner/repo-supplied). Omission rules are explicit per section.

### Hero, Project title, Short description, Category — *always present*

| Section | Data source | Rendering |
|---|---|---|
| **Hero** | Title + summary + links + optional visual | Headline block per §4B. Dark paper background; no full-bleed image (Blueprint §12). Optional lead figure when a good screenshot is supplied |
| **Project title** | `title` verbatim | Fraunces display-l in hero. Also sets `document.title`, H1, JSON-LD `name` |
| **Short description** | `summary` verbatim (one sentence from source) | Beneath title in hero, `--type-body-l`, max 65ch |
| **Category** | `category` verbatim + (⚠️) `domain` | Two-badge row: scope label (verbatim) + domain chip (see §9). Badges are text, no color-coding beyond the mono chip style (§13 design system) |

### Story group — *render only when supplied* (Problem, Context, Solution)

| Section | What it holds | Omission rule | Layout |
|---|---|---|---|
| **Problem** | The pain being solved. Must be an *owner-written narrative* — the source's one-liners only imply it ("lets multiple users share notes…") | constitutes a `prose` block; absent today → page simply has no Problem section | 65ch column, lead paragraph |
| **Context** | The situation behind the build: why this project exists, when, for whom (e.g., Notebook-sharing for students) | absent → omit | `prose` | 
| **Solution** | What was built and the approach taken | absent → omit | `prose`; may pair with a `diagram` block |

**Authoring guidance (in the data layer, not invented by the build):** each owner narrative is 1–3 short paragraphs. That is enough; the template gives a long-form look even to short text because of whitespace and hairlines.

### Depth group — *render only when supplied* (Architecture, Key features, Workflow, Technical implementation, Challenges)

| Section | What it holds | Omission rule | Layout |
|---|---|---|---|
| **Architecture** | ⚠️ System diagram (inline SVG, blueprint style from design-system §14) + optional owner paragraph | absent → omit | `diagram` block, caption mono |
| **Key features** | ⚠️ Feature list (term + short text). Derivable from repos/READMEs; the one-liners alone are **not** enough for a features list | absent → omit | `features` block: two-col `dl`, dotted hairlines |
| **Workflow** | ⚠️ How a user flows through the app (login → create → share…). Owner or README | absent → omit | `prose` or `features` with step-like terms |
| **Technical implementation** | ⚠️ Deeper specifics: data model, auth, deployment, trade-offs | absent → omit | `prose` + optional second `diagram` |
| **Challenges** | ⚠️ Real friction encountered and how it was handled | absent → omit | `prose`; **never** a list of generic "integrated X with Y" filler |

### Evidence group (Screenshots, Outcome/results)

| Section | What it holds | Omission rule | Layout |
|---|---|---|---|
| **Screenshots** | ⚠️ Real captures. The 3 orphaned `Capture*.PNG` files are candidates — **owner must identify before use**. Alt text required per figure | absent → omit | `gallery` block: hairline-framed figures, lazy `img` + `srcset`, `figure`/`figcaption`, `<dialog>` lightbox with keyboard support |
| **Outcome / results** | ⚠️ **Measurable outcomes only.** No metric exists in the source for any project. This section is expected to stay **hidden** until the owner supplies real numbers (users, scale, grade, learning outcome) | absent → omit — **the single most important omission rule** | `datagrid` block: mono rows `Metric / Value`; opening owner line optional |

### Closure group (Links, Related projects)

| Section | What it holds | Omission rule | Layout |
|---|---|---|---|
| **Links** | GitHub (verbatim, always for these 3). Demo URL ⚠️ only if a live deployment genuinely exists | render GitHub always; demo omitted when absent | `linksbar` block: mono-labeled buttons (`Open the code →`) |
| **Related projects** | Computed from other projects — never authored | **only** when >3 projects exist | Mini rows, §12 |

---

## 6. Coverage Matrix — the 3 Real Projects Today

| Section | Herb House | Notey | BlogBux |
|---|---|---|---|
| Hero / title / description / category | ✅ verbatim | ✅ verbatim | ✅ verbatim |
| GitHub link | ✅ `kashtiyash/Herb-House-Deployed` | ✅ `kashtiyash/Django-Notey` | ✅ `kashtiyash/BlogBux` |
| Domain category | ⚠️ Marketplace (from description) | ⚠️ Productivity (notes) | ⚠️ Publishing (blogs) |
| Tech stack | ❌ none confirmed | ⚠️ Django (repo-name inference) | ❌ none confirmed |
| Problem / Context / Solution | ❌ | ❌ | ❌ |
| Architecture / Features / Workflow / Implementation / Challenges | ❌ | ❌ | ❌ |
| Screenshots | ❌ (Capture*.PNG candidates) | ❌ (candidates) | ❌ (candidates) |
| Outcome / results | ❌ | ❌ | ❌ |
| Demo URL | ❌ | ❌ | ❌ |
| Featured | ⚠️ owner decision | ⚠️ | ⚠️ |

**Practical takeaway:** all three pages will render identically-structured, *complete-looking* pages today (hero + verbatim summary + GitHub + related/prev-next + footer) while story/evidence sections stay absent. The daily "empty project page" risk is designed out: the hero carries enough editorial presence that a 3-block page reads intentional, not unfinished.

---

## 7. Project Cards (Work index & Home)

### Card anatomy (standard, grid position)

```
┌───────────────────────────────────────────────┐
│ 001 · MINI PROJECT · MARKETPLACE        [↗]   │  mono meta row
│ ┌───────────────────────────────────────────┐ │
│ │  (visual zone: 4:3 — screenshot or        │ │
│ │   typographic placeholder, see below)     │ │
│ └───────────────────────────────────────────┘ │
│ Herb House                                     │  Fraunces display-m
│ A marketplace for nurseries & Ayurvedic        │  verbatim summary
│ stores to sell herbs online.    (38ch max)     │
│ [django] [python]           Case study →     │  chips (confirmed only)
└───────────────────────────────────────────────┘
```

**Rules (from design-system §11):**
- Hairline border (`--ink-100`), `--radius-lg`, `--shadow-1`; hover → border ink-300, `--shadow-2`, arrow slides 4px. Max 2 simultaneous hover changes.
- The GitHub icon is a **separate real link** (`aria-label="Herb House on GitHub"`, `rel="noopener"`); the card itself links to `/work/:slug`.
- Meta row renders *only existing* metadata (index, category, domain, year), in mono, tabular figures.
- **Typographic placeholder (used until real screenshots exist):** the project's initial in Fraunces display-xl + a mono spec line (`spec: marketplace / status: deployed`) + faint dot-grid backdrop. This is a designed artifact, not an empty `<img>` — and it keeps the grid honest when gallery images arrive later (they slot into the same zone).

### Card variants

| Variant | Use | Description |
|---|---|---|
| Standard | Work grid, Home "Selected Work" | anatomy above, 4:3 visual zone |
| Featured (lead story) | Home first slot, Work index top | §8 below |
| Compact row | Related projects, footer sitemap | `001 · Herb House — Marketplace →` text row, hairline-separated, no visual zone |

---

## 8. Featured Project Layout

Triggered by `featured: true` (owner sets it; **none today**). No featured flag → the lead-story slot does not exist; the three cards render as a standard grid. This keeps "featured" a real editorial choice, never a fallback.

**Layout (when active, on Home and at top of Work):**
- 12-col horizontal composition: left **text panel** (`5 cols`): mono eyebrow `Lead story`, Fraunces display-l title (large), verbatim summary, category badges, meta rail (only real data), CTAs (`Read the case study →` primary-ink + GitHub ghost). Right **visual panel** (`7 cols`): the visual zone at 4:3 → 16:9 scale (image if it exists, else the typographic placeholder at larger scale).
- Hairline rule separates the lead story from the grid below.
- **Rules:** exactly one lead story at a time; nothing else on the page competes (no second large element near it); no auto-rotation between projects.

---

## 9. Project Categories

Two-axis taxonomy — keeps verbatim facts (scope) and adds a browseable product axis (domain, ⚠️ owner-locked).

| Axis | Values | Source | Used for |
|---|---|---|---|
| **Scope** (verbatim label) | `Mini Project` · `Personal Project` | `index.html`, unchanged | Cards meta; filter "All"; JSON-LD |
| **Domain** (product category) | `Marketplace` · `Productivity` · `Publishing` | ⚠️ derived from each verbatim description; owner confirms | Cards, filtering, related-projects ordering |

Suggested mapping (derived, owner to confirm): **Herb House → Marketplace** · **Notey → Productivity** · **BlogBux → Publishing**.

- Domains are open-ended in the data model (`string` union with an "add" path) so future projects don't force taxonomy churn.
- No color-coding of categories. Chips, mono, hairline — per design-system §13.

---

## 10. Project Filtering (Work index)

**Mechanism (designed for scale, honest at 3 projects):**
- Filter = mono chip row: `All` + one chip per domain, reflecting real data (counts optional).
- Filter state lives in the URL (`/work?cat=productivity`) — shareable, back-button safe, SSR/SEO-friendly on GH Pages via `useSearchParams`.
- Result behavior: standard grid recomposes; **featured lead story remains when present and matching, otherwise the grid starts below it** (or above, with a hairline — no dead space).
- **Empty state** (future category with no projects): the editorial layout keeps the header + a single mono line — `00 projects filed under "mobile". — Try another category` — and resets the filter.
- **Activation rule (product call):** the filter row is **hidden while ≤4 projects exist** — with 3 projects it is decoration ("unnecessary section," per IA). The component ships in the system and activates automatically at 5+. Categories still surface on cards at any size.

---

## 11. Previous / Next Project Navigation

- Located at the page bottom (zone G), above the footer: full-width hairline-top row.
- `← 002 Notey` on the left, `BlogBux 004 →` on the right — mono index + Fraunces title; hover: arrow slides (150ms, §19).
- **Ordering:** explicit `order` field (default = data-file order); sequential, non-circular.
- **Edge states (designed, not broken):** first project → left cell becomes `← All work`; last project → right cell `All work →`. This is also the navigational escape hatch from any case study.
- **Keyboard (optional enhancement, flagged):** `←`/`→` gesture jumps prev/next only when **no form control has focus**; disabled under `prefers-reduced-motion` interaction concerns are minimal but focus guard is mandatory. Off by default.
- Skeleton preload hint: `<link rel="prefetch">` on the next case-study chunk (cheap on GH Pages, feels instant).

---

## 12. Related Projects (computed)

- Defined at build time from the dataset — **nothing authored per project.**
- Selection: exclude current → sort by shared `domain` first → then `order` → take **2**.
- Render: two compact rows (variant C, §7) — `001 · Herb House — Marketplace →`.
- **Activation:** only when the dataset has **>3** projects (with exactly 3, the prev/next row already shows the other two — Related would duplicate it; that's the "avoid unnecessary sections" rule applied to computation).
- Section header uses the standard eyebrow grammar: `— 07 · SEE ALSO —`.

---

## 13. Per-Case-Study SEO & Metadata (ties into global IA)

- `document.title`: `Herb House — Case Study · Yash Kashti`
- `meta description`: verbatim `summary` + category.
- JSON-LD: `Project` (name, description=summary, url, sameAs=github, category) — the one place the verbatim data is *also* machine-readable.
- Breadcrumb structured data: `Work → {title}`.
- Canonical: absolute URL on `yashkashti.me` (CNAME preserved).
- OG/Twitter image: the typographic placeholder rendered to image at 1200×630 (brand = the typography, per design-system Part III).

---

## 14. Owner Input Checklist (nothing below is invented by the build)

| # | Input | Effect on system |
|---|---|---|
| 1 | Confirm domain mapping (§9) for the 3 projects | categories + filter + related lock in |
| 2 | Confirm stacks (Herb House, BlogBux; confirm Notey) | chip rows + architecture diagrams become possible |
| 3 | Write 1–3 paragraphs each: problem / context / solution | story blocks render |
| 4 | Provide or point to README-extractable detail: features, workflow, implementation, challenges | depth blocks render |
| 5 | Identify the 3 orphaned `Capture*.PNG` or provide screenshots | gallery + hero/lead visuals render |
| 6 | Real metrics if any exist (none today) | results section renders; else stays hidden |
| 7 | Demo URLs if deployments genuinely exist | demo buttons render |
| 8 | Choose featured project (or none) | lead-story layout activates (or stays dormant) |
| 9 | Provide year(s) per project | meta rail + card meta fill |

---

*Project showcase system design complete. No implementation performed.*