# UI/UX Audit Report

**Project:** `yash-kashti-portfolio` (D:\Portfolio)  
**Date:** 2026-12-19  
**Scope:** Full repository discovery + visual/structural UI audit (code + rendered DOM measurements + Playwright screenshots captured)  
**Status:** Audit complete. **No major redesign changes implemented** (pending approval).

## 1. Audit Method

- Repository/design-system discovery: `package.json`, routes, layout, feature pages, `src/ui/*`, `src/app/ui-kit-tokens.css`, `src/styles/*`, content files.
- Static validation: `npm run typecheck` (pass), `npx eslint src --ext .ts,.tsx` (1 error, 4 warnings), `npm run lint` (fails noisily because it lints non-source build artifacts).
- Runtime verification: Vite dev server + Playwright screenshots/DOM measurements at mobile (390x844), tablet (768x1024), desktop (1280x800), wide (1440x900) for `/`, `/about`, `/contact`, `/nope`.

## 2. Design System / Source of Truth (discovered)

| Layer | Source | Notes |
|---|---|---|
| Design tokens | `src/app/ui-kit-tokens.css` (`:where(:root), :where(.ui-scope)`) | Primary token source (`--ui-*`). Skinned to portfolio brand. |
| Global base/styles | `src/app/index.css` | Imports fonts, Tailwind v4, tokens; defines base/reset, dark-mode overrides, `.eyebrow`, `.dot-grid`, utilities. |
| Sass helpers | `src/styles/_mixins.scss`, `src/styles/_vars.scss` | Breakpoints/mixins used by UI kit modules. |
| Local UI kit (used by app) | `src/ui/*` (barrel `src/ui/index.ts`) | Actual components imported by app (`@/ui/*`). Contains adapted UI-kit components (Button/Card/Section/Container/Typography/Drawer/etc.). |
| UI kit reference/source package | `ui_kit/` (root) | Full kit package/storybook/dist; appears to be the upstream/reference kit. App uses local `src/ui` + token skin, not direct package imports. |
| Content/data | `src/content/*` | Profile/site/skills/experience/certifications/lab data. |

**Conclusion:** The effective design-system source of truth is the token layer (`ui-kit-tokens.css`) + local `src/ui` components. `ui_kit/` is reference/upstream material, not the app runtime import surface.

## 3. Page / Route Inventory

| Route | Component | Nav-visible | Audit note |
|---|---|---|---|
| `/` | `features/home.tsx` | No (brand link) | Minimal hero + "Currently" card-like facts. No project showcase. |
| `/about` | `features/about.tsx` | Yes | Contains About, details, capabilities, journey, certifications. |
| `/contact` | `features/contact.tsx` | Yes | Contact links + mailto form. |
| `/experience` | renders `features/about.tsx` | No | Alias route; duplicates About, confusing IA/SEO. |
| `/capabilities` | renders `features/about.tsx` | No | Alias route; duplicates About. |
| `/lab` | renders `features/about.tsx` | No | Alias route; duplicates About; `content/lab.ts` exists but empty/unused. |
| `*` | `features/not-found.tsx` | No | Broken typography tokens/classes (renders tiny heading). |

## 4. Findings (prioritized)

Severity scale: **Critical** (broken/major UX/accessibility/brand damage), **High** (clear professional-quality issue), **Medium** (noticeable inconsistency/polish), **Low** (minor cleanup).

### Critical

1. **Broken 404 typography / non-existent token usage**
   - **Page/component:** `src/features/not-found.tsx`
   - **Evidence:** Rendered DOM (1280px) shows H1 computed `font-size: 16px`, line-height `16.32px`; paragraph uses `text-[var(--ui-t-body-l)]` (token does not exist). Classes mix Tailwind utilities with token names.
   - **Root cause:** Uses undefined token `--ui-t-body-l` and a styling approach inconsistent with the rest of the app; visual hierarchy collapses.
   - **Recommendation:** Rebuild 404 using existing `Section/Container/SectionHeader` or token-consistent typography (`display-*`/`body-1`), remove invalid token, keep simple premium empty-state composition.
   - **Files:** `src/features/not-found.tsx`.

