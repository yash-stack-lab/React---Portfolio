import type { CaseStudySection } from "@/types";

/**
 * Shared helpers for the case-study renderer (project-showcase §8).
 *
 * Every section shell carries a `heading` (display face) and an optional
 * custom `eyebrow`. When the eyebrow is absent, the renderer derives it
 * editorially: `— NN · HEADING —` (mono label, uppercased by the `.eyebrow`
 * component class). Deriving here — not in the JSX — keeps the TOC and the
 * section shell from ever drifting apart on numbering.
 */

/** Minimal structural shape any section shell exposes. */
type SectionShell = {
  heading: string;
  eyebrow?: string;
};

/** URL-safe anchor id for a section heading — used by the TOC (`#…`). */
export function sectionId(section: SectionShell): string {
  return section.heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Monospace editorial eyebrow for a section. Custom eyebrow wins; otherwise
 * derive `— NN · HEADING —` from the section's 1-based index.
 */
export function sectionEyebrow(section: SectionShell, index: number): string {
  if (section.eyebrow) return section.eyebrow;
  const number = String(index + 1).padStart(2, "0");
  return `— ${number} · ${section.heading} —`;
}

/**
 * TOC entries derived from the sections that carry a heading.
 * Returns `[]` when there are fewer than three entries — below that a TOC
 * is noise, not navigation (project-showcase §9).
 */
export function collectHeadings(
  sections: CaseStudySection[],
): { id: string; label: string }[] {
  const headings = sections
    .map((section) => {
      const shell: SectionShell | undefined = "heading" in section ? section : undefined;
      return shell?.heading ? { id: sectionId(shell), label: shell.heading } : undefined;
    })
    .filter((entry): entry is { id: string; label: string } => entry != null);
  return headings.length >= 3 ? headings : [];
}