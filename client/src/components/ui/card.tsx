import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-2xl border border-white/10 bg-zinc-900/80 text-white shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

export { Card };
