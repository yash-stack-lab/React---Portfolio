import { X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** The accessible name, wired to the panel by Radix's `Dialog.Title`. */
  title: string;
  children: ReactNode;
  /** A row under the body — usually one "Close"/"Cancel" action. */
  actions?: ReactNode;
  size?: "s" | "m" | "l";
  className?: string;
}

/**
 * A headered dialog, on `@radix-ui/react-dialog`.
 *
 * Portals to `document.body` so a `position: fixed` overlay is never clipped by an ancestor with
 * `overflow: hidden` plus a transform. Radix owns the focus trap, scroll lock and `aria-labelledby`.
 * Styled with UI kit tokens.
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(function Modal(
  { open, onClose, title, children, actions, size = "m", className, ...rest },
  ref,
) {
  const maxWidth = size === "s" ? "var(--ui-nav-w)" : size === "l" ? "640px" : "520px";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal />
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-[var(--ui-z-scrim)] bg-[var(--ui-scrim)] backdrop-blur-sm transition-opacity ease-blueprint"
      />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed left-[50%] top-[50%] z-[var(--ui-z-panel)] grid w-full max-w-[520px] translate-x-[-50%] translate-y-[-50%] gap-[var(--ui-s-4)] border border-[var(--ui-line)] bg-[var(--ui-surface)] p-[var(--ui-s-5)] shadow-lg rounded-[var(--ui-r-lg)] animate-in fade-in zoom-in duration-200 ease-blueprint",
          `max-w-[${maxWidth}]`,
          className,
        )}
        {...rest}
      >
        <div className="flex items-start gap-[var(--ui-s-3)]">
          <DialogPrimitive.Title asChild>
            <h2 className="font-display text-[var(--ui-t-headline-2)] text-[var(--ui-ink)]">
              {title}
            </h2>
          </DialogPrimitive.Title>
        </div>
        <div className="mt-[var(--ui-sp-2)] text-[var(--ui-t-body-3)] text-[var(--ui-ink-3)]">
          {children}
        </div>
        {actions ? (
          <div className="mt-[var(--ui-s-5)] flex items-end gap-[var(--ui-sp-3)]">{actions}</div>
        ) : null}
        <DialogPrimitive.Close
          className="absolute right-[var(--ui-s-4)] top-[var(--ui-s-4)] rounded-[var(--ui-r-sm)] p-[var(--ui-sp-1)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)] focus-visible:ring-2 focus-visible:ring-[var(--ui-focus)]"
          aria-label="Close"
        >
          <span className="sr-only">Close</span>
          <X size={16} strokeWidth={2} />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Root>
  );
});

Modal.displayName = "Modal";
