"use client";

import { useState } from "react";
import { Trophy, Calendar, Clock, Star, Award, ChevronRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContestItem {
  id: string;
  title: string;
  status: "active" | "upcoming" | "past";
  startTime: string;
  durationMinutes: number;
  participantsCount: number;
  bannerGradient: string;
}

export default function ContestsPage() {
  const contests: ContestItem[] = [
    {
      id: "c1",
      title: "Weekly CodeForge Battle #12",
      status: "upcoming",
      startTime: "June 13, 2026 at 7:00 PM IST",
      durationMinutes: 90,
      participantsCount: 3420,
      bannerGradient: "from-violet-650 to-indigo-700",
    },
    {
      id: "c2",
      title: "Algorithms Cup (June Special)",
      status: "upcoming",
      startTime: "June 20, 2026 at 6:00 PM IST",
      durationMinutes: 120,
      participantsCount: 1420,
      bannerGradient: "from-cyan-600 to-blue-700",
    },
    {
      id: "c3",
      title: "Weekly CodeForge Battle #11",
      status: "past",
      startTime: "June 6, 2026",
      durationMinutes: 90,
      participantsCount: 5412,
      bannerGradient: "from-slate-800 to-slate-900",
    },
    {
      id: "c4",
      title: "Weekly CodeForge Battle #10",
      status: "past",
      startTime: "May 30, 2026",
      durationMinutes: 90,
      participantsCount: 4890,
      bannerGradient: "from-slate-800 to-slate-900",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      {/* Title */}
      <div className="text-left">
        <h1 className="text-2xl font-bold text-white mb-1">Contest Arena</h1>
        <p className="text-xs text-slate-500 font-medium">
          Participate in our regular programming challenges. Solve problem sets in fixed windows to boost your global rank.
        </p>
      </div>

      {/* Main upcoming grid */}
      <div className="space-y-4 text-left">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Calendar className="w-5 h-5 text-violet-400" />
          Scheduled Competitions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contests
            .filter((c) => c.status === "upcoming")
            .map((c) => (
              <div
                key={c.id}
                className="glass border border-slate-900 rounded-3xl p-6 flex flex-col justify-between min-h-[180px] relative overflow-hidden"
              >
                {/* Background overlay */}
                <div className={cn("absolute right-[-40px] top-[-40px] w-32 h-32 rounded-full blur-2xl bg-gradient-to-br opacity-10", c.bannerGradient)} />
                
                <div className="space-y-2">
                  <span className="text-[9px] px-2 py-0.5 rounded font-extrabold uppercase bg-violet-950/40 text-violet-400 border border-violet-850">
                    REGISTRATION OPEN
                  </span>
                  <h4 className="font-bold text-white text-base mt-2">{c.title}</h4>
                  <div className="space-y-1 text-slate-500 text-xs font-semibold">
                    <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {c.startTime}</p>
                    <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Duration: {c.durationMinutes} minutes</p>
                  </div>
                </div>

                <div className="border-t border-slate-900 mt-6 pt-4 flex justify-between items-center">
                  <span className="text-[10px] text-slate-500 font-medium">{c.participantsCount.toLocaleString()} registered</span>
                  <button className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1 cursor-pointer">
                    Register Now <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Past contests list */}
      <div className="space-y-4 text-left">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Trophy className="w-5 h-5 text-slate-400" />
          Past Competitions
        </h3>
        
        <div className="glass border border-slate-900 rounded-2xl overflow-hidden divide-y divide-slate-900/60">
          {contests
            .filter((c) => c.status === "past")
            .map((c) => (
              <div
                key={c.id}
                className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-slate-900/20 transition-colors"
              >
                <div className="text-left space-y-1">
                  <h4 className="font-bold text-sm text-slate-200">{c.title}</h4>
                  <p className="text-[10px] text-slate-500 font-medium">
                    Held: {c.startTime} &bull; {c.participantsCount.toLocaleString()} participants
                  </p>
                </div>

                <button className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer border border-slate-800 hover:border-slate-700 bg-slate-950 px-3 py-1.5 rounded-lg transition-colors">
                  <Lock className="w-3.5 h-3.5 mr-0.5 text-slate-500" />
                  Virtual Participate
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
