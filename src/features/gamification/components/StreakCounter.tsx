"use client";

import { Flame } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StreakCounterProps {
  streak: number;
  bestStreak?: number;
  className?: string;
}

export function StreakCounter({ streak, bestStreak, className }: StreakCounterProps) {
  const isActive = streak > 0;

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm font-semibold transition-all backdrop-blur-md",
        isActive
          ? "bg-amber-950/30 text-amber-500 border-amber-800/60 shadow-md shadow-amber-950/20"
          : "bg-slate-900/40 text-slate-500 border-slate-800",
        className
      )}
    >
      <motion.div
        animate={isActive ? { scale: [1, 1.15, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <Flame className={cn("w-4 h-4", isActive ? "text-amber-500 fill-amber-500" : "text-slate-500")} />
      </motion.div>
      <div className="flex flex-col leading-none">
        <span className="text-white text-xs">{streak} Day Streak</span>
        {bestStreak && (
          <span className="text-[9px] text-slate-500 font-normal">Best: {bestStreak}d</span>
        )}
      </div>
    </div>
  );
}
export default StreakCounter;
