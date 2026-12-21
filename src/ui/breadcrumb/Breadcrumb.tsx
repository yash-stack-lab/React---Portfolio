import type { MouseEvent } from 'react';

import { useStrings } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import styles from './Breadcrumb.module.scss';

export interface BreadcrumbItem {
  label: string;
  /** Omit on the current page — it renders as the non-interactive last crumb. */
  path?: string;
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  /**
   * The trail's accessible name. Defaults to "Breadcrumb", which is right for the one trail a page
   * normally has.
   *
   * Pass it when a page carries TWO — a trail at the top and a second inside a context card, say.
   * Both are `<nav>` landmarks, and two landmarks sharing a name is an axe `landmark-unique`
   * violation: a screen-reader user listing the page's landmarks gets "Breadcrumb, Breadcrumb" and
   * cannot tell which is which.
   */
  label?: string;
  /**
   * Takes over navigation, for an app whose router should handle the click rather than the browser.
   *
   * The crumb is STILL a real anchor with a real `href`. Calling `preventDefault` here is what hands
   * the navigation to the router, and everything a link can do that a button cannot — middle-click to
   * a new tab, copy link address, the destination in the status bar — keeps working. Rendering a
   * button instead, which is what this used to do, silently takes all of that away.
   */
  onNavigate?: (path: string) => void;
  className?: string;
}

/**
 * A breadcrumb trail.
 *
 * The last item is the current page and is never a link, whether or not it was given a `path`: a
 * link to where you already are is a link that does nothing.
 *
 */
export function Breadcrumb({ items, label, onNavigate, className }: BreadcrumbProps) {
  const { t } = useStrings();

  const handle = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    /* Let the browser handle the clicks that mean "somewhere else, not here": a new tab, a new
       window, a download. Intercepting those is how a router breaks middle-click. */
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <nav aria-label={label ?? t('breadcrumb.label')} className={cn(styles.root, className)}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li className={styles.item} key={`${item.label}-${index}`}>
              {item.path && !isLast ? (
                <a className={styles.link} href={item.path} onClick={handle(item.path)}>
                  {item.label}
                </a>
              ) : (
                <span className={styles.current} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

