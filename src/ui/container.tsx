import { cn } from "@/lib/cn";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string | undefined;
  /** max-w 1440px default; pass "md" for a tighter 900px measure. */
  size?: "lg" | "md";
  /** A narrower measure for reading: `page` (default), `reading` (760px) or `prose` (640px). */
  width?: "page" | "reading" | "prose";
}

/**
 * Container — the single layout grid. 1440px max width, 24px edge padding
 * collapsing to 16px on small screens. Every page shell is built on this.
 *
 * Separate from `Section` on purpose: a band's surface runs edge to edge while its content does
 * not, and one component doing both means a full-bleed image inside a constrained section needs
 * an escape hatch. Two components need none.
 */
export function Container({ children, className, size = "lg", width }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        "px-4 sm:px-6 lg:px-[var(--ui-page-inset)]",
        width === "reading"
          ? "max-w-[760px]"
          : width === "prose"
            ? "max-w-[640px]"
            : size === "lg"
              ? "max-w-[var(--ui-page-max)]"
              : "max-w-[900px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
