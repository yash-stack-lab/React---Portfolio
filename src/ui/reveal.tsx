import type { ReactNode } from 'react';

import { useReveal } from '@/hooks/use-reveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reveals children on scroll. Respects prefers-reduced-motion via the hook.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? 'translateY(0)' : 'translateY(12px)',
        transition: revealed
          ? `opacity 0.6s var(--ui-ease-reveal) ${delay}ms, transform 0.6s var(--ui-ease-reveal) ${delay}ms`
          : undefined,
      }}
    >
      {children}
    </div>
  );
}
