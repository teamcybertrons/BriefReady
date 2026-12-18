import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
}

const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement,
  InteractiveHoverButtonProps
>(({ text, children, className, disabled, ...props }, ref) => {
  const label = text ?? (typeof children === "string" ? children : undefined);
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        "group relative inline-flex min-w-32 w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[var(--line)] bg-background px-5 py-2.5 text-center text-[13px] font-semibold text-[var(--ink)] transition-opacity disabled:cursor-default disabled:opacity-55",
        className,
      )}
      {...props}
    >
      <span className={cn(
        "inline-flex items-center gap-2 translate-x-1.5 transition-all duration-300",
        !disabled && "group-hover:translate-x-12 group-hover:opacity-0"
      )}>
        {label ?? children}
      </span>
      <div className={cn(
        "pointer-events-none absolute inset-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-primary-foreground opacity-0 transition-all duration-300",
        !disabled && "group-hover:translate-x-0 group-hover:opacity-100"
      )}>
        <span>{label ?? children}</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </div>
      <div className={cn(
        "pointer-events-none absolute left-3 top-1/2 h-2 w-2 -translate-y-1/2 scale-100 rounded-full bg-primary transition-all duration-300",
        !disabled && "group-hover:left-0 group-hover:top-0 group-hover:h-full group-hover:w-full group-hover:translate-y-0 group-hover:scale-[1.8] group-hover:rounded-none group-hover:bg-primary"
      )} />
    </button>
  );
});

InteractiveHoverButton.displayName = "InteractiveHoverButton";

export { InteractiveHoverButton };
