import type { Project } from "@/types";

/**
 * BlogBux — the third project from the old site.
 *
 * Content verbatim from the source (content-inventory §6-9).
 * Technologies: none confirmed on the page; deliberately absent.
 * Domain: derived from description (multi-user blogging) — owner to
 * confirm (project-showcase §9).
 */
export const blogbux = {
  slug: "blogbux",
  title: "BlogBux",
  category: {
    scope: "Personal Project",
    domains: ["publishing"],
  },
  summary:
    "BlogBux is Web-App which lets multiple users to write a blog.",
  links: [
    {
      type: "github",
      label: "GitHub",
      url: "https://www.github.com/kashtiyash/BlogBux",
    },
  ],
  order: 3,
} satisfies Project;
