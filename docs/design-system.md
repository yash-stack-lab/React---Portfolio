# Design System — "Blueprint"

**Portfolio rebuild · React 19 + TypeScript**
**Inputs:** `docs/portfolio-audit.md` · `docs/content-inventory.md` · `docs/information-architecture.md`
**Status:** Design only. Nothing implemented.

---

## 0. Design Statement

> Blueprint is a technical drawing of a person.

The portfolio is not decorated — it is **annotated**. It reads like a precision drawing: paper-white surfaces, ink-black type, hairline rules, mono annotations, measurement marks, and one restrained accent for the moments that matter. The aesthetic borrows from editorial print (magazines, spec sheets) and engineering practice (blueprints, instrument panels) rather than from "developer portfolio templates."

**Every visual decision is held to four tests:**
1. Does it make the **work** more legible?
2. Does it **load and animate** at 60fps on a mid-range phone?
3. Is it **honest** (renders only content that exists)?
4. Would a **print designer** keep it?

---

## Part I — Foundations

### 1. Color System

**Philosophy:** content is ink on paper. Color carries *meaning*, not decoration. The accent occupies <10% of any viewport. Zero gradients, zero glow.

#### Light theme (primary — "Paper")

| Token | Value | Use |
|---|---|---|
| `--ink-900` | `#101216` | Body text, primary type |
| `--ink-700` | `#3C4147` | Secondary headings |
| `--ink-500` | `#6B7076` | Muted / captions / meta |
| `--ink-300` | `#C9CDD3` | Hairlines, borders (strong) |
| `--ink-100` | `#E8EAEC` | Hairlines (soft), dividers |
| `--paper-50` | `#FAFAF7` | Page background |
| `--paper-100` | `#F1F1EC` | Alternating section background |
| `--surface` | `#FFFFFF` | Cards, panels, nav bar |
| `--accent` | `#1A47E6` | Links, active states, focus ring, key CTA |
| `--accent-strong` | `#1237BC` | Accent hover |
| `--accent-tint` | `rgba(26, 71, 230, 0.08)` | Selected rows, subtle emphasis fills |
| `--ok` | `#16794C` | Lab status: *published* |
| `--warn` | `#B54708` | Lab status: *in progress* |
| `--muted-on-ink` | `#A6ABB3` | Footer / dark surfaces (secondary text) |

#### Dark theme (secondary — "Ink", governed by `prefers-color-scheme: dark`)

| Token | Value | Notes |
|---|---|---|
| `--bg` | `#0B0C0E` | replaces paper-50 |
| `--surface` | `#131518` | cards/nav |
| `--ink-1000` | `#F3F4F5` | body text (inverted) |
| `--ink-700` | `#B9BEC4` | muted |
| `--ink-500` | `#8A9097` | captions |
| `--hairline` | `#23262B` | borders |
| `--accent` | `#5A7BFF` | brightened for dark contrast |
| `--accent-tint` | `rgba(90, 123, 255, 0.14)` | |

Dark mode uses **borders and tonal steps** for elevation — never blur/noise shadows.

**Rules**
- All body text ≥ **4.5:1** (WCAG AA); large display type ≥ 3:1; accent-on-paper ≥ 4.5:1.
- Semantic colors appear only as `● label + text` — never color-only (a11y).
- The **only** permitted gradient in the system: none. (If the hero ever needs depth, it uses the dot-grid pattern in §14 — not a gradient.)

### 2. Typography

Three voices — an editorial serif, a neutral UI grotesque, and a technical mono.

| Role | Family | Why |
|---|---|---|
| **Display** | **Fraunces** (variable, `opsz` + `SOFT`/`WONK` axes) | Editorial magazine character; distinctive "wonk" personality; the anti-Inter statement |
| **UI / body** | **Inter** (400 / 500 / 600) | Invisible, legible, neutral workhorse |
| **Technical** | **IBM Plex Mono** (400 / 500) | Labels, indices, coordinates, meta, tags, code — the "instrument panel" voice |

