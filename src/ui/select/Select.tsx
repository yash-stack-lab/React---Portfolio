import { forwardRef, type ButtonHTMLAttributes, type ElementRef, type ReactNode } from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { cn } from '@/lib/cn';
import type { FieldDensity, FieldSize } from '@/ui/types';
import { Badge } from '@/ui/badge';
import { Icon } from '@/ui/icon';
import { fieldTypographyVars, type FieldTypography } from '@/lib/fieldTypography';
import styles from './Select.module.scss';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean | undefined;
  /**
   * A short tag beside the option in the open list — a score, a count — that helps the choice
   * but is not part of it. The closed control shows the label alone.
   */
  badge?: string | undefined;
}

/**
 * Everything the underlying control takes that this component does not name itself — `data-*` for
 * a test hook, and the `aria-describedby` / `aria-invalid` that `Field` hands its control. Before
 * this existed those props were silently dropped, so the control never announced its hint or its
 * error when used inside a `Field`.
 */
type SelectTriggerAttrs = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue' | 'onChange' | 'children' | 'name' | 'id' | 'disabled' | 'className'
>;

export interface SelectProps extends SelectTriggerAttrs {
  /**
   * The control's box and its text, at one step: `sm` is 8/12 padding at 14px, `md` (the default)
   * is 11/13 at the brand's 16px field size.
   *
   * Prefer this over `density`, which moves padding only and leaves the type where it was.
   */
  size?: FieldSize;
  /** @deprecated The older padding-only axis. Pass `size` instead — `compact` means `size="sm"`. */
  density?: FieldDensity;
  /**
   * The control's own text size. Omitted, it is the brand's 16px field size.
   *
   * Separate from `density`, which moves padding only. Below 16px iOS Safari zooms the viewport
   * on focus, so stepping down is a call site's decision. The LABEL does not follow: `Field`
   * keeps one standard size so a column of labels stays straight.
   */
  typography?: FieldTypography;

  options?: SelectOption[];
  /** Shown when nothing is chosen. Radix keeps it out of the value, so it can never be submitted. */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The accessible name, when no `Field` or visible `<label>` provides one. */
  label?: string;
  disabled?: boolean | undefined;
  /**
   * Announced on the trigger as `aria-required`, since that is what a screen reader reads; Radix
   * puts `required` only on its hidden native select, which assistive tech skips.
   */
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /** Where to portal the listbox. See `PopoverPanel`'s `container`. */
  container?: HTMLElement | null;
  children?: ReactNode;
}

/**
 * A single choice from a list, on `@radix-ui/react-select`.
 *
 * **This replaces a native `<select>`, and that trade is worth stating plainly.** The kit's
 * recorded reasoning for staying native was that the OS picker on a phone is bigger, familiar and
 * accessible for free — which remains true, and is what this gives up. What it buys is a control
 * that can actually be styled: a native select's *closed* state is themeable, but its open list is
 * browser chrome, so the dropdown never matched the rest of the kit and could not show a tick, a
 * disabled row or a token colour. Radix's listbox is our markup, with typeahead, collision handling
 * and full keyboard support, and it keeps a hidden native input so `name` still submits.
 *
 * For a list long enough to want filtering, that is `Combobox`. For a menu of ACTIONS rather than
 * a choice of values, that is `Menu`.
 */
export const Select = forwardRef<ElementRef<typeof SelectPrimitive.Trigger>, SelectProps>(
  function Select(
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
      density = 'comfortable',
      size,
      typography,
      style,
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
            styles.trigger,
            size === 'sm' && styles.sm,
            !size && density === 'compact' && styles.compact,
            className,
          )}
          style={{ ...fieldTypographyVars(typography), ...style }}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon className={styles.chevron}>
            <Icon name="chevron-down" size={16} />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal container={container ?? undefined}>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className={styles.content}
            style={fieldTypographyVars(typography ?? (size === 'sm' ? 'body-3' : undefined))}
          >
            <SelectPrimitive.Viewport className={styles.viewport}>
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
  },
);

export interface SelectItemProps {
  value: string;
  children: ReactNode;
  disabled?: boolean | undefined;
  /** See `SelectOption.badge`: shown in the list, never in the closed control. */
  badge?: string | undefined;
}

/** One row. Exported for the cases that need grouping or custom content rather than `options`.  *
 * The brand's select is a native `<select>` with an appearance-stripped chevron; this is a listbox,
 * because the catalogue specifies only the closed control and a listbox is the one that can be styled
 * open, typed into and kept in step across browsers. The closed control is the brand's, to the pixel.
 *
 */
export function SelectItem({ value, children, disabled, badge }: SelectItemProps) {
  return (
    <SelectPrimitive.Item value={value} disabled={disabled} className={styles.item}>
      <span className={styles.text}>
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        {badge ? (
          <Badge variant="secondary">
            {badge}
          </Badge>
        ) : null}
      </span>
      <SelectPrimitive.ItemIndicator className={styles.tick}>
        <Icon name="check" size={14} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}



