import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { Menu, Moon, Sun } from 'lucide-react';

import { IconButton } from '@/ui/icon-button';
import { MobileNav, Nav } from '@/layout/nav';
import styles from './header.module.scss';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'dark' || explicit === 'light') return explicit;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hasUserThemeChoice = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  const dismiss = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (!hasUserThemeChoice.current) return;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage failures
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    hasUserThemeChoice.current = true;
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <NavLink to="/" className={styles.brand ?? ''} aria-label="Yash Kashti home">
            YK
          </NavLink>
          <div className={styles.actions}>
            <Nav />
            <IconButton
              label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              variant="bare"
              size="sm"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </IconButton>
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
        </div>
      </header>
      <MobileNav open={open} onClose={close} onDismiss={dismiss} />
    </>
  );
}
