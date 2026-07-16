import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap rounded-[var(--btn-radius)] font-body font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

    const variants = {
      primary:
        "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:translate-y-0 btn-liquid",
      secondary:
        "bg-transparent border border-white/[0.1] text-white hover:border-white/[0.2] hover:bg-white/[0.03]",
      ghost:
        "bg-transparent text-text-secondary hover:text-white hover:bg-white/[0.04]",
      link: "bg-transparent text-text-secondary underline-offset-4 hover:underline hover:text-white p-0",
    };

    const sizes = {
      default: "h-10 px-6 py-2.5",
      sm: "h-9 px-4 py-2 text-xs",
      lg: "h-12 px-8 py-3 text-base",
      icon: "h-10 w-10",
    };

    const combinedClassName = cn(
      baseStyles,
      variants[variant],
      sizes[size],
      className
    );

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string }>, {
        className: cn(
          (children as React.ReactElement<{ className?: string }>).props.className,
          combinedClassName
        ),
      });
    }

    return (
      <button
        ref={ref}
        className={combinedClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
