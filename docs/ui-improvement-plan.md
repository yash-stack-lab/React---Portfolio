# UI Improvement Plan

**Project:** `yash-kashti-portfolio`  
**Date:** 2026-12-19  
**Based on:** `docs/ui-audit-report.md`, `docs/design-system-compliance.md`

## Planning Principles

- Audit-first: no redesign started before this plan.
- Preserve existing identity (clean, typographic, light/dark tokenized portfolio).
- Reuse/extend `src/ui` and `--ui-*` tokens; no new UI framework.
- Prioritize high-impact visual consistency and hierarchy fixes before cosmetic enhancements.
- Keep content honest; do not invent projects, metrics, testimonials, or fake case studies.

## Prioritized Backlog

### P0 — Critical (fix first)

| ID | Priority | Change | Why | Files/components | Risk |
|---|---|---|---|---|---|
| P0-1 | Critical | Fix 404 page hierarchy and invalid token usage | 404 currently renders with broken typography (16px h1) and invalid `--ui-t-body-l` | `src/features/not-found.tsx` | Low |
| P0-2 | Critical | Establish single-H1 heading system | About/Contact currently expose multiple H1s; harms semantics/SEO/a11y | `src/ui/section-header/SectionHeader.tsx`, `src/features/about.tsx`, `src/features/contact.tsx` | Low/Med |
| P0-3 | Critical | Define page-title vs section-title visual scale | Inner page titles are visually too small (20px) and inconsistent with home hero | `src/features/about.tsx`, `src/features/contact.tsx`, possibly `SectionHeader` usage pattern | Med |

### P1 — High (core polish / consistency)

| ID | Priority | Change | Why | Files/components | Risk |
|---|---|---|---|---|---|
| P1-1 | High | Unify layout width contract across header/content/footer | Header is 1200px hardcoded, footer is 1440px, content is 760px reading; visible misalignment | `src/layout/header.module.scss`, `src/layout/footer.tsx`, `src/ui/container/*` (only if needed) | Med |
| P1-2 | High | Redesign Home hero composition using existing tokens/components | Hero feels narrow/under-composed on desktop; lacks premium focal structure | `src/features/home.tsx`, optionally new `src/layout`/`src/ui` hero subcomponent | Med |
| P1-3 | High | Normalize styling approach (reduce ad-hoc inline/Tailwind drift) | Mixed patterns create inconsistency and maintenance drift | `src/features/home.tsx`, `about.tsx`, `contact.tsx`, `not-found.tsx`, `layout/footer.tsx`, `layout/back-to-top.tsx` | Med |
| P1-4 | High | Resolve eyebrow/label system conflict | Global `.eyebrow` class and Typography eyebrow role overlap semantically | `src/app/index.css`, feature pages, `src/ui/typography/*` (only if needed) | Low/Med |
| P1-5 | High | Clean route/IA mismatch | `/experience`, `/capabilities`, `/lab` alias to About with no nav support; confusing | `src/app/router.tsx`, `src/layout/nav-items.ts`, optional redirects/section anchors | Med |

### P2 — Medium (premium feel / UX refinement)

| ID | Priority | Change | Why | Files/components | Risk |
|---|---|---|---|---|---|
| P2-1 | Medium | Improve section composition by content type | About/Contact read as uniform stacked blocks; needs editorial rhythm | `src/features/about.tsx`, `src/features/contact.tsx`, `src/features/home.tsx` | Med |
| P2-2 | Medium | Refine Contact section UX | `mailto:` form submit is unreliable; CTA/expectations unclear | `src/features/contact.tsx` | Low/Med |
| P2-3 | Medium | Footer refinement | Missing bottom bar/finish; inline styles; alignment should match system | `src/layout/footer.tsx` | Low |
| P2-4 | Medium | Make Card media hover opt-in for interactive cards only | Static certification cards zoom on hover unexpectedly | `src/ui/card/Card.tsx`, `src/ui/card/Card.module.scss`, `src/features/about.tsx` | Low |
| P2-5 | Medium | Improve "Currently / At a glance" blocks with consistent primitives | Repeated inline info blocks; can become reusable pattern | `src/features/home.tsx`, `src/features/about.tsx`, possibly small local component | Low |
| P2-6 | Medium | Accessibility pass (labels/focus/semantics) | Form labels are visual-only patterns; ensure heading/landmark clarity | `src/features/contact.tsx`, `layout/*` | Low |

### P3 — Low (cleanup / maintainability)

| ID | Priority | Change | Why | Files/components | Risk |
|---|---|---|---|---|---|
| P3-1 | Low | Remove dead code / unused styles | `PageShell` unused, nav index styles unused | `src/layout/page-shell.tsx`, `src/layout/nav.module.scss` | Low |
| P3-2 | Low | Tokenize/reduce inline animation/layout constants | Hardcoded reveal motion/layout values | `src/ui/reveal.tsx`, selected features | Low |
| P3-3 | Low | Fix lint hygiene and source lint error | Noisy lint signal hides real issues | `package.json`, `eslint.config.js`, `src/lib/fieldTypography.ts` | Low |
| P3-4 | Low | Consolidate base CSS small duplications | Duplicate h1-h4 rule in `index.css` | `src/app/index.css` | Low |

## Suggested Implementation Sequence (after approval)

1. **Foundation fixes (safe):** P0-1, P0-2, P0-3, P1-1, P3-3 (or at least source lint error)  
2. **Design-system normalization:** P1-3, P1-4, P2-4, P2-5  
3. **Section-level visual improvements:** P1-2, P2-1, P2-3, P2-2  
4. **Cleanup & QA:** P1-5 (decision-dependent), P3-1/P3-2/P3-4, responsive + a11y verification

## File/Area Map

- **Layout shell:** `src/layout/app-layout.tsx`, `header.tsx`, `header.module.scss`, `nav.tsx`, `nav.module.scss`, `footer.tsx`, `seo.tsx`, `page-shell.tsx`
- **Pages:** `src/features/home.tsx`, `about.tsx`, `contact.tsx`, `not-found.tsx`
- **UI kit/primitives:** `src/ui/section-header/*`, `src/ui/typography/*`, `src/ui/card/*`, `src/ui/reveal.tsx`, `src/ui/button/*`, `src/ui/input/*`, `src/ui/textarea/*`
- **Tokens/base:** `src/app/ui-kit-tokens.css`, `src/app/index.css`, `src/styles/_mixins.scss`, `src/styles/_vars.scss`
- **Content/routing:** `src/app/router.tsx`, `src/layout/nav-items.ts`, `src/content/*`

## Acceptance Criteria (for implementation phase)

- One H1 per page; clear heading hierarchy.
- 404 renders with correct typography and token usage.
- Header/content/footer share a coherent alignment system.
- No invalid CSS token references.
- Visual styling uses existing UI kit/tokens consistently (no stray Tailwind utility drift in core pages).
- Mobile/tablet/desktop/wide layouts have no overflow and maintain balanced spacing.
- Keyboard/focus states remain visible; reduced-motion respected.
- `typecheck` passes; source lint clean (or documented residuals); build passes.

## Approval Gate

**No major redesign changes have been made.**  
Next step (on approval): implement P0/P1 items first, then re-verify with Playwright screenshots and DOM checks across breakpoints before P2 polish.
