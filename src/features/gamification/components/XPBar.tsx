"use client";

import { motion } from "framer-motion";
import { xpForLevel, getRankFromXP } from "@/utils";

interface XPBarProps {
  xp: number;
  className?: string;
}

export function XPBar({ xp, className }: XPBarProps) {
  const { rank, level, nextRankXP } = getRankFromXP(xp);

  // Simple quadratic level threshold calculation
  const currentLevelXPStart = xpForLevel(level - 1);
  const nextLevelXPEnd = xpForLevel(level);
  
  const xpInCurrentLevel = xp - currentLevelXPStart;
  const xpRequiredForNextLevel = nextLevelXPEnd - currentLevelXPStart;
  const progressPercent = Math.min(
    100,
    Math.max(0, (xpInCurrentLevel / xpRequiredForNextLevel) * 100)
  );

  return (
    <div className={className}>
      <div className="flex justify-between items-end mb-2">
        <div>
          <p className="text-xs text-slate-400 font-medium">Rank Tier: <span className="text-violet-400 font-bold">{rank}</span></p>
          <p className="text-lg font-bold text-white leading-tight">Level {level}</p>
        </div>
        <p className="text-xs text-slate-500">
          <span className="text-slate-300 font-semibold">{xp - currentLevelXPStart}</span> / {xpRequiredForNextLevel} XP
        </p>
      </div>
      <div className="h-3 bg-slate-800/80 border border-slate-700/50 rounded-full overflow-hidden p-[2px]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 shadow-md shadow-violet-500/10"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <p className="text-[10px] text-slate-500 mt-1">
        {nextLevelXPEnd - xp} XP to next level
      </p>
    </div>
  );
}
export default XPBar;
