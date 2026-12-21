/**
 * VisuallyHidden — visually hides content while keeping it accessible to screen readers.
 * Minimal port for the portfolio rebuild.
 */
import type { ElementType, HTMLAttributes, ReactNode } from 'react';

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  htmlFor?: string;
  children?: ReactNode;
}

export function VisuallyHidden({ as, className, children, ...rest }: VisuallyHiddenProps) {
  const Tag = as ?? 'span';
  return (
    <Tag
      {...rest}
      className={className}
      style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }}
    >
      {children}
    </Tag>
  );
}
