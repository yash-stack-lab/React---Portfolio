import { forwardRef, type ElementRef, type ReactNode } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export type SelectSize = "sm" | "md";
export type SelectDensity = "comfortable" | "compact";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** A short tag beside the option in the open list — a score, a count. */
  badge?: string;
}

type SelectTriggerAttrs = Omit<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>,
  "value" | "defaultValue" | "onValueChange" | "children" | "name" | "id" | "disabled" | "className"
>;

export interface SelectProps extends SelectTriggerAttrs {
  /** `sm` is 40px with 14px text; `md` (default) is 46px with 16px text. */
  size?: SelectSize;
  /** @deprecated Pass `size` instead — `compact` means `size="sm"`. */
  density?: SelectDensity;
  options?: SelectOption[];
  /** Shown when nothing is chosen. Radix keeps it out of the value, so it can never be submitted. */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The accessible name, when no `Field` or visible `<label>` provides one. */
  label?: string;
  disabled?: boolean;
  /** Announced on the trigger as `aria-required`. */
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /** Where to portal the listbox. */
  container?: HTMLElement | null;
  children?: ReactNode;
}

/**
 * A single choice from a list, on `@radix-ui/react-select`.
 *
 * Replaces a native `<select>`: the closed state is stylable and the open list is our markup,
 * with typeahead, collision handling and full keyboard support. A hidden native input keeps
 * `name` submitting. Styled with UI kit tokens.
 */
export const Select = forwardRef<
  ElementRef<typeof SelectPrimitive.Trigger>,
  SelectProps
>(function Select(
  {
    options,
    placeholder,
    value,
    defaultValue,
    onValueChange,
    label,
    disabled,
    required,
    name,
    id,
    density = "comfortable",
    size,
    className,
    container,
    children,
    ...rest
  },
  ref,
) {
  return (
    <SelectPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
      required={required}
      name={name}
    >
      <SelectPrimitive.Trigger
        {...rest}
        ref={ref}
        id={id}
        aria-label={label}
        aria-required={required || undefined}
        className={cn(
          "flex items-center justify-between w-full text-left rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] px-[var(--ui-s-3)] py-[var(--ui-sp-2-5)] text-[var(--ui-ink)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--ui-focus)]/25",
          "cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
          size === "sm"
            ? `h-[var(--ui-control-h-sm)] px-[var(--ui-sp-3)] py-[var(--ui-sp-2)] text-[var(--ui-t-ui-13)]`
            : `h-[var(--ui-control-h-md)] px-[var(--ui-s-3)] py-[var(--ui-sp-2-5)] text-[var(--ui-t-button)]`,
          density === "compact" && !size && "px-[var(--ui-sp-3)] py-[var(--ui-sp-2)]",
          className,
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon className="flex-none text-[var(--ui-ink-3)] shrink-0">
          <ChevronDown size={16} strokeWidth={2} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal container={container ?? undefined}>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className={cn(
            "z-[var(--ui-z-popup)] min-w-[var(--radix-select-trigger-width)] max-h-[var(--radix-select-content-available-height)] overflow-hidden rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] shadow-lg",
          )}
        >
          <SelectPrimitive.Viewport className="p-[var(--ui-sp-1)]">
            {options?.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                badge={option.badge}
              >
                {option.label}
              </SelectItem>
            ))}
            {children}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
});

export interface SelectItemProps {
  value: string;
  children: ReactNode;
  disabled?: boolean | undefined;
  badge?: string | undefined;
}

export function SelectItem({ value, children, disabled, badge }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      value={value}
      disabled={disabled}
      className={cn(
        "flex items-center justify-between gap-[var(--ui-sp-2)] px-[var(--ui-sp-3)] py-[var(--ui-sp-2)] text-[var(--ui-t-body-3)] text-[var(--ui-ink)]",
        "cursor-pointer outline-none",
        "data-[highlighted]:bg-[var(--ui-wash)] data-[highlighted]:text-[var(--ui-primary)]",
        "data-[disabled]:text-[var(--ui-ink-3)] data-[disabled]:cursor-default",
      )}
    >
      <span className="flex items-center gap-[var(--ui-sp-2)] min-w-0">{children}</span>
      {badge ? (
        <span className="flex-none inline-flex items-center rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-transparent px-[var(--ui-sp-2)] py-[var(--ui-sp-0)] text-[var(--ui-t-ui-13)] text-[var(--ui-ink-3)]">
          {badge}
        </span>
      ) : null}
      <SelectPrimitive.ItemIndicator className="flex-none text-[var(--ui-accent)]">
        <ChevronDown size={14} strokeWidth={2} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

Select.displayName = "Select";
