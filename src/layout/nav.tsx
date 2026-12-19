import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

import { Drawer } from '@/ui/drawer';
import { useLockBodyScroll } from '@/hooks/use-lock-body-scroll';
import { NAV_ITEMS } from '@/layout/nav-items';
import { cn } from '@/lib/cn';
import styles from './nav.module.scss';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(styles.link, isActive && styles.active);

export function Nav() {
  return (
    <nav aria-label="Primary" className={styles.desktopNav}>
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          prefetch="intent"
          viewTransition
          className={linkClass}
        >
          {item.label}
        </NavLink>
      ))}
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
      <nav aria-label="Primary" className={styles.mobileList}>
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
            className={({ isActive }) => cn(styles.mobileLink, isActive && styles.mobileActive)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Drawer>
  );
}