2. **Multiple H1s / broken heading hierarchy on About & Contact**
   - **Page/component:** `src/features/about.tsx`, `src/features/contact.tsx`, `src/ui/section-header/SectionHeader.tsx`
   - **Evidence:** `/about` DOM contains 5 `h1` elements (all 20px). `/contact` contains 2 `h1`s (20px). `SectionHeader` defaults `titleAs` to `h1` when `size="page"`.
   - **Root cause:** SectionHeader default heading level is coupled to visual size; pages use SectionHeader for every section.
   - **Recommendation:** Make page title the only H1 per page. Use `h1` for top page title only; use `h2` (or `titleAs="h2"`) for subsequent sections. Decouple semantic level from visual size via `titleType`/`titleAs` consciously.
   - **Files:** `src/ui/section-header/SectionHeader.tsx` (default policy), `src/features/about.tsx`, `src/features/contact.tsx`.

3. **Page title visual hierarchy is too weak (20px H1 on inner pages)**
   - **Page/component:** About/Contact (and alias routes)
   - **Evidence:** H1 computed size 20px on desktop/mobile for About/Contact; Home hero H1 is 76px desktop / 44px mobile.
   - **Root cause:** `SectionHeader` page default uses `type="h2"` role (`1.25rem`) while also setting `h1` tag.
   - **Recommendation:** Define explicit page-title pattern (e.g. display/h1 role for primary page title, h2/h3 for section titles) and apply consistently.
   - **Files:** `src/features/about.tsx`, `src/features/contact.tsx`, possibly `src/ui/section-header/*`.

### High

4. **Header/content/footer width misalignment (three different max-width systems)**
   - **Page/component:** `src/layout/header.module.scss`, `src/ui/container/Container.module.scss`, `src/layout/footer.tsx`
   - **Evidence:** DOM at 1280px: header inner = 1200px (`max-width:75rem`, left 40/right 1240), main reading container = 760px (left 260/right 1020), footer inner = `var(--ui-page-max)` (1440px max). Brand/nav align to 1200px while content aligns to 760px and footer to 1440px.
   - **Root cause:** Hardcoded header width (`75rem`) diverges from tokenized container/page max; footer uses page max while content uses reading width.
   - **Recommendation:** Pick one coherent layout rule: align header/footer to the same container/grid as page content (or intentionally use one shared `page` container with consistent insets). Use tokens, not hardcoded `75rem`.
   - **Files:** `src/layout/header.module.scss`, `src/layout/footer.tsx`, optionally `src/layout/app-layout.tsx`.

5. **Hero composition is underpowered and overly narrow for desktop**
   - **Page/component:** `src/features/home.tsx`
   - **Evidence:** Hero uses `Container width="reading"` (760px) on large screens; content occupies small central column with large unused space; only two sections total.
   - **Root cause:** Minimal content + narrow reading container used for hero layout.
   - **Recommendation:** Keep reading measure for text but improve hero composition (wider layout grid, stronger visual anchor, clearer hierarchy, optional supporting metadata/visual element) without inventing fake projects/content.
   - **Files:** `src/features/home.tsx`, possibly new small presentational component using existing tokens.

6. **Inconsistent styling strategy (design-system drift)**
   - **Page/component:** Home/About/Contact/Footer/NotFound
   - **Evidence:** Mix of UI kit components, raw inline styles, Tailwind utility classes (`not-found.tsx`, `back-to-top.tsx`), and ad-hoc CSS values. Many text blocks bypass `Typography` and repeat style objects.
   - **Root cause:** Pages were assembled quickly with local inline styles instead of reusable kit patterns.
   - **Recommendation:** Normalize on existing UI kit primitives (`Section`, `Container`, `SectionHeader`, `Typography`, `Button`, `Card`, `Tag`) and tokenized SCSS modules for layout patterns. Keep Tailwind only where already established and necessary.
   - **Files:** `src/features/*.tsx`, `src/layout/footer.tsx`, `src/layout/back-to-top.tsx`.

