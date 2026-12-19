import { useCallback, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { Menu } from 'lucide-react';

import { MobileNav, Nav } from '@/layout/nav';

export function Header() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const dismiss = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          borderBottom: '1px solid var(--ui-line)',
          background: 'color-mix(in srgb, var(--ui-surface) 92%, transparent)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div
          style={{
            maxWidth: '75rem',
            marginInline: 'auto',
            display: 'flex',
            height: 64,
            width: '100%',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingInline: '20px',
          }}
        >
          <NavLink
            to="/"
            style={{
              fontFamily: 'var(--ui-font-display)',
              fontSize: '1.25rem',
              color: 'var(--ui-ink)',
              textDecoration: 'none',
            }}
          >
            YK
          </NavLink>
          <Nav />
          <button
            ref={triggerRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            style={{
              display: 'inline-flex',
              height: 40,
              width: 40,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 6,
              border: 0,
              background: 'transparent',
              color: 'var(--ui-ink)',
              cursor: 'pointer',
            }}
            className="mobile-menu-trigger"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>
      <MobileNav open={open} onClose={close} onDismiss={dismiss} />
      <style>{`
        @media (min-width: 900px) {
          .mobile-menu-trigger { display: none !important; }
        }
      `}</style>
    </>
  );
}
