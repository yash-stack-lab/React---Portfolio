import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import { SurfaceProvider, type Surface } from '@/lib/surface';
import { cn } from '@/lib/cn';
import styles from './Section.module.scss';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /**
   * Which of the brand's four page surfaces. White is the default because it is the catalogue's:
   * 79 of the 89 modules offer it, and every one of those offers it first.
   */
  surface?: Surface;
  /**
   * Drops the vertical rhythm, for a section that butts against another of the same surface or
   * whose content brings its own spacing.
   */
  flush?: boolean;
  /** `section` by default. A page's first band is often a `header`. */
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

/**
 * One horizontal band of a page: a surface, and the brand's vertical rhythm.
 *
 * THE SHELL 79 OF THE 89 MODULES START WITH: every module in the catalogue opens with a
 * `.ds-section` carrying a `data-surface`, and the four surfaces mean the same thing in all of them.
 *
 * It also PUBLISHES its surface, so text inside a primary band comes out light without every line
 * passing `inverse`. The brand expresses that with descendant selectors (`.ds-on-primary .ds-muted`),
 * which cannot reach these components: their classes are hashed by CSS Modules, and no rule in the
 * vendored sheet knows the generated names.
 *
 * It does NOT centre or constrain its content — that is `Container`, and keeping them apart is what
 * lets a full-bleed image sit in a section that also holds a centred column.
 *
 */
export function Section({
  surface = 'white',
  flush = false,
  as,
  children,
  className,
  ...rest
}: SectionProps) {
  const Tag = as ?? 'section';
  return (
    <Tag
      className={cn(styles.root, styles[surface], flush && styles.flush, className)}
      data-surface={surface}
      {...rest}
    >
      <SurfaceProvider surface={surface}>{children}</SurfaceProvider>
    </Tag>
  );
}

