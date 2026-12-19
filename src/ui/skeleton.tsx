import { cn } from "@/lib/cn";

export interface SkeletonProps {
  /** `line` (default), `circle` or `block`. The caller sizes them via `className`/`width`/`height`. */
  shape?: "line" | "circle" | "block";
  /** Any CSS length. Ignored for `line` unless set explicitly. */
  width?: string | undefined;
  /** Any CSS length. */
  height?: string | undefined;
  /** What is loading, announced to screen readers once per group. */
  label?: string | undefined;
  className?: string;
}

/**
 * A loading placeholder that mirrors what is coming, so nothing jumps when the
 * data lands. Ported from the UI kit's loading module (U11).
 *
 *     <Skeleton shape="circle" width="44px" height="44px" label="Loading profile" />
 *     <SkeletonText lines={3} />
 */
export function Skeleton({
  shape = "line",
  width,
  height,
  label,
  className,
}: SkeletonProps) {
  return (
    <span
      className={cn(
        "inline-block animate-pulse rounded-md bg-[var(--ui-line-soft)]",
        shape === "circle" && "rounded-full",
        shape === "block" && "rounded-[var(--ui-r-md)]",
        className,
      )}
      style={{ width, height }}
      aria-hidden="true"
    >
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}

export interface SkeletonTextProps {
  /** How many lines of copy are coming. */
  lines?: number;
  /** The widths to cycle through, so the block reads as prose. */
  widths?: string[];
  /** Announced once for the group. */
  label?: string | undefined;
  className?: string;
}

/** A paragraph that has not arrived. Use it as `Skeleton.Text`. */
export function SkeletonText({
  lines = 3,
  widths = ["60%", "90%", "40%"],
  label,
  className,
}: SkeletonTextProps) {
  return (
    <span className={cn("flex flex-col gap-3", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          key={i}
          shape="line"
          width={widths[i % widths.length]}
          label={i === 0 ? label : undefined}
          className="h-4 w-full"
        />
      ))}
    </span>
  );
}

/** Full-page loading shell that mirrors the page's Container measure. */
export function PageSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto w-full max-w-[var(--ui-page-max)] px-[var(--ui-page-inset)] py-[var(--ui-s-16)] sm:px-[var(--ui-s-10)]"
    >
      <div className="space-y-[var(--ui-s-6)]">
        <Skeleton className="h-[var(--ui-t-headline-1)] w-[66%]" />
        <Skeleton className="h-[var(--ui-sp-5)] w-full" />
        <Skeleton className="h-[var(--ui-sp-5)] w-[5/6]" />
        <Skeleton className="h-[var(--ui-sp-5)] w-[3/4]" />
      </div>
    </div>
  );
}
