import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { TechBadge } from "./tech-badge";

export interface MetricItem {
  value: string;
  label: string;
}

export interface TimelineItemProps {
  role: string;
  organization: string;
  period: string;
  location?: string;
  badge?: string;
  metrics?: MetricItem[];
  bullets?: string[];
  technologies?: string[];
  icon?: LucideIcon;
  isLast?: boolean;
  className?: string;
}

function formatBulletText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  role,
  organization,
  period,
  location,
  badge,
  metrics = [],
  bullets = [],
  technologies = [],
  icon: Icon,
  isLast = false,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("relative flex gap-3 sm:gap-4 md:gap-6 group", className)}
    >
      {/* ── Left Rail: Node Marker + Vertical Connector Line ── */}
      <div className="flex flex-col items-center shrink-0">
        {/* Node Circle */}
        <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full glass border border-white/20 flex items-center justify-center shrink-0 z-10 bg-background/90 group-hover:border-white/50 group-hover:scale-105 transition-all duration-300 shadow-sm mt-1 sm:mt-0.5">
          {Icon ? (
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-300 group-hover:text-white transition-colors" />
          ) : (
            <div className="w-2 h-2 rounded-full bg-white" />
          )}
        </div>

        {/* Vertical Connecting Line */}
        {!isLast && (
          <div className="w-[2px] flex-1 my-2 bg-gradient-to-b from-white/25 via-white/10 to-white/5 group-hover:from-white/40 transition-colors" />
        )}
      </div>

      {/* ── Right Content Card ── */}
      <div className={cn("flex-1 min-w-0", !isLast && "pb-8 sm:pb-10 md:pb-12")}>
        <div className="glass rounded-2xl p-4 sm:p-6 md:p-7 border border-white/10 group-hover:border-white/20 transition-all duration-300 hover:shadow-card">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-white leading-tight">
                  {role}
                </h3>
                {badge && (
                  <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20 font-medium">
                    {badge}
                  </span>
                )}
              </div>
              <p className="text-sm sm:text-base font-medium text-zinc-300 mt-1">
                {organization}
              </p>
            </div>

            {/* Date & Location Badges */}
            <div className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground font-mono shrink-0 flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span>{period}</span>
              </span>
              {location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{location}</span>
                </span>
              )}
            </div>
          </div>

          {/* Key Impact Metrics Grid (Sales Pitch for Hiring Managers) */}
          {metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 my-4">
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl p-2.5 sm:p-3 transition-colors text-left"
                >
                  <div className="font-mono text-base sm:text-lg md:text-xl font-bold text-white tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-zinc-400 font-medium leading-tight mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bullet Points */}
          {bullets.length > 0 && (
            <ul className="space-y-2 mt-3 text-xs sm:text-sm md:text-base text-muted-foreground">
              {bullets.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5 leading-snug">
                  <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                  <span className="text-zinc-300">{formatBulletText(point)}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech Badges */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 pt-4 border-t border-white/10">
              {technologies.map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
