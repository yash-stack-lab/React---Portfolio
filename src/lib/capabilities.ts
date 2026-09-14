import type { Project } from "@/types";

/**
 * Capabilities → project mapping (information-architecture §10).
 *
 * Only VERIFIED technologies create a link between a skill and a project —
 * the content model keeps unverified/inferred stack entries out of the
 * rendered site. An empty result means no relation exists yet, and the
 * capabilities page simply does not render the mapping section.
 */
export function projectsForTechnology(
  technology: string,
  list: Project[],
): Project[] {
  return list
    .filter((project) =>
      project.technologies?.some(
        (t) => t.verified && t.name === technology,
      ),
    )
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
}