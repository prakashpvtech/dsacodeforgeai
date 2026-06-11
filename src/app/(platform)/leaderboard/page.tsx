"use client";

import { useState } from "react";
import { Search, Trophy, Award, Flame, CheckCircle } from "lucide-react";
import { RankBadge } from "@/features/gamification/components/RankBadge";
import { cn } from "@/lib/utils";

interface LeaderboardUser {
  rank: number;
  username: string;
  avatarInitials: string;
  xp: number;
  solved: number;
  streak: number;
  isCurrentUser?: boolean;
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<"global" | "weekly" | "monthly" | "college" | "topic">("global");
  const [searchQuery, setSearchQuery] = useState("");

  const leaderboardUsers: LeaderboardUser[] = [
    { rank: 1, username: "AlexCode", avatarInitials: "AC", xp: 124500, solved: 154, streak: 42 },
    { rank: 2, username: "dsa_wizard", avatarInitials: "DW", xp: 98400, solved: 120, streak: 31 },
    { rank: 3, username: "loop_breaker", avatarInitials: "LB", xp: 72000, solved: 92, streak: 18 },
    { rank: 4, username: "binary_boss", avatarInitials: "BB", xp: 48900, solved: 76, streak: 12 },
    { rank: 5, username: "prakash", avatarInitials: "PK", xp: 1280, solved: 12, streak: 5, isCurrentUser: true },
    { rank: 6, username: "stack_overflowed", avatarInitials: "SO", xp: 950, solved: 10, streak: 3 },
    { rank: 7, username: "recursion_god", avatarInitials: "RG", xp: 820, solved: 9, streak: 0 },
    { rank: 8, username: "null_ptr", avatarInitials: "NP", xp: 640, solved: 6, streak: 2 },
    { rank: 9, username: "hello_algo", avatarInitials: "HA", xp: 520, solved: 5, streak: 1 },
    { rank: 10, username: "syntax_error", avatarInitials: "SE", xp: 320, solved: 3, streak: 0 },
  ];

