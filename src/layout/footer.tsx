import type { CSSProperties } from 'react';
import { NavLink } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

import { NAV_ITEMS } from '@/layout/nav-items';
import { externalLinkProps } from '@/lib/links';
import { site, socials } from '@/content/site';

const footerLinkStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'baseline',
  gap: 'var(--ui-sp-2)',
  fontSize: 'var(--ui-t-body-3)',
  color: 'inherit',
  textDecoration: 'none',
};

export function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--ui-line)',
        background: 'var(--ui-primary)',
        color: 'var(--ui-white)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--ui-page-max)',
          marginInline: 'auto',
          width: '100%',
          paddingInline: 'var(--ui-page-inset)',
          paddingBlock: 'var(--ui-s-16)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gap: 'var(--ui-s-8)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          }}
        >
          <nav aria-label="Footer">
            <p style={eyebrowStyle}>Pages</p>
            <ul style={listStyle}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavLink to={item.href} style={footerLinkStyle}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p style={eyebrowStyle}>Connect</p>
            <ul style={listStyle}>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    {...externalLinkProps()}
                    style={{ ...footerLinkStyle, alignItems: 'center' }}
                  >
                    {s.label}
                    <ArrowUpRight size={14} style={{ opacity: 0.7 }} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p style={eyebrowStyle}>Direct</p>
            <a
              href={`mailto:${site.email}`}
              style={{
                marginTop: 'var(--ui-s-4)',
                display: 'inline-block',
                fontFamily: 'var(--ui-font-display)',
                fontSize: 'var(--ui-t-headline-3)',
                color: 'inherit',
                textDecoration: 'underline',
                textUnderlineOffset: 4,
              }}
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const eyebrowStyle: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--ui-font-mono)',
  fontSize: 'var(--ui-t-caption)',
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
  opacity: 0.75,
};

const listStyle: CSSProperties = {
  listStyle: 'none',
  margin: 'var(--ui-s-4) 0 0',
  padding: 0,
  display: 'grid',
  gap: 'var(--ui-s-2)',
};