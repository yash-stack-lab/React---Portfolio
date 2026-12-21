import { describe, expect, it } from "vitest";

import { certifications } from "@/content/certifications";
import { experiments } from "@/content/lab";
import { experiences } from "@/content/experience";
import { site, socials } from "@/content/site";
import { skills } from "@/content/skills";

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
      expect((s.label ?? "").trim()).not.toBe("");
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