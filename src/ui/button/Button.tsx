import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Slot } from '@radix-ui/react-slot';

import { useOnDark } from '@/lib/surface';
import { cn } from '@/lib/cn';
import styles from './Button.module.scss';

/**
 * The brand's button variants.
 *
 * THREE, plus one addition. The design system publishes eleven classes, but they collapse:
 * `solid`/`primary`/`primary` are one thing, `outline`/`ghost` are one thing, and every `-white` /
 * `-on-dark` class is the same variant seen on a dark surface — which this component reads from the
 * surface rather than making the caller name. `text` is the quietest of them: borderless like `bare`
 * but taking no background on hover either, only a colour shift. `danger` and `link` have no
 * counterpart in the brand; see their notes in the stylesheet. `danger-outline` is `danger` at the
 * weight of `outline`: for a destructive action that must be findable but is not the main one.
 */
export type ButtonVariant =
  'solid' | 'outline' | 'bare' | 'ghost' | 'text' | 'danger' | 'danger-outline' | 'link';

/**
 * `md` is the brand's 48px CTA; `sm` its 44px, the one to use beside a form field. `xs` is a 32px
 * button for inside a dense surface — an alert's actions, a card's footer, a table row. `field-sm`
 * is sized to a small field (`Select size="sm"`, `SearchInput size="sm"`): the field's text, its
 * padding and so its height, for a button that sits in a row of small fields — a toolbar's
 * "Clear Filters", a filter panel's "Done".
 */
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs' | 'field-sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * `default` is the brand's 4px radius; `pill` its fully rounded one.
   *
   * The brand also publishes `ds-btn-square`, which sets the same radius the base already has —
   * so there is nothing for a caller to ask for there.
   */
  shape?: 'default' | 'pill';
  /**
   * Light-on-dark colouring.
   *
   * DEFAULTS FROM THE SURFACE: inside a primary `Section` a solid button is already white-on-primary, so
   * the caller does not name a `-white` variant and cannot forget to. Pass it explicitly to
   * override — a light card sitting on a primary band needs `inverse={false}`.
   */
  inverse?: boolean;
  /**
   * Shows a spinner in place of the leading icon and stops the button responding.
   *
   * `aria-busy` goes with it, and the label STAYS: a button whose text is replaced by a spinner
   * leaves a reader who looks away for a second unable to tell what it was they pressed.
   */
  loading?: boolean;
  fullWidth?: boolean;
  /** Icon-before-label slot. Pass an `<Icon />`; it inherits the button's colour. */
  iconBefore?: ReactNode;
  /**
   * Icon-after-label slot.
   *
   * This one gets the brand's arrow nudge — 3px to the right on hover — which is the affordance
   * that says "this goes somewhere". That is why it is a named slot rather than an anonymous child.
   */
  iconAfter?: ReactNode;
  /**
   * Renders the child element with the button's styling instead of a `<button>`.
   *
   * The case this exists for is a link that looks like a button — `<Button asChild><a href=…>` —
   * which must stay an `<a>` so it opens in a new tab, shows a target on hover, and is announced as
   * a link. Copying the class list onto an anchor is the alternative, and it silently drifts.
   *
   * The child must be a single element that forwards props and a ref. With `asChild`, `type` is not
   * applied — an anchor has no `type` — so a real submit button must not use it.
   *
   * `iconBefore` / `iconAfter` work here too: they are spliced into the child's own children, since
   * the `Slot` this renders through accepts exactly one child of its own.
   */
  asChild?: boolean;
}

/**
 * The brand's button.
 *
 * 16px Regular at 16/24 padding, a 4px radius, and an outline variant that fills primary on hover —
 * the most recognisable interaction in the system.
 *
 * It is not sized to a form field: this brand's inputs are ~40px against a 48px button, so `size=
 * "sm"` (44px) is the one to reach for beside one.
 *
 * `disabled` and `aria-busy` are applied AFTER the prop spread on purpose. `disabled` is destructured
 * out, so spreading last would put `disabled: undefined` over the computed value and a loading
 * button would stay pressable.
 *
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'solid',
    size = 'md',
    shape = 'default',
    inverse,
    loading = false,
    disabled = false,
    fullWidth = false,
    iconBefore,
    iconAfter,
    asChild = false,
    className,
    children,
    type,
    ...rest
  },
  ref,
) {
  const surfaceIsDark = useOnDark();
  /* `??` and not `||`: `inverse={false}` on a dark surface is a deliberate override. */
  const onDark = inverse ?? surfaceIsDark;

  const classes = cn(
    styles.root,
    styles[variant],
    size === 'sm' && styles.sm,
    size === 'xs' && styles.xs,
    size === 'lg' && styles.lg,
    size === 'field-sm' && styles.fieldSm,
    shape === 'pill' && styles.pill,
    /* Danger keeps its own colour on a dark surface — a destructive action does not become a
       white button because the band behind it is primary. */
    onDark && variant !== 'danger' && variant !== 'danger-outline' && styles.inverse,
    fullWidth && styles.fullWidth,
    className,
  );

  const inner = (
    <>
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : iconBefore}
      {children}
      {iconAfter ? <span className={styles.iconAfter}>{iconAfter}</span> : null}
    </>
  );

  if (asChild) {
    /* The Slot takes exactly one child, so the icons are spliced into the CHILD's children rather
       than sitting beside it — otherwise Slot sees three children and throws. */
    const child = isValidElement(children)
      ? cloneElement(
          children as ReactElement<{ children?: ReactNode }>,
          undefined,
          <>
            {iconBefore}
            {(children as ReactElement<{ children?: ReactNode }>).props.children}
            {iconAfter ? <span className={styles.iconAfter}>{iconAfter}</span> : null}
          </>,
        )
      : children;

    return (
      <Slot className={classes} ref={ref} {...rest}>
        {child}
      </Slot>
    );
  }

  return (
    <button
      className={classes}
      ref={ref}
      type={type ?? 'button'}
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {inner}
    </button>
  );
});

