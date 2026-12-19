import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/cn";

/**
 * A tablist and its panels, on `@radix-ui/react-tabs`.
 *
 * Radix owns arrow keys, Home/End, `aria-controls`/`aria-labelledby` and activation. Inactive
 * panels are hidden with the `hidden` attribute — this component adds `[hidden]{display:none}`
 * explicitly so a later `display: grid`/`flex` on a panel cannot silently show every panel at once.
 * Styled with UI kit tokens.
 */
export const Tabs = TabsPrimitive.Root;

/**
 * The row of tab triggers. Its order is the arrow-key order — it should read the way the sections do.
 */
export const TabList = forwardRef<
  ElementRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(function TabList({ className, ...rest }, ref) {
  return (
    <TabsPrimitive.List
      {...rest}
      ref={ref}
      className={cn(
        "inline-flex flex-wrap gap-[var(--ui-sp-2)]",
        className,
      )}
    />
  );
});

/**
 * One tab. Its `value` pairs it with a `TabPanel`. Label it with the section's own words — a
 * screen reader announces the label, not the position.
 */
export const Tab = forwardRef<
  ElementRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(function Tab({ className, ...rest }, ref) {
  return (
    <TabsPrimitive.Trigger
      {...rest}
      ref={ref}
      className={cn(
        "flex-none inline-flex items-center gap-[var(--ui-sp-2)] font-medium text-[var(--ui-t-caption)] whitespace-nowrap",
        "px-[var(--ui-sp-3)] py-[var(--ui-sp-1)] rounded-[var(--ui-r-full)] border border-transparent bg-[var(--ui-grey-100)] text-[var(--ui-ink-3)]",
        "transition-colors ease-blueprint hover:bg-[var(--ui-grey-200)] hover:text-[var(--ui-ink)]",
        "data-[state=active]:bg-[var(--ui-primary)] data-[state=active]:text-[var(--ui-white)]",
        "data-[state=active]:hover:bg-[var(--ui-accent-900)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-focus)]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className,
      )}
    />
  );
});

/**
 * One panel. Only the selected one is rendered, so anything expensive inside it is not paid for
 * until its tab is chosen.
 */
export const TabPanel = forwardRef<
  ElementRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabPanel({ className, ...rest }, ref) {
  return (
    <TabsPrimitive.Content
      {...rest}
      ref={ref}
      className={cn(
        "mt-[var(--ui-s-5)]",
        "[hidden]:block",
        className,
      )}
    />
  );
});
