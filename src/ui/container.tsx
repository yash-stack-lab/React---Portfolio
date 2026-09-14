import { cn } from "@/lib/cn";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string | undefined;
  /** max-w 75rem default; pass "md" for a tighter 60rem measure. */
  size?: "lg" | "md";
}

/**
 * Container — the single layout grid. 75rem max width, 40px edge padding
 * collapsing to 20px on small screens. Every page shell is built on this.
 */
export function Container({ children, className, size = "lg" }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-10",
        size === "lg" ? "max-w-[75rem]" : "max-w-[60rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}