**Loading (performance):** self-host via `@fontsource` (no Google Fonts render-blocking — audit finding). Variable Fraunces = 1 file; Inter 3 static weights; Plex Mono 2 weights. All `font-display: swap`. No icon fonts — inline SVG only.

**Micro-typography defaults:** `font-feature-settings: "tnum" 1` for data; `text-wrap: balance` on headings; `text-wrap: pretty` on paragraphs; no justified text ever; hyphenation off on display.

### 3. Font Hierarchy

Fluid scale via `clamp()`; one scale, both themes.

| Token | Size / line-height | Weight | Track | Use |
|---|---|---|---|---|
| `--type-display-xl` | `clamp(2.75rem, 6vw, 4.75rem)` / `1.02` | Fraunces 400–600 | `-0.02em` | Hero name only |
| `--type-display-l` | `clamp(2rem, 4vw, 3.25rem)` / `1.08` | Fraunces 500 | `-0.015em` | Section titles, page h1, 404 |
| `--type-display-m` | `clamp(1.5rem, 2.5vw, 2rem)` / `1.15` | Fraunces 500 | `-0.01em` | Case-study titles, project card titles |
| `--type-title` | `1.25rem` / `1.3` | Inter 600 | `-0.01em` | Card titles, subheads |
| `--type-body-l` | `1.125rem` / `1.65` | Inter 400 | `0` | Lead paragraphs, case-study prose |
| `--type-body` | `1rem` / `1.6` | Inter 400 | `0` | Default |
| `--type-body-s` | `0.875rem` / `1.5` | Inter 400 | `0` | Secondary |
| `--type-caption` | `0.8125rem` / `1.4` | Inter 400 | `0` | Figure captions, footer |
| `--type-eyebrow` | `0.75rem` / `1.3` | Plex Mono 500 | `+0.12em` **uppercase** | Section numbers, technical labels |
| `--type-data` | `0.8125rem` / `1.4` | Plex Mono 400 | `+0.02em` | Coordinates, meta values, tags |

**Editorial devices (signature):**
- Oversized display type with **tight negative tracking** set in Fraunces — the hero is one line if possible.
- Eyebrow above every heading: `01 — Work` in mono, 12px, letter-spaced caps.
- Hairline rule beside/labeling display type (see §15).
- Body measure capped at **65ch**; case-study prose centered in a column, metadata railed off it.
- Numbers and dates always in mono with tabular figures.

### 4. Spacing Scale

Base **4px**, stepped by rhythm. Sections breathe — whitespace is a *feature*.

| Token | Value | Use |
|---|---|---|
| `--space-1` | 4px | micro gaps |
| `--space-2` | 8px | chip padding-y, icon gaps |
| `--space-3` | 12px | button padding-y, tight stacks |
| `--space-4` | 16px | paragraph gaps, card padding (min) |
| `--space-5` | 24px | card padding, meta spacing |
| `--space-6` | 32px | block gaps, form fields |
| `--space-7` | 48px | table/row separation |
| `--space-8` | 64px | sub-section separation |
| `--space-9` | 96px | section separation (desktop) |
| `--space-10` | 128px | hero → first section, footer breathing room |

- **Section vertical rhythm:** `clamp(4rem, 8vw, 8rem)` between sections; hairline rule optional at top of a section.
- Vertical rhythm anchored to an 8px baseline grid for typography and layout.
- Generous whitespace mandate: never put two independent blocks at `< 48px` vertical separation on desktop.

### 5. Grid

A **12-column magazine grid** with intentional asymmetry — not a uniform card grid.

```
Desktop (≥1024):  12 cols · gutter 32px · container max 1200px
Tablet (640–1023):  6 cols · gutter 24px
Mobile (<640):      1 col  · gutter 20px
```

- **Editorial composition:** content rows use asymmetric spans — `7/5`, `5/7`, `4/4/4`, or offset (`3 / 11`) — so no two sections stack identically. Deterministic stagger (alternating pattern), **not** masonry randomness.
- **Grid ruler detail (signature):** at the far edges of the content container, 12 hairline ticks act as visible column indicators (like a blueprint ruler) in mono. Present on Home and large case-study pages only; hidden < 1024px. Pure CSS, no JS.
- CSS Grid only (no framework — dropping Bootstrap per audit).
- Vertical alignment: section content sits on the 8px baseline; large display type optically bottom-aligned with adjacent meta rows.

