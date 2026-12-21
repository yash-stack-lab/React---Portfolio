import { forwardRef, useState, type ChangeEvent, type TextareaHTMLAttributes } from 'react';

import { useStrings } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import type { FieldDensity, FieldSize } from '@/ui/types';
import { fieldTypographyVars, type FieldTypography } from '@/lib/fieldTypography';
import styles from './Textarea.module.scss';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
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
  /**
   * Shows a `Characters: n/limit` count against this budget.
   *
   * Deliberately NOT paired with `maxLength` by default: a hard cap that silently swallows
   * keystrokes mid-sentence is worse than letting someone overrun and telling them by how much.
   * Pass `maxLength` too only where the cap is a real constraint — a database column, an upstream
   * API — rather than a house style.
   */
  showCount?: number;
}

/**
 * A multi-line text input.
 *
 * The count works for an UNCONTROLLED textarea as well as a controlled one: reading `value` alone
 * reports 0 for every field rendered through a `Field` render prop, which is most of them. A
 * controlled caller still wins — `value` is preferred whenever it is supplied.
 *
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    className,
    showCount,
    density = 'comfortable',
    size,
    typography,
    style,
    value,
    defaultValue,
    onChange,
    rows = 4,
    ...rest
  },
  ref,
) {
  const { t } = useStrings();

  const [typedLength, setTypedLength] = useState(
    typeof defaultValue === 'string' ? defaultValue.length : 0,
  );
  const length = typeof value === 'string' ? value.length : typedLength;

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setTypedLength(event.target.value.length);
    onChange?.(event);
  };

  const over = showCount != null && length > showCount;
  // Read-only and empty: an example placeholder would read as an answer someone gave.
  const readOnlyEmpty = Boolean(rest.readOnly) && (value ?? defaultValue ?? '') === '';

  return (
    <>
      <textarea
        {...rest}
        placeholder={readOnlyEmpty ? undefined : rest.placeholder}
        ref={ref}
        rows={rows}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        className={cn(
          styles.root,
          size === 'sm' && styles.sm,
          !size && density === 'compact' && styles.compact,
          className,
        )}
        style={{ ...fieldTypographyVars(typography), ...style }}
      />
      {showCount != null ? (
        /* Over the budget the text is identical and only the colour changes. The pair already says
           it — 78/40 is self-evidently over — and spelling out "38 over" restates the subtraction
           the reader has just done. */
        <span className={cn(styles.count, over && styles.over)} aria-live="polite">
          {t('textarea.count', { count: String(length), max: String(showCount) })}
        </span>
      ) : null}
    </>
  );
});



