import { describe, expect, it } from "vitest";

import type { Project } from "@/types";
import {
  applyCategoryFilter,
  byOrder,
  domainLabel,
  getPrevNext,
  getProject,
  getRelated,
  sortProjects,
} from "./projects";

function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: "p",
    title: "P",
    category: { scope: "Personal Project", domains: [] },
    summary: "summary",
    ...overrides,
  };
}

describe("byOrder", () => {
  it("sorts ascending by explicit order", () => {
    const early = makeProject({ order: 1 });
    const late = makeProject({ order: 3 });
    expect(byOrder(early, late)).toBeLessThan(0);
    expect(byOrder(late, early)).toBeGreaterThan(0);
  });

  it("treats missing order as last", () => {
    const ordered = makeProject({ order: 2 });
    const unordered = makeProject({});
    expect(byOrder(unordered, ordered)).toBeGreaterThan(0);
    expect(byOrder(ordered, unordered)).toBeLessThan(0);
  });
});

describe("sortProjects", () => {
  it("returns a new array sorted by order without mutating input", () => {
    const b = makeProject({ slug: "b", order: 2 });
    const a = makeProject({ slug: "a", order: 1 });
    const unordered = makeProject({ slug: "c" });
    const input = [b, unordered, a];

    const sorted = sortProjects(input);

    expect(sorted).toEqual([a, b, unordered]);
    expect(input).toEqual([b, unordered, a]);
    expect(sorted).not.toBe(input);
  });
});

describe("getProject", () => {
  it("finds a project by slug", () => {
    const list = [makeProject({ slug: "herb-house" })];
    expect(getProject("herb-house", list)?.title).toBe("P");
  });

  it("returns undefined when no match", () => {
    expect(getProject("missing", [makeProject({})])).toBeUndefined();
  });
});

describe("getPrevNext", () => {
  const list = [
    makeProject({ slug: "a", order: 1 }),
    makeProject({ slug: "b", order: 2 }),
    makeProject({ slug: "c", order: 3 }),
  ];

  it("is non-circular: first has no prev, last has no next", () => {
    expect(getPrevNext("a", list).prev).toBeUndefined();
    expect(getPrevNext("a", list).next?.slug).toBe("b");
    expect(getPrevNext("c", list).prev?.slug).toBe("b");
    expect(getPrevNext("c", list).next).toBeUndefined();
  });

  it("returns both neighbors for a middle project", () => {
    const { prev, next } = getPrevNext("b", list);
    expect(prev?.slug).toBe("a");
    expect(next?.slug).toBe("c");
  });

  it("returns undefined edges for an unknown slug", () => {
    expect(getPrevNext("missing", list)).toEqual({
      prev: undefined,
      next: undefined,
    });
  });
});

describe("getRelated", () => {
  const list = [
    makeProject({ slug: "a", order: 1, category: { scope: "Mini Project", domains: ["marketplace"] } }),
    makeProject({ slug: "b", order: 2, category: { scope: "Personal Project", domains: ["marketplace"] } }),
    makeProject({ slug: "c", order: 3, category: { scope: "Personal Project", domains: ["productivity"] } }),
    makeProject({ slug: "d", order: 4, category: { scope: "Personal Project", domains: ["publishing"] } }),
    makeProject({ slug: "e", order: 5, category: { scope: "Personal Project", domains: ["marketplace"] } }),
  ];

  it("returns [] when the dataset has ≤3 projects", () => {
    expect(getRelated("a", list.slice(0, 3))).toEqual([]);
  });

  it("returns [] for an unknown slug", () => {
    expect(getRelated("missing", list)).toEqual([]);
  });

  it("prefers projects sharing a domain, excludes current, takes 2", () => {
    const related = getRelated("a", list);
    expect(related).toHaveLength(2);
    expect(related.map((p) => p.slug)).not.toContain("a");
    expect(["b", "e"]).toContain(related[0]?.slug);
    expect(["b", "e"]).toContain(related[1]?.slug);
  });
});

describe("applyCategoryFilter", () => {
  const list = [
    makeProject({ slug: "a", category: { scope: "Mini Project", domains: ["marketplace"] } }),
    makeProject({ slug: "b", category: { scope: "Personal Project", domains: ["productivity"] } }),
  ];

  it("returns the full list for 'all' or null", () => {
    expect(applyCategoryFilter(list, "all")).toEqual(list);
    expect(applyCategoryFilter(list, null)).toEqual(list);
  });

  it("filters by a matching domain", () => {
    expect(applyCategoryFilter(list, "productivity").map((p) => p.slug)).toEqual(["b"]);
  });

  it("returns [] for an unmatched domain", () => {
    expect(applyCategoryFilter(list, "publishing")).toEqual([]);
  });
});

describe("domainLabel", () => {
  it("maps known keys to presentation labels", () => {
    expect(domainLabel("marketplace")).toBe("Marketplace");
    expect(domainLabel("productivity")).toBe("Productivity");
    expect(domainLabel("publishing")).toBe("Publishing");
  });

  it("passes unknown domains through verbatim", () => {
    expect(domainLabel("database")).toBe("database");
  });
});