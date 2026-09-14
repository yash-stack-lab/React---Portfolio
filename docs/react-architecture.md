# React 19 Implementation Architecture

**Portfolio rebuild · React 19 + TypeScript + Vite + React Router + Tailwind CSS v4 + shadcn/ui**
**Design inputs:** `portfolio-audit.md` · `content-inventory.md` · `information-architecture.md` · `design-system.md` (Blueprint) · `project-showcase.md`
**Status:** Design only. Nothing implemented.

---

## 0. Architectural Commitments

1. **Static, typed, zero-backend.** Content is TypeScript data compiled into the bundle. No fetch at runtime, no CMS, no server — the *entire* app is buildable and serveable from a static folder (GitHub Pages + `CNAME`).
2. **Presence-driven rendering as a type-system contract.** `exactOptionalPropertyTypes` + an optional-only content interface means *the compiler itself* enforces "omit rather than fabricate" (project-showcase §1). Undefined == absent == not rendered.
3. **Content is data; UI is a renderer.** No copy lives in JSX. Editing a paragraph = editing a `content/*.ts` file. This is the single biggest maintainability win.
4. **One animation hook, one CSS layer.** `useReveal` + Tailwind motion utilities. No animation library, no AOS, no framer-motion (audit finding: replace 4 dead anim libs).
5. **Code splits at the route.** Every route is a lazy module; case studies share the engine and split by data weight.
6. **A11y first-class** (audit findings are the acceptance criteria, not nice-to-haves): skip link, focus-trapped overlay/menu, native `dialog` lightbox, `aria-current`, reduced-motion honored, AA contrast via tokens.

---

## 1. Stack Decisions & Dependencies

### Runtime (production) — deliberately tiny

| Package | Why | Notes |
|---|---|---|
| `react` + `react-dom` | v19 | required |
| `react-router` | v7 (library mode) | declarative `createBrowserRouter`; lazy routes; data is static so no loaders are needed — this keeps the "data layer = imports" property |
| `tailwindcss` + `@tailwindcss/vite` | v4 (CSS-first) | design tokens in `@theme`, no `tailwind.config.*` |
| `@fontsource-variable/fraunces` | display | self-hosted, no Google chain (audit) |
| `@fontsource/inter` (400/500/600) | body | |
| `@fontsource/ibm-plex-mono` (400/500) | technical | |
| `clsx` + `tailwind-merge` | `cn()` | from shadcn convention |
| `cva` (class-variance-authority) | variant APIs | Button + Section conventions |
| `@radix-ui/react-dialog` | via shadcn `Dialog` | the only Radix primitive — a11y-hard pattern (focus trap, Esc, `aria-modal`) worth a dep |
| `lucide-react` | utility icons (menu, x, external, chevrons) | tree-shaken; **not** for brands/arrows — those are hand-authored SVG in `components/ui/icons.tsx` (design-system: no icon fonts) |

### Dev / build / test

`vite` · `typescript` · `vitest` · `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` + `jsdom` · `axe-core` (+ `vitest-axe`) · `eslint` + `typescript-eslint` (flat config) · `prettier` · `sharp` (one-time asset pipeline, §11) · `playwright` (small smoke suite, optional but recommended).

**Explicitly NOT added:** axios / react-query / SWR (nothing to fetch), zod (types + hand-rolled content guards suffice), framer-motion / AOS / GSAP (CSS + IO), redux/zustand (no client state; URL + props are the state), i18n (single language), any Google/analytics script (privacy footer claim: "No trackers").

---

## 2. Directory Structure