7. **Global eyebrow pattern is duplicated/conflicting**
   - **Page/component:** `src/app/index.css` (`.eyebrow`), `src/ui/typography/Typography.module.scss` (`.eyebrow`), page usages.
   - **Evidence:** Global `.eyebrow` class sets font/size/uppercase only; Typography eyebrow role includes dot/weight/color behavior and supports `plain/size/tone`. Pages use global class for labels like "Focus", "Name", etc.
   - **Root cause:** Two implementations with same name but different semantics.
   - **Recommendation:** Define one rule: use `Typography type="eyebrow"` for semantic eyebrows; use a separate "meta label" style/tokenized class for form/field labels if needed. Avoid same class name meaning two things.
   - **Files:** `src/app/index.css`, affected feature pages, possibly `Typography` usage.

8. **Navigation/IA mismatch and dead-end routes**
   - **Page/component:** `src/app/router.tsx`, `src/layout/nav-items.ts`, `src/content/lab.ts`
   - **Evidence:** Nav exposes only About/Contact; router also maps `/experience`, `/capabilities`, `/lab` to About page. Lab content exists but empty and no dedicated page.
   - **Root cause:** Route skeleton left from earlier plan; IA not finalized.
   - **Recommendation:** Either remove/redirect alias routes or give them purposeful sections/pages with real content. At minimum ensure navigation, routes, and content model agree.
   - **Files:** `src/app/router.tsx`, `src/layout/nav-items.ts`, `src/features/*`.

### Medium

9. **Contact form UX is unreliable (`mailto:` POST) and label semantics are informal**
   - **Page/component:** `src/features/contact.tsx`
   - **Evidence:** Form uses `action="mailto:..." method="POST" encType="text/plain"`; labels are visual-only uppercase captions (not using Field pattern / explicit `htmlFor` pairing beyond wrapping).
   - **Root cause:** Static-site fallback implemented as fake submit form.
   - **Recommendation:** Prefer a clear primary mailto CTA/button or a real form endpoint; if keeping form, make semantics explicit and set expectations. Use existing input/label patterns consistently.
   - **Files:** `src/features/contact.tsx`, potentially `src/ui/field/*` if introduced.

10. **Footer lacks finishing/structure expected for a premium portfolio**
    - **Page/component:** `src/layout/footer.tsx`
    - **Evidence:** Only "Pages / Connect / Direct" columns; no copyright/availability/location/context line; inline styles only; not using Container component.
    - **Root cause:** Minimal implementation.
    - **Recommendation:** Add a restrained footer bottom bar (name/year/location or short note), align to layout grid, keep tokenized styles.
    - **Files:** `src/layout/footer.tsx`.

11. **Card hover effect applied to non-interactive certification cards**
    - **Page/component:** `src/ui/card/Card.module.scss`, `src/features/about.tsx`
    - **Evidence:** `.root:hover img { transform: scale(1.02) }` applies to any image inside Card; certification cards are static (not links).
    - **Root cause:** Card primitive assumes media-card interaction pattern globally.
    - **Recommendation:** Gate hover zoom behind an interactive/link variant or a specific media-card class/prop; keep static cards calm.
    - **Files:** `src/ui/card/Card.module.scss`, `src/ui/card/Card.tsx`, `src/features/about.tsx`.

12. **Section rhythm and repeated "reading-width" sections create a flat, document-like feel**
    - **Page/component:** Home/About/Contact sections.
    - **Evidence:** Most sections use `Container width="reading"` and similar stacked headers/text blocks; little visual differentiation between content types.
    - **Root cause:** Safe but generic composition.
    - **Recommendation:** Introduce deliberate layout variation per section type (hero grid, facts strip, skills matrix, timeline layout, certification gallery) while reusing same tokens/components.
    - **Files:** `src/features/home.tsx`, `src/features/about.tsx`, `src/features/contact.tsx`.

13. **Unused/dead UI/layout code paths**
    - **Page/component:** `src/layout/page-shell.tsx`, nav index styles, unused icon/components exports.
    - **Evidence:** `PageShell` is never imported; `nav.module.scss` defines `.index/.mobileIndex` but `nav.tsx` renders no indices.
    - **Root cause:** Leftover scaffolding.
    - **Recommendation:** Remove or wire up intentionally. Avoid dead API surface.
    - **Files:** `src/layout/page-shell.tsx`, `src/layout/nav.tsx`, `src/layout/nav.module.scss`.

### Low

