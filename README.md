# Yash Kashti — Portfolio


## Tech Stack

- **React 19** + **TypeScript 6** (SPA with code-split pages via `React.lazy`)
- **Vite 8** — dev server, build, asset optimization
- **Tailwind CSS 4** — utility-first styling via `@tailwindcss/vite`
- **React Router 8** — client-side routing
- **Radix UI** — accessible primitives (`@radix-ui/react-slot`)
- **Vitest** + **Testing Library** + **axe-core** — unit + accessibility tests

### Fonts

- [Fraunces](https://fonts.google.com/specimen/Fraunces) — display / headings
- [Inter](https://fonts.google.com/specimen/Inter) — body
- [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) — monospace / code

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The site runs at `http://localhost:5173` by default.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check → Vite build → Generate sitemap |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type-check (no emit) |
| `npm run sitemap` | Generate `sitemap.xml` |
| `npm run og:image` | Generate Open Graph image |
| `npm run assets:optimize` | Optimize images in `assets/` |

## Project Structure

```
├── index.html                  # Entry HTML
├── public/                     # Static assets (favicon, robots.txt, CNAME, 404.html)
├── scripts/                    # Build helpers (sitemap, OG image, asset optimization)
├── src/
│   ├── app/                    # App shell — main.tsx, router.tsx, global CSS
│   ├── content/                # Data layer — profile, skills, experience, site config
│   ├── features/               # Page components (Home, About, Contact)
│   ├── hooks/                  # Custom hooks (reveal animations, reduced-motion, meta)
│   ├── layout/                 # Layout components (header, footer, nav, breadcrumbs, SEO)
│   ├── lib/                    # Utilities (cn, meta, breadcrumbs, links)
│   ├── test/                   # Test setup and smoke tests
│   ├── types/                  # TypeScript type definitions
│   └── ui/                     # Reusable UI primitives (button, tag, skeleton, icons, error-boundary)
└── assets/                     # Source images (optimized via scripts/)
```

## Pages

| Route | Description |
|---|---|
| `/` | Home |
| `/about` | About me (experience, capabilities, lab content folded in) |
| `/contact` | Contact info |
| `/experience` | Redirects to `/about` |
| `/capabilities` | Redirects to `/about` |
| `/lab` | Redirects to `/about` |


## License

Personal project — not open source.
