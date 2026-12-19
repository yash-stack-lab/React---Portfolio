import { forwardRef, type ReactNode } from "react";
import { Button, type ButtonProps } from "@/ui/button";
import { cn } from "@/lib/cn";

export interface IconButtonProps extends Omit<
  ButtonProps,
  "children" | "size" | "iconBefore" | "iconAfter"
> {
  /** REQUIRED. An icon-only button has no accessible name unless one is given to it. */
  label: string;
  /** The icon. */
  children: ReactNode;
  /** `md` is the 48px square; `sm` is 40px; `lg` is 80px. */
  size?: "sm" | "md" | "lg";
  /** ROUND, for a control sitting on a photograph — a play button, a carousel arrow. */
  circle?: boolean;
  /** BARE by default, unlike `Button`. */
  variant?: ButtonProps["variant"];
}

/**
 * A button carrying an icon and nothing else.
 *
 * It renders through `Button`, so it takes the same variants and dark-surface behaviour; the only
 * thing it adds is the square shape and a required accessible name.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { label, children, size = "md", circle = false, variant = "bare", className, ...rest },
    ref,
  ) {
    return (
      <Button
        {...rest}
        variant={variant}
        ref={ref}
        aria-label={label}
        className={cn(
          "flex items-center justify-center",
          size === "sm" && "h-[var(--ui-control-h-sm)] w-[var(--ui-control-h-sm)]",
          size === "lg" && "h-16 w-16",
          circle && "rounded-[var(--ui-r-full)]",
          className,
        )}
      >
        {children}
      </Button>
    );
  },
);

IconButton.displayName = "IconButton";
