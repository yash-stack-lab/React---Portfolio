import { describe, expect, it } from "vitest";

import { site } from "@/content/site";
import { absoluteUrl, formatTitle, ogImage, siteName, siteUrl } from "./meta";

describe("formatTitle", () => {
  it("returns the bare site name without a crumb", () => {
    expect(formatTitle()).toBe(siteName);
  });

  it("appends the site name after a crumb", () => {
    expect(formatTitle("Work")).toBe("Work · Yash Kashti");
  });
});

describe("absoluteUrl", () => {
  it("resolves site-root-relative paths", () => {
    expect(absoluteUrl("/work/herb-house")).toBe(
      "https://yashkashti.me/work/herb-house",
    );
  });

  it("passes absolute URLs through unchanged", () => {
    expect(absoluteUrl("https://example.com/x")).toBe("https://example.com/x");
  });
});

describe("meta/content consistency", () => {
  it("shares the site URL constant with the content model", () => {
    expect(siteUrl).toBe(site.url);
  });

  it("points the OG image at the site URL", () => {
    expect(ogImage).toBe("https://yashkashti.me/og-image.png");
  });
});