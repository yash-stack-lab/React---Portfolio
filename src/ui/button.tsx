import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cloneElement, forwardRef, isValidElement, type ReactElement, type ReactNode } from "react";
import type { ComponentProps } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Button — UI kit design, rewritten for the portfolio.
 *
 * Uses the kit's `--ui-*` tokens so it matches the UI kit exactly:
 * solid primary, outline, ghost, bare, text, danger variants;
 * sm/md/lg/xs sizes shared with form controls; iconBefore/iconAfter;
 * loading spinner; asChild.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[var(--ui-r-md)] font-medium transition-colors duration-150 ease-blueprint disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid: "bg-[var(--ui-primary)] text-[var(--ui-white)] border border-transparent hover:bg-[var(--ui-accent-900)]",
        outline: "border-[var(--ui-primary)] text-[var(--ui-primary)] bg-transparent hover:bg-[var(--ui-primary)] hover:text-[var(--ui-white)]",
        ghost: "border-[var(--ui-line)] bg-transparent text-[var(--ui-ink)] hover:border-[var(--ui-primary)] hover:bg-[var(--ui-wash)]",
        bare: "border border-transparent bg-transparent text-[var(--ui-ink)] hover:bg-[var(--ui-wash)]",
        text: "border-none bg-transparent text-[var(--ui-link)] hover:text-[var(--ui-accent-900)]",
        danger: "bg-[var(--ui-red)] text-[var(--ui-white)] border border-transparent hover:bg-[var(--ui-red-dark)]",
      },
      size: {
        xs: `h-[var(--ui-control-h-sm)] px-3 text-[var(--ui-t-ui-13)] min-w-[var(--ui-control-h-sm)] justify-center`,
        sm: `h-[var(--ui-control-h-sm)] px-4 text-[var(--ui-t-ui-15)]`,
        md: `h-[var(--ui-control-h-md)] px-5 text-[var(--ui-t-button)]`,
        lg: `h-[var(--ui-control-h-lg)] px-8 text-[var(--ui-t-button)]`,
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Icon rendered before the label; inherits the button's colour. */
  iconBefore?: ReactNode;
  /**
   * Icon rendered after the label. Gets a 3px right nudge on hover — the
   * affordance that says "this goes somewhere".
   */
  iconAfter?: ReactNode;
  /** Shows a spinner in place of the leading icon and disables the button. */
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    asChild = false,
    iconBefore,
    iconAfter,
    loading = false,
    disabled = false,
    type,
    children,
    ...props
  },
  ref,
) {
  const classes = cn(buttonVariants({ variant, size, className }));
  const isDisabled = disabled || loading;

  const content = (
    <>
      {loading ? (
        <span className="flex h-4 w-4">
          <Loader2 className="animate-spin" size={16} strokeWidth={2} />
        </span>
      ) : iconBefore}
      {children}
      {iconAfter ? (
        <span
          className="flex ml-2 transition-transform duration-200 ease-blueprint group-hover:translate-x-[3px]"
        >
          {iconAfter}
        </span>
      ) : null}
    </>
  );

  if (asChild) {
    const child = isValidElement(children)
      ? cloneElement(
          children as ReactElement<{ children?: ReactNode }>,
          undefined,
          content,
        )
      : children;

    return (
      <Slot className={classes} ref={ref} {...props}>
        {child}
      </Slot>
    );
  }

  return (
    <button
      className={classes}
      ref={ref}
      type={type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
});

Button.displayName = "Button";
