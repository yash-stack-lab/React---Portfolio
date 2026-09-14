import { describe, expect, it } from "vitest";

import { cn } from "@/lib/cn";

describe("cn — custom text-size tokens survive merge", () => {
  it("keeps text-display-l when a color follows", () => {
    expect(cn("font-display text-display-l text-ink-900", "lg:col-span-8")).toBe(
      "font-display text-display-l text-ink-900 lg:col-span-8",
    );
  });

  it("keeps text-body-s when a color follows", () => {
    expect(cn("max-w-[38ch] text-body-s text-ink-500", "lg:col-span-4")).toBe(
      "max-w-[38ch] text-body-s text-ink-500 lg:col-span-4",
    );
  });

  it("keeps text-display-m when a color follows", () => {
    expect(cn("font-display text-display-m leading-tight text-ink-900", "group-hover:text-accent")).toBe(
      "font-display text-display-m leading-tight text-ink-900 group-hover:text-accent",
    );
  });

  it("keeps text-caption with a color", () => {
    expect(cn("font-mono text-caption text-ink-500")).toBe("font-mono text-caption text-ink-500");
  });

  it("keeps text-display-xl with opacity color", () => {
    expect(cn("font-display text-display-xl text-ink-900 opacity-[0.08]")).toBe(
      "font-display text-display-xl text-ink-900 opacity-[0.08]",
    );
  });

  it("keeps text-wordmark with a muted color", () => {
    expect(cn("font-display text-wordmark text-muted-on-ink")).toBe(
      "font-display text-wordmark text-muted-on-ink",
    );
  });

  it("keeps text-title with paper color", () => {
    expect(cn("font-display text-title text-paper-50")).toBe("font-display text-title text-paper-50");
  });

  it("keeps text-data with a color", () => {
    expect(cn("text-data text-ink-500")).toBe("text-data text-ink-500");
  });

  it("keeps text-eyebrow with accent", () => {
    expect(cn("text-eyebrow text-accent")).toBe("text-eyebrow text-accent");
  });

  it("keeps text-body-l with a color", () => {
    expect(cn("text-body-l text-ink-500")).toBe("text-body-l text-ink-500");
  });

  it("still strips genuine same-group conflicts", () => {
    expect(cn("text-sm text-lg")).toBe("text-lg");
  });
});