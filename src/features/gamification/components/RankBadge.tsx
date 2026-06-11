"use client";

import { Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface RankBadgeProps {
  xp: number;
  className?: string;
}

export function RankBadge({ xp, className }: RankBadgeProps) {
  const getRank = (xp: number) => {
    if (xp >= 250000) return { name: "Legend", color: "from-pink-500 via-violet-500 to-cyan-500 text-white border-pink-500 glow-pink", iconColor: "text-white" };
    if (xp >= 100000) return { name: "Grandmaster", color: "bg-rose-950/40 text-rose-400 border-rose-800 glow-rose", iconColor: "text-rose-400" };
    if (xp >= 50000) return { name: "Master", color: "bg-amber-950/40 text-amber-400 border-amber-800 glow-amber", iconColor: "text-amber-400" };
    if (xp >= 25000) return { name: "Expert", color: "bg-purple-950/40 text-purple-400 border-purple-800 glow-purple", iconColor: "text-purple-400" };
    if (xp >= 10000) return { name: "Solver", color: "bg-violet-950/40 text-violet-400 border-violet-800 glow-violet", iconColor: "text-violet-400" };
    if (xp >= 2500) return { name: "Apprentice", color: "bg-sky-950/40 text-sky-400 border-sky-800 glow-sky", iconColor: "text-sky-400" };
    if (xp >= 500) return { name: "Explorer", color: "bg-emerald-950/40 text-emerald-400 border-emerald-800 glow-emerald", iconColor: "text-emerald-400" };
    return { name: "Newbie", color: "bg-slate-900/60 text-slate-400 border-slate-800", iconColor: "text-slate-500" };
  };

  const rank = getRank(xp);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold backdrop-blur-md transition-all",
        rank.name === "Legend" ? "bg-gradient-to-r" : "",
        rank.color,
        className
      )}
    >
      <Award className={cn("w-3.5 h-3.5", rank.iconColor)} />
      <span>{rank.name}</span>
    </div>
  );
}
export default RankBadge;