```
src/
├── app/
│   ├── main.tsx                  # createRoot, RouterProvider, global styles import
│   ├── router.tsx                # route table, lazy(), Suspense shells, 404
│   └── index.css                 # Tailwind v4 import + @theme tokens + base layer
│
├── components/
│   ├── ui/                       # shadcn-generated (button.tsx, dialog.tsx) + local primitives
│   │   ├── button.tsx            #   shadcn, re-theme → Blueprint variants (primary/ghost/link)
│   │   ├── dialog.tsx            #   shadcn (lightbox)
│   │   ├── icons.tsx             #   brand marks (github/linkedin/instagram) + signature Arrow
│   │   ├── tag.tsx               #   mono chip + status-dot tag
│   │   ├── section-header.tsx    #   eyebrow + rule + Fraunces heading + optional lead col
│   │   ├── reveal.tsx            #   presentational wrapper for useReveal
│   │   ├── responsive-image.tsx  #   srcset/sizes/aspect-ratio/lazy/figcaption
│   │   └── skeleton.tsx          #   editorial skeleton blocks
│   ├── layout/
│   │   ├── app-layout.tsx        # skip link + <Header/> + <main><Outlet/></main> + Footer + BackToTop
│   │   ├── header.tsx            # sticky bar: wordmark, mono-index nav, "Email me"
│   │   ├── nav.tsx               # 4-link bar + full-screen mobile overlay (focus-managed)
│   │   ├── footer.tsx            # ink bookend: signature wordmark, 3 columns, bottom bar
│   │   ├── back-to-top.tsx
│   │   ├── seo.tsx               # <Seo> + <JsonLd> (document.title/meta/canonical/OG/JSON-LD)
│   │   └── page-shell.tsx        # shared page wrapper (padding, container, page skeleton)
│   └── sections/                 # Home-only compositions
│       ├── hero.tsx · selected-work.tsx · capabilities-strip.tsx
│       ├── journey-teaser.tsx · lab-teaser.tsx · contact-cta.tsx
│
├── features/                     # route-level feature modules (page + its components)
│   ├── work/
│   │   ├── work-index-page.tsx
│   │   ├── case-study-page.tsx   # renders blocks + skeleton; 404 fallback on unknown slug
│   │   ├── case-study-blocks.tsx # the 7 block-kind renderers (switch on `kind`)
│   │   ├── project-card.tsx      # standard variant (+ typographic placeholder)
│   │   ├── featured-project.tsx  # lead-story variant (renders only if featured exists)
│   │   ├── filter-bar.tsx        # activates at >4 projects (§10 project-showcase)
│   │   ├── prev-next-nav.tsx
│   │   └── related-projects.tsx  # computed, renders only with >3 projects
│   ├── about/…        (about-page.tsx + facts/facts.tsx)
│   ├── experience/…   (experience-page.tsx + timeline.tsx + credential-cards.tsx)
│   ├── capabilities/… (capabilities-page.tsx + skill-groups.tsx)
│   ├── lab/…          (lab-page.tsx + experiment-rows.tsx)   # idle state until content exists
│   └── contact/…      (contact-page.tsx + channel-rows.tsx)
│
├── content/                       # THE DATA LAYER — no JSX, no imports of react
│   ├── projects/                  # one file per project: herb-house.ts · notey.ts · blogbux.ts
│   ├── projects.ts                # collection = import.meta.glob('./projects/*.ts', {eager:true}) + ordering/validation
│   ├── profile.ts                 # name, roles, bio paragraphs, hero copy
│   ├── skills.ts · education.ts · certificates.ts · lab.ts
│   ├── contact.ts · socials.ts · site.ts   # email/phone/city; social URLs; domain/year/footer copy
│
├── hooks/
│   ├── use-reveal.ts              # IntersectionObserver entrance (reduced-motion aware)
│   ├── use-reduced-motion.ts      # matchMedia('(prefers-reduced-motion: reduce)')
│   ├── use-document-meta.ts       # title/description/canonical/OG sync on route
│   ├── use-active-section.ts      # home scroll-spy (nav aria-current)
│   └── use-lock-body-scroll.ts    # overlay menu / lightbox
│
├── lib/
│   ├── types.ts                   # all domain types (single source; see §5)
│   ├── cn.ts                      # clsx + tailwind-merge
│   ├── projects.ts                # ordering / filtering / related / prev-next selectors
│   ├── meta.ts                    # page-title forms, absolute-URL builder
│   └── links.ts                   # externalLinkProps(), mailto/label helpers
│
├── assets/
│   ├── images/                    # optimized originals, imported by Vite (hashed output)
│   └── fonts/                     # (typically unused — @fontsource packages cover it)
│
public/
├── 404.html                       # GH Pages SPA fallback (re-serving index.html)
├── robots.txt · sitemap.xml       # sitemap generated at build (section §4)
├── favicon.svg                    # YK monogram (design-system Part III)
└── og-image.png                   # 1200×630 typographic social card
tests/
├── setup.ts                       # jest-dom, axe matchers, IntersectionObserver stub
└── …                              # see §13 testing strategy
vite.config.ts · tsconfig.json · eslint.config.js · playwright.config.ts
```

