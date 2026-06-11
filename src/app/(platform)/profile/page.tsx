"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Calendar,
  Mail,
  Award,
  Sparkles,
  Flame,
  CheckCircle,
  TrendingUp,
  MapPin,
  Globe,
} from "lucide-react";
import { RankBadge } from "@/features/gamification/components/RankBadge";
import { BadgeCard, BadgeData } from "@/features/gamification/components/BadgeCard";
import { ActivityHeatmap } from "@/features/gamification/components/ActivityHeatmap";
import { useLearningMemory } from "@/features/memory/LearningMemoryProvider";
import { AIPersonality } from "@/features/memory/types";

import { useAuth } from "@/features/auth/AuthProvider";

export default function ProfilePage() {
  const { state, dispatch } = useLearningMemory();
  const { authState } = useAuth();

  const xp = state?.xp || 0;
  const streak = state?.currentStreak || 0;
  const problemsSolved = state?.problemsSolved || 0;

  const handlePersonalityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({ type: "UPDATE_PREFERENCES", payload: { aiPersonality: e.target.value as AIPersonality } });
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({ type: "UPDATE_PREFERENCES", payload: { preferredLanguage: e.target.value } });
  };

  const mockBadges: BadgeData[] = [
    {
      id: "b1",
      name: "Hello World",
      description: "Successfully submit your first coding challenge.",
      icon: "🚀",
      rarity: "Common",
      criteria: "Solve 1 problem",
      isUnlocked: true,
      unlockedAt: new Date("2026-05-15"),
    },
    {
      id: "b2",
      name: "Consistent Coder",
      description: "Maintain a 5-day coding streak on the platform.",
      icon: "🔥",
      rarity: "Common",
      criteria: "Maintain 5 day streak",
      isUnlocked: true,
      unlockedAt: new Date("2026-06-05"),
    },
    {
      id: "b3",
      name: "Array Specialist",
      description: "Solve all problems in the foundational Arrays category.",
      icon: "📦",
      rarity: "Rare",
      criteria: "Solve 5 Array problems",
      isUnlocked: true,
      unlockedAt: new Date("2026-06-08"),
    },
    {
      id: "b4",
      name: "Socratic Scholar",
      description: "Solve a medium problem without unlocking any AI hints.",
      icon: "🎓",
      rarity: "Epic",
      criteria: "Solve Medium problem with 0 hints",
      isUnlocked: false,
    },
    {
      id: "b5",
      name: "Grandmaster Solver",
      description: "Reach the Legend rank tier on the platform leaderboard.",
      icon: "👑",
      rarity: "Legendary",
      criteria: "Earn 250,000 total XP",
      isUnlocked: false,
    },
  ];

  const categoryProgress = [
    { name: "Arrays", solved: 4, total: 10, color: "bg-violet-500" },
    { name: "Strings", solved: 3, total: 8, color: "bg-cyan-500" },
    { name: "Stacks", solved: 2, total: 6, color: "bg-purple-500" },
    { name: "Queues", solved: 1, total: 6, color: "bg-pink-500" },
    { name: "Searching", solved: 2, total: 8, color: "bg-emerald-500" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Profile Header Card */}
      <div className="glass border border-slate-900 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start text-left relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

        {/* Avatar image */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center font-black text-white text-3xl shadow-xl shadow-violet-500/20 shrink-0">
          PK
        </div>

        {/* User Details */}
        <div className="space-y-3 flex-grow">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-white leading-none">{authState?.name || "Developer"}</h1>
              <RankBadge xp={xp} />
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-500" /> Joined May 2026
            </p>
          </div>

          <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
            Aspiring Software Engineer. Love solving logical problems and building web apps. Currently preparing for placement interviews.
          </p>

          <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-medium pt-1">
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {authState?.email || "developer@codeforge.ai"}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Earth</span>
            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> codeforge.ai</span>
          </div>
        </div>
      </div>

      {/* Numeric Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Problems Solved", value: problemsSolved, desc: "Across all topics" },
          { label: "XP Gained", value: xp, desc: "Next level in 220 XP" },
          { label: "Active Streak", value: `${streak} days`, desc: "Best: 7 days" },
          { label: "Badges Unlocked", value: "3 / 15", desc: "2 achievements locked" },
        ].map((s, idx) => (
          <div key={idx} className="glass border border-slate-900 rounded-2xl p-5 text-left space-y-1.5">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{s.label}</p>
            <p className="text-2xl font-extrabold text-white">{s.value}</p>
            <p className="text-[10px] text-slate-500 font-medium">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* AI Preferences Settings */}
      <div className="glass border border-slate-900 rounded-2xl p-6 text-left space-y-5">
        <h3 className="font-bold text-white text-lg flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-violet-400" />
          AI Mentor Preferences
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Personality</label>
            <select 
              value={state.preferences.aiPersonality}
              onChange={handlePersonalityChange}
              className="w-full bg-slate-900/60 border border-slate-800 text-slate-200 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all appearance-none"
            >
              <option value="Friendly Teacher">Friendly Teacher 👩‍🏫</option>
              <option value="Strict Interviewer">Strict Interviewer ⏱️</option>
              <option value="Senior Engineer">Senior Engineer 💻</option>
              <option value="FAANG Mentor">FAANG Mentor 🚀</option>
              <option value="Motivational Coach">Motivational Coach 🔥</option>
              <option value="Competitive Programming Expert">Competitive Programming Expert 🏆</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Preferred Language</label>
            <select 
              value={state.preferences.preferredLanguage}
              onChange={handleLanguageChange}
              className="w-full bg-slate-900/60 border border-slate-800 text-slate-200 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all appearance-none"
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="go">Go</option>
            </select>
          </div>
        </div>
      </div>

      {/* Heatmap Section */}
      <ActivityHeatmap />

      {/* Badges and Categories Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievements list (Left) */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h3 className="font-bold text-white text-lg flex items-center gap-2">
            <Award className="w-5 h-5 text-violet-400" />
            Achievements & Badges
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mockBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>

        {/* Categories solved progress bar charts (Right) */}
        <div className="glass border border-slate-900 rounded-2xl p-6 text-left space-y-5">
          <h3 className="font-bold text-white text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Topic Progress
          </h3>
          <div className="space-y-4">
            {categoryProgress.map((cat, idx) => {
              const progress = (cat.solved / cat.total) * 100;
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-300">{cat.name}</span>
                    <span className="text-slate-500">
                      {cat.solved} / {cat.total} solved
                    </span>
                  </div>
                  <div className="h-2 bg-slate-900 border border-slate-850 rounded-full overflow-hidden p-[1px]">
                    <div
                      className={`h-full rounded-full ${cat.color}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
