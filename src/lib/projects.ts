import type { Project, ProjectDomain } from "@/types";

/** Compare by explicit `order`; projects without order sort last. */
export function byOrder(a: Project, b: Project): number {
  return (a.order ?? Infinity) - (b.order ?? Infinity);
}

/** Copy + sort by order (never mutates the source array). */
export function sortProjects(list: Project[]): Project[] {
  return [...list].sort(byOrder);
}

/** Find a project by slug. */
export function getProject(
  slug: string,
  list: Project[],
): Project | undefined {
  return list.find((p) => p.slug === slug);
}

/**
 * Non-circular prev/next edges (project-showcase §11).
 * First project → `prev` is undefined; last → `next` is undefined.
 * The renderer turns an undefined edge into an "All work" cell.
 */
export function getPrevNext(
  slug: string,
  list: Project[],
): { prev: Project | undefined; next: Project | undefined } {
  const sorted = sortProjects(list);
  const index = sorted.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? sorted[index - 1] : undefined,
    next: index < sorted.length - 1 ? sorted[index + 1] : undefined,
  };
}

/**
 * Related projects: exclude current → shared domain first →
 * then order → take 2. Returns [] when the dataset has ≤3 projects
 * (project-showcase §12 — prev/next already shows the other two).
 */
export function getRelated(slug: string, list: Project[]): Project[] {
  if (list.length <= 3) return [];
  const current = getProject(slug, list);
  if (!current) return [];
  const currentDomains = current.category.domains ?? [];
  return sortProjects(list)
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aShare =
        a.category.domains?.filter((d) => currentDomains.includes(d)).length ??
        0;
      const bShare =
        b.category.domains?.filter((d) => currentDomains.includes(d)).length ??
        0;
      return bShare - aShare;
    })
    .slice(0, 2);
}

/** Category filter for the Work grid (`?cat=`) — `all`/null = unfiltered. */
export function applyCategoryFilter(
  list: Project[],
  cat: ProjectDomain | "all" | null,
): Project[] {
  if (!cat || cat === "all") return list;
  return list.filter((p) => p.category.domains?.some((d) => d === cat));
}

/** Presentation label for a domain key, e.g. 'marketplace' → 'Marketplace'. */
const domainLabels: Record<string, string> = {
  marketplace: "Marketplace",
  productivity: "Productivity",
  publishing: "Publishing",
};

export function domainLabel(domain: string): string {
  return domainLabels[domain] ?? domain;
}