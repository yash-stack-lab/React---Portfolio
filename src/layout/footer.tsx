import type { CSSProperties } from 'react';
import { NavLink } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

import { NAV_ITEMS } from '@/layout/nav-items';
import { externalLinkProps } from '@/lib/links';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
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
  const reducedMotion = useReducedMotion();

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
            <p style={eyebrowStyle}>Sitemap</p>
            <ul style={listStyle}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavLink to={item.href} style={footerLinkStyle}>
                    <span style={indexStyle}>{item.index}</span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/experience" style={footerLinkStyle}>Experience</NavLink>
              </li>
              <li>
                <NavLink to="/capabilities" style={footerLinkStyle}>Capabilities</NavLink>
              </li>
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

        <div
          style={{
            marginTop: 'var(--ui-s-8)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 'var(--ui-s-4)',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: 'var(--ui-s-5)',
            fontFamily: 'var(--ui-font-mono)',
            fontSize: 'var(--ui-t-caption)',
            opacity: 0.8,
          }}
        >
          <p style={{ margin: 0 }}>© {new Date().getFullYear()} · {site.locality}</p>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reducedMotion ? 'auto' : 'smooth',
              })
            }
            style={{
              background: 'none',
              border: 0,
              color: 'inherit',
              font: 'inherit',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Back to top ↑
          </button>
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

const indexStyle: CSSProperties = {
  fontFamily: 'var(--ui-font-mono)',
  fontSize: 'var(--ui-t-caption)',
  opacity: 0.7,
};
