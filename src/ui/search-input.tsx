import { forwardRef, useId, useRef, useState, type InputHTMLAttributes } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export type SearchInputSize = "sm" | "md" | "xs";
export type SearchInputDensity = "comfortable" | "compact";

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "type" | "size"
> {
  /** `md` (default) is the brand's 46px field; `sm` is 40px; `xs` is a 34px pill. */
  size?: SearchInputSize;
  /** @deprecated Pass `size` instead — `compact` means `size="sm"`. */
  density?: SearchInputDensity;
  /** `pill` fully rounds the box. `xs` is always a pill. */
  shape?: "default" | "pill";
  value: string;
  onValueChange: (value: string) => void;
  /** The accessible name — "Search" alone does not say search WHAT. */
  label: string;
  /** Starts as an icon and grows when opened. Ignored below 600px. */
  collapsible?: boolean;
  className?: string;
}

/**
 * A search field: the brand's input with a leading magnifier and a clear button.
 *
 * `type="search"` so a phone keyboard offers a search key. Does NOT debounce — debouncing is a
 * property of what you do with the value, so it belongs to the caller. Styled with UI kit tokens.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onValueChange,
      label,
      collapsible = false,
      density = "comfortable",
      size,
      shape = "default",
      className,
      placeholder,
      ...rest
    }: SearchInputProps,
  ) {
    const id = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const collapsed = collapsible && !open && !value;

    return (
      <div
        className={cn(
          "relative min-w-0",
          collapsible && "collapsible",
          collapsed && "collapsed",
          className,
        )}
      >
        <span className="absolute left-[var(--ui-s-3)] top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ui-ink-3)] pointer-events-none">
          <Search size={16} strokeWidth={2} />
        </span>
        <span className="sr-only" id={`${id}-label`}>
          {label}
        </span>
        <input
          {...rest}
          id={id}
          ref={inputRef}
          type="search"
          aria-labelledby={`${id}-label`}
          className={cn(
            "block w-full rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] pl-[var(--ui-s-5)] pr-[var(--ui-s-3)] py-[var(--ui-sp-2-5)] text-[var(--ui-ink)]",
            "placeholder:text-[var(--ui-ink-3)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--ui-focus)]/25",
            "disabled:cursor-not-allowed disabled:opacity-50",
            value && "pr-[var(--ui-s-4)]",
            size === "xs" && "h-[34px] rounded-full px-[var(--ui-sp-3)] text-[var(--ui-t-ui-13)]",
            size === "sm" && "text-[var(--ui-t-ui-13)] pl-[var(--ui-s-4)] pr-[var(--ui-s-3)] py-[var(--ui-sp-2)]",
            density === "compact" && !size && "pl-[var(--ui-s-4)] pr-[var(--ui-s-3)] py-[var(--ui-sp-2)]",
            (shape === "pill" || size === "xs") && "rounded-full",
            className,
          )}
          value={value}
          placeholder={collapsed ? undefined : placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
        />
        {value ? (
          <button
            type="button"
            className="absolute right-[var(--ui-sp-2)] top-1/2 -translate-y-1/2 h-5 w-5 rounded-full p-0 text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:bg-[var(--ui-line-soft)] hover:text-[var(--ui-accent)] focus-visible:ring-2 focus-visible:ring-[var(--ui-focus)]"
            aria-label={label ? `Clear ${label.toLowerCase()}` : "Clear"}
            onClick={() => {
              onValueChange("");
              inputRef.current?.focus();
            }}
          >
            <X size={14} strokeWidth={2} />
          </button>
        ) : null}
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";
