import { X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** The accessible name, wired to the panel by Radix's `Dialog.Title`. */
  title: string;
  children: ReactNode;
  /** A row pinned to the bottom of the panel — usually one "Close" action. */
  actions?: ReactNode;
  /** Which edge the panel slides in from. `right` is the default. */
  side?: "left" | "right" | "bottom";
  size?: "s" | "m" | "l";
  className?: string;
}

/**
 * A panel that slides in from an edge, on `@radix-ui/react-dialog`.
 *
 * A drawer and a modal are the same accessibility object — a labelled, focus-trapped dialog that
 * makes the rest of the page inert — and differ only in where they come from and how much of the
 * page they cover. Use `Drawer` over `Modal` when the content is a *detail view of something on
 * the page*. Styled with UI kit tokens.
 */
export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  { open, onClose, title, children, actions, side = "right", size = "m", className, ...rest },
  ref,
) {
  const width =
    side === "left" || side === "right"
      ? size === "s"
        ? "w-[min(300px,86%)]"
        : size === "l"
          ? "w-[min(520px,86%)]"
          : "w-[min(360px,86%)]"
      : undefined;

  const translate =
    side === "right"
      ? open ? "translate-x-0" : "translate-x-full"
      : side === "left"
        ? open ? "translate-x-0" : "-translate-x-full"
        : open ? "translate-y-0" : "translate-y-full";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal />
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-[var(--ui-z-scrim)] bg-[var(--ui-scrim)] backdrop-blur-sm transition-opacity ease-blueprint"
      />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed z-[var(--ui-z-panel)] flex flex-col bg-[var(--ui-surface)] shadow-lg transition-transform duration-200 ease-blueprint",
          side === "bottom" && "border-t border-[var(--ui-line)] rounded-t-[var(--ui-r-lg)] max-h-[85vh]",
          side === "right" && "right-0 top-0 bottom-0 border-l border-[var(--ui-line)]",
          side === "left" && "left-0 top-0 bottom-0 border-r border-[var(--ui-line)]",
          side === "bottom" && "bottom-0 left-0 right-0",
          width,
          translate,
          className,
        )}
        {...rest}
      >
        <div className="flex items-center gap-[var(--ui-s-3)] px-[var(--ui-s-5)] py-[var(--ui-sp-5)] border-b border-[var(--ui-line)]">
          <DialogPrimitive.Title asChild>
            <h2 className="flex-1 font-display text-[var(--ui-t-headline-2)] text-[var(--ui-ink)]">
              {title}
            </h2>
          </DialogPrimitive.Title>
          <DialogPrimitive.Close
            className="flex-none -mx-[var(--ui-sp-1)] rounded p-[var(--ui-sp-0-5)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)]"
            aria-label="Close"
          >
            <span className="sr-only">Close</span>
            <X size={16} strokeWidth={2} />
          </DialogPrimitive.Close>
        </div>
        <div className="flex-1 flex flex-col gap-[var(--ui-s-5)] p-[var(--ui-s-6)] overflow-y-auto">
          {children}
        </div>
        {actions ? (
          <div className="flex gap-[var(--ui-sp-3)] px-[var(--ui-s-5)] py-[var(--ui-s-5)] border-t border-[var(--ui-line)]">
            {actions}
          </div>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Root>
  );
});

Drawer.displayName = "Drawer";
