"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Calendar, Users, Settings, Plus, Search, 
  Award, Clock, PlayCircle, BarChart3, ChevronRight 
} from 'lucide-react';

const mockContests = [
  { id: 1, title: "Weekly Challenge 105", date: "Oct 24, 2024", duration: "1.5 hours", participants: 1240, status: "Upcoming" },
  { id: 2, title: "Algorithm Master 2024", date: "Nov 01, 2024", duration: "3 hours", participants: 500, status: "Registration" },
  { id: 3, title: "Weekly Challenge 104", date: "Oct 17, 2024", duration: "1.5 hours", participants: 3102, status: "Completed" },
];

export default function ContestsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              Contest Management
            </h1>
            <p className="text-zinc-400 mt-1">Schedule and configure competitive programming events.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-yellow-600/20"
          >
            <Plus className="w-5 h-5" />
            Schedule Contest
          </motion.button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Active Contests", value: "2", icon: PlayCircle, color: "text-emerald-400" },
            { label: "Upcoming", value: "5", icon: Calendar, color: "text-blue-400" },
            { label: "Total Participants", value: "45.2k", icon: Users, color: "text-purple-400" },
            { label: "Avg. Completion", value: "24%", icon: BarChart3, color: "text-amber-400" },
          ].map((stat, i) => (
            <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-zinc-400">{stat.label}</span>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-zinc-100">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* List of Contests */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-zinc-100">All Contests</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Search contests..." 
                  className="bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-1.5 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                />
              </div>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden backdrop-blur-sm">
              <div className="divide-y divide-zinc-800/50">
                {mockContests.map((contest) => (
                  <div key={contest.id} className="p-5 hover:bg-zinc-800/30 transition-colors flex items-center justify-between group cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center text-yellow-500 shrink-0">
                        <Trophy className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-zinc-100 group-hover:text-yellow-400 transition-colors">{contest.title}</h3>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            contest.status === 'Upcoming' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                            contest.status === 'Registration' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            'bg-zinc-800 text-zinc-400 border border-zinc-700'
                          }`}>
                            {contest.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-zinc-500">
                          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {contest.date}</span>
                          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {contest.duration}</span>
                          <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {contest.participants} enrolled</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Config / Sidebar */}
          <div className="space-y-6">
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Settings className="w-24 h-24" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-100 mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-zinc-400" />
                Global Settings
              </h3>
              
              <div className="space-y-5 relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-zinc-200">Auto-Rating Updates</div>
                    <div className="text-xs text-zinc-500">Update user Elo after completion</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-yellow-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-zinc-200">Plagiarism Checker</div>
                    <div className="text-xs text-zinc-500">Run code similarity analysis</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-yellow-500"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-yellow-500 mb-2 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Reward Templates
              </h3>
              <p className="text-sm text-zinc-400 mb-4">Manage standard badge and coin payouts for contest ranks.</p>
              <button className="w-full py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors">
                Configure Rewards
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