14. **Minor CSS/token hygiene issues**
    - **Page/component:** `src/app/index.css`
    - **Evidence:** Duplicate `h1,h2,h3,h4 { text-wrap: balance; }` rule; global base sets heading font family while components also set it.
    - **Root cause:** small duplication.
    - **Recommendation:** consolidate base typography rules.
    - **Files:** `src/app/index.css`.

15. **Back-to-top uses Tailwind utility classes instead of tokenized component styling**
    - **Page/component:** `src/layout/back-to-top.tsx`
    - **Evidence:** Uses fixed Tailwind classes and hardcoded z/spacing/shadow classes, mixed with token vars.
    - **Root cause:** one-off implementation.
    - **Recommendation:** move to module/tokenized styles aligned with existing button/icon-button patterns.
    - **Files:** `src/layout/back-to-top.tsx`.

16. **Reveal animation is hardcoded inline**
    - **Page/component:** `src/ui/reveal.tsx`
    - **Evidence:** Hardcoded `translateY(12px)`, `0.6s`, inline transition styles.
    - **Root cause:** small utility shortcut.
    - **Recommendation:** keep behavior but move to CSS/module variables for consistency and easier tuning.
    - **Files:** `src/ui/reveal.tsx`.

17. **Lint/tooling hygiene blocks clean verification signal**
    - **Page/component:** lint config/scripts
    - **Evidence:** `npm run lint` (`eslint .`) produces huge non-source error output (dist/minified); `eslint src --ext .ts,.tsx` gives 1 real error (`src/lib/fieldTypography.ts` unused `_typography`) and 4 fast-refresh warnings.
    - **Root cause:** lint scope/ignore behavior not robust for this workspace layout.
    - **Recommendation:** make lint script target source (`src`, `scripts`, config files) or ensure ignore patterns cover generated output reliably; fix the unused arg.
    - **Files:** `package.json`, `eslint.config.js`, `src/lib/fieldTypography.ts`.

## 5. Accessibility / Interaction Notes

- **Positive:** skip link present; focus-visible styles defined globally and in UI kit; `prefers-reduced-motion` fallback exists in global CSS and reveal hook; mobile nav uses Drawer with close handling/ESC semantics via Radix; images have alt text.
- **Issues:** multiple H1s; 404 hierarchy broken; contact form labels/submit semantics are weak; back-to-top z-index (`z-40`) competes conceptually with header z token (same value); hover motion on static images; some touch targets/spacing can be refined.
- **Needs manual verification after changes:** keyboard tab order through mobile drawer, focus return on close (partially implemented), contrast in dark mode for all text/background pairs, screen-reader heading outline.

## 6. Responsive Notes

- No horizontal overflow detected at tested mobile sizes (390-wide) on `/`, `/about`, `/contact`, `/nope`.
- Layout remains readable but feels sparse on desktop due to narrow reading containers and minimal content density.
- Breakpoints exist (`--breakpoint-sm/md/nav/lg` and SCSS mixin map), but components use a mix of CSS grid auto-fit and hardcoded values; header width is not token-aligned.

## 7. Visual Direction Assessment

**Current state:** clean, minimal, and honest, but under-designed and slightly inconsistent. It reads more like a tidy scaffold than a premium, art-directed portfolio.

**Main gaps to premium quality:**
- Stronger hero composition and identity.
- Consistent page-title system.
- Better section differentiation (projects/case-study presentation is absent).
- Tighter alignment system across header/content/footer.
- More deliberate use of existing UI kit primitives.

## 8. Evidence (runtime)

- `npm run typecheck` �� passed.
- `npx eslint src --ext .ts,.tsx` �� 1 error, 4 warnings.
- `npm run lint` �� fails due to linting minified/non-source output (23k+ errors reported from minified bundles).
- Playwright screenshots captured to local temp: `C:\Users\Kasht\AppData\Local\Temp\opencode\portfolio-audit\` (`home-mobile.png`, `home-desktop.png`, `home-tablet-full.png`, `home-wide-full.png`, `about-mobile-full.png`, `about-desktop-full.png`, `contact-mobile-full.png`, `contact-desktop-full.png`, `404-mobile.png`).
- DOM measurements captured via Playwright (see key findings above).
