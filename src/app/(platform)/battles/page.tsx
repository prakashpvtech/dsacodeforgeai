"use client";

import { useState } from "react";
import { Trophy, Swords, Users, Search, Play, ArrowRight, ShieldCheck } from "lucide-react";

export default function BattlesPage() {
  const [inQueue, setInQueue] = useState(false);
  const [matchmakingTime, setMatchmakingTime] = useState(0);

  const startQueue = () => {
    setInQueue(true);
    setMatchmakingTime(0);
    const interval = setInterval(() => {
      setMatchmakingTime((t) => {
        if (t >= 5) {
          clearInterval(interval);
          // Simulate match found redirect
          window.location.href = "/problems/two-sum?battle=true";
        }
        return t + 1;
      });
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      {/* Title */}
      <div className="text-left">
        <h1 className="text-2xl font-bold text-white mb-1">Real-Time Coding Battles</h1>
        <p className="text-xs text-slate-500 font-medium">
          Challenge another programmer in a 1v1 speed match. Solve the problem faster with fewer penalties to win.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {/* Matchmaking lobby (Left) */}
        <div className="glass border border-slate-900 rounded-3xl p-6 md:col-span-2 flex flex-col justify-between min-h-[300px] relative overflow-hidden">
          <div className="absolute right-[-40px] top-[-40px] w-48 h-48 bg-rose-600/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Swords className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-white">1v1 Speed Matchmaker</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
              Our ELO-based matchmaking system pairs you with someone at your skill level. The first one to pass all test cases gets the victory!
            </p>
          </div>

          <div className="pt-8">
            {inQueue ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300 font-semibold text-sm">
                  <div className="w-4 h-4 border-2 border-slate-800 border-t-rose-500 rounded-full animate-spin" />
                  <span>Looking for an opponent... ({matchmakingTime}s)</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">Estimated wait: &lt; 10 seconds. Prepare your editor!</p>
              </div>
            ) : (
              <button
                onClick={startQueue}
                className="px-6 py-3.5 bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-xs font-bold text-white rounded-xl shadow-lg shadow-rose-950/20 hover:scale-[1.01] transition-all flex items-center gap-2 cursor-pointer"
              >
                Find 1v1 Battle Match
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Stats card (Right) */}
        <div className="glass border border-slate-900 rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Battle Record
            </h3>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between border-b border-slate-900 pb-2.5">
                <span className="text-slate-500">Battle Rating</span>
                <span className="text-white font-extrabold font-mono">1,200 ELO</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-2.5">
                <span className="text-slate-500">Matches Played</span>
                <span className="text-white font-extrabold font-mono">0</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-2.5">
                <span className="text-slate-500">Win Rate</span>
                <span className="text-slate-600 font-bold font-mono">-</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-3 flex items-center gap-2 mt-6">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
            <span className="text-[10px] text-slate-500 leading-normal font-medium text-left">
              Safe battles. Code runs in dedicated containers. No rating deductions on first match.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
