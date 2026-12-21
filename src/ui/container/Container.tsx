import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import styles from './Container.module.scss';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /**
   * How wide the measure is.
   *
   * `page` is the brand's own 1440px shell. `reading` (760px) and `prose` (640px) are the two
   * narrower widths the catalogue keeps setting inline, because a line of text that long cannot be
   * read — the eye loses its place returning to the left.
   */
  width?: 'page' | 'reading' | 'prose';
  as?: ElementType;
  children: ReactNode;
  className?: string | undefined;
}

/**
 * The centred column inside a `Section`.
 *
 * Separate from `Section` on purpose: a band's surface runs edge to edge while its content does
 * not, and one component doing both means a full-bleed image inside a constrained section needs an
 * escape hatch. Two components need none.
 *
 */
export function Container({ width = 'page', as, children, className, ...rest }: ContainerProps) {
  const Tag = as ?? 'div';
  return (
    <Tag
      className={cn(
        styles.root,
        width === 'reading' && styles.reading,
        width === 'prose' && styles.prose,
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

