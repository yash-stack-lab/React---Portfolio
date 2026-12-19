# Rebuild Plan: Portfolio from Scratch Using UI Kit Only

**Goal:** Rebuild the portfolio using **only** components from the gitignored `ui_kit/` and your existing data (`src/content/`). Remove every trace of the previous design system (old `src/ui/*`, `src/layout/*`, `src/app/tokens.css`, old CSS vars) so nothing from the old theme breaks UI kit components.

**Why:** UI kit components expect their own SCSS modules, `--ui-*` CSS variables, and internal utilities (`cn`, `surface`, `i18n`, etc.). Mapping them onto the old Tailwind/theme caused breakage. A clean rebuild avoids that entirely.

---

## Phase 0: Inventory (read-only)

| Keep (your data) | Remove (old design system) | Add (UI kit foundation) |
|---|---|---|
| `src/content/*` (profile, skills, experience, lab, certifications, site, socials) | `src/ui/*` (old button, tag, card, skeleton, section-heading, reveal, icons, container) | SCSS/Vite support |
| `src/lib/cn.ts` (utility, can stay) | `src/layout/*` (page-shell, nav, footer, header, breadcrumb, seo if old-theme-coupled) | UI kit components copied to `src/ui/` |
| `src/lib/links.ts` (`externalLinkProps`) | `src/app/tokens.css` (old color tokens) | Radix deps: dialog, select, tabs, toast |
| `src/lib/meta.ts` (`absoluteUrl`) | `src/app/index.css` (old Tailwind import + old theme CSS) | UI kit internal utils: `cn`, `surface`, `i18n`, typography helpers |
| `src/hooks/*` (if framework-agnostic) | Old `cn` usage with old Tailwind classes | `--ui-*` CSS variables in global stylesheet |
| `src/app/router.tsx` (route structure only) | Any component importing old Tailwind utility classes | SCSS module pipeline |

---

## Phase 1: Clean Slate

