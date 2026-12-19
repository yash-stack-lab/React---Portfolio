import type { CSSProperties } from 'react';
import { NavLink } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

import { NAV_ITEMS } from '@/layout/nav-items';
import { Container } from '@/ui/container';
import { externalLinkProps } from '@/lib/links';
import { site, socials } from '@/content/site';

const footerLinkStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--ui-sp-2)',
  fontSize: 'var(--ui-t-body-3)',
  lineHeight: '1.5',
  color: 'inherit',
  textDecoration: 'none',
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.12)',
        background: 'var(--ui-primary)',
        color: 'var(--ui-white)',
      }}
    >
      <Container>
        <div style={{ paddingBlock: 'var(--ui-s-16)' }}>
          <div
            style={{
              display: 'grid',
              gap: 'var(--ui-s-8)',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              alignItems: 'start',
            }}
          >
            <div>
              <p style={eyebrowStyle}>Portfolio</p>
              <p
                style={{
                  margin: 'var(--ui-s-4) 0 0',
                  maxWidth: '20rem',
                  fontFamily: 'var(--ui-font-display)',
                  fontSize: 'var(--ui-t-headline-3)',
                  lineHeight: '1.3',
                  color: 'inherit',
                }}
              >
                {site.name}
              </p>
              <p style={{ margin: 'var(--ui-sp-2) 0 0', fontSize: 'var(--ui-t-body-3)', color: 'rgba(255,255,255,0.72)' }}>
                {site.locality}
              </p>
            </div>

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
                    <a href={s.url} {...externalLinkProps()} style={footerLinkStyle}>
                      {s.label}
                      <ArrowUpRight size={14} style={{ opacity: 0.72 }} aria-hidden="true" />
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
                  fontSize: 'var(--ui-t-body-2)',
                  color: 'inherit',
                  textDecoration: 'underline',
                  textUnderlineOffset: 4,
                  wordBreak: 'break-word',
                }}
              >
                {site.email}
              </a>
            </div>
          </div>

          <div
            style={{
              marginTop: 'var(--ui-s-10)',
              paddingTop: 'var(--ui-s-4)',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 'var(--ui-s-4)',
              flexWrap: 'wrap',
              fontSize: 'var(--ui-t-caption)',
              color: 'rgba(255,255,255,0.68)',
            }}
          >
            <p style={{ margin: 0 }}>© {year} {site.name}</p>
            <p style={{ margin: 0 }}>Built with care.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

const eyebrowStyle: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--ui-font-mono)',
  fontSize: 'var(--ui-t-caption)',
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
  color: 'rgba(255,255,255,0.72)',
};

const listStyle: CSSProperties = {
  listStyle: 'none',
  margin: 'var(--ui-s-4) 0 0',
  padding: 0,
  display: 'grid',
  gap: 'var(--ui-s-2)',
};