**Conventions:** feature folders = route-owned components (not pages importing 50 shared pieces); `components/` = genuinely reused primitives; a component used by exactly one page lives in that feature folder. No barrel files (tree-shaking + clarity).

---

## 3. Component Hierarchy

```
RouterProvider
└── AppLayout
    ├── <SkipLink href="#main"/>
    ├── Header
    │   └── Nav (desktop 4-link bar | mobile overlay, focus-managed)
    ├── main#main
    │   └── <Outlet/>  →  lazy route elements, each wrapped in PageShell + Suspense(PageSkeleton)
    │       ├── HomePage        (Hero → SelectedWork → CapabilitiesStrip → LabTeaser → JourneyTeaser → ContactCta)
    │       ├── WorkIndexPage   (SectionHeader → [FeaturedProject] → [FilterBar] → ProjectCard grid)
    │       ├── CaseStudyPage   (Breadcrumb → HeroBlock → [TOC] → CaseStudyBlocks[7 kinds] → LinksBar → RelatedProjects → PrevNextNav)
    │       ├── AboutPage / ExperiencePage / CapabilitiesPage / LabPage / ContactPage
    │       └── NotFoundPage
    └── Footer
        └── BackToTop
```

**Key composition rules:**
- **`CaseStudyPage` is the showpiece and the simplest test of the architecture.** It receives `project` (the typed object), `index`, and `prev/next` selectors, and renders `<CaseStudyBlocks blocks={project.blocks}/>`. Every block kind has exactly one render switch case. New block kind = one case + one type member, nothing else changes.
- `Reveal` wraps sections, not cards (entrances are per-section; hover is per-element).
- No component knows about `window/document` except hooks; all style/behavior variation comes from tokens + data.

---

## 4. Routing & SEO

### Route table (`router.tsx`, all routes lazy via `React.lazy` + `Suspense`)

| Path | Module | Title (default) | Notes |
|---|---|---|---|
| `/` | `HomePage` | `Yash Kashti — Student · Developer · Coder` | canonical |
| `/work` | `WorkIndexPage` | `Work — Projects · Yash Kashti` | filter via `?cat=` (useSearchParams) |
| `/work/:slug` | `CaseStudyPage` | `{title} — Case Study · Yash Kashti` | unknown slug → `<NotFound/>` in-page |
| `/about` | `AboutPage` | `About — Yash Kashti` | |
| `/experience` | `ExperiencePage` | `Experience — Education & Credentials` | |
| `/capabilities` | `CapabilitiesPage` | `Capabilities — What I build` | |
| `/lab` | `LabPage` | `Lab — Experiments` | |
| `/contact` | `ContactPage` | `Contact — Yash Kashti` | |
| `*` | `NotFoundPage` | `404 — This page wandered off` | also served as GH Pages `404.html` |

### GH Pages mechanics
- `public/404.html` = a static re-serve of `index.html` (the standard SPA shim) → any deep link (`/work/herb-house`) resolves client-side on a fresh hit.
- Clean URLs via `createBrowserRouter`; `CNAME` stays; Vite `base: '/'` (root domain).
- `sitemap.xml` + `robots.txt` generated at build by a tiny `scripts/generate-sitemap.mjs` walking the route table + content slugs.

