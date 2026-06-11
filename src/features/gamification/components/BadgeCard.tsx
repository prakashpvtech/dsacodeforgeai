"use client";

import { motion } from "framer-motion";
import { Lock, Award, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BadgeData {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  criteria: string;
  isUnlocked: boolean;
  unlockedAt?: Date;
}

interface BadgeCardProps {
  badge: BadgeData;
}

export function BadgeCard({ badge }: BadgeCardProps) {
  const getRarityStyles = (rarity: BadgeData["rarity"]) => {
    switch (rarity) {
      case "Legendary":
        return {
          bg: "bg-amber-950/20 hover:bg-amber-950/30 border-amber-800/80 shadow-amber-900/10",
          text: "text-amber-400",
          glow: "shadow-lg shadow-amber-500/5",
          accent: "from-yellow-500 to-amber-500",
        };
      case "Epic":
        return {
          bg: "bg-purple-950/20 hover:bg-purple-950/30 border-purple-800/80 shadow-purple-900/10",
          text: "text-purple-400",
          glow: "shadow-lg shadow-purple-500/5",
          accent: "from-fuchsia-500 to-purple-500",
        };
      case "Rare":
        return {
          bg: "bg-sky-950/20 hover:bg-sky-950/30 border-sky-800/80 shadow-sky-900/10",
          text: "text-sky-400",
          glow: "shadow-lg shadow-sky-500/5",
          accent: "from-blue-500 to-cyan-500",
        };
      default:
        return {
          bg: "bg-slate-900/40 hover:bg-slate-900/60 border-slate-800 shadow-slate-900/5",
          text: "text-slate-400",
          glow: "",
          accent: "from-slate-600 to-slate-500",
        };
    }
  };

  const styles = getRarityStyles(badge.rarity);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        "glass border rounded-2xl p-5 flex items-start gap-4 transition-all text-left relative overflow-hidden",
        badge.isUnlocked ? styles.bg + " " + styles.glow : "bg-slate-950/50 border-slate-900 opacity-50"
      )}
    >
      {/* Background radial shimmer */}
      {badge.isUnlocked && (
        <div className={cn("absolute inset-0 bg-gradient-to-tr opacity-5 pointer-events-none", styles.accent)} />
      )}

      {/* Badge Icon */}
      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border relative",
          badge.isUnlocked
            ? "bg-slate-950 border-slate-800 text-white " + styles.text
            : "bg-slate-900 border-slate-850 text-slate-600"
        )}
      >
        {!badge.isUnlocked ? (
          <Lock className="w-5 h-5" />
        ) : (
          <span className="text-2xl">{badge.icon}</span>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h4 className={cn("font-bold text-sm", badge.isUnlocked ? "text-white" : "text-slate-500")}>
            {badge.name}
          </h4>
          {badge.isUnlocked && (
            <span
              className={cn(
                "text-[9px] px-1.5 py-0.5 rounded-md border font-semibold tracking-wide uppercase scale-90",
                badge.rarity === "Legendary" ? "bg-amber-950/40 border-amber-800 text-amber-400" :
                badge.rarity === "Epic" ? "bg-purple-950/40 border-purple-800 text-purple-400" :
                badge.rarity === "Rare" ? "bg-sky-950/40 border-sky-800 text-sky-400" :
                "bg-slate-950 border-slate-800 text-slate-500"
              )}
            >
              {badge.rarity}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-400 leading-normal">{badge.description}</p>
        <p className="text-[10px] text-slate-500 font-medium pt-1">
          {badge.isUnlocked
            ? `Earned: ${badge.unlockedAt?.toLocaleDateString() ?? "Recent"}`
            : `Criteria: ${badge.criteria}`}
        </p>
      </div>
    </motion.div>
  );
}
export default BadgeCard;
