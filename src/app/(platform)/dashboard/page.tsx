"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Award,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Clock,
  Play,
  CheckCircle,
  XCircle,
  HelpCircle,
} from "lucide-react";
import { XPBar } from "@/features/gamification/components/XPBar";
import { RankBadge } from "@/features/gamification/components/RankBadge";
import { useLearningMemory } from "@/features/memory/LearningMemoryProvider";

export default function DashboardPage() {
  const { state, getDueRevisions } = useLearningMemory();
  const xp = state?.xp || 0;
  const streak = state?.currentStreak || 0;
  const problemsSolved = state?.problemsSolved || 0;

  const stats = [
    { label: "Problems Solved", value: problemsSolved, icon: CheckCircle, color: "text-emerald-400" },
    { label: "Daily Streak", value: `${streak} days`, icon: Flame, color: "text-amber-500" },
    { label: "Global Ranking", value: "#1,424", icon: Award, color: "text-indigo-400" },
    { label: "Total Experience", value: `${xp} XP`, icon: Sparkles, color: "text-cyan-400" },
  ];

  const recentSubmissions = [
    { problem: "Two Sum", lang: "Python", status: "Accepted", time: "2 hours ago", xp: "+16 XP" },
    { problem: "Reverse String", lang: "JavaScript", status: "Accepted", time: "1 day ago", xp: "+8 XP" },
    { problem: "Valid Parentheses", lang: "Python", status: "Wrong Answer", time: "2 days ago", xp: "0 XP" },
    { problem: "Merge Sorted Array", lang: "C++", status: "Accepted", time: "3 days ago", xp: "+20 XP" },
  ];

  const recommendedProblems = [
    { title: "Binary Search", difficulty: "Easy", category: "Searching", acceptance: "56.4%", slug: "binary-search" },
    { title: "Valid Parentheses", difficulty: "Easy", category: "Stacks", acceptance: "41.0%", slug: "valid-parentheses" },
    { title: "Merge Sorted Array", difficulty: "Easy", category: "Arrays", acceptance: "46.8%", slug: "merge-sorted-array" },
  ];

  const dueRevisions = getDueRevisions();

  // Generate dynamic subtitle based on AI memory
  const getDynamicSubtitle = () => {
    const strongTopics = Object.values(state.topicMastery).filter(t => t.masteryPercentage >= 70);
    const weakTopics = Object.values(state.topicMastery).filter(t => t.masteryPercentage < 40 && t.problemsSolved > 0);
    
    if (dueRevisions.length > 0) {
      return `You have ${dueRevisions.length} problem(s) due for revision. Spaced repetition ensures you never forget previously learned concepts.`;
    } else if (weakTopics.length > 0) {
      return `Your ${weakTopics[0].category} accuracy needs attention. Based on your performance, you should practice more ${weakTopics[0].category} problems.`;
    } else if (strongTopics.length > 0) {
      return `You have mastered ${strongTopics.map(t => t.category).join(" and ")}. Ready for a new challenge?`;
    }
    return "You are currently on week 1 of your onboarding roadmap. Keep the momentum going!";
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Welcome & Overview Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="text-left">
          <h1 className="text-2xl font-bold text-white mb-1">Welcome back, Developer!</h1>
          <p className="text-xs text-slate-500 font-medium">
            {getDynamicSubtitle()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/problems"
            className="px-4 py-2.5 bg-gradient-to-r from-violet-650 to-cyan-650 hover:from-violet-600 hover:to-cyan-600 text-xs font-bold text-white rounded-xl shadow-md shadow-violet-950/20 hover:scale-[1.01] transition-all flex items-center gap-1.5"
          >
            Resume Learning
            <Play className="w-3.5 h-3.5 fill-white" />
          </Link>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass border border-slate-900 rounded-2xl p-5 flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-850">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</p>
              <p className="text-lg font-extrabold text-white mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Dynamic Roadmap Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roadmap tracker card */}
        <div className="glass border border-slate-900 rounded-2xl p-6 lg:col-span-2 flex flex-col justify-between text-left relative overflow-hidden">
          <div className="absolute right-[-40px] bottom-[-40px] w-48 h-48 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-violet-400" />
                <h3 className="font-bold text-white">Active Roadmap</h3>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-violet-950/40 border border-violet-800 text-violet-400 font-bold uppercase tracking-wider">
                Week 1: Arrays
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
              Master the foundations of consecutive block storage. Learn linear scans, sliding windows, and index swapping strategies with socratic mentor hints.
            </p>
            
            {/* Level progression display */}
            <div className="pt-2">
              <XPBar xp={xp} />
            </div>
          </div>

          <div className="border-t border-slate-900 mt-6 pt-4 flex justify-between items-center">
            <span className="text-[11px] text-slate-500 font-medium">Completed: 2 / 6 Milestones</span>
            <Link href="/roadmap" className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1">
              View full roadmap <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Daily challenges list */}
        <div className="glass border border-slate-900 rounded-2xl p-6 text-left flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500 fill-amber-500/10" />
                {dueRevisions.length > 0 ? "Spaced Repetition Due" : "Daily Challenge"}
              </h3>
              <span className="text-[10px] text-amber-500 font-mono font-bold tracking-wider">
                {dueRevisions.length > 0 ? `${dueRevisions.length} TASKS` : "12H 45M LEFT"}
              </span>
            </div>
            
            {/* Daily Problem display */}
            <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-4 space-y-3">
              <div>
                <span className="text-[9px] px-2 py-0.5 rounded font-extrabold uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
                  {dueRevisions.length > 0 ? "REVISION" : "EASY"}
                </span>
                <h4 className="font-bold text-sm text-slate-200 mt-1.5">
                  {dueRevisions.length > 0 ? dueRevisions[0].problemTitle : "Binary Search"}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Category: {dueRevisions.length > 0 ? dueRevisions[0].category : "Searching"}
                </p>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal font-sans">
                {dueRevisions.length > 0 
                  ? "Revising this now will push the next review date further back, strengthening your long-term memory."
                  : "Search a sorted integer array for target values in O(log n) time."}
              </p>
            </div>
          </div>

          <div className="pt-6">
            <Link
              href={`/problems/${dueRevisions.length > 0 ? dueRevisions[0].problemId : 'binary-search'}`}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-xs font-bold text-white rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-black/10"
            >
              Solve Challenge
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Workspace columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended challenges (Left) */}
        <div className="glass border border-slate-900 rounded-2xl p-6 lg:col-span-2 text-left space-y-4">
          <h3 className="font-bold text-white">Recommended Next Challenges</h3>
          <div className="space-y-3">
            {recommendedProblems.map((prob, idx) => (
              <Link
                key={idx}
                href={`/problems/${prob.slug}`}
                className="flex items-center justify-between p-3.5 bg-slate-950/60 hover:bg-slate-900/40 border border-slate-900 hover:border-slate-850 rounded-xl transition-all group"
              >
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm text-slate-200 group-hover:text-white transition-colors">{prob.title}</h4>
                  <p className="text-[10px] text-slate-500 font-medium">Topic: {prob.category} &bull; Acceptance: {prob.acceptance}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[9px] px-2 py-0.5 rounded font-extrabold uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
                    {prob.difficulty}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent submissions list (Right) */}
        <div className="glass border border-slate-900 rounded-2xl p-6 text-left flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-slate-400" />
              Recent Activity
            </h3>
            <div className="space-y-3 font-sans">
              {state?.recentActivity?.length > 0 ? state.recentActivity.slice(0, 4).map((sub, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs pb-3 border-b border-slate-900 last:border-0 last:pb-0">
                  <div className="space-y-0.5 text-left">
                    <p className="font-bold text-slate-300">{sub.problemId}</p>
                    <p className="text-[10px] text-slate-500">{new Date(sub.timestamp).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-[10px] font-bold ${
                        sub.status === "Accepted" ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                </div>
              )) : (
                <div className="text-xs text-slate-500 py-4 text-center">No recent activity</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
