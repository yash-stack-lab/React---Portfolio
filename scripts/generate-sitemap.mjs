import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const siteUrl = "https://yashkashti.me";
const outFile = join(process.cwd(), "dist", "sitemap.xml");
const today = new Date().toISOString().slice(0, 10);

// Keep in sync with src/app/router.tsx
const routes = [
  { path: "/", priority: "1.0" },
  { path: "/about", priority: "0.8" },
  { path: "/experience", priority: "0.7" },
  { path: "/capabilities", priority: "0.7" },
  { path: "/lab", priority: "0.7" },
  { path: "/contact", priority: "0.7" },
];

const urls = routes
  .map(
    (route) => `<url>
  <loc>${siteUrl}${route.path}</loc>
  <lastmod>${today}</lastmod>
  <changefreq>monthly</changefreq>
  <priority>${route.priority}</priority>
</url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, xml);
console.log(`sitemap.xml written: ${routes.length} URLs`);