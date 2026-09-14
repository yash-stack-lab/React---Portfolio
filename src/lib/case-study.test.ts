import { describe, expect, it } from "vitest";

import type { CaseStudySection } from "@/types";
import { collectHeadings, sectionEyebrow, sectionId } from "./case-study";

const prose = (heading: string): CaseStudySection => ({
  kind: "prose",
  heading,
  paragraphs: ["body"],
});

describe("sectionId", () => {
  it("lowercases and hyphenates headings", () => {
    expect(sectionId({ heading: "The Problem" })).toBe("the-problem");
    expect(sectionId({ heading: "Overview" })).toBe("overview");
  });

  it("collapses non-alphanumerics and trims edge hyphens", () => {
    expect(sectionId({ heading: "REST · JSON (API)" })).toBe("rest-json-api");
    expect(sectionId({ heading: "  Leading/trailing  " })).toBe(
      "leading-trailing",
    );
  });
});

describe("sectionEyebrow", () => {
  it("uses a custom eyebrow when present", () => {
    expect(sectionEyebrow({ heading: "X", eyebrow: "custom" }, 0)).toBe(
      "custom",
    );
  });

  it("derives a padded, 1-based editorial eyebrow otherwise", () => {
    expect(sectionEyebrow({ heading: "Overview" }, 0)).toBe(
      "— 01 · Overview —",
    );
    expect(sectionEyebrow({ heading: "Results" }, 9)).toBe(
      "— 10 · Results —",
    );
  });
});

describe("collectHeadings", () => {
  it("returns [] below three sections (TOC is noise at 2)", () => {
    expect(collectHeadings([prose("A"), prose("B")])).toEqual([]);
  });

  it("derives id + label from every section heading at 3+", () => {
    const sections = [
      prose("The Problem"),
      prose("Approach"),
      prose("Results"),
    ];
    expect(collectHeadings(sections)).toEqual([
      { id: "the-problem", label: "The Problem" },
      { id: "approach", label: "Approach" },
      { id: "results", label: "Results" },
    ]);
  });
});