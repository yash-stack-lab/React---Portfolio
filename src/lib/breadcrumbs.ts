import { NAV_ITEMS } from "@/layout/nav-items";

export interface Crumb {
  label: string;
  /** Omitted on the final (current) crumb — the component never links it. */
  href?: string;
}

/** Human labels for top-level routes that are not in the primary nav. */
const EXTRA_LABELS: Record<string, string> = {
  experience: "Experience",
  capabilities: "Capabilities",
};

const NAV_LABELS: Record<string, string> = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.href.replace(/^\//, ""), item.label]),
);

const KNOWN_TOP_LEVEL = new Set<string>([
  ...Object.keys(NAV_LABELS),
  ...Object.keys(EXTRA_LABELS),
]);

/**
 * Build a breadcrumb trail from a pathname.
 *
 * Returns `[]` for the home route and unknown top-level routes, so the
 * `<Breadcrumb>` component can opt out entirely on those pages.
 */
export function getBreadcrumbTrail(pathname: string): Crumb[] {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return [];

  const segments = clean.split("/").filter(Boolean);
  const first = segments[0];
  if (!first || !KNOWN_TOP_LEVEL.has(first)) return [];

  const trail: Crumb[] = [{ label: "Home", href: "/" }];

  trail.push({ label: NAV_LABELS[first] ?? EXTRA_LABELS[first] ?? first, href: `/${first}` });

  for (let i = 2; i < segments.length; i += 1) {
    const segment = segments[i];
    if (segment) trail.push({ label: segment });
  }

  return trail;
}
