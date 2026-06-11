"use client";

import React, { useState } from 'react';
import { BarChart3, TrendingUp, AlertTriangle, Lightbulb, Users, ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  // Mock data for heatmaps/charts
  const topTopics = [
    { name: 'Arrays & Hashing', solved: 1450, growth: 12, max: 2000 },
    { name: 'Two Pointers', solved: 1120, growth: 8, max: 2000 },
    { name: 'Sliding Window', solved: 850, growth: 15, max: 2000 },
    { name: 'Stack', solved: 640, growth: -2, max: 2000 },
    { name: 'Binary Search', solved: 590, growth: 5, max: 2000 },
  ];

  const failedTopics = [
    { name: 'Dynamic Programming', failed: 890, rate: '45%' },
    { name: 'Graphs', failed: 720, rate: '38%' },
    { name: 'Trees', failed: 540, rate: '28%' },
    { name: 'Backtracking', failed: 480, rate: '31%' },
    { name: 'Linked List', failed: 210, rate: '12%' },
  ];

  const hintUsage = [
    { name: 'Two Sum', hints: 3400, avg: 2.1 },
    { name: 'LRU Cache', hints: 2800, avg: 3.4 },
    { name: 'Merge K Sorted Lists', hints: 2100, avg: 2.8 },
    { name: 'Trapping Rain Water', hints: 1950, avg: 3.1 },
    { name: 'Valid Sudoku', hints: 1200, avg: 1.5 },
  ];

  const activityData = Array.from({ length: 24 }).map((_, i) => Math.floor(Math.random() * 100) + 20);
  const maxActivity = Math.max(...activityData);

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-slate-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-emerald-500" />
              Learning Analytics
            </h1>
            <p className="text-slate-400 mt-1">Platform-wide student performance and engagement metrics.</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/50 p-1 rounded-lg border border-slate-800/60 backdrop-blur-sm">
            {['24h', '7d', '30d', 'All'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                  timeRange === range 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Solved', value: '14,290', icon: TrendingUp, color: 'text-emerald-500', trend: '+14%', up: true },
            { label: 'Avg Success Rate', value: '62.4%', icon: BarChart3, color: 'text-blue-500', trend: '+2.1%', up: true },
            { label: 'Active Learners', value: '3,842', icon: Users, color: 'text-purple-500', trend: '+8%', up: true },
            { label: 'Hint Usage / Prob', value: '1.8', icon: Lightbulb, color: 'text-amber-500', trend: '-0.2', up: false },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-2xl backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon className={`w-16 h-16 ${stat.color}`} />
              </div>
              <p className="text-slate-400 font-medium text-sm flex items-center gap-2">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                {stat.label}
              </p>
              <h3 className="text-3xl font-bold text-white mt-2">{stat.value}</h3>
              <div className={`mt-2 flex items-center text-xs font-medium ${stat.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {stat.trend} from last period
              </div>
            </div>
          ))}
        </div>

        {/* Main Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Most Solved Topics (Bar Chart Mock) */}
          <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              Most Solved Topics
            </h2>
            <div className="space-y-5">
              {topTopics.map((topic, i) => (
                <div key={i} className="relative">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-200 font-medium">{topic.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">{topic.solved.toLocaleString()} solves</span>
                      <span className={`flex items-center text-xs ${topic.growth > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {topic.growth > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(topic.growth)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-slate-800/50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-400 rounded-full relative"
                      style={{ width: `${(topic.solved / topic.max) * 100}%` }}
                    >
                      <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/20"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Heatmap Mock */}
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl flex flex-col">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-purple-400" />
              Submission Activity (24h)
            </h2>
            <div className="flex-1 flex items-end gap-1 h-48 mt-auto">
              {activityData.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end group relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none text-white whitespace-nowrap border border-slate-700">
                    {val} submissions
                  </div>
                  <div 
                    className="w-full bg-purple-500/20 hover:bg-purple-500/50 rounded-t-sm transition-colors border-t border-purple-500/30"
                    style={{ height: `${(val / maxActivity) * 100}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>00:00</span>
              <span>12:00</span>
              <span>23:59</span>
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Failed Topics */}
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              Highest Failure Rates
            </h2>
            <div className="space-y-4">
              {failedTopics.map((topic, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400 font-bold text-sm">
                      #{i + 1}
                    </div>
                    <span className="text-slate-200 font-medium">{topic.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm text-white font-medium">{topic.rate}</div>
                      <div className="text-xs text-slate-500">Fail rate</div>
                    </div>
                    <div className="text-right w-16">
                      <div className="text-sm text-rose-400 font-medium">{topic.failed}</div>
                      <div className="text-xs text-slate-500">Fails</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hint Usage */}
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              Highest Hint Usage
            </h2>
            <div className="space-y-4">
              {hintUsage.map((prob, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold text-sm">
                      #{i + 1}
                    </div>
                    <span className="text-slate-200 font-medium">{prob.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm text-white font-medium">{prob.avg}</div>
                      <div className="text-xs text-slate-500">Avg hints</div>
                    </div>
                    <div className="text-right w-16">
                      <div className="text-sm text-amber-400 font-medium">{prob.hints.toLocaleString()}</div>
                      <div className="text-xs text-slate-500">Total hints</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
