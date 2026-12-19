import { forwardRef, useState, type ChangeEvent, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type TextareaSize = "sm" | "md";
export type TextareaDensity = "comfortable" | "compact";

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  /** `sm` is 40px with 14px text; `md` (default) is 46px with 16px text. */
  size?: TextareaSize;
  /** @deprecated Pass `size` instead — `compact` means `size="sm"`. */
  density?: TextareaDensity;
  /** Shows a `Characters: n/limit` count against this budget. */
  showCount?: number;
}

/**
 * A multi-line text input. Ported from the UI kit's `Textarea`.
 *
 * Works uncontrolled as well as controlled. Over the budget, only the colour changes.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      className,
      showCount,
      density = "comfortable",
      size,
      value,
      defaultValue,
      onChange,
      rows = 4,
      ...rest
    },
    ref,
  ) {
    const [typedLength, setTypedLength] = useState(
      typeof defaultValue === "string" ? defaultValue.length : 0,
    );
    const length = typeof value === "string" ? value.length : typedLength;

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      setTypedLength(event.target.value.length);
      onChange?.(event);
    };

    const over = showCount != null && length > showCount;
    const readOnlyEmpty =
      Boolean(rest.readOnly) && (value ?? defaultValue ?? "") === "";

    return (
      <>
        <textarea
          {...rest}
          ref={ref}
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          placeholder={readOnlyEmpty ? undefined : rest.placeholder}
          onChange={handleChange}
          className={cn(
            "block w-full rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] text-[var(--ui-ink)]",
            "placeholder:text-[var(--ui-ink-3)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--ui-focus)]/25",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "resize-y min-h-[96px]",
            size === "sm"
              ? "text-[var(--ui-t-ui-13)] px-[var(--ui-sp-3)] py-[var(--ui-sp-2)]"
              : "text-[var(--ui-t-button)] px-[var(--ui-s-3)] py-[var(--ui-sp-2-5)]",
            density === "compact" && !size && "px-[var(--ui-sp-3)] py-[var(--ui-sp-2)]",
            className,
          )}
        />
        {showCount != null ? (
          <span
            className={cn("mt-[var(--ui-sp-1)] flex justify-end text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] tabular-nums", over && "text-[var(--ui-neg)]")}
            aria-live="polite"
          >
            {length} / {showCount}
          </span>
        ) : null}
      </>
    );
  },
);

Textarea.displayName = "Textarea";
