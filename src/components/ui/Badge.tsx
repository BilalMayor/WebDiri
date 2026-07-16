import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "tech";
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "bg-white/[0.05] text-text-secondary border border-white/[0.06]",
    accent:
      "bg-white text-black font-semibold",
    tech:
      "bg-white/[0.03] text-text-muted border border-white/[0.06]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full font-body text-xs tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08]">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
      </span>
      <span className="font-body text-xs font-medium text-text-secondary">
        {status}
      </span>
    </span>
  );
}
