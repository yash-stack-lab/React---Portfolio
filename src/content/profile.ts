import { site } from "./site";

/**
 * Personal profile data — sourced verbatim from the old site's index.html
 * (content-inventory §1-2) plus the two commented-out bio paragraphs
 * (real authored prose, currently not rendered on the old site).
 *
 * Privacy: mobile + birthday are deliberately excluded until the owner
 * confirms whether to publish them. Data compiled into the bundle would
 * be public regardless of rendering, so they stay out entirely.
 */
export const profile = {
  /** Verbatim from site.ts — shared source. */
  name: site.name,
  /** Full legal name (About page, SEO). */
  fullName: "Yash Vitthal Kashti",
  /** Rotating role labels, verbatim from source. */
  roles: site.roles,
  /**
   * Resume tagline, verbatim from source, updated to reflect the owner's
   * confirmed role (Software Engineer at Cybage, Nov 2023 — present).
   * Keeps his original voice and phrasing; the "student" framing is stale.
   */
  tagline:
    "Goal oriented and focused software engineer with an eye for detail — building web applications end-to-end, from problem to product",
  /** City + state + country, verbatim. */
  location: site.location,
  /** Primary contact, verbatim. */
  email: site.email,
  /** B.E. degree, factual (timeless — omit "Final Year" which is stale). */
  degree: "B.E. in Computer Science and Engineering",
  /**
   * Verbatim bio paragraphs (commented out in old index.html — never rendered).
   * These are the owner's own words. Do NOT rewrite; present as-is.
   */
  bio: [
    "I've always been a problem solver, an independent introvert, and a technophile obsessed with the latest devices. I'm familiar with a variety of programming languages, including C, C++, Python, and SQL, but I'm always adding new skills to my repertoire.",
    "I have also worked tirelessly on my communication abilities and teamwork skills. Being a fast learner, I quickly pick up knowledge related to my subject. I have a genuine desire to achieve, excel and evolve.",
  ] as const,
  /**
   * Guiding principles distilled from the owner's own prose (information-
   * architecture §8). These are honest paraphrases of his verbatim words;
   * they require owner confirmation before being treated as final copy.
   */
  principles: [
    { statement: "Start from the problem.", source: "problem solver" },
    { statement: "Learn fast, and keep learning.", source: "fast learner, always adding new skills" },
    { statement: "Build things end-to-end.", source: "built three web applications from scratch" },
    { statement: "Communicate, collaborate, and keep improving.", source: "communication abilities, teamwork, desire to evolve" },
  ] as const,
} as const;
