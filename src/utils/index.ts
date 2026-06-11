import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS classes with clsx */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number with commas (e.g., 1,234,567) */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

/** Format a date as relative time (e.g., "2 hours ago") */
export function timeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals = [
    { label: "y", seconds: 31536000 },
    { label: "mo", seconds: 2592000 },
    { label: "d", seconds: 86400 },
    { label: "h", seconds: 3600 },
    { label: "m", seconds: 60 },
    { label: "s", seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count}${interval.label} ago`;
    }
  }
  return "just now";
}

/** Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/** Calculate XP needed for a given level */
export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 2));
}

/** Get rank tier from total XP */
export function getRankFromXP(xp: number): {
  rank: string;
  color: string;
  nextRankXP: number;
  level: number;
} {
  const ranks = [
    { rank: "Newbie", color: "slate", minXP: 0, level: 1 },
    { rank: "Explorer", color: "emerald", minXP: 500, level: 5 },
    { rank: "Apprentice", color: "sky", minXP: 2500, level: 10 },
    { rank: "Solver", color: "violet", minXP: 10000, level: 20 },
    { rank: "Expert", color: "purple", minXP: 25000, level: 30 },
    { rank: "Master", color: "amber", minXP: 50000, level: 40 },
    { rank: "Grandmaster", color: "rose", minXP: 100000, level: 50 },
    { rank: "Legend", color: "gradient", minXP: 250000, level: 60 },
  ];

  let currentRank = ranks[0];
  for (let i = ranks.length - 1; i >= 0; i--) {
    if (xp >= ranks[i].minXP) {
      currentRank = ranks[i];
      break;
    }
  }

  const nextRank = ranks[ranks.indexOf(currentRank) + 1];
  return {
    rank: currentRank.rank,
    color: currentRank.color,
    nextRankXP: nextRank?.minXP ?? currentRank.minXP,
    level: currentRank.level,
  };
}

/** Calculate XP earned based on difficulty and hints used */
export function calculateXP(
  difficulty: "Easy" | "Medium" | "Hard",
  hintsUsed: number,
  solutionRevealed: boolean
): number {
  const baseXP = { Easy: 10, Medium: 20, Hard: 40 };
  const base = baseXP[difficulty];

  if (solutionRevealed) return Math.floor(base * 0.1);
  if (hintsUsed >= 3) return Math.floor(base * 0.5);
  if (hintsUsed >= 1) return Math.floor(base * 0.8);
  return base;
}

/** Generate a deterministic color from a string (for avatars, etc.) */
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 60%)`;
}
