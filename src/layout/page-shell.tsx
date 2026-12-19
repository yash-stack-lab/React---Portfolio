import type { ReactNode } from 'react';

import { Container } from '@/ui/container';

export function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <Container className={className}>{children}</Container>;
}
