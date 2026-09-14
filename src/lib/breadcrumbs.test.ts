import { describe, expect, it } from "vitest";

import { projects } from "@/content/projects";
import { getBreadcrumbTrail } from "./breadcrumbs";

describe("getBreadcrumbTrail", () => {
  it("returns [] on the home route", () => {
    expect(getBreadcrumbTrail("/")).toEqual([]);
  });

  it("returns [] for unknown top-level routes", () => {
    expect(getBreadcrumbTrail("/nope")).toEqual([]);
  });

  it("builds a two-level trail for a primary nav route", () => {
    expect(getBreadcrumbTrail("/about")).toEqual([
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ]);
  });

  it("labels routes that are not in the primary nav", () => {
    expect(getBreadcrumbTrail("/experience")).toEqual([
      { label: "Home", href: "/" },
      { label: "Experience", href: "/experience" },
    ]);
  });

  it("normalises a trailing slash", () => {
    expect(getBreadcrumbTrail("/lab/")).toEqual(getBreadcrumbTrail("/lab"));
  });

  it("stops at Work when no slug is present", () => {
    expect(getBreadcrumbTrail("/work")).toEqual([
      { label: "Home", href: "/" },
      { label: "Work", href: "/work" },
    ]);
  });

  it("appends the project title on a case study", () => {
    const project = projects[0];
    if (!project) throw new Error("expected at least one project");

    expect(getBreadcrumbTrail(`/work/${project.slug}`)).toEqual([
      { label: "Home", href: "/" },
      { label: "Work", href: "/work" },
      {
        label: `${String(project.order ?? 0).padStart(3, "0")} · ${project.title}`,
      },
    ]);
  });

  it("returns [] for an unknown project slug", () => {
    expect(getBreadcrumbTrail("/work/does-not-exist")).toEqual([]);
  });
});
