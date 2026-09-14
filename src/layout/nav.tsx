import { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { X } from "lucide-react";

import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { cn } from "@/lib/cn";
import { NAV_ITEMS } from "@/layout/nav-items";

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative pb-1 text-body-s text-ink-500 transition-colors ease-blueprint hover:text-ink-900",
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current",
    "after:transition-transform after:duration-300 after:ease-blueprint",
    isActive ? "text-ink-900 after:scale-x-100" : "after:scale-x-0",
  );

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "group flex items-baseline gap-4 font-display text-display-m text-paper-50 transition-colors ease-blueprint dark:text-ink-1000",
    isActive ? "text-accent-contrast" : "hover:text-accent-contrast",
  );

export function Nav() {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          prefetch="intent"
          viewTransition
          className={desktopLinkClass}
        >
          <span className="mr-1.5 font-mono text-caption tracking-[0.08em] uppercase text-ink-500">
            {item.index}
          </span>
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
  const containerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onDismiss();
        return;
      }
      if (e.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;
      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, onDismiss]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 bg-ink-900 text-paper-50 dark:bg-surface dark:text-ink-1000"
    >
      <div className="mx-auto flex h-full w-full max-w-[75rem] flex-col px-5 sm:px-10">
        <div className="flex h-16 items-center justify-between">
          <span className="font-display text-title text-paper-50 dark:text-ink-1000">
            Yash Kashti
          </span>
          <button
            type="button"
            aria-label="Close menu"
            ref={closeRef}
            onClick={onDismiss}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-paper-50 transition-colors ease-blueprint hover:bg-paper-50/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-contrast dark:text-ink-1000 dark:hover:bg-ink-1000/10"
          >
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Primary" className="mt-16 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              prefetch="intent"
              viewTransition
              onClick={onClose}
              className={mobileLinkClass}
            >
              <span className="font-mono text-caption text-accent-contrast/70 transition-colors ease-blueprint group-hover:text-accent-contrast">
                {item.index}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}