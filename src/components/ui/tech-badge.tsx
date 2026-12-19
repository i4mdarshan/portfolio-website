import * as React from "react";
import { cn } from "@/lib/utils";

export interface TechBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  category?: "backend" | "frontend" | "cloud" | "data" | "ml" | "default";
  iconUrl?: string;
  size?: "sm" | "default" | "lg";
  interactive?: boolean;
}

const categoryStyles = {
  default: "bg-white/5 text-zinc-300 border-white/10 hover:border-white/20 hover:text-white",
  backend: "bg-white/[0.06] text-zinc-200 border-white/15 hover:border-white/30 hover:text-white",
  frontend: "bg-white/[0.06] text-zinc-200 border-white/15 hover:border-white/30 hover:text-white",
  cloud: "bg-white/[0.06] text-zinc-200 border-white/15 hover:border-white/30 hover:text-white",
  data: "bg-white/[0.06] text-zinc-200 border-white/15 hover:border-white/30 hover:text-white",
  ml: "bg-white/[0.06] text-zinc-200 border-white/15 hover:border-white/30 hover:text-white",
};

const sizeStyles = {
  sm: "text-xs px-2.5 py-0.5 gap-1.5",
  default: "text-xs md:text-sm px-3 py-1 gap-2",
  lg: "text-sm md:text-base px-4 py-1.5 gap-2.5",
};

export const TechBadge: React.FC<TechBadgeProps> = ({
  name,
  category = "default",
  iconUrl,
  size = "default",
  interactive = true,
  className,
  ...props
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium border backdrop-blur-md transition-all duration-200 select-none",
        categoryStyles[category],
        sizeStyles[size],
        interactive && "hover:scale-105 hover:shadow-subtle cursor-default",
        className
      )}
      {...props}
    >
      {iconUrl && (
        <img
          src={iconUrl}
          alt={name}
          className="w-3.5 h-3.5 object-contain inline-block shrink-0"
          loading="lazy"
        />
      )}
      <span>{name}</span>
    </span>
  );
};
