import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";

export interface StatCardProps {
  value: string;
  label: string;
  subtext?: string;
  icon?: LucideIcon;
  trend?: string;
  trendDirection?: "up" | "down" | "neutral";
  accent?: "default" | "white" | "silver" | "slate" | "emerald";
  className?: string;
}

const accentMap = {
  default: "text-foreground",
  white: "text-white",
  silver: "bg-gradient-silver bg-clip-text text-transparent",
  slate: "text-zinc-300",
  emerald: "text-emerald-400",
};

export const StatCard: React.FC<StatCardProps> = ({
  value,
  label,
  subtext,
  icon: Icon,
  trend,
  trendDirection = "up",
  accent = "default",
  className,
}) => {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "relative rounded-2xl glass p-5 sm:p-6 overflow-hidden group border border-border/60 hover:border-white/20 transition-all duration-300",
        className
      )}
    >
      {/* Subtle white/frosted glass glow */}
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-white/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 pointer-events-none" />

      <div className="flex items-start justify-between gap-2 mb-3.5 sm:mb-4">
        {Icon ? (
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl glass flex items-center justify-center text-foreground group-hover:text-white transition-colors shrink-0">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
        ) : (
          <div className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
        )}

        {trend && (
          <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground font-mono shrink-0">
            {trendDirection === "up" && <TrendingUp className="w-3 h-3 text-emerald-400" />}
            {trendDirection === "down" && <TrendingDown className="w-3 h-3 text-rose-400" />}
            {trendDirection === "neutral" && <Minus className="w-3 h-3 text-amber-400" />}
            <span>{trend}</span>
          </span>
        )}
      </div>

      <div className="space-y-1">
        <h3 className={cn("text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight text-white", accentMap[accent])}>
          {value}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-foreground/90">{label}</p>
        {subtext && <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{subtext}</p>}
      </div>
    </motion.div>
  );
};
