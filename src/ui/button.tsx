import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Button (§8) — two solid styles + one text style. Sentence case, never caps.
 * Minimum 44×44px touch target on every size.
 *
 * - `primary` — the ONLY filled call-to-action per view ("Get in touch").
 * - `ghost`   — secondary actions: transparent, hairline border.
 * - `link`    — inline text-link style: accent, underline grows on hover.
 *
 * AsChild is supported for wrapping NavLink/a (react-router v8 / react 19).
 * The arrow glyph for link CTAs is NOT drawn here — the CTA arrow belongs to
 * the Link primitive; Button stays a boxed control per §8.
 */
const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md font-medium transition duration-150 ease-blueprint disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border border-ink-900 bg-ink-900 text-paper-50 hover:-translate-y-px hover:bg-ink-700 hover:shadow-2",
        ghost:
          "border border-ink-300 bg-transparent text-ink-900 hover:border-ink-900 hover:bg-paper-100",
        link: "relative min-h-0 rounded-none border-none bg-transparent p-0 text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 after:ease-blueprint hover:text-accent-strong hover:after:scale-x-100",
      },
      size: {
        md: "px-6",
        lg: "h-12 px-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  if (asChild) {
    return (
      <Slot
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
  return (
    <button
      type="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}