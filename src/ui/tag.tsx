import { Link as RouterLink } from "react-router";
import { cn } from "@/lib/cn";

export interface TagProps {
  /** The chip's text. Falls back to `children` when omitted. */
  label?: string;
  /** Renders the chip as a link when set. */
  href?: string;
  /** A FILTER CHIP: pressable, primary while on. Renders a `<button aria-pressed>`. */
  pressed?: boolean;
  /** Called when a filter chip is pressed. Pass with `pressed`. */
  onToggle?: () => void;
  /** A REMOVABLE TOKEN: adds an × beside the label. */
  onRemove?: () => void;
  /** `unsure` is a dashed, pale-orange chip for open questions. */
  tone?: "default" | "unsure";
  /** `sm` is the compact chip; `md` (default) is the brand's chip. */
  size?: "md" | "sm";
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Tag — taxonomy chip, ported from the UI kit and extended with the kit's
 * filter-chip (`pressed`/`onToggle`) and removable-token (`onRemove`)
 * behaviour. Renders a plain span unless `href`/`pressed`/`onRemove` is set
 * — never a fake link.
 */
export function Tag({
  label,
  href,
  pressed,
  onToggle,
  onRemove,
  tone = "default",
  size = "md",
  disabled = false,
  className,
  children,
}: TagProps) {
  const isFilter = pressed !== undefined || onToggle !== undefined;
  const isRemovable = !!onRemove;

  const base =
    "inline-flex items-center gap-1.5 rounded-[var(--ui-r-sm)] border font-mono leading-none transition-colors duration-150 ease-blueprint";
  const sizeClasses =
    size === "sm"
      ? "px-[var(--ui-sp-1)] py-[var(--ui-sp-0)] text-[var(--ui-t-ui-13)]"
      : "px-[var(--ui-sp-3)] py-[var(--ui-sp-1)] text-[var(--ui-t-caption)]";
  const toneClasses =
    tone === "unsure"
      ? "border-[var(--ui-warn)] text-[var(--ui-warn)] hover:bg-[var(--ui-warn)]/5"
      : "border-[var(--ui-line)] text-[var(--ui-ink-3)] hover:border-[var(--ui-ink)]";
  const disabledClasses = "opacity-50 pointer-events-none";

  const classes = cn(base, sizeClasses, toneClasses, className);
  const content = label ?? children;

  if (isFilter) {
    return (
      <button
        type="button"
        className={cn(
          pressed ? "bg-[var(--ui-primary)] text-[var(--ui-white)]" : classes,
          disabled && disabledClasses,
        )}
        aria-pressed={pressed ?? false}
        disabled={disabled}
        onClick={onToggle}
      >
        {content}
      </button>
    );
  }

  if (href) {
    return (
      <RouterLink to={href} className={cn(classes, disabled && disabledClasses)}>
        {content}
      </RouterLink>
    );
  }

  if (isRemovable) {
    return (
      <span className={cn(classes, disabled && disabledClasses)}>
        {content}
        <button
          type="button"
          className="ml-[var(--ui-sp-1)] flex -mx-[var(--ui-sp-1)] rounded hover:bg-[var(--ui-line-soft)] p-[var(--ui-sp-0-5)]"
          aria-label="Remove"
          disabled={disabled}
          onClick={onRemove}
        >
          ×
        </button>
      </span>
    );
  }

  return <span className={cn(classes, disabled && disabledClasses)}>{content}</span>;
}
