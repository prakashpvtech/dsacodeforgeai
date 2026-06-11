"use client";

import { motion } from "framer-motion";
import {
  Play,
  FileText,
  Database,
  Settings,
  Activity,
  Users,
  BrainCircuit,
  TrendingUp,
} from "lucide-react";
import { useAdminStore } from "@/features/admin/store/admin-store";
import { cn } from "@/lib/utils";

export default function AdminDashboardOverview() {
  const { problems } = useAdminStore();
  
  const easyCount = problems.filter(p => p.difficulty === 'Easy').length;
  const medCount = problems.filter(p => p.difficulty === 'Medium').length;
  const hardCount = problems.filter(p => p.difficulty === 'Hard').length;
  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Platform Overview</h1>
        <p className="text-sm text-slate-400">
          High-level metrics and system status for the CodeForge AI platform.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Compilers", value: "4 Nodes", sub: "100% VM Health", color: "text-emerald-400", icon: Play },
          { label: "Total Code Submissions", value: "48,912", sub: "+1,290 today", color: "text-violet-400", icon: FileText },
          { label: "Total DB Problems", value: `${problems.length}`, sub: `${easyCount} Easy / ${medCount} Med / ${hardCount} Hard`, color: "text-cyan-400", icon: Database },
          { label: "AI Mentor Latency", value: "248ms", sub: "GPT-4o API Status: Green", color: "text-amber-400", icon: Settings },
          { label: "Registered Users", value: "12,450", sub: "+342 this week", color: "text-indigo-400", icon: Users },
          { label: "AI Tokens Used", value: "4.2M", sub: "$42.00 cost today", color: "text-rose-400", icon: BrainCircuit },
          { label: "Active Roadmaps", value: "8,920", sub: "Arrays is most popular", color: "text-pink-400", icon: TrendingUp },
          { label: "System Uptime", value: "99.99%", sub: "No incidents reported", color: "text-emerald-500", icon: Activity },
        ].map((stat, i) => (
          <div key={i} className="glass border border-slate-900 rounded-2xl p-5 text-left transition-all hover:bg-slate-900/40">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{stat.label}</span>
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-slate-950 border border-slate-800", stat.color)}>
                <stat.icon className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-white mb-1 tracking-tight">{stat.value}</h3>
            <p className="text-[11px] font-medium text-slate-500">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts / Activity layout placeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass border border-slate-900 rounded-2xl p-6 h-80 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-cyan-500/5 pointer-events-none" />
          <div className="text-center z-10">
            <Activity className="w-8 h-8 text-slate-700 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-400">Daily Active Users & Submissions Graph</p>
            <p className="text-xs text-slate-600 mt-1">Recharts Implementation Pending</p>
          </div>
        </div>
        
        <div className="glass border border-slate-900 rounded-2xl p-6 h-80 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 pointer-events-none" />
          <div className="text-center z-10">
            <Database className="w-8 h-8 text-slate-700 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-400">Most Popular Topics</p>
            <p className="text-xs text-slate-600 mt-1">Pie Chart Implementation Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
}
