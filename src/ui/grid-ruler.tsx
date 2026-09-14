import { cn } from "@/lib/cn";

/**
 * GridRuler — §5 signature detail. A blueprint ruler of 12 hairline ticks
 * along the top edge of the content container, marking the 12 columns.
 * Present on Home and large case-study pages only; hidden below 1024px.
 * Pure CSS, no JS. Decorative (`aria-hidden`).
 */
const TICKS = Array.from({ length: 12 }, (_, i) => i);

export function GridRuler({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative hidden h-4 w-full select-none lg:block",
        className,
      )}
    >
      {/* baseline hairline */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-ink-300" />
      {/* 12 column ticks (each at the start of its column) */}
      {TICKS.map((i) => (
        <div
          key={i}
          className="absolute bottom-0 h-3 w-px bg-ink-300"
          style={{ left: `${(i / 12) * 100}%` }}
        />
      ))}
    </div>
  );
}