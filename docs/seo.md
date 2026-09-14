# SEO System

How the site presents itself to search engines and link previews.

## Architecture

Single-page app (Vite + React Router 8). All SEO-relevant head tags are
managed at runtime by `useDocumentMeta` (see `src/hooks/use-document-meta.ts`)
and declared declaratively per page via the `<Seo>` component
(`src/layout/seo.tsx`), which accepts a `DocumentMeta` object
(`src/lib/meta.ts`).

Static defaults live in `index.html` (title, description, Open Graph, Twitter
card, theme-color) so the first paint is never empty. Per-page values
overwrite them via the hook.

## Per-page metadata

| Route                      | title / description source        | canonical      | OG type   | JSON-LD        |
| -------------------------- | --------------------------------- | -------------- | --------- | -------------- |
| `/`                        | profile tagline                   | `/`            | website   | Person         |
| `/work`                    | static copy, category-aware title | `/work`        | website   | —              |
| `/work/:slug` (case study) | project title + summary           | `/work/:slug`  | article   | CreativeWork   |
| `/about`                   | profile fullName + roles          | `/about`       | website   | —              |
| `/experience`              | static copy                       | `/experience`  | website   | —              |
| `/capabilities`            | static copy                       | `/capabilities`| website   | —              |
| `/lab`                     | static copy                       | `/lab`         | website   | —              |
| `/contact`                 | static copy                       | `/contact`     | website   | —              |

Rules honored by the hook:

- **Presence-driven.** Only fields a page provides are written. A page that
  withholds `description` keeps the `index.html` default; nothing is invented.
- **Canonical** defaults to `window.location.pathname` when no `path` prop is
  given — every page gets exactly one canonical URL.
- **OG image** falls back to the site-wide `/og-image.png` unless a page
  passes one (case studies pass their hero media as `image`).
- **JSON-LD** scripts are appended per page and removed on unmount; only the
  currently-rendered page's structured data is ever in the DOM.

## Build-time assets

- `scripts/generate-sitemap.mjs` — reads `src/content/projects/*.ts`, extracts
  every `slug` literal, and writes `dist/sitemap.xml` (7 static routes + one
  entry per project). Wired into `npm run build` after `vite build`.
- `scripts/generate-og-image.mjs` — renders the 1200×630 share card
  (`public/og-image.png`) with sharp. Run with `npm run og:image`; the output
  is committed and copied into the build by Vite.
- `public/robots.txt` — allows all crawling and points to
  `https://yashkashti.me/sitemap.xml`.
- `public/favicon.svg` — paper ground, ink "YK" monogram, accent tick.

## Honesty invariant

All metadata is derived from content fields that actually exist
(`profile.tagline`, `project.summary`, `project.title`, real slugs). No
keyword-stuffing, no invented descriptions, no fake structured data: the
Person node uses the real profile, CreativeWork nodes only the real project
facts. Content must stay true before SEO wins any argument.