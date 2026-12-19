# Design System Compliance

**Project:** `yash-kashti-portfolio`  
**Date:** 2026-12-19

## 1. Design System Source of Truth

**Use this as source of truth (app runtime):**
- Tokens: `src/app/ui-kit-tokens.css` (brand-skinned `--ui-*` tokens)
- Global base: `src/app/index.css` (font imports, Tailwind import, base element rules, dark-mode token overrides, utilities)
- UI primitives: `src/ui/*` (local adapted UI kit components used by the app)
- Layout primitives: `src/ui/section`, `src/ui/container`, `src/ui/section-header`, `src/layout/*`
- Styling helpers: `src/styles/_mixins.scss`, `src/styles/_vars.scss`

**Reference/upstream (do not import directly into app pages unless intentionally promoted):**
- `ui_kit/` package (stories, dist, full kit source). Useful as reference for missing components/patterns.

**Rule:** No new design system, no parallel component library, no competing token set. Extend `src/ui` / tokens when needed.

## 2. Token Inventory (from `ui-kit-tokens.css`)

- **Color/surface:** `--ui-primary`, `--ui-surface`, `--ui-surface-2`, `--ui-subtle`, `--ui-line`, `--ui-ink*`, `--ui-accent-*`, `--ui-link`, status colors.
- **Typography:** `--ui-font`, `--ui-font-display`, `--ui-font-mono`, display/headline/body/caption/label tokens, tracking/weight tokens.
- **Spacing:** `--ui-s-*` (4..128) and `--ui-sp-*` micro scale.
- **Radii:** `--ui-r-xs`..`--ui-r-full`.
- **Elevation:** `--ui-shadow-sm/md/lg`.
- **Motion:** `--ui-ease*`, `--ui-dur*`.
- **Layout:** `--ui-page-max` (1440px), `--ui-page-inset` (24px), `--ui-section-y`, breakpoints.

## 3. Existing Reusable Components (app uses)

### Layout / structure
- `Section` (`src/ui/section/*`) - surface bands + vertical rhythm.
- `Container` (`src/ui/container/*`) - page/reading/prose widths.
- `SectionHeader` (`src/ui/section-header/*`) - eyebrow/title/sub/actions pattern.
- `AppLayout`, `Header`, `Nav/MobileNav`, `Footer`, `BackToTop`, `PageShell` (unused).

### UI primitives
- `Button`, `IconButton`, `Card`, `Tag`, `Typography`, `Reveal`, `Drawer`, `Input`, `Textarea`, `Skeleton/PageSkeleton`.
- Also present but mostly unused in pages: `Badge`, `Breadcrumb`, `Modal`, `SearchInput`, `Select`, `Tabs`, `Toast`, `Icon`.

## 4. Compliance Status

### Mostly compliant
- Tokenized color/surface system exists and is used widely.
- Fonts are centralized and loaded in `index.css`.
- `Section`/`Container`/`SectionHeader`/`Button`/`Tag`/`Card` are used on main pages.
- Dark-mode token override exists (`prefers-color-scheme: dark`).
- Reduced-motion handling exists (global + `use-reveal`/`use-reduced-motion`).

### Non-compliant / drift

| Area | Issue | Evidence | Recommended action |
|---|---|---|---|
| Typography usage | Raw `<h1>/<p>` with inline styles bypass `Typography`/consistent heading roles | `features/home.tsx` manual H1; `features/about.tsx` many raw `<p>` | Use `Typography` or a small page-title pattern built on tokens/components |
| Heading semantics | `SectionHeader` defaults to `h1` for `size="page"`, causing multiple H1s | About has 5 H1s, Contact has 2 | Default section headers to `h2`; reserve `h1` for page title |
| Width system | Header uses hardcoded `75rem`; container uses `--ui-page-max`/reading widths; footer uses page max | DOM: header inner 1200px, footer max 1440px | Tokenize header width to same layout contract; align header/footer/content |
| Styling method | Mixed inline styles, SCSS modules, Tailwind utilities | `not-found.tsx` and `back-to-top.tsx` use Tailwind utilities; pages use many inline style objects | Prefer SCSS modules + existing UI primitives; limit ad-hoc inline styles |
| Eyebrow pattern | Two "eyebrow" systems (`.eyebrow` class in CSS and Typography eyebrow role) | global `.eyebrow` vs `Typography.module.scss .eyebrow` | One semantic pattern; rename/split meta-label utility if needed |
| Token misuse | Non-existent token `--ui-t-body-l` | `not-found.tsx` | Replace with valid token (`--ui-t-body-1/2/3`) |
| Component behavior | `Card` hover scales images for all cards, including static cards | `Card.module.scss` + certification cards | Make hover behavior opt-in/interactive-only |
| Dead code / unused primitives | `PageShell` unused; nav index styles unused | source inspection | Remove or integrate intentionally |
| Lint signal | Lint script catches generated artifacts; source lint has 1 error/4 warnings | `npm run lint` noisy; `eslint src` shows `fieldTypography.ts` unused arg | Fix lint scope and source error |

## 5. Component Duplication / Overlap

- **UI kit overlap:** both `ui_kit/` (reference package) and `src/ui/` (app-used kit) exist. This is acceptable only if clearly separated; currently mildly confusing.
- **Eyebrow overlap:** global `.eyebrow` utility duplicates Typography eyebrow concept.
- **Container overlap:** `Container` component exists, but header/footer use bespoke layout CSS/inline styles.
- **Button/link patterns:** mostly use `Button asChild`; 404 uses Button correctly but surrounding layout is inconsistent.

## 6. Hardcoded Styles That Should Be Tokenized / Standardized

- `header.module.scss`: `max-width: 75rem; min-height: 64px;` (should map to token/layout decision).
- `features/home.tsx`: manual spacing/layout values (`paddingTop`, `maxWidth: "42ch"`, grid styles) in inline objects.
- `features/about.tsx` / `features/contact.tsx`: repeated inline layout/style objects for labels, detail blocks, timeline rows.
- `layout/footer.tsx`: all layout/colors/typography inline.
- `layout/back-to-top.tsx`: Tailwind utility spacing/colors/z-index/shadow classes.
- `ui/reveal.tsx`: animation values hardcoded inline.

## 7. Compliance Rules for Implementation (next phase)

1. Use `--ui-*` tokens for color, type, spacing, radius, shadow, motion.
2. Use `src/ui` primitives before creating new components.
3. If a new pattern is needed (e.g. page hero shell, meta label, footer bottom bar), add it as a reusable component/module in `src/ui` or `src/layout` with tokenized styles.
4. Keep one H1 per page; section titles must be lower-level headings.
5. Keep header/content/footer aligned to one layout contract.
6. Avoid Tailwind utility styling in feature/layout components except where already structurally required; prefer existing system patterns.
7. No new dependencies or UI frameworks.
