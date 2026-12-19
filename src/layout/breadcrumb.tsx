import type { CSSProperties } from 'react';
import { Link, useLocation } from 'react-router';

import { Container } from '@/ui/container';
import { getBreadcrumbTrail } from '@/lib/breadcrumbs';

const linkStyle: CSSProperties = {
  color: 'var(--ui-ink-3)',
  textDecoration: 'none',
  transition: 'color var(--ui-dur-link) var(--ui-ease)',
};

export function Breadcrumb() {
  const { pathname } = useLocation();
  const trail = getBreadcrumbTrail(pathname);
  if (trail.length === 0) return null;

  const lastIndex = trail.length - 1;

  return (
    <Container className="pt-8">
      <nav aria-label="Breadcrumb">
        <ol
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '4px 8px',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            fontFamily: 'var(--ui-font-mono)',
            fontSize: 'var(--ui-t-caption)',
          }}
        >
          {trail.map((crumb, index) => {
            const isCurrent = index === lastIndex;
            return (
              <li
                key={`${crumb.label}-${index}`}
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                {isCurrent ? (
                  <span aria-current="page" style={{ color: 'var(--ui-ink-2)' }}>
                    {crumb.label}
                  </span>
                ) : (
                  <Link to={crumb.href ?? '/'} style={linkStyle}>
                    {crumb.label}
                  </Link>
                )}
                {isCurrent ? null : (
                  <span aria-hidden="true" style={{ color: 'var(--ui-ink-3)' }}>
                    —
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </Container>
  );
}
