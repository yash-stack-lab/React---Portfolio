import type { Project } from "@/types";
import { herbHouse } from "./projects/herb-house";
import { notey } from "./projects/notey";
import { blogbux } from "./projects/blogbux";

/**
 * The project collection — every project, ordered by `order`.
 *
 * Explicit imports (not `import.meta.glob`) for type safety and
 * deterministic build order. Adding a 4th project = creating one
 * data file + adding one import line here.
 *
 * Content integrity guards run in dev (import.meta.env.DEV) to
 * catch duplicate slugs, multiple `featured` flags, or empty
 * summaries before they ship.
 */
export const projects: Project[] = [herbHouse, notey, blogbux].sort(
  (a, b) => (a.order ?? Infinity) - (b.order ?? Infinity),
);

// ── Dev-only integrity checks ──────────────────────────────────────
if (import.meta.env.DEV) {
  const slugs = projects.map((p) => p.slug);
  const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  if (dupes.length > 0) {
    console.error("[content] Duplicate project slugs:", dupes);
  }
  if (projects.filter((p) => p.featured).length > 1) {
    console.error("[content] More than one project is marked featured.");
  }
  for (const p of projects) {
    if (!p.summary) {
      console.error(`[content] Project "${p.title}" has an empty summary.`);
    }
  }
}
