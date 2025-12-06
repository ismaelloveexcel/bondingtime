import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "default" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "voxel-btn-primary inline-flex items-center justify-center gap-2 font-display font-bold uppercase tracking-wide",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 text-white font-display font-bold uppercase tracking-wide transition-colors hover:bg-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-lg",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => (
    <button
      ref={ref}
      className={cn("focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button };
