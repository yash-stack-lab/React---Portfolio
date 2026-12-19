# UI Implementation Summary

**Project:** `yash-kashti-portfolio`  
**Date:** 2026-12-19  
**Phase:** P0 + P1 implemented (approved), re-verified

## Scope Implemented

Implemented the approved **P0 + P1** items from `docs/ui-improvement-plan.md`:
- P0-1 404 typography/token fix
- P0-2 Single-H1 heading system fix
- P0-3 Page-title vs section-title hierarchy fix
- P1-1 Header/content/footer width alignment
- P1-2 Home hero composition refinement (no invented content)
- P1-3 Styling normalization (reduced inline/Tailwind drift on touched surfaces)
- P1-4 Eyebrow/meta-label pattern clarification
- P1-5 Route/IA mismatch cleanup (alias routes)

## Files Modified

- `src/ui/section-header/SectionHeader.tsx` - safe default heading semantics (`titleAs` defaults to `h2`; avoids accidental multiple H1s).
- `src/features/home.tsx` - recomposed hero (page-width layout, clearer hierarchy, real metadata), normalized structure, kept content honest.
- `src/features/about.tsx` - single page H1 with stronger scale, section headers as H2, improved layout rhythm, meta-label normalization.
- `src/features/contact.tsx` - single page H1, section H2, clearer contact layout, mailto form submit builds prefilled `mailto:` (more reliable than form POST to mailto), explicit note.
- `src/features/not-found.tsx` - rebuilt with valid tokens/components; fixed broken 16px heading.
- `src/layout/header.module.scss` - aligned header max width to `var(--ui-page-max)` token.
- `src/layout/header.tsx` - added accessible brand link label.
- `src/layout/footer.tsx` - aligned to shared `Container`, improved structure/finish (bottom bar), token-consistent styling.
- `src/layout/back-to-top.tsx` - replaced Tailwind utility styling with tokenized module styles.
- `src/layout/back-to-top.module.scss` - new tokenized styles for back-to-top control.
- `src/app/index.css` - added `.meta-label` alias (resolved eyebrow/meta-label naming ambiguity).
- `src/app/router.tsx` - redirected `/experience`, `/capabilities`, `/lab` to `/about` (replace).
- `src/lib/fieldTypography.ts` - fixed source lint error (unused arg).

## Design Inconsistencies Resolved

- 404 invalid token / broken typography (`--ui-t-body-l`) removed; 404 now uses valid display/body tokens.
- Multiple-H1 issue resolved on About/Contact; one H1 per page verified.
- Inner page title hierarchy strengthened (page titles now use display-scale treatment; section titles remain H2).
- Header/content/footer width contract aligned to page max token (`--ui-page-max`).
- Home hero no longer cramped into a narrow reading-only composition; uses structured page-width layout with real content.
- Reduced Tailwind utility drift in touched layout/feature components (`not-found`, `back-to-top` normalized).
- Added explicit `.meta-label` utility for meta/field labels (keeps `.eyebrow` compatible).
- Alias route dead-ends now redirect to canonical About page.

## Responsive / Accessibility Improvements

- Verified no horizontal overflow (DOM measurement) at 390px for `/`, `/about`, `/contact`, `/nope` after changes.
- Verified one H1 per page on desktop and mobile.
- Preserved skip link, focus-visible behavior, reduced-motion support.
- Added `aria-label` for home brand link.
- Back-to-top now uses tokenized focus ring and consistent z-index token.
- Contact form keeps labels/inputs and now provides explicit mailto-prefill behavior with user-facing note.

## Verification (post-implementation)

- `npm run typecheck`: **PASS**
- `npx eslint src --ext .ts,.tsx`: **PASS with 4 pre-existing warnings** (0 errors)
  - Warnings only: `react-refresh/only-export-components` in `src/lib/surface.tsx`, `src/ui/icon/socialGlyphs.tsx`, `src/ui/toast/Toast.tsx`
- `npm test`: **PASS** (4 files, 25 tests)
- `npm run build`: **PASS** (sitemap generated; 3 URLs)

## Visual / DOM Evidence (Playwright)

