import type { ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Typography } from '@/ui/typography';
import { cn } from '@/lib/cn';
import styles from './Modal.module.scss';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** The accessible name — required, and wired to the panel by Radix's `Dialog.Title`. */
  title: string;
  children: ReactNode;
  /** A row under the body — usually one "Close"/"Cancel" action. */
  actions?: ReactNode;
  size?: 's' | 'm' | 'l';
  className?: string;
  /**
   * Where to portal the dialog. Defaults to `document.body`.
   *
   * Only needed when the consuming app scopes the kit's tokens to a node (`.ui-scope`) rather
   * than declaring them on `:root` — portalled content would otherwise render outside the scope.
   */
  container?: HTMLElement | null;
}

/**
 * A headered dialog, on `@radix-ui/react-dialog`.
 *
 * The API is unchanged from the hand-rolled version — `open`/`onClose`/`title`/`actions`/`size`
 * — but everything underneath it is now Radix's. What that buys, beyond deleting code: a focus
 * trap that handles the cases the hand-rolled one did not (content that mounts after the trap,
 * `inert` on the rest of the page), scroll locking that survives nested dialogs instead of
 * stomping `document.body.style.overflow`, and a real `useId`-backed `aria-labelledby` in place
 * of the `Math.random()` id the previous version generated.
 *
 * Still portals to `document.body`, for the original reason: a `position: fixed` overlay is
 * clipped by any ancestor that turns out to have `overflow: hidden` plus a transform.
 *
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  actions,
  size = 'm',
  className,
  container,
}: ModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal container={container ?? undefined}>
        <DialogPrimitive.Overlay className={styles.backdrop} />
        <DialogPrimitive.Content className={cn(styles.panel, styles[size], className)}>
          <div className={styles.header}>
            <DialogPrimitive.Title asChild>
              <Typography type="h3" tag="h2" className={styles.title}>
                {title}
              </Typography>
            </DialogPrimitive.Title>
          </div>
          <div className={styles.body}>{children}</div>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

