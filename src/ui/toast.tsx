import { CheckCircle2, X } from "lucide-react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type ToastTone = "neutral" | "positive" | "warning";

export interface ToastOptions {
  /** The message. One line — a toast that needs a paragraph is an `Alert` on the page instead. */
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Milliseconds on screen. `null` keeps it until dismissed — use it only with an action. */
  duration?: number | null;
  /** A single action. More than one belongs in a dialog. */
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

const TONE_ICON: Record<ToastTone, typeof X | typeof CheckCircle2 | null> = {
  neutral: null,
  positive: CheckCircle2,
  warning: X,
};

const TONE_RING: Record<ToastTone, string> = {
  neutral: "ring-[var(--ui-accent-800)]/50",
  positive: "ring-[var(--ui-green)]/50",
  warning: "ring-[var(--ui-orange)]/50",
};

export interface ToastProviderProps {
  children: ReactNode;
  /** How many toasts can be on screen at once. One, by default. */
  limit?: number;
  /** Default milliseconds on screen, when a toast does not set its own. */
  duration?: number;
  /** Which corner they appear in. */
  position?: "top-right" | "top-center" | "bottom-right" | "bottom-center";
}

/**
 * The toast queue and its viewport, on `@radix-ui/react-toast`.
 *
 * Mount once at the app root; raise toasts from anywhere with `useToast()`. Radix owns the parts
 * that are easy to get wrong: the `role="status"` live region, pausing the timer on hover and on
 * window blur, swipe-to-dismiss, and a hotkey (F8) that moves focus into the viewport.
 *
 * **A toast is not for errors.** It disappears, it cannot be recovered, and it is announced
 * politely — so a failure the reader must act on belongs in an `Alert` on the page.
 */
export function ToastProvider({
  children,
  limit = 1,
  duration = 5000,
  position = "bottom-right",
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      const id = nextId();
      setToasts((current) => [...current, { ...options, id }].slice(-limit));
      return id;
    },
    [limit],
  );

  const value = useMemo<ToastContextValue>(() => ({ toast, dismiss }), [toast, dismiss]);

  const positionClass = useMemo(() => {
    switch (position) {
      case "top-right":
        return "top-0 right-0";
      case "top-center":
        return "top-0 left-[50%] -translate-x-[50%]";
      case "bottom-right":
        return "bottom-0 right-0";
      case "bottom-center":
        return "bottom-0 left-[50%] -translate-x-[50%]";
    }
  }, [position]);

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider duration={duration} swipeDirection="right">
        {children}
        {toasts.map((entry) => {
          const Icon = TONE_ICON[entry.tone ?? "neutral"];
          const ms = entry.duration === null ? null : (entry.duration ?? duration);
          return (
            <ToastPrimitive.Root
              key={entry.id}
              duration={ms === null ? Infinity : ms}
              onOpenChange={(open) => !open && dismiss(entry.id)}
              className={cn(
                "relative overflow-hidden flex items-start gap-[var(--ui-s-3)] p-[var(--ui-s-4)] border border-[var(--ui-line)] bg-[var(--ui-surface)] shadow-md rounded-[var(--ui-r-md)]",
                "animate-in fade-in slide-in-from-bottom-4 duration-200 ease-blueprint",
                "data-[state=closed]:animate-out fade-out duration-100 ease-blueprint",
                entry.tone && TONE_RING[entry.tone],
              )}
            >
              {Icon ? (
                <span className="flex-none shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ui-accent-800)]/10 text-[var(--ui-accent-800)]">
                  <Icon size={13} strokeWidth={2} />
                </span>
              ) : null}
              <div className="flex flex-col gap-[var(--ui-sp-1)] min-w-0 flex-1">
                <ToastPrimitive.Title className="font-medium text-[var(--ui-t-body-3)] text-[var(--ui-ink)]">
                  {entry.title}
                </ToastPrimitive.Title>
                {entry.description ? (
                  <ToastPrimitive.Description className="text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] leading-[1.45]">
                    {entry.description}
                  </ToastPrimitive.Description>
                ) : null}
              </div>
              {entry.action ? (
                <ToastPrimitive.Action
                  altText={entry.action.label}
                  onClick={entry.action.onClick}
                  className="flex-none px-[var(--ui-sp-2)] py-[var(--ui-sp-1)] border border-[var(--ui-line)] rounded-[var(--ui-r-sm)] font-medium text-[var(--ui-t-caption)] text-[var(--ui-ink)] transition-colors ease-blueprint hover:bg-[var(--ui-line-soft)]"
                >
                  {entry.action.label}
                </ToastPrimitive.Action>
              ) : null}
              <ToastPrimitive.Close
                className="flex-none p-0 border-0 bg-transparent text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)]"
                aria-label="Dismiss"
              >
                <X size={13} strokeWidth={2} />
              </ToastPrimitive.Close>
              {ms === null ? null : (
                <span
                  className="absolute left-0 bottom-0 h-[2px] w-full bg-[var(--ui-accent)] origin-left animate-[toast-progress_var(--duration)_linear_forwards]"
                  style={{ "--duration": `${ms}ms` } as React.CSSProperties}
                  aria-hidden="true"
                />
              )}
            </ToastPrimitive.Root>
          );
        })}
        <ToastPrimitive.Viewport
          className={cn(
            "fixed z-[var(--ui-z-toast)] flex flex-col gap-[var(--ui-sp-2)] w-[min(380px,calc(100vw_-_2*var(--ui-s-3)))] m-0 p-[var(--ui-s-3)] list-none outline-none",
            positionClass,
          )}
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

/**
 * Raise a toast.
 *
 * Throws without a `ToastProvider` above it — a message the code believes it showed and the
 * reader never saw is the worse failure.
 */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error(
      "useToast must be used inside a <ToastProvider>. Mount one at the app root.",
    );
  }
  return context;
}

let counter = 0;
function nextId(): number {
  counter += 1;
  return counter;
}
