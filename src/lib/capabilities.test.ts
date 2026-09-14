import { describe, expect, it } from "vitest";

import type { Project } from "@/types";
import { projectsForTechnology } from "./capabilities";

function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: "p",
    title: "P",
    category: { scope: "Personal Project", domains: [] },
    summary: "summary",
    ...overrides,
  };
}

describe("projectsForTechnology", () => {
  it("returns [] for an empty dataset", () => {
    expect(projectsForTechnology("Django", [])).toEqual([]);
  });

  it("matches only VERIFIED technologies (honesty rule)", () => {
    const verified = makeProject({
      slug: "verified",
      order: 2,
      technologies: [{ name: "Django", verified: true }],
    });
    const inferred = makeProject({
      slug: "inferred",
      order: 1,
      technologies: [{ name: "Django" }],
    });
    const list = [inferred, verified];

    expect(projectsForTechnology("Django", list).map((p) => p.slug)).toEqual([
      "verified",
    ]);
  });

  it("matches by exact name", () => {
    const list = [
      makeProject({
        technologies: [{ name: "Django", verified: true }],
      }),
    ];
    expect(projectsForTechnology("django", list)).toEqual([]);
    expect(projectsForTechnology("Django", list)).toHaveLength(1);
  });

  it("sorts matched projects by order", () => {
    const list = [
      makeProject({ slug: "b", order: 2, technologies: [{ name: "Django", verified: true }] }),
      makeProject({ slug: "a", order: 1, technologies: [{ name: "Django", verified: true }] }),
    ];
    expect(projectsForTechnology("Django", list).map((p) => p.slug)).toEqual([
      "a",
      "b",
    ]);
  });
});