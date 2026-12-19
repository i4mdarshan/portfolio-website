import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

interface NavIconCardProps {
  navCardIcon: React.ComponentType<{ className?: string }>;
  navCardLinkURL: string;
  navCardLinkLabel: string;
  navCardDescription: string;
  className?: string;
}

const NavIconCard = ({
  navCardIcon: NavCardIcon,
  navCardLinkURL,
  navCardLinkLabel,
  navCardDescription,
  className,
}: NavIconCardProps) => {
  return (
    <motion.a
      href={navCardLinkURL}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.015, y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "block relative w-full p-4 sm:p-6 rounded-2xl glass group overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300",
        className
      )}
    >
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity duration-200 pointer-events-none" />

      <div className="relative flex items-center gap-3.5 sm:gap-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 group-hover:border-white/30 group-hover:bg-white/15 transition-all duration-200">
          <NavCardIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>
        <div className="flex-1 text-left min-w-0">
          <h3 className="font-display text-base sm:text-lg font-semibold text-white truncate group-hover:text-white transition-colors">
            {navCardLinkLabel}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground truncate">{navCardDescription}</p>
        </div>
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground group-hover:text-white group-hover:translate-x-1 transition-all duration-300 shrink-0" />
      </div>
    </motion.a>
  );
};

export default NavIconCard;
