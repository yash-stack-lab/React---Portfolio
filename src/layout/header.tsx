import { useCallback, useRef, useState } from "react";
import { NavLink } from "react-router";
import { Menu } from "lucide-react";

import { MobileNav, Nav } from "@/layout/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const dismiss = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // MobileNav must NOT be nested in <header>: `backdrop-filter` (from
  // backdrop-blur) creates a containing block for fixed descendants, which
  // would shrink its inset-0 box to the 64px header instead of the viewport.
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink-300 bg-paper-50/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[75rem] items-center justify-between px-5 sm:px-10">
          <NavLink
            to="/"
            className="font-display text-title text-ink-900 transition-colors ease-blueprint hover:text-ink-700"
          >
            Yash Kashti
          </NavLink>
          <Nav />
          <button
            ref={triggerRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-900 transition-colors ease-blueprint hover:bg-ink-100 md:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>
      <MobileNav open={open} onClose={close} onDismiss={dismiss} />
    </>
  );
}