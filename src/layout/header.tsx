import { useCallback, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { Menu } from 'lucide-react';

import { IconButton } from '@/ui/icon-button';
import { MobileNav, Nav } from '@/layout/nav';
import styles from './header.module.scss';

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
      <header className={styles.header}>
        <div className={styles.inner}>
          <NavLink to="/" className={styles.brand ?? ""} aria-label="Yash Kashti home">
            YK
          </NavLink>
          <Nav />
          <div className={styles.menu}>
            <IconButton
              ref={triggerRef}
              label="Open menu"
              variant="bare"
              size="sm"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </header>
      <MobileNav open={open} onClose={close} onDismiss={dismiss} />
    </>
  );
}