Screenshots captured after changes to:
- `C:\Users\Kasht\AppData\Local\Temp\opencode\portfolio-audit\after\`
  - `home-mobile.png`, `home-tablet.png`, `home-desktop.png`, `home-wide.png`
  - `about-mobile.png`, `about-desktop.png`
  - `contact-mobile.png`, `contact-desktop.png`
  - `404-mobile.png`, `404-desktop.png`

DOM sanity checks (1280px):
- `/` �� 1 H1 (`Yash Kashti`, 76px), 1 H2, no overflow, header max-width `1440px`
- `/about` �� 1 H1 (`A bit about me`, 51.2px), 4 H2s, no overflow
- `/contact` �� 1 H1 (`Get in touch`, 51.2px), 1 H2, no overflow
- `/nope` �� 1 H1 (`This page wandered off.`, 51.2px), no overflow
- `/experience`, `/lab` �� redirect to `/about`

Mobile (390px) DOM checks:
- `/` H1 44px, `/about` 32px, `/contact` 32px, `/nope` 32px; all 1 H1; no overflow

## Remaining Issues (not in approved P0+P1 scope)

- `npm run lint` (`eslint .`) is still noisy because it can pick up generated/minified artifacts; source lint is clean except 4 pre-existing warnings.
- Contact form is still a mailto-based flow (no backend/form service) by design; now clearer but not a true submission endpoint.
- `Card` hover zoom still applies to non-interactive media cards (P2-4).
- Footer/section composition can be polished further (P2).
- Some dead/unused code remains (`src/layout/page-shell.tsx`, unused nav index styles) (P3).
- No projects/case-study showcase section exists (content constraint; would require real content/IA decision).
- I could not visually inspect screenshots in this runtime (image input unsupported), but DOM measurements and captured artifacts confirm the key fixes.

## Follow-up (next steps, safe polish)

Additional safe P2/P3 items completed after approval to continue:

- `src/ui/card/Card.module.scss` - limited image hover/zoom to interactive cards only (`a/button` or `[data-interactive="true"]`), preventing hover motion on static certification cards.
- `src/layout/page-shell.tsx` - removed unused dead layout component.
- `src/layout/nav.module.scss` - removed unused `.index`/`.mobileIndex` styles.
- `src/app/index.css` - consolidated duplicate `h1-h4` base rules.
- `package.json` - scoped `lint` script to source/config files for reliable signal (`eslint src scripts ...`).

### Post-follow-up validation
- `npm run typecheck` — PASS
- `npm run lint` — PASS (0 errors, 4 pre-existing warnings)
- `npm test` — PASS (4 files, 25 tests)
- `npm run build` — PASS

## Visual QA pass (recommended items 1-2 implemented)

Implemented the approved visual-QA follow-up (systemic consistency + layout polish):

- `src/ui/section-header/SectionHeader.tsx` - stronger default section heading tier (`display-3` + sentence case) for consistent hierarchy; added `titleSentenceCase` prop.
- `src/app/index.css` - tuned `.meta-label` readability (letter-spacing/line-height).
- `src/features/home.tsx` - standardized social link styling (consistent with content links), stacked hero/grid earlier on tablet to avoid cramped 2-col layout.
- `src/features/about.tsx` - standardized detail grid break behavior (2x2 on tablet), simplified capability rows to avoid 50/50 label/tag split, safer timeline min width, tablet stacking adjustment.
- `src/features/contact.tsx` - standardized social link styling, tablet stacking adjustments, cleaner submit action layout (helper text under button).

### Post-QA validation
- `npm run typecheck` — PASS
- `npm run lint` — PASS (0 errors, 4 pre-existing warnings)
- `npm test` — PASS (4 files, 25 tests)
- `npm run build` — PASS
- Playwright DOM sanity check (preview): section H2s now 32px on desktop About/Contact (was 20px), home/tablet hero stacks (no cramped 2-col), no overflow.

## Background color adjustment
- `src/app/ui-kit-tokens.css` - switched default surfaces from white to existing warm cream/beige palette (`--ui-surface: #fafaf7`, `--ui-subtle: #f1f1ec`, `--ui-subtle-2: #e8e8e2`) to match the repo's existing tone.
- `src/ui/section/Section.module.scss` - white section now uses `--ui-surface` (cream) instead of pure white.
