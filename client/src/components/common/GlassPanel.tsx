import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {}

export function GlassPanel({ className, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:content-[''] before:bg-gradient-to-br before:from-white/20 before:via-transparent before:to-black/40 before:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
