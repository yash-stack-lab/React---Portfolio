import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/cn';
import styles from './Tabs.module.scss';

/**
 * A tablist and its panels, on `@radix-ui/react-tabs`.
 *
 * The source app had **three** hand-rolled ARIA tablists, each re-implementing roving tabindex; no
 * component in the kit re-implements it again. Radix owns the arrow keys, Home/End, the
 * `aria-controls`/`aria-labelledby` pairing and the automatic-vs-manual activation choice.
 *
 * ⚠️ The panel needs `[hidden] { display: none }` stated explicitly, and this component's SCSS does
 * it. A class carrying `display: grid` or `display: flex` outranks the UA stylesheet's rule for the
 * `hidden` attribute, so an inactive panel stays on screen — which is exactly how one of the app's
 * hand-rolled versions shipped with every panel visible at once.
 *
 */
const Tabs = TabsPrimitive.Root;

/**
 * The row of triggers. Its order is the arrow-key order, so it should read the way the sections do.
 */
const TabList = forwardRef<
  ElementRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(function TabList({ className, ...rest }, ref) {
  return <TabsPrimitive.List {...rest} ref={ref} className={cn(styles.list, className)} />;
});

/**
 * One tab. Its `value` pairs it with a `TabPanel`; label it with the section's own words rather
 * than a number, since a screen reader announces the label and not the position.
 */
const Tab = forwardRef<
  ElementRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(function Tab({ className, ...rest }, ref) {
  return <TabsPrimitive.Trigger {...rest} ref={ref} className={cn(styles.trigger, className)} />;
});

/**
 * One panel. Only the selected one is rendered, so anything expensive inside it is not paid for
 * until its tab is chosen.
 */
const TabPanel = forwardRef<
  ElementRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabPanel({ className, ...rest }, ref) {
  return <TabsPrimitive.Content {...rest} ref={ref} className={cn(styles.content, className)} />;
});

export { Tabs, TabPanel, TabList, Tab };

