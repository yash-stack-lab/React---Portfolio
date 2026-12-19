import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "white" | "subtle" | "accent" | "primary";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /**
   * Which page surface the band sits on. `white` is the default; `primary` is the only dark one
   * and makes text light without every call site passing `inverse`.
   */
  surface?: SectionSurface;
  /** Drops the vertical rhythm, for a section that butts against another of the same surface. */
  flush?: boolean;
  /** `section` by default; a page's first band is often a `header`. */
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

/**
 * One horizontal band of a page: a surface, and the brand's vertical rhythm.
 *
 * Ported from the UI kit's `Section`. It does NOT centre or constrain its content — that is
 * `Container`, and keeping them apart lets a full-bleed image sit in a section that also holds
 * a centred column.
 */
export function Section({
  surface = "white",
  flush = false,
  as,
  children,
  className,
  ...rest
}: SectionProps) {
  const Tag = as ?? "section";
  return (
    <Tag
      data-surface={surface}
      className={cn(
        "relative",
        surface === "white" && "bg-[var(--ui-surface)] text-[var(--ui-ink)]",
        surface === "subtle" && "bg-[var(--ui-subtle)] text-[var(--ui-ink)]",
        surface === "accent" && "bg-[var(--ui-band-accent)] text-[var(--ui-ink)]",
        surface === "primary" && "bg-[var(--ui-primary)] text-[var(--ui-white)]",
        // The UI kit's vertical rhythm. Scaled down on mobile so sections
        // don't feel overly tall on small screens.
        !flush && "py-[var(--ui-section-y)] sm:py-[var(--ui-section-y)] md:py-[var(--ui-section-y)]",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
