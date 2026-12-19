import { useEffect, useState } from "react";
import { NavLink } from "react-router";

import { Drawer } from "@/ui/drawer";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { cn } from "@/lib/cn";
import { NAV_ITEMS } from "@/layout/nav-items";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative pb-1 text-[var(--ui-t-body-s)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)]",
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1px] after:origin-left after:bg-current",
    "after:transition-transform after-duration-300 after-ease-blueprint",
    isActive ? "text-[var(--ui-ink)] after:scale-x-100" : "after:scale-x-0",
  );

export function Nav() {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-[var(--ui-s-6)] md:flex">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          prefetch="intent"
          viewTransition
          className={linkClass}
        >
          <span className="mr-[var(--ui-sp-2)] font-mono text-[var(--ui-t-caption)] tracking-[0.08em] uppercase text-[var(--ui-ink-3)]">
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
      size="l"
    >
      <nav aria-label="Primary" className="mt-[var(--ui-s-6)] space-y-[var(--ui-sp-2)]">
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
            className={cn(
              "group flex items-baseline gap-[var(--ui-s-4)] font-display text-[var(--ui-t-headline-3)] text-[var(--ui-white)] transition-colors ease-blueprint hover:text-[var(--ui-accent-contrast-strong)]",
              "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1px] after:bg-current",
              "after:transition-transform after-duration-300 after-ease-blueprint",
            )}
          >
            <span className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-accent-contrast-strong)]/70 transition-colors ease-blueprint group-hover:text-[var(--ui-accent-contrast-strong)]">
              {item.index}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Drawer>
  );
}