### SEO behavior
- `<Seo>` component consumes `useDocumentMeta`; every page sets `title`, `description`, `canonical` (absolute via `site.url`), OG/Twitter tags, and optional `<JsonLd>`.
- JSON-LD: `Person` on Home/About; `Project` (name, description=summary, url, sameAs=github, category) on case studies; `BreadcrumbList` on `/work/:slug`.
- **Optional progressive enhancement** (flagged, not default): a prerender pass (`vite-prerender-plugin`) emitting static HTML per route for crawlers. Skipped initially — GH Pages crawlers read the SPA shell + JSON-LD fine for this content scale; revisit only if search visibility proves insufficient.

---

## 5. Types (strict TypeScript)

`tsconfig` flags that make the omission model type-safe:

```jsonc
{
  "compilerOptions": {
    "strict": true,
    "exactOptionalPropertyTypes": true,   // ← undefined ≠ absent; renders follow presence
    "noUncheckedIndexedAccess": true,     // array reads are T | undefined
    "noUncheckedSideEffectImports": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "moduleResolution": "bundler",
    "target": "ES2022", "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "paths": { "@/*": ["./src/*"] },
    "noEmit": true
  }
}
```

Domain types (abridged — full set in `src/lib/types.ts`):

```ts
// Content primitives
export type ScopeCategory = 'Mini Project' | 'Personal Project' | (string & {});
export type DomainCategory = 'marketplace' | 'productivity' | 'publishing' | (string & {});

// Case-study body — presence-driven blocks (project-showcase §3)
export type CaseStudyBlock =
  | { kind: 'prose';        eyebrow: string; heading: string; paragraphs: string[]; lead?: true }
  | { kind: 'datagrid';     eyebrow: string; heading: string; rows: [label, value][] }
  | { kind: 'features';     eyebrow: string; heading: string; items: { term: string; text: string }[] }
  | { kind: 'diagram';      eyebrow: string; heading: string; svg: string; caption?: string }
  | { kind: 'gallery';      eyebrow: string; heading: string; figures: { src: string; alt: string; caption?: string }[] }
  | { kind: 'linksbar';     eyebrow: string; heading: string; links: { label: string; href: string; type: ExternalLinkType }[] }
  | { kind: 'quote';        eyebrow: string; text: string; attribution?: string };

// The project — every field optional except the verbatim core (project-showcase §2)
export interface Project {
  slug: string;
  title: string;
  category: ScopeCategory;
  summary: string;                      // verbatim one-liner
  links: { github: string };            // github required today, domain optional
  featured?: boolean;                   // at most one artifact-wide
  domain?: DomainCategory;
  year?: string;
  order?: number;
  blocks?: CaseStudyBlock[];            // authored in story order
}

export interface Skill { name: string; level: number; group: SkillGroup; note?: string }
export interface EducationEntry { degree: string; years: string; institution: string }
export interface Certificate { title: string; issuer: string; asset?: string; credentialUrl?: string }
export interface LabEntry { title: string; date: string; status: 'in-progress' | 'published' | 'abandoned'; note: string; links?: [] }
export interface SocialLink { platform: 'github' | 'linkedin' | 'instagram'; href: string; label: string }
```

**Enforcement pattern:** every content file ends with `satisfies Project` / `satisfies EducationEntry[]` etc., so drift from the shape fails compilation, and `exactOptionalPropertyTypes` makes "absent field" the only legal way to express "no data."

---

## 6. Content Model (content separated from presentation)

- `content/` imports **no React code, no lib code, no UI**. It is a pure data directory. (`lib/types.ts` is the only type it consumes.)
- One file per project keeps diffs readable and prevents one giant content monolith.
- **Collection** (`content/projects.ts`):

```ts
const modules = import.meta.glob('./projects/*.ts', { eager: true, import: 'default' });
export const projects: Project[] = Object.values(modules)
  .map(normalizeProject)              // fills order from file sequence, slug derivation guard
  .sort(byOrder);
```

