import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type StatTone = "warn";

export interface StatProps {
  /** `null` means there is no figure. Say why with `none`, or give a `text` headline instead. */
  value: number | null;
  label: string;
  /** The line under the figure — what it is of, or over what period. */
  context?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** `warn` is the one coloured tile, reserved for a live warning. */
  tone?: StatTone;
  /** WHY there is no figure — an empty tile must say why it is empty. */
  none?: string;
  /** A WORD where the figure would go — "Live", "In maintenance". Ignored when `value` is present. */
  text?: string;
  /** Makes the whole tile a button. */
  onClick?: () => void;
  /** The hover/focus call to action. "View" by default. */
  cta?: string;
  className?: string;
}

/** One headline number, with its label and optional context. Put `Stat`s in a grid. */
export function Stat({
  value,
  label,
  context,
  prefix = "",
  suffix = "",
  decimals = 0,
  tone,
  none,
  text,
  onClick,
  cta,
  className,
}: StatProps) {
  const empty = value == null;
  const formatted = empty
    ? null
    : `${prefix}${value.toFixed(decimals)}${suffix}`;

  const body = (
    <>
      <span className="mb-[var(--ui-sp-1)] block text-[var(--ui-t-caption)] font-medium uppercase tracking-[var(--ui-tracking-widest)] text-[var(--ui-ink-3)] pr-[var(--ui-s-3)]">
        {label}
      </span>
      {!empty ? (
        <span className="block align-bottom pt-[var(--ui-sp-4)] text-[var(--ui-t-number)] font-[var(--ui-fw-light)] leading-none tracking-[-0.02em] sm:text-[var(--ui-t-headline-1)]">
          {formatted}
        </span>
      ) : text ? (
        <span className="block pt-[var(--ui-sp-4)] text-[22px] font-[var(--ui-fw-regular)] leading-tight tracking-tight sm:text-[26px]">
          {text}
        </span>
      ) : none ? (
        <span className="block pt-[var(--ui-sp-4)] max-w-[22ch] text-[var(--ui-t-caption)] font-[var(--ui-fw-regular)] text-[var(--ui-ink-3)] pb-[var(--ui-sp-2)]">
          {none}
        </span>
      ) : (
        <span className="block pt-[var(--ui-sp-4)] text-[var(--ui-t-number)] font-[var(--ui-fw-light)] leading-none tracking-tight text-[var(--ui-ink-3)] sm:text-[var(--ui-t-headline-1)]">
          —
        </span>
      )}
      {context ? (
        <span className="block mt-[var(--ui-sp-1)] text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">{context}</span>
      ) : null}
    </>
  );

  const content = (
    <div className={cn("relative", className)}>
      <div className="w-full text-left font-inherit text-inherit bg-none border-0 p-[var(--ui-s-5)] pt-[var(--ui-s-6)] pb-[var(--ui-sp-5)] min-w-0 block">
        {body}
      </div>
      {cta && !empty ? (
        <span className="absolute right-[var(--ui-s-5)] bottom-[var(--ui-s-4)] flex items-center gap-[var(--ui-sp-2)] text-[var(--ui-t-caption)] font-medium text-[var(--ui-accent-900)] opacity-0 transition-opacity duration-150 ease-blueprint group-hover:opacity-100">
          {cta}
        </span>
      ) : null}
    </div>
  );

  return onClick ? (
    <button
      type="button"
      className={cn(
        "group relative w-full min-w-0",
        tone === "warn" && "bg-[color-mix(in_oklab,var(--ui-warn)_7%,var(--ui-white))]",
        className,
      )}
      onClick={onClick}
    >
      {content}
      <span className="absolute right-[var(--ui-s-4)] bottom-[var(--ui-sp-5)] h-3 w-3 text-[var(--ui-accent-900)] opacity-0 transition-opacity duration-150 ease-blueprint group-hover:opacity-100">
        →
      </span>
    </button>
  ) : (
    <div className={cn("relative w-full min-w-0", tone === "warn" && "bg-[color-mix(in_oklab,var(--ui-warn)_7%,var(--ui-white))]", className)}>
      {content}
    </div>
  );
}

/**
 * A row of KPI figures. Put `Stat`s in it — one tile per row on a phone, columns from `md`.
 * Past four or five figures the eye stops comparing them; that is a table's job.
 */
export function StatGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-[var(--ui-s-5)] sm:gap-[var(--ui-s-6)] grid-cols-1 sm:grid-cols-2",
        "md:grid-cols-3 md:has(> :nth-child(3):last-child):grid-cols-3 md:has(> :nth-child(4):last-child):grid-cols-4 md:has(> :nth-child(6):last-child):grid-cols-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** @deprecated Prefer `StatGroup`. Kept so existing `Stats` call sites migrate without a rename. */
export const Stats = StatGroup;