### 6. Border Radius

Sharp = precision. Radius is almost flat but never cold.

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 2px | tags, chips |
| `--radius-md` | 4px | buttons, inputs, inline code |
| `--radius-lg` | 6px | cards, images, figures |
| `--radius-full` | 999px | only: status dots, social icon circles |

Prohibited: 12px+ rounded-card portals, pill-shaped everything, "squircle" skeuomorphism.

### 7. Shadows

Ink-based, small, layered. Elevation only where depth is functional (hover, dropdown, nav on scroll).

| Token | Value | Use |
|---|---|---|
| `--shadow-1` | `0 1px 2px rgba(16,18,22,.06)` | resting cards |
| `--shadow-2` | `0 4px 12px rgba(16,18,22,.09)` | hover elevation |
| `--shadow-3` | `0 16px 40px rgba(16,18,22,.12)` | overlay menu, active states |
| `--shadow-focus` | `0 0 0 3px var(--accent-tint)` | focus ring (paired with 2px accent) |

**Dark theme:** shadows are replaced by **1px `--hairline` borders** + stepped surface tones. No shadows-on-black.

---

## Part II — Components

### 8. Buttons

Two solid styles + one text style. Sentence case, not caps. Min **44×44px** touch target.

| Variant | Resting | Hover (150ms) | Notes |
|---|---|---|---|
| **Primary** | `--ink-900` bg, paper text, `--radius-md`, 1px same-color border; padding `12px 20px` | bg → `--ink-700`; `translateY(-1px)`; `--shadow-2` | The *only* filled call-to-action per view ("See the work", "Get in touch") |
| **Ghost** | transparent, 1px `--ink-300` border, ink text | border→ink, bg→paper-100 | secondary actions |
| **Text / link-arrow** | inline, accent text, no box | underline (2px, scaleX grow) + arrow `translateX(4px)` | "Case study →", "Email me →" — most common CTA |

- Focus: `2px var(--accent)` outline, `2px` offset (keyboard only, `:focus-visible`).
- Arrow glyph: inline SVG `<svg>` (not a font), 16px, color inherits. Never rotates or bounces.
- Disabled (unused on this site — nothing is ever "disabled"; links stay links).

### 9. Cards

Used **sparingly**. Work = editorial grid (§11); Lab & Contact = **rows**, not cards (§16). When a card exists it is:

- 1px `--ink-100` hairline border on `--surface`, `--radius-lg`, `--shadow-1`.
- Content padding `--space-5` (24px), generous.
- **Hover:** border→`--ink-300`, `--shadow-2`, and **one** micro-motion (arrow slide or image scale 1.02 — never both physical moves).
- **No** inner glows, no icon-badges floating on gradient corners, no decorative borders with `::before` flourish.

### 10. Navigation

**Desktop (top bar):**
- Sticky; transparent at top → on scroll: `--surface` at 90% opacity + `backdrop-filter: blur(8px)` + 1px bottom hairline. (The *only* permitted translucency in the system — restrained, not glassmorphism.)
- Left: wordmark **"YK — Yash Kashti"**: Fraunces `--type-title` + mono domain `yashkashti.me` in `--ink-500`.
- Right: 4 links with mono indices — `01 Work · 02 About · 03 Lab · 04 Contact` (when ≠ active: note how the target is any other page; new pages get next index). Active link: 2px accent underline via `scaleX`, offset 4px.
- Rightmost: ghost "Email me" button (hidden < 768px).

**Mobile (≤768px):**
- `<button>` hamburger (not an `<i>`, per audit): 44px, two 1.5px lines animating to an X (150ms), `aria-expanded`, `aria-controls`.
- Menu: **full-screen ink overlay** (`--ink-900`), body scroll-locked, links set in Fraunces `clamp(2rem, 9vw, 3rem)` white, staggered fade-up entrance (3 steps max, 60ms stagger), Esc closes, focus trapped.
- Never a slide-in side panel with a dimmed backdrop.

