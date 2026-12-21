import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { FieldDensity, FieldSize } from '@/ui/types';
import { fieldTypographyVars, type FieldTypography } from '@/lib/fieldTypography';
import styles from './Input.module.scss';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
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
   * on focus, so stepping down is a call site's decision — a dense internal table can accept it,
   * a public form should not. The LABEL does not follow: `Field` keeps one standard size so a
   * column of labels stays straight.
   */
  typography?: FieldTypography;
  /**
   * An icon at the leading edge — a magnifier, a calendar.
   *
   * It is decorative and does not take the pointer, so clicking it focuses the field. Anything that
   * should be clickable is a button beside the input, not an icon inside it.
   */
  icon?: ReactNode;
  /**
   * ⚠️ A prefilled identity field must be `readOnly`, NEVER `disabled`. A disabled field submits
   * nothing, so the record arrives downstream with that value missing entirely — which is how a
   * sign-up form once sent a nameless registration. Read-only still submits.
   */
  readOnly?: boolean;
}

/**
 * Read-only and empty: an example placeholder there reads as an answer someone gave, so the field
 * is left blank instead.
 */
const readOnlyEmpty = ({
  readOnly,
  value,
  defaultValue,
}: Pick<InputHTMLAttributes<HTMLInputElement>, 'readOnly' | 'value' | 'defaultValue'>) =>
  Boolean(readOnly) && (value ?? defaultValue ?? '') === '';

/**
 * A text input.
 *
 * The native `size` attribute is not exposed: it is a character-count width nobody uses, and its
 * name is needed for nothing here — density is the axis this control has.
 *
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type = 'text', density = 'comfortable', size, typography, icon, style, ...rest },
  ref,
) {
  const input = (
    <input
      {...rest}
      placeholder={readOnlyEmpty(rest) ? undefined : rest.placeholder}
      ref={ref}
      type={type}
      style={{ ...fieldTypographyVars(typography), ...style }}
      className={cn(
        styles.root,
        size === 'sm' && styles.sm,
        !size && density === 'compact' && styles.compact,
        className,
      )}
    />
  );

  if (!icon) return input;

  return (
    <span className={styles.wrap}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {input}
    </span>
  );
});



