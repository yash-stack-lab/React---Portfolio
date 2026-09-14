import type { Project } from "@/types";

/**
 * Notey — the second project from the old site.
 *
 * Content verbatim from the source (content-inventory §6-9).
 * Technologies: Django inferred from repository name `Django-Notey`;
 * `verified` is deliberately absent (project-showcase §9 honesty rule).
 */
export const notey = {
  slug: "notey",
  title: "Notey",
  category: {
    scope: "Personal Project",
    domains: ["productivity"],
  },
  summary:
    "Notey is Web-App which lets multiple users to share notes online.",
  links: [
    {
      type: "github",
      label: "GitHub",
      url: "https://www.github.com/kashtiyash/Django-Notey",
    },
  ],
  technologies: [
    {
      name: "Django",
      group: "backend" as const,
      // `verified` omitted — Django is inferred from the repo name, not stated on the page
    },
  ],
  order: 2,
} satisfies Project;
