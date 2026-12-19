import type { ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { useStrings } from '@/lib/i18n';
import { Icon } from '@/ui/icon';
import { IconButton } from '@/ui/icon-button';
import { Typography } from '@/ui/typography';
import { cn } from '@/lib/cn';
import styles from './Drawer.module.scss';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** The accessible name — required, and wired to the panel by Radix's `Dialog.Title`. */
  title: string;
  children: ReactNode;
  /** A row pinned to the bottom of the panel — usually one "Close" action. */
  actions?: ReactNode;
  /** Which edge the panel slides in from. `right` is the default and covers most detail panes. */
  side?: 'left' | 'right' | 'bottom';
  size?: 's' | 'm' | 'l';
  className?: string;
  /**
   * Where to portal the drawer. Defaults to `document.body`.
   *
   * Only needed when the consuming app scopes the kit's tokens to a node (`.ui-scope`) rather
   * than declaring them on `:root`.
   */
  container?: HTMLElement | null;
}

/**
 * A panel that slides in from an edge, on `@radix-ui/react-dialog`.
 *
 * A drawer and a modal are the same accessibility object — a labelled, focus-trapped dialog that
 * makes the rest of the page inert — and differ only in where they come from and how much of the
 * page they cover. So this shares `Modal`'s engine and, deliberately, `Modal`'s API shape
 * (`open`/`onClose`/`title`/`actions`/`size`, plus `side`) rather than importing shadcn's
 * `SheetHeader`/`SheetFooter`/`SheetDescription` sub-component set. A reader who knows one knows
 * the other, which is worth more here than matching another library's surface.
 *
 * Use it over `Modal` when the content is a *detail view of something on the page* — an audit
 * trail, a record's fields — where sliding in from the side keeps the spatial relationship to
 * what was clicked. Use `Modal` for a decision that interrupts.
 *
 */
export function Drawer({
  open,
  onClose,
  title,
  children,
  actions,
  side = 'right',
  size = 'm',
  className,
  container,
}: DrawerProps) {
  const { t } = useStrings();
  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal container={container ?? undefined}>
        <DialogPrimitive.Overlay className={styles.backdrop} />
        <DialogPrimitive.Content
          className={cn(styles.panel, styles[side], styles[size], className)}
        >
          <div className={styles.header}>
            <DialogPrimitive.Title asChild>
              <Typography type="h3" tag="h2" className={styles.title}>
                {title}
              </Typography>
            </DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <IconButton
                variant="bare"
                size="sm"
                label={t('drawer.close')}
                className={styles.close}
              >
                <Icon name="x" />
              </IconButton>
            </DialogPrimitive.Close>
          </div>
          <div className={styles.body}>{children}</div>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}


