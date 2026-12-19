import { useEffect, useState, type CSSProperties } from 'react';
import { NavLink } from 'react-router';

import { Drawer } from '@/ui/drawer';
import { useLockBodyScroll } from '@/hooks/use-lock-body-scroll';
import { NAV_ITEMS } from '@/layout/nav-items';

const linkBase: CSSProperties = {
  position: 'relative',
  paddingBottom: 4,
  fontSize: 'var(--ui-t-body-3)',
  color: 'var(--ui-ink-3)',
  textDecoration: 'none',
  transition: 'color var(--ui-dur-link) var(--ui-ease)',
};

export function Nav() {
  return (
    <nav aria-label="Primary" style={{ display: 'none', alignItems: 'center', gap: 'var(--ui-s-6)' }} className="desktop-nav">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          prefetch="intent"
          viewTransition
          style={({ isActive }) => ({
            ...linkBase,
            color: isActive ? 'var(--ui-ink)' : 'var(--ui-ink-3)',
          })}
        >
          <span style={{ marginRight: 'var(--ui-sp-2)', fontFamily: 'var(--ui-font-mono)', fontSize: 'var(--ui-t-caption)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ui-ink-3)' }}>
            {item.index}
          </span>
          {item.label}
        </NavLink>
      ))}
      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

export function MobileNav({
  open,
  onClose,
  onDismiss,
}: {
  open: boolean;
  onClose: () => void;
  onDismiss: () => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(open);

  useEffect(() => {
    setDrawerOpen(open);
  }, [open]);

  useLockBodyScroll(drawerOpen);

  return (
    <Drawer
      open={drawerOpen}
      onClose={() => {
        setDrawerOpen(false);
        onDismiss();
      }}
      title="Menu"
      side="right"
      size="m"
    >
      <nav aria-label="Primary" style={{ marginTop: 'var(--ui-s-6)', display: 'flex', flexDirection: 'column', gap: 'var(--ui-sp-2)' }}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            prefetch="intent"
            viewTransition
            onClick={() => {
              setDrawerOpen(false);
              onClose();
            }}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'baseline',
              gap: 'var(--ui-s-4)',
              fontFamily: 'var(--ui-font-display)',
              fontSize: 'var(--ui-t-headline-3)',
              color: isActive ? 'var(--ui-white)' : 'var(--ui-white)',
              textDecoration: 'none',
              padding: '8px 0',
            })}
          >
            <span style={{ fontFamily: 'var(--ui-font-mono)', fontSize: 'var(--ui-t-caption)', color: 'var(--ui-accent-500)' }}>
              {item.index}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Drawer>
  );
}
