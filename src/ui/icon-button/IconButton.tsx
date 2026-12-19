import { forwardRef, type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { Button, type ButtonProps, type ButtonVariant } from '../button';
import styles from './IconButton.module.scss';

export interface IconButtonProps extends Omit<
  ButtonProps,
  'children' | 'size' | 'iconBefore' | 'iconAfter'
> {
  /**
   * REQUIRED, and the whole reason this is a separate component from `Button`.
   *
   * An icon-only button has no accessible name unless one is given to it. A raw
   * `<button><Icon /></button>` has to remember `aria-label` every time; here the type system
   * remembers.
   */
  label: string;
  /** The icon. Sized by the stylesheet — 18px at `md`, 16px at `sm`. */
  children: ReactNode;
  /** `md` is the brand's 48px square; `sm` is 40px; `lg` the 80px play button over a picture. */
  size?: 'sm' | 'md' | 'lg';
  /**
   * ROUND, for a control sitting on a photograph — a play button, a carousel arrow.
   *
   * It grows slightly on hover, which the square does not: a circle can scale without its corners
   * arriving somewhere unexpected, and over a picture there is nothing beside it to disturb.
   *
   * Its own prop rather than `Button`'s `shape`, which chooses between the brand's square and pill
   * for a labelled button — a different question from whether an icon alone is a disc.
   */
  circle?: boolean;
  /**
   * BARE BY DEFAULT, unlike `Button`.
   *
   * An icon alone is nearly always a quiet affordance — a close, a kebab, a clear — sitting inside
   * something else that owns the emphasis. Inheriting `Button`'s solid default made every one of
   * them a filled primary square, including the × inside a search field. Ask for `solid` where the icon
   * IS the action, as the catalogue's add button does.
   */
  variant?: ButtonVariant;
}

/**
 * A button carrying an icon and nothing else.
 *
 * It renders through `Button`, so it takes the same variants and the same dark-surface behaviour and
 * cannot drift from them; the only thing it adds is the square shape and the larger glyph the brand
 * gives an icon that is carrying the whole meaning.
 *
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, children, size = 'md', circle = false, variant = 'bare', className, ...rest },
  ref,
) {
  return (
    <Button
      {...rest}
      variant={variant}
      ref={ref}
      aria-label={label}
      className={cn(
        styles.root,
        size === 'sm' && styles.sm,
        size === 'lg' && styles.lg,
        circle && styles.circle,
        className,
      )}
    >
      {children}
    </Button>
  );
});

