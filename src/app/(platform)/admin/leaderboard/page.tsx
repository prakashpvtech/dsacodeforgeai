"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, RefreshCw, Edit3, TrendingUp, Medal, Star } from "lucide-react";

const LEADERBOARD_DATA = [
  { rank: 1, user: "Elena Rostova", score: 45200, trend: "+1200", change: "up" },
  { rank: 2, user: "Marcus Vance", score: 43150, trend: "+850", change: "up" },
  { rank: 3, user: "Sophia Lin", score: 41900, trend: "-200", change: "down" },
  { rank: 4, user: "Jackson Teller", score: 38500, trend: "+150", change: "up" },
  { rank: 5, user: "Olivia Pope", score: 37200, trend: "0", change: "neutral" },
];

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen p-8 bg-zinc-950 text-zinc-100 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-amber-600">
              Leaderboard Controls
            </h1>
            <p className="text-zinc-400 mt-1">Manage season rankings, scores, and competitive integrity.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-lg hover:bg-zinc-800 transition-colors text-sm font-medium text-zinc-200">
              <Edit3 className="w-4 h-4" />
              Adjust Score
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 border border-rose-500/30 rounded-lg hover:bg-rose-500/20 transition-colors text-sm font-medium text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.15)]">
              <RefreshCw className="w-4 h-4" />
              Reset Season
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4 border border-yellow-500/30 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
            <div className="text-sm text-zinc-400 font-medium">Current Season</div>
            <div className="text-2xl font-bold text-zinc-100 mt-1">Season 4</div>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 border border-blue-500/30">
              <Star className="w-6 h-6 text-blue-400" />
            </div>
            <div className="text-sm text-zinc-400 font-medium">Total Participants</div>
            <div className="text-2xl font-bold text-zinc-100 mt-1">12,450</div>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 border border-emerald-500/30">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="text-sm text-zinc-400 font-medium">Avg Score</div>
            <div className="text-2xl font-bold text-zinc-100 mt-1">8,240</div>
          </div>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800/50">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Medal className="w-5 h-5 text-zinc-300" />
              Global Top Rankings
            </h2>
          </div>
          <div className="p-0">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/80 text-zinc-400 border-b border-zinc-800/50">
                <tr>
                  <th className="px-6 py-4 font-medium w-24 text-center">Rank</th>
                  <th className="px-6 py-4 font-medium">Player</th>
                  <th className="px-6 py-4 font-medium text-right">Score</th>
                  <th className="px-6 py-4 font-medium text-right">Trend</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {LEADERBOARD_DATA.map((player, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={player.rank} 
                    className="hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className={`w-8 h-8 mx-auto rounded-lg flex items-center justify-center font-bold ${
                        player.rank === 1 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                        player.rank === 2 ? 'bg-zinc-300/20 text-zinc-300 border border-zinc-300/30' :
                        player.rank === 3 ? 'bg-amber-600/20 text-amber-500 border border-amber-600/30' :
                        'text-zinc-500 bg-zinc-800/50'
                      }`}>
                        {player.rank}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-zinc-200">
                      {player.user}
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-lg text-emerald-400">
                      {player.score.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${
                        player.change === 'up' ? 'text-emerald-400 bg-emerald-400/10' :
                        player.change === 'down' ? 'text-rose-400 bg-rose-400/10' :
                        'text-zinc-400 bg-zinc-400/10'
                      }`}>
                        {player.trend}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors px-3 py-1 bg-blue-500/10 rounded-md border border-blue-500/20 hover:bg-blue-500/20">
                        Adjust
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
