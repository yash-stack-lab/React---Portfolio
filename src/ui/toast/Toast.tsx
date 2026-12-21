import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import * as ToastPrimitive from '@radix-ui/react-toast';
import { cn } from '@/lib/cn';
import { Icon } from '@/ui/icon';
import { useStrings } from '@/lib/i18n';
import styles from './Toast.module.scss';

export type ToastTone = 'neutral' | 'positive' | 'warning';

export interface ToastOptions {
  /** The message. One line — a toast that needs a paragraph is an `Alert` on the page instead. */
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Milliseconds on screen. `null` keeps it until dismissed — use it only with an action. */
  duration?: number | null;
  /** A single action. More than one belongs in a dialog, where the reader is not on a timer. */
  action?: { label: string; onClick: () => void };
}

interface ToastRecord extends ToastOptions {
  id: number;
}

export interface ToastContextValue {
  /** Show a toast. Returns its id, so a long-running one can be dismissed programmatically. */
  toast: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_ICON: Record<ToastTone, string | null> = {
  neutral: null,
  positive: 'circle-check-big',
  warning: 'triangle-alert',
};

export interface ToastProviderProps {
  children: ReactNode;
  /**
   * How many toasts can be on screen at once. One, by default, and deliberately: a stack of
   * timed messages is a stack nobody finishes reading, and the consuming app's own queue capped
   * it at one for the same reason.
   */
  limit?: number;
  /** Default milliseconds on screen, when a toast does not set its own. */
  duration?: number;
  /** Which corner they appear in. */
  position?: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center';
}

/**
 * The toast queue and its viewport, on `@radix-ui/react-toast`.
 *
 * Mount once at the app root; raise toasts from anywhere with `useToast()`. Radix owns the parts
 * that are easy to get wrong: the `role="status"` live region, pausing the timer on hover and on
 * window blur, swipe-to-dismiss, and a hotkey (F8) that moves focus into the viewport — a timed
 * message with an action is unusable from the keyboard without one.
 *
 * **A toast is not for errors.** It disappears, it cannot be recovered, and it is announced
 * politely — so a failure the reader must act on belongs in an `Alert` on the page. The consuming
 * app encodes the same rule by shipping only a success helper.
 *
 */
export function ToastProvider({
  children,
  limit = 1,
  duration = 5000,
  position = 'bottom-right',
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const { t } = useStrings();

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      // `Date.now()` collides when two are raised in the same tick; a counter cannot.
      const id = nextId();
      setToasts((current) => [...current, { ...options, id }].slice(-limit));
      return id;
    },
    [limit],
  );

  const value = useMemo<ToastContextValue>(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider duration={duration} swipeDirection="right">
        {children}
        {toasts.map((entry) => {
          const icon = TONE_ICON[entry.tone ?? 'neutral'];
          /* `null` means "until dismissed"; anything else is the countdown the progress bar animates. */
          const ms = entry.duration === null ? null : (entry.duration ?? duration);
          return (
            <ToastPrimitive.Root
              key={entry.id}
              duration={ms === null ? Infinity : ms}
              onOpenChange={(open) => !open && dismiss(entry.id)}
              className={cn(styles.toast, styles[entry.tone ?? 'neutral'])}
            >
              {icon ? (
                <span className={styles.iconDisc}>
                  <Icon name={icon} size={13} />
                </span>
              ) : null}
              <div className={styles.text}>
                <ToastPrimitive.Title className={styles.title}>{entry.title}</ToastPrimitive.Title>
                {entry.description ? (
                  <ToastPrimitive.Description className={styles.description}>
                    {entry.description}
                  </ToastPrimitive.Description>
                ) : null}
              </div>
              {entry.action ? (
                <ToastPrimitive.Action
                  altText={entry.action.label}
                  onClick={entry.action.onClick}
                  className={styles.action}
                >
                  {entry.action.label}
                </ToastPrimitive.Action>
              ) : null}
              <ToastPrimitive.Close className={styles.close} aria-label={t('toast.dismiss')}>
                <Icon name="x" size={13} />
              </ToastPrimitive.Close>
              {ms === null ? null : (
                <span
                  className={styles.progress}
                  style={{ ['--ui-toast-duration' as string]: `${ms}ms` }}
                  aria-hidden="true"
                />
              )}
            </ToastPrimitive.Root>
          );
        })}
        <ToastPrimitive.Viewport
          className={cn(styles.viewport, styles[toPositionClass(position)])}
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

/**
 * Raise a toast.
 *
 * Throws without a `ToastProvider` above it, rather than silently doing nothing — a message the
 * code believes it showed and the reader never saw is the worse failure.
 */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside a <ToastProvider>. Mount one at the app root.');
  }
  return context;
}

let counter = 0;
function nextId(): number {
  counter += 1;
  return counter;
}

function toPositionClass(position: NonNullable<ToastProviderProps['position']>) {
  return (
    {
      'top-right': 'topRight',
      'top-center': 'topCenter',
      'bottom-right': 'bottomRight',
      'bottom-center': 'bottomCenter',
    } as const
  )[position];
}