  const filteredUsers = leaderboardUsers.filter((u) =>
    u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const topThree = leaderboardUsers.slice(0, 3);
  const restUsers = filteredUsers.filter((u) => u.rank > 3);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="text-left">
          <h1 className="text-2xl font-bold text-white mb-1">Global Leaderboard</h1>
          <p className="text-xs text-slate-500 font-medium">
            Compare stats with developers worldwide. Solve problems and level up to climb the ranks.
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { id: "global", label: "Global" },
            { id: "monthly", label: "Monthly" },
            { id: "weekly", label: "Weekly" },
            { id: "college", label: "College" },
            { id: "topic", label: "By Topic" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all",
                activeTab === tab.id
                  ? "bg-violet-650 border-violet-500 text-white shadow-md shadow-violet-550/20"
                  : "bg-slate-900 border-slate-850 text-slate-400 hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 podium display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {/* Rank 2 (Silver) */}
        {topThree[1] && (
          <div className="glass border border-slate-900 rounded-3xl p-6 flex flex-col items-center justify-between text-center min-h-[200px] order-2 md:order-1 relative overflow-hidden">
            <div className="absolute right-[-40px] top-[-40px] w-32 h-32 bg-slate-400/5 rounded-full blur-2xl" />
            <div className="space-y-3">
              <span className="text-3xl font-extrabold text-slate-500 opacity-60">2nd</span>
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-slate-500/10">
                {topThree[1].avatarInitials}
              </div>
              <h3 className="font-bold text-white text-base">{topThree[1].username}</h3>
              <RankBadge xp={topThree[1].xp} />
            </div>
            <p className="text-sm font-extrabold text-slate-300 mt-4">{topThree[1].xp.toLocaleString()} XP</p>
          </div>
        )}

        {/* Rank 1 (Gold) */}
        {topThree[0] && (
          <div className="glass border border-violet-800/40 rounded-3xl p-8 flex flex-col items-center justify-between text-center min-h-[240px] order-1 md:order-2 relative overflow-hidden shadow-lg shadow-violet-950/10 scale-105">
            <div className="absolute right-[-40px] top-[-40px] w-36 h-36 bg-amber-500/5 rounded-full blur-2xl" />
            <div className="space-y-3">
              <Trophy className="w-8 h-8 text-amber-400 fill-amber-400/10 mx-auto" />
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center font-black text-slate-950 text-2xl shadow-xl shadow-amber-500/20">
                {topThree[0].avatarInitials}
              </div>
              <h3 className="font-extrabold text-white text-lg">{topThree[0].username}</h3>
              <RankBadge xp={topThree[0].xp} />
            </div>
            <p className="text-base font-black text-amber-400 mt-4">{topThree[0].xp.toLocaleString()} XP</p>
          </div>
        )}

        {/* Rank 3 (Bronze) */}
        {topThree[2] && (
          <div className="glass border border-slate-900 rounded-3xl p-6 flex flex-col items-center justify-between text-center min-h-[200px] order-3 relative overflow-hidden">
            <div className="absolute right-[-40px] top-[-40px] w-32 h-32 bg-amber-800/5 rounded-full blur-2xl" />
            <div className="space-y-3">
              <span className="text-3xl font-extrabold text-amber-700 opacity-60">3rd</span>
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-amber-800/10">
                {topThree[2].avatarInitials}
              </div>
              <h3 className="font-bold text-white text-base">{topThree[2].username}</h3>
              <RankBadge xp={topThree[2].xp} />
            </div>
            <p className="text-sm font-extrabold text-slate-300 mt-4">{topThree[2].xp.toLocaleString()} XP</p>
          </div>
        )}
      </div>

      {/* User ranking search bar */}
      <div className="glass border border-slate-900 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Find user on leaderboard..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/80 border border-slate-850 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-violet-500/50 transition-all"
          />
        </div>
      </div>

      {/* Leaderboard Table List */}
      <div className="glass border border-slate-900 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-900/60 text-xs text-slate-500 font-bold uppercase tracking-wider bg-slate-900/20">
                <th className="py-4 px-6 text-center w-16">Rank</th>
                <th className="py-4 px-6">User</th>
                <th className="py-4 px-6">Rank Tier</th>
                <th className="py-4 px-6 text-center w-24">Streak</th>
                <th className="py-4 px-6 text-center w-28">Solved</th>
                <th className="py-4 px-6 text-right w-32">Experience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40 text-sm">
              {restUsers.map((user) => (
                <tr
                  key={user.rank}
                  className={cn(
                    "transition-all hover:bg-slate-900/20",
                    user.isCurrentUser ? "bg-violet-950/20 text-white" : "text-slate-300"
                  )}
                >
                  <td className="py-4 px-6 text-center font-mono font-bold text-slate-500">
                    #{user.rank}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm",
                          user.isCurrentUser
                            ? "bg-gradient-to-br from-violet-500 to-cyan-500 text-white"
                            : "bg-slate-900 border border-slate-850 text-slate-400"
                        )}
                      >
                        {user.avatarInitials}
                      </div>
                      <span className="font-bold text-slate-200">
                        {user.username}{" "}
                        {user.isCurrentUser && (
                          <span className="text-[10px] ml-1 px-1.5 py-0.5 rounded-md bg-violet-950/60 border border-violet-800 text-violet-400 font-semibold uppercase">
                            You
                          </span>
                        )}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <RankBadge xp={user.xp} />
                  </td>
                  <td className="py-4 px-6 text-center font-semibold">
                    {user.streak > 0 ? (
                      <div className="inline-flex items-center gap-1 text-amber-500">
                        <Flame className="w-4 h-4 fill-amber-500/10" />
                        <span>{user.streak}d</span>
                      </div>
                    ) : (
                      <span className="text-slate-600">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center font-semibold font-mono text-xs">
                    <div className="inline-flex items-center gap-1.5 text-slate-400">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>{user.solved}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right font-extrabold text-slate-100 font-mono text-xs">
                    {user.xp.toLocaleString()} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
