import type { HTMLAttributes, ReactNode } from 'react';

import { useStrings } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import { Icon } from '../icon';
import styles from './Tag.module.scss';

export interface TagProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onToggle'> {
  /**
   * The chip's text. Optional so a chip can take children instead — a label with an icon, or a
   * count beside a word. A removable chip should use `label`: it is what the remove button names.
   */
  label?: string;
  /**
   * A FILTER CHIP: pressable, and primary while it is on. Passing it makes the chip a
   * `<button aria-pressed>`, so the state a screen reader hears and the state a reader sees are the
   * same attribute and cannot drift apart.
   */
  pressed?: boolean;
  /** Called when a filter chip is pressed. Pass it with `pressed`. */
  onToggle?: () => void;
  /**
   * A REMOVABLE TOKEN: adds an × beside the label. For values a person has entered — an email
   * address, a typed tag. Not for a filter: removing a value and deselecting a filter look alike
   * and mean different things.
   */
  onRemove?: () => void;
  /**
   * `unsure` is the "Not sure yet" filter: dashed until pressed, then pale orange, so an open
   * question stands apart from the real answers beside it.
   */
  tone?: 'default' | 'unsure';
  /**
   * `sm` is the compact chip, 12px text in a tighter pill: a label that rides inside a line of other
   * content — a heading's row, a table cell — without making the line taller. `md` (the default) is
   * the brand's chip.
   */
  size?: 'md' | 'sm';
  disabled?: boolean;
  /** Content after the label — a count, a small icon. */
  children?: ReactNode;
  className?: string;
}

/**
 * The brand's chip, as a label, a filter or a removable token.
 *
 * A STATIC CHIP IS A LABEL: with neither `onToggle` nor `onRemove` this renders a plain span with
 * no hand cursor. A category label that looks clickable and is not wastes a reader's click. For a
 * coloured status indicator, use `Badge`.
 *
 */
export function Tag({
  label,
  pressed,
  onToggle,
  onRemove,
  tone = 'default',
  size = 'md',
  disabled = false,
  children,
  className,
  ...rest
}: TagProps) {
  const { t } = useStrings();
  const isFilter = pressed !== undefined || onToggle !== undefined;

  if (isFilter) {
    return (
      <button
        {...rest}
        type="button"
        className={cn(
          styles.root,
          tone === 'unsure' && styles.unsure,
          size === 'sm' && styles.sm,
          className,
        )}
        aria-pressed={pressed ?? false}
        disabled={disabled}
        onClick={onToggle}
      >
        {label ?? children}
      </button>
    );
  }

  return (
    <span
      {...rest}
      className={cn(
        styles.root,
        size === 'sm' && styles.sm,
        disabled && styles.disabled,
        className,
      )}
    >
      {label ?? children}
      {onRemove ? (
        <button
          type="button"
          className={styles.remove}
          aria-label={t('tag.remove', { label: label ?? '' })}
          disabled={disabled}
          onClick={onRemove}
        >
          <Icon name="x" size={12} />
        </button>
      ) : null}
    </span>
  );
}

