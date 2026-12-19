import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

export interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: React.ReactNode;
  variant?: "default" | "subtle" | "bordered" | "interactive";
  glow?: boolean;
  className?: string;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, variant = "default", glow = false, className, ...props }, ref) => {
    const variantStyles = {
      default: "glass",
      subtle: "bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-white/20",
      bordered: "bg-black/40 backdrop-blur-xl border border-border/80 hover:border-primary/40",
      interactive: "glass hover:shadow-glow hover:-translate-y-1 cursor-pointer transition-all duration-300",
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "relative rounded-2xl p-6 overflow-hidden",
          variantStyles[variant],
          glow && "hover:shadow-glow",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = "GlassCard";
