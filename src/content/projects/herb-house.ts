import type { Project } from "@/types";

/**
 * Herb House — the first project from the old site.
 *
 * Content verbatim from the source (content-inventory §6-9).
 * Technologies: none confirmed on the page; deliberately absent.
 * Domain: derived from description (marketplace for nurseries &
 * Ayurvedic stores) — owner to confirm (project-showcase §9).
 */
export const herbHouse = {
  slug: "herb-house",
  title: "Herb House",
  category: {
    scope: "Mini Project",
    domains: ["marketplace"],
  },
  summary:
    "Herb House provides a Marketplace for Nurseries as well as Ayurvedic Stores to sell Herbs and Ayurvedic Products online.",
  links: [
    {
      type: "github",
      label: "GitHub",
      url: "https://www.github.com/kashtiyash/Herb-House-Deployed",
    },
  ],
  order: 1,
} satisfies Project;