**Global:** skip-link first in DOM; landmarks (`header/nav/main/footer`); `aria-current="page"` on active link.

### 11. Project Cards (Work index)

The primary showcase — editorial, not tiled.

- **Composition:** alternating asymmetric spans — card 1 at `7 cols`, card 2 at `5 cols` offset down `--space-7` creating a magazine stagger; reverse on the next row.
- **Card anatomy (top → bottom):**
  1. Mono meta row: `001 · Mini Project · 2019` (index, category verbatim, year — *only if the data exists*, per IA honesty rule)
  2. **Visual zone** — 4:3 `--surface` with hairline frame. When a screenshot exists → lazy `img` with `srcset`. **Until then** (and per the content-inventory gap), a deliberately designed **typographic composition**: the project's first letter set huge in Fraunces + a mono annotation line (`spec: marketplace / status: deployed`) + faint dot-grid (8% ink). Intentional and instrument-like, not a broken thumbnail.
  3. `--type-display-m` title (Fraunces)
  4. Verbatim one-liner (`--type-body-s`, `--ink-500`, max 38ch)
  5. Tech chips (§13) — only confirmed stack
  6. Footer row: "Case study →" text-link + GitHub icon-link (`aria-label="Herb House on GitHub"`, external, `rel="noopener"`)
- Whole card is an `<article>` wrapping the internal link; the GitHub icon remains a separate real link.
- Hover: hairline→`--ink-300`, `--shadow-2`, arrow slides 4px, dot-grid stays static.

### 12. Project Detail Pages (case studies)

Editorial article layout.

- **Header block:**
  - Eyebrow: `Work / 001` in mono (back-link doubles as it: `← Work`)
  - Display title (Fraunces `--type-display-l`)
  - One-liner (verbatim description), `--type-body-l`, 65ch
  - **Meta rail** — an asymmetrical `dl` grid at the header's right or beneath: `Role / Timeline / Status / Stack`, each with a mono `dt` label and hairline-separated `dd` value, `--type-data`. **Crucial:** the template renders only `dd`s whose data exists (IA rule §7) — empty fields are absent, not "—".
- **Prose sections** (`The problem` → `The solution` → `The build`), centered column (max 72ch), generous `--space-7` gaps. First section opens with a lead paragraph; pull-quote entirely optional and only if the owner writes one.
- **The build:** architecture diagram style in §14 + tech chips + (optional) owner process notes.
- **Gallery:** bordered `figure` blocks, `--radius-lg`, 4:3 or 16:9, hairline frames, `figcaption` in `--type-caption`; accessible lightbox (`<dialog>`), keyboard operable — **replaces the old `window.open`** (audit finding).
- **Results section:** rendered **only** when metrics exist (currently none — the template simply skips it). No gif side-by-side spam.
- **Close:** prev/next case-study row + `All work →`.
- Background stays `--paper-50`; no full-bleed hero imagery competing with the text.

### 13. Tags

Technical chips — sharp, mono, quiet.

- `--radius-sm` (2px), 1px `--ink-100` border, transparent bg, Plex Mono `0.75rem`, lowercase, padding `3px 8px`.
- Hover: border→`--ink-500`. Never filled with accent.
- Status tag (Lab): `● in progress` — a 6px dot in the semantic color + mono label. Dot carries a `::before` accessible description; not color-only.
- Cap: max ~10 tags on a card; tags are text, links only when they point somewhere real (a tag "Django" that links nowhere is a `<span>`).

### 14. Architecture Diagrams

For case-study "build" sections (owner-supplied stack → one small system diagram per project).

- **Style = blueprint:** 1–1.5px ink strokes, `--radius-sm` boxes with hairline frames, right-angle connectors, dashed data-flow lines with mono edge labels (`req → Django → SQLite`), small corner ticks. **No fills, no gradients, no 3D.**
- One accent node max — e.g., the hand-written part ("the part I built").
- Faint dot-grid background (density: 12px spacing, 4% ink) — a *technical pattern*, not a particle effect.
- Implemented as **hand-authored inline SVG** (`currentColor`-aware for dark mode; `role="img"` + `<title>`/`<desc>`; scalable to container). No charting library.
- Mobile: diagram degrades to a stacked left-to-right vertical flow, same strokes.

