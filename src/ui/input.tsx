import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type InputSize = "sm" | "md";
export type InputDensity = "comfortable" | "compact";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** `sm` is 40px with 14px text; `md` (default) is 46px with 16px text. */
  size?: InputSize;
  /** @deprecated Pass `size` instead — `compact` means `size="sm"`. */
  density?: InputDensity;
  /** An icon at the leading edge — decorative, does not take the pointer. */
  icon?: ReactNode;
  /** A prefilled identity field should be `readOnly`, never `disabled` (disabled submits nothing). */
  readOnly?: boolean;
}

/** Read-only and empty: a placeholder would read as an answer someone gave, so leave it blank. */
const readOnlyEmpty = ({
  readOnly,
  value,
  defaultValue,
}: Pick<InputHTMLAttributes<HTMLInputElement>, "readOnly" | "value" | "defaultValue">) =>
  Boolean(readOnly) && (value ?? defaultValue ?? "") === "";

/**
 * A text input. Ported from the UI kit's `Input`, written in the portfolio's Tailwind with UI kit
 * tokens.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    type = "text",
    density = "comfortable",
    size,
    icon,
    readOnly = false,
    style,
    ...rest
  },
  ref,
) {
  const base = cn(
    "block w-full rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] text-[var(--ui-ink)]",
    "placeholder:text-[var(--ui-ink-3)]",
    "focus:outline-none focus:ring-2 focus:ring-[var(--ui-focus)]/25",
    "disabled:cursor-not-allowed disabled:opacity-50",
    size === "sm"
      ? `h-[var(--ui-control-h-sm)] px-[var(--ui-sp-3)] py-[var(--ui-sp-2)] text-[var(--ui-t-ui-13)]`
      : `h-[var(--ui-control-h-md)] px-[var(--ui-s-3)] py-[var(--ui-sp-2-5)] text-[var(--ui-t-button)]`,
    density === "compact" && !size && "px-[var(--ui-sp-3)] py-[var(--ui-sp-2)]",
    className,
  );

  const input = (
    <input
      {...rest}
      ref={ref}
      type={type}
      readOnly={readOnly}
      style={style}
      placeholder={readOnlyEmpty({ readOnly, value: rest.value, defaultValue: rest.defaultValue }) ? undefined : rest.placeholder}
      className={base}
    />
  );

  if (!icon) return input;

  return (
    <span className="relative block w-full">
      <span className="absolute left-[var(--ui-s-4)] top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ui-ink-3)] pointer-events-none">
        {icon}
      </span>
      <input
        {...rest}
        ref={ref}
        type={type}
        readOnly={readOnly}
        style={style}
        placeholder={readOnlyEmpty({ readOnly, value: rest.value, defaultValue: rest.defaultValue }) ? undefined : rest.placeholder}
        className={cn(
          "block w-full rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] pl-[var(--ui-s-6)] pr-[var(--ui-s-3)] py-[var(--ui-sp-2-5)] text-[var(--ui-ink)]",
          "placeholder:text-[var(--ui-ink-3)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--ui-focus)]/25",
          "disabled:cursor-not-allowed disabled:opacity-50",
          size === "sm"
            ? `h-[var(--ui-control-h-sm)] pl-[var(--ui-s-5)] pr-[var(--ui-sp-3)] text-[var(--ui-t-ui-13)]`
            : `h-[var(--ui-control-h-md)] pl-[var(--ui-s-6)] pr-[var(--ui-s-3)] text-[var(--ui-t-button)]`,
          density === "compact" && !size && "pl-[var(--ui-s-5)] pr-[var(--ui-sp-3)]",
          className,
        )}
      />
    </span>
  );
});

Input.displayName = "Input";
