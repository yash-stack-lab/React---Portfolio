import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const siteUrl = "https://yashkashti.me";
const projectsDir = join(process.cwd(), "src", "content", "projects");
const outFile = join(process.cwd(), "dist", "sitemap.xml");
const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { path: "/", priority: "1.0" },
  { path: "/work", priority: "0.9" },
  { path: "/about", priority: "0.8" },
  { path: "/experience", priority: "0.7" },
  { path: "/capabilities", priority: "0.7" },
  { path: "/lab", priority: "0.7" },
  { path: "/contact", priority: "0.7" },
];

const slugs = readdirSync(projectsDir)
  .filter((file) => file.endsWith(".ts"))
  .flatMap((file) => {
    const content = readFile(file);
    return [...content.matchAll(/slug:\s*["']([^"']+)["']/g)].map(
      (match) => match[1],
    );
  });

function readFile(file) {
  return readFileSync(join(projectsDir, file), "utf8");
}

const projectRoutes = [...new Set(slugs)].map((slug) => ({
  path: `/work/${slug}`,
  priority: "0.8",
}));

const urls = [...staticRoutes, ...projectRoutes]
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

writeFileSync(outFile, xml);
console.log(`sitemap.xml written: ${staticRoutes.length + projectRoutes.length} URLs`);