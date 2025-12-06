import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  meta?: string;
  icon?: ReactNode;
  className?: string;
}

export function SectionHeading({ title, meta, icon, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4", className)}>
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="font-display text-sm uppercase tracking-[0.35em] text-white/70">{title}</h2>
      </div>
      {meta && <span className="text-xs font-mono text-white/50">{meta}</span>}
    </div>
  );
}
