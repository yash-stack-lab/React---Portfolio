import { useId, useRef, useState, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import type { FieldDensity, FieldSize } from '@/ui/types';
import { useStrings } from '@/lib/i18n';
import { Icon } from '@/ui/icon';
import { IconButton } from '@/ui/icon-button';
import { VisuallyHidden } from '@/ui/visually-hidden';
import { fieldTypographyVars, type FieldTypography } from '@/lib/fieldTypography';
import styles from './SearchInput.module.scss';

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value' | 'type' | 'size'
> {
  /**
   * The box and its text, at one step. `md` (the default) is the brand's 16px field; `sm` is 14px
   * with tighter padding; `xs` is a 34px pill at 14px Light — the search in an app's top bar, where
   * it sits among 32px avatars and icon buttons rather than among form fields.
   */
  size?: FieldSize | 'xs';
  /** @deprecated The older padding-only axis. Pass `size` instead — `compact` means `size="sm"`. */
  density?: FieldDensity;
  /**
   * The control's own text size. Omitted, it is the brand's 16px field size. Below 16px iOS Safari
   * zooms the viewport on focus, so stepping down is a call site's decision.
   */
  typography?: FieldTypography;
  /** `pill` fully rounds the box, the shape a data-table toolbar uses. `xs` is always a pill. */
  shape?: 'default' | 'pill';

  value: string;
  onValueChange: (value: string) => void;
  /** The accessible name. "Search" alone does not say search WHAT. */
  label: string;
  /**
   * Starts as an icon and grows when opened — the table-toolbar variant. Ignored below 600px,
   * where the field is always open: a collapsed search box in a narrow column is a control nobody
   * finds.
   */
  collapsible?: boolean;
  className?: string;
}

/**
 * A search field: the brand's input with a leading magnifier.
 *
 * `type="search"`, so a phone keyboard offers a search key. The clear button is a real button
 * named for the field it clears — "Clear group search", not "Clear" — so a page with two search
 * boxes does not offer a screen reader two identical buttons.
 *
 * It does NOT debounce. Debouncing is a property of what you do with the value (a network call
 * wants it, filtering an array in memory does not), so it belongs to the caller.
 *
 */
export function SearchInput({
  value,
  onValueChange,
  label,
  collapsible = false,
  density = 'comfortable',
  size,
  typography,
  shape = 'default',
  className,
  placeholder,
  ...rest
}: SearchInputProps) {
  const { t } = useStrings();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const collapsed = collapsible && !open && !value;

  return (
    <div
      className={cn(
        styles.root,
        collapsible && styles.collapsible,
        collapsed && styles.collapsed,
        className,
      )}
      style={fieldTypographyVars(typography)}
    >
      <Icon name="search" size={16} className={styles.icon} />
      <VisuallyHidden as="label" htmlFor={id}>
        {label}
      </VisuallyHidden>
      <input
        {...rest}
        id={id}
        ref={inputRef}
        type="search"
        className={cn(
          styles.input,
          value && styles.hasValue,
          size === 'xs' && styles.xs,
          size === 'sm' && styles.sm,
          !size && density === 'compact' && styles.compact,
          (shape === 'pill' || size === 'xs') && styles.pill,
        )}
        value={value}
        placeholder={collapsed ? undefined : placeholder}
        onChange={(e) => onValueChange(e.target.value)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      />
      {value ? (
        <IconButton
          label={t('searchInput.clear', { label: label.toLowerCase() })}
          size="sm"
          className={styles.clear}
          onClick={() => {
            onValueChange('');
            inputRef.current?.focus();
          }}
        >
          <Icon name="x" size={14} />
        </IconButton>
      ) : null}
    </div>
  );
}




