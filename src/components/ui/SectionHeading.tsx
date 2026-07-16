import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-3",
        centered && "items-center text-center",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-text-secondary">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display font-bold text-text-primary leading-tight tracking-tight section-reveal-heading">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-muted font-body text-base md:text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