### 1.1 Delete old design system files
- `src/ui/button.tsx`
- `src/ui/tag.tsx`
- `src/ui/card.tsx`
- `src/ui/skeleton.tsx`
- `src/ui/section-heading.tsx`
- `src/ui/reveal.tsx`
- `src/ui/icons.tsx`
- `src/ui/container.tsx`
- `src/layout/page-shell.tsx`
- `src/layout/nav.tsx`
- `src/layout/footer.tsx`
- `src/layout/header.tsx` (if exists)
- `src/layout/breadcrumb.tsx` (if exists)
- `src/app/tokens.css`
- `src/app/index.css` (old theme portion; keep only what's needed for fonts)

### 1.2 Keep untouched
- `src/content/*` (all data)
- `src/lib/cn.ts`
- `src/lib/links.ts`
- `src/lib/meta.ts`
- `src/app/router.tsx` (update imports only, keep route structure)
- `package.json` dependencies you still need (`react`, `react-router`, `lucide-react`, `clsx`, `tailwind-merge`, `@radix-ui/react-slot`)

---

## Phase 2: UI Kit Foundation

### 2.1 Add SCSS support to Vite
Install `sass` and configure Vite to process `.module.scss` files (UI kit components import them).

### 2.2 Install missing Radix dependencies
```bash
npm install @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-tabs @radix-ui/react-toast
```

### 2.3 Copy UI kit components to `src/ui/`
Copy these directories from `ui_kit/src/` into `src/ui/`:
- `primitives/Button` → `src/ui/button/`
- `primitives/Tag` → `src/ui/tag/`
- `primitives/Icon` → `src/ui/icon/`
- `primitives/IconButton` → `src/ui/icon-button/`
- `primitives/Typography` → `src/ui/typography/`
- `layout/Card` → `src/ui/card/`
- `layout/Section` → `src/ui/section/`
- `layout/SectionHeader` → `src/ui/section-header/`
- `layout/Container` → `src/ui/container/`
- `feedback/Skeleton` → `src/ui/skeleton/`
- `overlay/Modal` → `src/ui/modal/`
- `overlay/Drawer` → `src/ui/drawer/`
- `feedback/Toast` → `src/ui/toast/`
- `forms/Input` → `src/ui/input/`
- `forms/Textarea` → `src/ui/textarea/`
- `forms/Select` → `src/ui/select/`
- `forms/SearchInput` → `src/ui/search-input/`
- `navigation/Tabs` → `src/ui/tabs/`
- `navigation/Breadcrumb` → `src/ui/breadcrumb/`
- `data-display/Stat` → `src/ui/stat/`

### 2.4 Create portfolio versions of UI kit internal utilities
UI kit components import from paths that don't exist in the portfolio:
- `../../utils/cn` → create `src/lib/cn.ts` (already exists, re-export or alias)
- `../../lib/surface` → create `src/lib/surface.ts` (SurfaceProvider, useSurface, useOnDark)
- `../../i18n` → create `src/lib/i18n.ts` (useStrings, basic string map)
- `../../styles/tokens.scss` → create `src/app/ui-kit-tokens.css` with `--ui-*` variables skinned to portfolio brand

### 2.5 Fix relative imports in copied components
Update all imports in copied UI kit files to point to `@/` (src) aliases instead of `../../` relative paths.

Example: `../../utils/cn` → `@/lib/cn`, `../../lib/surface` → `@/lib/surface`, `../../i18n` → `@/lib/i18n`

### 2.6 Create barrel exports
Create `src/ui/index.ts` that re-exports all components for clean imports:
```ts
export { Button } from "./button";
export { Card } from "./card";
// etc.
```

---

## Phase 3: Rebuild Layout Components (UI kit only)

### 3.1 PageShell
Built from `Container` + `Section` (UI kit). Wraps children in a centered container.

### 3.2 Nav (desktop)
Built from UI kit `Button`/`IconButton` + `NavLink` from react-router. No old Tailwind classes.

### 3.3 MobileNav / Drawer
Built from UI kit `Drawer` component (slide from right). Replaces old hand-rolled mobile menu.

### 3.4 Footer
Built from UI kit `Section`, `Container`, `Button`, `Tag` primitives. No old theme colors.

### 3.5 Header (if separate from Nav)
Built from UI kit `SectionHeader` + `Button`/`IconButton`.

---

## Phase 4: Rebuild Pages (UI kit only)

Each page uses ONLY: UI kit components + your data from `src/content/` + react-router `NavLink`.

| Page | File | UI Kit Components Needed |
|---|---|---|
| Home | `src/features/home.tsx` | Section, Container, SectionHeader, Button, Card, Tag, Reveal (if kept), icons |
| About | `src/features/about.tsx` | Section, Container, SectionHeader, Button, Card, Drawer/IconButton |
| Lab | `src/features/lab.tsx` | Section, Container, SectionHeader, Card, Button |
| Capabilities | `src/features/capabilities.tsx` | Section, Container, SectionHeader, Tag |
| Experience | `src/features/experience.tsx` | Section, Container, SectionHeader, Card |
| Contact | `src/features/contact.tsx` | Section, Container, SectionHeader, Button, Input, Textarea |
| NotFound | `src/features/not-found.tsx` | Section, Container, SectionHeader, Button |

### 4.1 Design rules for new pages
- **No old Tailwind utility classes** (`bg-ink-900`, `text-paper-50`, `shadow-2`, etc.)
- **Only UI kit component props** (`variant`, `size`, `surface`, `padding`, etc.)
- **Colors come from `--ui-*` CSS variables** (skinned to portfolio brand in Phase 2.6)
- **Typography comes from UI kit `Typography` component or `--ui-t-*` variables**
- **Spacing comes from `--ui-s-*` / `--ui-sp-*` variables**

### 4.2 Keep `Reveal` only if it doesn't depend on old CSS
If `reveal.tsx` uses old CSS classes (`reveal is-revealed`), rebuild it using UI kit motion tokens or remove it.

---

## Phase 5: Update Router + Tests

### 5.1 Update `src/app/router.tsx`
Update imports to point to new page components (same routes, new components).

### 5.2 Update `src/test/axe-smoke.test.tsx`
Update imports to use new UI kit `Button`, `Tag`, `SectionHeader` instead of old ones.

### 5.3 Add Playwright visual tests (optional but recommended)
Same as before but against new UI kit-only pages across mobile/tablet/desktop/wide viewports.

---

## Phase 6: Verification Checklist

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes on `src/`
- [ ] `npm test` passes (vitest)
- [ ] `npm run build` passes with no errors
- [ ] All 7 pages load at their routes
- [ ] Mobile nav (Drawer) opens/closes
- [ ] Contact form inputs render
- [ ] No console errors on any page
- [ ] No content overflow on any viewport
- [ ] Colors match portfolio brand (not raw UI kit slate)
- [ ] Font sizes reasonable on all viewports

---

## Files to Create / Modify

### Create
- `src/lib/surface.ts` (SurfaceProvider, useSurface, useOnDark)
- `src/lib/i18n.ts` (useStrings, basic en strings)
- `src/app/ui-kit-tokens.css` (`--ui-*` variables skinned to brand)
- `src/ui/index.ts` (barrel exports)
- `src/ui/*/` directories with copied + adapted UI kit components
- `tests/e2e/visual.test.ts` (Playwright tests)

### Delete
- All files listed in Phase 1.1

### Modify
- `package.json` (add sass, radix deps)
- `vite.config.ts` (add SCSS plugin if needed)
- `src/app/router.tsx` (update page imports)
- `src/test/axe-smoke.test.tsx` (update component imports)

---

## Order of Execution (Fresh Session)

1. Run Phase 1 (delete old design system)
2. Run Phase 2 (foundation: SCSS, deps, copy components, fix imports, create utils)
3. Run Phase 3 (layout: PageShell, Nav, MobileNav, Footer)
4. Run Phase 4 (pages: Home → About → Lab → Capabilities → Experience → Contact → NotFound)
5. Run Phase 5 (router + tests)
6. Run Phase 6 (verification)

**Stop after each phase and verify `npm run typecheck` + build before continuing.**

---

## Notes
- UI kit components use `.module.scss` — ensure Vite processes them (Vite handles `.module.scss` natively with `sass` installed).
- UI kit `--ui-*` tokens must be defined in a global CSS file imported at app root (e.g. `src/app/index.css` or `src/app/ui-kit-tokens.css`).
- Do NOT import old Tailwind utility classes anywhere in new components.
- Keep `src/lib/cn.ts` but repoint it to use `tailwind-merge` with UI kit token groups if needed, or simplify it since UI kit uses SCSS modules primarily.
