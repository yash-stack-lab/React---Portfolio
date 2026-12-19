# Cleanup / Minimalization Plan

Goal: make the portfolio minimal, remove duplicated content/headers, and use the UI kit consistently.

## Decisions (default)
- [x] Keep core routes: `/`, `/about`, `/contact`
- [x] Remove standalone routes/pages: `/lab`, `/experience`, `/capabilities` (content folded into existing pages; retired routes redirect to `/about`)
- [x] Remove global breadcrumb bar (it duplicates page titles/navigation context)
- [x] Keep one compact page header pattern per page (no oversized hero-header blocks)

## Work Items

### 1) Information architecture / routing
- [x] Update `src/layout/nav-items.ts` to only primary pages
- [x] Update router to remove/redirect retired routes (`/lab`, `/experience`, `/capabilities`)
- [x] Update footer sitemap links to match real routes
- [x] Remove/retire unused feature pages and content-only sections

### 2) Layout chrome (fix header/breadcrumb duplication)
- [x] Remove `Breadcrumb` from `src/layout/app-layout.tsx` (or replace with a single compact pattern)
- [x] Delete/retire `src/layout/breadcrumb.tsx` and `src/lib/breadcrumbs.*` if unused
- [x] Normalize page top spacing so first section is compact (no 1/3-screen empty header)

### 3) Deduplicate page content
- [x] Home: keep a focused intro + 1-2 primary CTAs/links; remove repeated long sections already covered elsewhere
- [x] About: fold Journey/Experience + Capabilities (+ Certifications) into clear sections with UI kit `Section/Container/SectionHeader/Card/Tag`
- [x] Contact: keep one primary contact block + form; avoid repeating footer/social details unnecessarily
- [x] Ensure each fact (email/social/location/role) has one primary location

### 4) UI kit / code cleanup
- [x] Use UI kit primitives consistently (`Section`, `Container`, `SectionHeader`, `Typography`, `Button`, `Card`, `Tag`)
- [ ] Remove dead imports/components/exports (unused copied UI kit components, unused layout helpers) — partially done; some copied kit components remain available but unused
- [x] Simplify styles (keep only necessary global styles/tokens; avoid duplicate utility patterns)

### 5) Verification
- [x] Update tests for new routes/structure
- [ ] Run `npm run lint -- src` (not run in this pass)
- [x] Run `npm test`
- [x] Run `npm run build`
- [ ] Manual smoke check: `/`, `/about`, `/contact`, mobile nav, contact form

## Progress log
- [x] Plan created
- [x] Implementation started
- [x] IA/routing collapsed to 3 primary pages
- [x] Breadcrumb/global duplicate header removed
- [x] Home/About/Contact simplified and deduped
- [x] Typecheck/tests/build passing
