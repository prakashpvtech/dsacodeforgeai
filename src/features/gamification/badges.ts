import { TopicCategory } from "@/features/memory/types";

export type BadgeRarity = "Common" | "Rare" | "Epic" | "Legendary";

export interface BadgeMetadata {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: BadgeRarity;
  category?: TopicCategory | "General" | "Social" | "Speed";
  secret?: boolean; // If true, description is hidden until unlocked
}

// Registry of achievements
export const BADGE_REGISTRY: BadgeMetadata[] = [
  // General & Streaks
  { id: "gen_first_blood", name: "First Blood", description: "Solve your very first problem on the platform.", icon: "🩸", rarity: "Common", category: "General" },
  { id: "gen_streak_3", name: "Warming Up", description: "Maintain a 3-day coding streak.", icon: "🔥", rarity: "Common", category: "General" },
  { id: "gen_streak_7", name: "Consistent Coder", description: "Maintain a 7-day coding streak.", icon: "📅", rarity: "Rare", category: "General" },
  { id: "gen_streak_30", name: "Unstoppable Force", description: "Maintain a 30-day coding streak.", icon: "☄️", rarity: "Epic", category: "General" },
  { id: "gen_streak_365", name: "A Year of Code", description: "Maintain a 365-day coding streak. You are a machine.", icon: "🦾", rarity: "Legendary", category: "General" },

  // Mastery (Topics)
  { id: "mastery_arrays", name: "Array Specialist", description: "Reach 100% mastery in Arrays.", icon: "📦", rarity: "Rare", category: "Arrays" },
  { id: "mastery_strings", name: "String Weaver", description: "Reach 100% mastery in Strings.", icon: "🧵", rarity: "Rare", category: "Strings" },
  { id: "mastery_dp", name: "Dynamic Thinker", description: "Reach 100% mastery in Dynamic Programming.", icon: "🧠", rarity: "Epic", category: "Dynamic Programming" },
  { id: "mastery_graphs", name: "Network Architect", description: "Reach 100% mastery in Graphs.", icon: "🕸️", rarity: "Epic", category: "Graphs" },

  // Speed & Efficiency
  { id: "speed_1min", name: "Speed Demon", description: "Solve a problem in under 1 minute.", icon: "⚡", rarity: "Epic", category: "Speed" },
  { id: "speed_first_try", name: "One Shot, One Kill", description: "Solve a Medium or Hard problem on your first submission without any syntax errors.", icon: "🎯", rarity: "Epic", category: "Speed" },

  // Socratic / AI Interaction
  { id: "ai_no_hints", name: "Independent Thinker", description: "Solve a Medium problem without unlocking any hints.", icon: "🎓", rarity: "Rare", category: "General" },
  { id: "ai_max_hints", name: "Information Sponge", description: "Unlock all 5 hints on a Hard problem and successfully solve it.", icon: "🧽", rarity: "Common", category: "General" },
  { id: "ai_chat", name: "Curious Mind", description: "Have a 10-message conversation with your AI Mentor.", icon: "💬", rarity: "Common", category: "General" },

  // Secrets
  { id: "secret_nightowl", name: "Night Owl", description: "Solve 3 problems between 2 AM and 4 AM.", icon: "🦉", rarity: "Rare", category: "General", secret: true },
  { id: "secret_ragequit", name: "Perseverance", description: "Submit 10 wrong answers in a row on the same problem, but eventually get it right.", icon: "😤", rarity: "Epic", category: "General", secret: true },
];

export function getBadge(id: string): BadgeMetadata | undefined {
  return BADGE_REGISTRY.find(b => b.id === id);
}

export function getAllBadges(): BadgeMetadata[] {
  return BADGE_REGISTRY;
}