### 15. Section Headers

The consistent editorial rhythm across all pages:

```
— 01 · WORK ————————————————————————————————————————→
[Fraunces display-l]  Work
[Inter body-l, ink-500, 32ch]  Everything I have built, end to end.
```

- Eyebrow row: mono, `--type-eyebrow`, index (`01 … 06`), followed by a **hairline rule expanding to the container edge** (the "ruled line" device).
- Headline: Fraunces display-l.
- Optional right-hand description column (span 4 of 12) for the section's argument.
- Consistent order on Home sections and on every dedicated page; same baseline alignment.

### 16. Footer

**Ink bookend** — the page closes dark, opposite the paper body (both themes keep an ink footer; in dark mode it's `--surface + hairline-top`).

- **Wordmark close:** "Yash Kashti" set oversized in Fraunces (`clamp(2.5rem, 8vw, 4.5rem)`), muted `--muted-on-ink`, low contrast on purpose — a print-signature, not a CTA.
- Columns: **Sitemap** (Work + each project, About, Experience, Capabilities, Lab, Contact) · **Connect** (GitHub, LinkedIn, Instagram) · **Direct** (email, Nagpur, IN).
- Bottom bar (hairline-top): `© 2026 Yash Kashti` · `Nagpur, IN` · `yashkashti.me` · `Built with React 19 · TypeScript · No trackers` — mono microcopy, honest technical detail. · Back-to-top link.
- All footer links: hover → accent underline; focus ring visible.

### 17. Responsive Behavior

- Mobile-first; all type fluid via `clamp`; all spacing via the scale.
- **Breakpoints:** `640 / 768 / 1024 / 1280`.
  - `<640` — single column; all spans collapse to 12/12; stagger removed; eyebrow rules stay full-width.
  - `640–1023` — 6-col grid; project cards at 6/6 with reduced stagger (offset 0); meta rails drop under prose.
  - `≥1024` — full 12-col asymmetric composition; grid-ruler ticks appear.
- Nav: 4-link bar → full-screen overlay at ≤768.
- Lab/contact rows: two-line rows (label above value) below 640.
- Touch: all targets ≥44px; anything hover-revealed is also visible at rest (no information hidden behind hover — §19).
- Images: `srcset`/`sizes`, `aspect-ratio` boxes (zero CLS), full-bleed only on mobile hero.
- Tested states: **320px min-width**, 200% zoom reflow, landscape phones, `prefers-reduced-motion`, print (nice-to-have: section breaks per page).

### 18. Animation Principles

**Motion is an accent, not the content.** Rules:

1. Only `transform` + `opacity` (compositor-friendly) — **60fps**.
2. Durations: interaction **150–250ms**; entrance **400–600ms**; nothing longer than 700ms.
3. Easing: single system curve `cubic-bezier(.22, 1, .36, 1)` (ease-out quint-flavored, calm). No bounce, no elastic, no spring-gizmo.
4. Entrances: one reveal per viewport via `IntersectionObserver` (no AOS library — audit finding), `translateY(12px)` + fade, at most 3 staggered children (`60ms` apart), `once: true`.
5. Scroll: nothing moves with scroll except nav background and back-to-top fade. **No parallax, no scroll-jacking, no sticky visual theater.**
6. Typewriter hero (old site) is **replaced** by a static editorial composition (§—no auto-rotating text; motion belongs to interaction only).
7. **`prefers-reduced-motion: reduce`** → all entrance/hover transitions disabled; content renders instantly; `@media` gates every animation declaration.
8. Focus rings transition `opacity` only (no grow).

### 19. Hover States (catalog)

| Element | Change (single source of truth) | Duration |
|---|---|---|
| Text link | 2px accent underline `scaleX(0→1)` origin-left | 200ms |
| Link-arrow | arrow `translateX(0→4px)` | 150ms |
| Primary button | bg ink-900→ink-700, `translateY(-1px)`, `--shadow-2` | 150ms |
| Ghost button | border→ink, bg→paper-100 | 150ms |
| Project card | hairline→ink-300, `--shadow-2`, arrow slide | 150ms+200ms |
| Project image | inner `scale(1.02)` (transform-origin center) | 400ms |
| Tag | border→ink-500 | 150ms |
| Social icon-link | text/fill→accent, underline | 150ms |
| Row (Lab/Contact) | bg→accent-tint (4%) | 150ms |

- **Coarse pointers (`hover:none`):** all of the above are suppressed — content is fully visible without hovering.
- **Rule:** max **2** simultaneous changes per element; no element changes color + size + shadow + position.

### 20. Loading States

- **Route shell:** skeleton layouts that mirror the real composition (display-title bar + 3 section skeleton rows for case studies; card-shaped skeletons for Work). Skeleton pulse = `opacity 0.45↔0.8`, 800ms, and **static** under reduced motion. No spinners.
- **Images:** `aspect-ratio` reserved boxes + neutral `ink-100` fill; image fades in on `load` (`opacity` 250ms), `loading="lazy"` below the fold, hero preloaded (`<link rel="preload">`).
- **First paint (no framework flash):** `index.html` ships inline critical styles (paper bg, ink text, hairline) so the page paints as bare print **before** React hydrates; fonts `swap` (no FOIT/FOUT flash of invisible text).
- **Route errors:** friendly boundary — Fraunces `404` set (display-l), one line ("This page wandered off the drawing board."), links back to `/work`. Also doubles as the GH Pages 404 shim.
- **No** branded loaders, no percentage counters, no animated mascots.

---

## Part III — Signature Details (the "technical" layer that makes it *premium*)

- **Grid-ruler ticks** at content edges (§5) — visible, functional column guides.
- **Section indices** (`01 — Work`) with ruled lines (§15) — consistent editorial grammar across every page.
- **Mono annotations everywhere:** dates, locations, versions, coordinates (`Nagpur — 441107`), the footer tech-credit line.
- **Hero composition:** name in Fraunces display-xl; beneath it a mono spec line — `role: student · developer · coder` — like a drawing's title block. No typewriter, no gradient.
- **Selection / focus color** set to `--accent`; scrollbar styled only as a hairline-width track (optional, WebKit-only declaration).
- **Favicon:** `YK` monogram on paper, accent tick — replaces the old `Yash.png`-as-is.
- **OG/social image:** display-type name + mono meta on `--paper-50` — the brand *is* the typography.

---

## Part IV — Guardrails (enforced at build time, tokenized in code)

| Concern | Commitment |
|---|---|
| Performance budget | Main-thread JS < 150KB gzip initial; no lib for animation, lightboxes (`<dialog>`), or diagrams (inline SVG); fonts ≤ 3 families self-hosted; zero icon fonts |
| CLS | Every image has `aspect-ratio` + dimensions; fonts `swap`; skeleton boxes reserved |
| Accessibility | AA contrast everywhere; full keyboard path (nav toggle, lightbox, overlay menu); `prefers-reduced-motion` honored; focus-visible-only rings; skip link; icon links labeled |
| Content honesty | Patterned after the IA: components **render only supplied data**. A case-study template with no `results` shows no *Results* heading — ever |
| Maintainability | All tokens as CSS custom properties (single `tokens.css`); all type/spacing from the scale — no arbitrary literals |

---

## Part V — Open design decisions (owner's call, no blocking ambiguity)

1. **Serif display (Fraunces)** — the biggest taste call. Alternative: Space Grotesk (technical but less editorial). @user: serif-or-grotesk?
2. **Accent blue `#1A47E6`** — replacements: ink-only (fully monochrome + hairline) or a signal orange for harder product contrast.
3. **Dark mode scope** — tokens are cheap; full dark QA costs time. Ship light-only first or both?
4. **Hero composition** — static editorial spec line (recommended) vs. restrained crossfade of the three roles (2s interval, 250ms fade). Typewriter is out either way.

---

*Design system complete. No implementation performed.*