- **Computed selectors live in `lib/projects.ts`** (pure functions, easily unit-tested): `getProjects()`, `getProject(slug)`, `getPrevNext(order, projects)`, `getRelated(slug, projects)`, `applyCategoryFilter(list, cat)` — implementing the exact rules from project-showcase §10–12 (non-circular prev/next, related only when >3, feature-dormant logic).
- **Content-integrity guards** (run in dev + tests, zero runtime cost): unique slugs, ≤1 `featured`, `summary` non-empty for every project, every `block` has `eyebrow`+`heading`, every `gallery.figure.src` refers to an existing asset (checked against `import.meta.glob` of `assets/images`), social URLs well-formed.

---

## 7. Design Tokens → Tailwind v4

All Blueprint tokens become CSS custom properties in `src/app/index.css` `@theme`, yielding both utilities **and** the CSS variables the lightbox/inline-SVG diagrams reference (`currentColor`, `var(--hairline)`).

```css
@import 'tailwindcss';
@theme {
  --color-ink-900: #101216;  --color-ink-700: #3c4147;  --color-ink-500: #6b7076;
  --color-ink-300: #c9cdd3;  --color-ink-100: #e8eaec;
  --color-paper-50: #fafaf7; --color-paper-100: #f1f1ec; --color-surface: #ffffff;
  --color-accent: #1a47e6;   --color-accent-strong: #1237bc; --color-accent-tint: rgba(26,71,230,.08);
  --color-ok: #16794c;       --color-warn: #b54708;
  /* dark-mode overrides arrive via :root.dark? — see below */
  --font-display: 'Fraunces Variable', serif;
  --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
  --radius-sm: 2px; --radius-md: 4px; --radius-lg: 6px; --radius-full: 999px;
  --shadow-1: 0 1px 2px rgb(16 18 22 / .06);
  --shadow-2: 0 4px 12px rgb(16 18 22 / .09);
  --shadow-3: 0 16px 40px rgb(16 18 22 / .12);
  --ease-out-blueprint: cubic-bezier(.22, 1, .36, 1);
  /* type scale (design-system §3) as --text-* utilities via @utility or --text-* tokens */
}
```

**Dark mode decision:** default to media-based variant (`@custom-variant dark (&:where(@media (prefers-color-scheme: dark)))` in Tailwind v4) so no JS theme toggle ships; if the owner later wants a toggle, switch to class variant — a one-line token change, which is why architecture defers the visual decision safely.

