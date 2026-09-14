import { describe, expect, it } from "vitest";

import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { experiments } from "@/content/lab";
import { experiences } from "@/content/experience";
import { site, socials } from "@/content/site";
import { skills } from "@/content/skills";
import { projectsForTechnology } from "@/lib/capabilities";
import { sectionId } from "@/lib/case-study";

describe("project collection", () => {
  it("has at least one project", () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it("has unique slugs and at most one featured project", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(projects.filter((p) => p.featured).length).toBeLessThanOrEqual(1);
  });

  it("has non-empty title, summary, and scope on every project", () => {
    for (const p of projects) {
      expect(p.title.trim()).not.toBe("");
      expect(p.summary.trim()).not.toBe("");
      expect(p.category.scope.trim()).not.toBe("");
    }
  });

  it("keeps every project link HTTPS", () => {
    for (const p of projects) {
      for (const link of p.links ?? []) {
        expect(link.url, `${p.slug} → ${link.label}`).toMatch(/^https:\/\//);
      }
    }
  });

  it("derives unique TOC anchors from case-study headings", () => {
    for (const p of projects) {
      const sections = p.sections ?? [];
      if (sections.length === 0) continue;
      const ids = sections
        .filter((s) => "heading" in s)
        .map((s) => sectionId({ heading: s.heading }));
      expect(new Set(ids).size, `${p.slug} has colliding TOC anchors`).toBe(
        ids.length,
      );
    }
  });

  it("only links verified technologies to projects (honesty rule)", () => {
    for (const p of projects) {
      for (const tech of p.technologies ?? []) {
        if (tech.verified) {
          expect(projectsForTechnology(tech.name, projects)).toContainEqual(p);
        } else {
          expect(projectsForTechnology(tech.name, projects)).not.toContainEqual(
            p,
          );
        }
      }
    }
  });
});

describe("skills", () => {
  it("has unique, non-empty names", () => {
    const names = skills.map((s) => s.name);
    expect(new Set(names).size).toBe(names.length);
    for (const s of skills) expect(s.name.trim()).not.toBe("");
  });


});

describe("certifications", () => {
  it("has non-empty titles and valid media", () => {
    expect(certifications.length).toBeGreaterThan(0);
    for (const cert of certifications) {
      expect(cert.title.trim()).not.toBe("");
      if (cert.media) {
        expect(cert.media.src).not.toBe("");
        expect(cert.media.alt.trim()).not.toBe("");
      }
    }
  });
});

describe("experiences", () => {
  it("gives education entries a degree, institution, and location", () => {
    for (const exp of experiences) {
      if (exp.kind === "education") {
        expect(exp.degree.trim()).not.toBe("");
        expect(exp.institution.trim()).not.toBe("");
        if (exp.location) expect(exp.location.trim()).not.toBe("");
      }
    }
  });
});

describe("site + socials", () => {
  it("has a resolvable site URL", () => {
    expect(new URL(site.url).protocol).toBe("https:");
  });

  it("gives every social a label and HTTPS url", () => {
    expect(socials.length).toBeGreaterThan(0);
    for (const s of socials) {
      expect(s.label.trim()).not.toBe("");
      expect(s.url).toMatch(/^https:\/\//);
    }
  });
});

describe("lab", () => {
  it("keeps experiment status one of the allowed values", () => {
    const allowed = new Set(["in-progress", "published", "abandoned"]);
    for (const exp of experiments) {
      expect(allowed.has(exp.status)).toBe(true);
    }
  });
});