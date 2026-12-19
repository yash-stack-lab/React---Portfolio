import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import styles from './Card.module.scss';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /**
   * `boxed` by default: the white panel with a hairline border, which is what a card looks like
   * when nothing else gives it a shape. `bare` sits on the page with no edge of its own — the
   * catalogue's listing card, where the picture provides the shape.
   *
   * Boxed is the default because bare is the special case. A bare card is invisible until
   * something inside it draws an edge, so a caller who has not thought about the variant gets a
   * surface rather than nothing — and a caller who wants no edge is making a design decision and
   * can say so. It was the other way round in 0.23.0, where every panel that did not name a
   * variant lost its border and background without a type error to say why.
   */
  variant?: 'bare' | 'boxed';
  /**
   * How far the contents sit from the card's edge.
   *
   * Omitted, it follows the variant: a `boxed` card pads at `md`, because a panel whose text
   * touches its own border is not a panel; a `bare` card pads at `none`, because it has no border
   * for the text to touch and its padding belongs to whatever layout it sits in.
   *
   * Name it to override either way — `padding="none"` on a boxed card whose child is a
   * full-bleed picture, `padding="md"` on a bare one.
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /**
   * `article` by default. A card in a list wants `li`; a card that is entirely one link wants `a`,
   * which keeps the whole surface clickable without a nested-interactive problem.
   */
  as?: ElementType;
  /**
   * The destination, when the card IS the link (`as="a"`).
   *
   * Declared explicitly because `HTMLAttributes` does not carry it — the same shape
   * `VisuallyHidden` and `AppNav` use for a polymorphic element that may be an anchor. Making the
   * whole card one link is better than putting a link inside it: two tab stops for one destination
   * is two chances to land on the wrong one.
   */
  href?: string;
  /**
   * Marks the link as a download, for a card that IS a file — the catalogue's document list.
   *
   * Declared beside `href` for the same reason: `HTMLAttributes` carries neither, and a polymorphic
   * component has to name the attributes its elements need.
   */
  download?: boolean | string;
  children: ReactNode;
  className?: string;
}

/** The padding steps, as classes. `none` is the absence of one, so the layout stays untouched. */
const PAD: Record<NonNullable<CardProps['padding']>, string | undefined> = {
  none: undefined,
  sm: styles.padSm,
  md: styles.padMd,
  lg: styles.padLg,
};

/**
 * A card: a clipping surface, and an image that grows a little under the cursor.
 *
 * Everything visible inside it is composed by the caller — `Media` for the picture, `Typography` for
 * the eyebrow and heading, `Button` or `Link` for the action. That is why there are no `title` /
 * `sub` / `right` props: a card's contents differ in every one of the catalogue's listings, and a
 * slot per variation ends up as a prop nobody but one caller uses.
 *
 * IT DOES NOT KNOW ABOUT GRIDS. Width is the `<Grid item>`'s business — a card that carried its own span
 * applied a `grid-column` to whatever grid it landed in, which quietly breaks any grid that does not
 * have the columns it assumed.
 *
 */
export function Card({ variant = 'boxed', padding, as, children, className, ...rest }: CardProps) {
  const Component = as ?? 'article';
  const step = padding ?? (variant === 'boxed' ? 'md' : 'none');
  return (
    <Component
      {...rest}
      className={cn(styles.root, variant === 'boxed' && styles.boxed, PAD[step], className)}
    >
      {children}
    </Component>
  );
}