**Base layer:** hairline border primitives (`--hairline: 1px solid var(--color-ink-100)`), dot-grid utility (8% ink), and the global reduced-motion kill-switch:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
```

**Typography hooks:** `font-display / font-sans / font-mono` map directly to the three Blueprint voices; `--text-display-xl` etc. defined as utility tokens (`text-display-xl`) with their `clamp()` sizes from design-system §3.

---

## 8. Utility Functions (`src/lib/`)

| Function | Responsibility |
|---|---|
| `cn(...inputs)` | clsx + tailwind-merge (shadcn convention) |
| `byOrder(a, b)` / `sortProjects(list)` | explicit ordering (project-showcase §11) |
| `applyCategoryFilter(list, cat)` | `?cat=` filter, empty → `cat === 'all'` |
| `getPrevNext(order, list)` | non-circular edges → `null` on boundaries (render = "All work") |
| `getRelated(slug, list)` | shared-domain first, then order, take 2, `[]` when list ≤ 3 |
| `pageTitle({title, suffix})` | `Herb House — Case Study · Yash Kashti` |
| `absoluteUrl(path)` | `site.url + path` for canonical/OG/sitemap |
| `externalLinkProps(href)` | `{ target: '_blank', rel: 'noopener noreferrer' }` for non-`mailto` external URLs |
| `domainLabel(d)` | `marketplace → 'Marketplace'` (label map, presentation-owned) |
| `formatYears(years)` | canonical date formatting for timeline |

No utility touches the DOM; everything is pure and unit-testable.

---

## 9. Hooks (`src/hooks/`)

| Hook | Behavior | A11y/perf contract |
|---|---|---|
| `useReveal<T extends Element>()` | returns `ref`; adds `data-revealed` when intersecting (once); no-op under reduced motion | IntersectionObserver, threshold ~0.15, `unobserve` after fire; **zero** motion when `prefers-reduced-motion` |
| `useReducedMotion()` | `matchMedia('(prefers-reduced-motion: reduce)')`, subscribes to change | single listener |
| `useDocumentMeta(meta)` | sets `document.title`, meta description, canonical link, OG tags, JSON-LD script; restores on cleanup | SSR-tree-safe (runs in effect) |
| `useActiveSection(ids)` | IO-based scroll spy; returns active id for `aria-current` on nav | passive observer, `rootMargin` tuned to header offset |
| `useLockBodyScroll(locked)` | toggles `overflow: hidden` with count guard (menu + lightbox can coexist) | restore on unmount |

Deliberately **not** present: context providers, global state, reducers, localStorage, theme-store. The app's state = route + scroll + one boolean (menu). That is the "prefer simple architecture" mandate made concrete.

---

## 10. Data Loading Strategy

- **Build-time imports only.** `content/**` is compiled in; there is no network data path, so there is nothing to cache, paginate, or refetch. `react-query` is unnecessary by construction.
- **Route-level code splitting:** each page module is `React.lazy`-loaded; `Suspense` falls back to the matching editorial skeleton (§20 design system). The shared engine (`CaseStudyBlocks`, `ProjectCard`) loads once.
- **Prefetch:** next case-study chunk is `<link rel="prefetch">`-ed from the PrevNext row (`router.prefetchRoute` if used, else manual link) — makes sequential reading feel instant on GH Pages latency.
- **Failure surface:** the only runtime "loading" is bundle download — covered by skeletons + `font-display: swap` + instant paper background in `index.html` (no framework flash).
- **Why not Markdown/MDX/CMS:** the typed `blocks[]` model already gives structured authoring with compile-time verification; MDX would add a parser dependency and weaken the presence contract.

---

## 11. Image Strategy

Assets are **committed pre-optimized**, then handled by Vite:

1. **One-time pipeline (`scripts/optimize-images.mjs`, `sharp` devDep):** compress → generate 1×/2× widths per intended slot (certificates ~1600px max, photos ~1200px max, hero treated as `<img>` LCP and preloaded) → optionally emit `avif`+`webp` alongside. Output to `src/assets/images/`.
2. **Imports, not strings:** every `src` is a Vite import (`import hero from '@/assets/images/hero.jpg'`) → hashed filenames, cache-busting, no path typos.
3. **`<ResponsiveImage>` component** (design-system §20): `src` + `sizes` + `1x/2x srcSet`, `aspect-ratio` box (zero CLS), `width`/`height` attrs, `loading="lazy"` below the fold, `decoding="async"`, fade-in on load, mandatory `alt` (lint-enforced); wraps in `figure`/`figcaption` when captioned.
4. **LCP:** Home hero image `rel="preload"` + `fetchpriority="high"`; certificate gallery images lazy.
5. **Typography-as-image:** the case-study "typographic placeholder" is a pure CSS/HTML composition (no raster), so placeholder slots cost nothing and swap seamlessly to `<ResponsiveImage>` when screenshots arrive.

---

## 12. Animation Strategy

Single mechanism, two layers:

1. **CSS layer (default):** hovers/underlines/arrow-slides are `transition` on `transform`/`opacity` with `--ease-out-blueprint`; entrance keyframes are `.reveal { opacity: 0; translate: 0 12px }` → `[data-revealed] { opacity: 1; translate: none }` with `transition-delay: calc(var(--stagger) * 60ms)` (max 3 stagger steps). Tailwind `motion-safe:`/`motion-reduce:` variants gate each rule; the global reduced-motion override (§7) is the backstop.
2. **JS layer (only where unavoidable):** `useReveal` attaches `.reveal`; `useActiveSection`; lightbox open/close. **No scroll listeners for decoration, no parallax, no scroll-jacking** (design-system §18).
3. **Route transitions (optional enhancement):** React Router v7 View Transitions — a 150ms opacity cross-fade between routes, gated by reduced-motion. On by default in the router only if the owner opts in; zero cost to turn off.

**Performance contract:** only compositor properties animate; no `layout`/`paint` triggers; entrances fire once; nothing animates continuously except the skeleton pulse (which is static under reduced motion).

---

## 13. Testing Strategy

Three layers, all in CI.

### Unit — `vitest` (`*.test.ts` in `lib/`, `content/`)
- **Selectors:** `applyCategoryFilter`, `getPrevNext` (edge cases: first, last, single-project list), `getRelated` (≤3 → `[]`, shared-domain ordering), `byOrder`.
- **Pure utils:** `pageTitle`, `absoluteUrl`, `externalLinkProps`, `domainLabel`.
- **Content integrity guards** (the *honesty tests* — highest value): unique slugs; ≤1 `featured`; every `summary` non-empty; every `block` has `eyebrow`/`heading`; every `gallery.figure.src` exists in the asset glob; social URLs parse; certificate entries without `credentialUrl` are legal.

### Component — `vitest + @testing-library/react + user-event + vitest-axe`
- **Omission rules are tested as behaviors:**
  - `ProjectCard` renders meta rows **iff** the field exists (`year` present vs absent).
  - `CaseStudyBlocks` renders exactly the blocks passed; no blocks → empty (page shows hero + links only).
  - `CaseStudyPage` with an empty `blocks` still renders hero/summary/links (no crash, no ghost sections).
  - `results` datagrid cannot render without data (type-level, but double-checked in the renderer test).
- **A11y:** axe on Home, Work, one case study, Contact; nav overlay: open via button, Esc closes, focus trapped and restored; lightbox: keyboard open/close, focus in dialog; `prefers-reduced-motion` (stub `matchMedia`) → no `data-revealed` toggle dependence and transitions suppressed.
- **Router integration:** unknown `/work/:slug` → NotFound; `?cat=` filters; prev/next ordering.

### E2E (small, optional-but-recommended) — `playwright`
- Smoke: `/` → hero visible → navigate to Work → open Herb House → back to All work. Mobile viewport: overlay menu works. `AXE`/lighthouse pair not required for every run; a single CI job runs `playwright test` on the built `dist` served statically.

### CI pipeline (`package.json` scripts + GH Actions)
`typecheck (tsc --noEmit)` → `lint (eslint --max-warnings 0)` → `test (vitest run)` → `build` → `playwright smoke`. Assets pipeline (`optimize-images.mjs`) is manual, pre-commit (images are rare).

---

## 14. Maintenance Guide — the contract for tomorrow

**Adding a 4th project (~15 minutes, no component changes):**
1. `assets/images/…` commit optimized screenshots (or skip — placeholder used).
2. Create `src/content/projects/new-project.ts` exporting a `Project` (`satisfies`).
3. Add narrative `blocks` as data arrives; a project with only verbatim fields is a legal, valid entry.
4. `src/content/projects.ts` picks it up automatically; sitemap + routes + prev/next + related recompute.

**Adding a lab entry:** append to `content/lab.ts` (idle state auto-disappears when the first real entry exists).

**Changing any copy:** edit `content/*.ts` only. No JSX edits.

**Changing a token:** edit `app/index.css` `@theme`; utilities propagate.

**Degradation rules (enforced by tests):** zero projects → Work renders a designed empty state; one featured at most; ≤3 projects → no filter bar, no related section.

---

## 15. Owner-Gated Decisions (architecture-safe either way)

| Decision | Architecture impact | Default |
|---|---|---|
| Dark mode: media-only vs toggle | one `@custom-variant` line; UI components are token-agnostic | media-only |
| Prerendering for crawlers | optional vite plugin; no impact on data/component layers | off, revisit if needed |
| View-transition route fades | router enhancement, reduced-motion gated | on, easily disabled |
| Fonts: `@fontsource` (default) vs CDN | package-vs-link swap in `main.tsx` | self-hosted |

---

*Implementation architecture complete. No implementation performed.*