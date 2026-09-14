import { describe, expect, it } from "vitest";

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
});
