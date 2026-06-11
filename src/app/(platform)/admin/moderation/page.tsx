"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, MessageSquare, Bot, Activity, CheckCircle, XCircle, Clock } from "lucide-react";

const STATS = [
  { label: "Pending Reports", value: "24", icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-400/10" },
  { label: "Flagged AI", value: "12", icon: Bot, color: "text-rose-400", bg: "bg-rose-400/10" },
  { label: "Resolved Today", value: "156", icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-400/10" },
];

const DISCUSSIONS = [
  { id: 1, user: "Alex Rivera", reason: "Hate Speech", time: "10 mins ago", status: "Pending" },
  { id: 2, user: "Sam Chen", reason: "Spam", time: "1 hour ago", status: "Under Review" },
];

const AI_LOGS = [
  { id: 1, prompt: "Write a script to...", flag: "Malicious Intent", confidence: "98%", time: "5 mins ago" },
  { id: 2, prompt: "Generate inappropriate...", flag: "Content Policy", confidence: "85%", time: "22 mins ago" },
];

export default function ModerationPage() {
  return (
    <div className="min-h-screen p-8 bg-zinc-950 text-zinc-100 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-orange-400">
              Content Moderation Center
            </h1>
            <p className="text-zinc-400 mt-1">Monitor, review, and action flagged content across the platform.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((stat, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={stat.label} 
              className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 p-6 rounded-2xl flex items-center gap-4"
            >
              <div className={`p-4 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <div className="text-3xl font-bold text-zinc-100">{stat.value}</div>
                <div className="text-sm text-zinc-400 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Reported Discussions */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl flex flex-col"
          >
            <div className="p-6 border-b border-zinc-800/50 flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-400" />
                Reported Discussions
              </h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View All</button>
            </div>
            <div className="p-4 flex-1 space-y-4">
              {DISCUSSIONS.map(item => (
                <div key={item.id} className="p-4 rounded-xl bg-zinc-800/30 border border-zinc-700/30 hover:bg-zinc-800/50 transition-colors flex justify-between items-center">
                  <div>
                    <div className="font-medium text-zinc-200">{item.user}</div>
                    <div className="text-sm text-rose-400 mt-1 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> {item.reason}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-zinc-500 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" /> {item.time}
                    </div>
                    <div className="mt-2 text-xs px-2 py-1 bg-zinc-700/50 rounded-lg inline-block text-zinc-300">
                      {item.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Flagged AI Requests */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl flex flex-col"
          >
            <div className="p-6 border-b border-zinc-800/50 flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-400" />
                Flagged AI Requests
              </h2>
              <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors">View All</button>
            </div>
            <div className="p-4 flex-1 space-y-4">
              {AI_LOGS.map(item => (
                <div key={item.id} className="p-4 rounded-xl bg-zinc-800/30 border border-zinc-700/30 hover:bg-zinc-800/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-sm font-mono text-zinc-400 bg-zinc-950 p-2 rounded border border-zinc-800 w-full line-clamp-1 mr-4">
                      {item.prompt}
                    </div>
                    <div className="text-xs text-zinc-500 flex items-center gap-1 whitespace-nowrap">
                      <Clock className="w-3 h-3" /> {item.time}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xs px-2 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-md">
                      {item.flag}
                    </span>
                    <span className="text-xs text-zinc-500">
                      Confidence: <span className="text-amber-400 font-medium">{item.confidence}</span>
                    </span>
                    <div className="ml-auto flex gap-2">
                      <button className="p-1.5 hover:bg-emerald-500/20 text-emerald-400 rounded transition-colors">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-rose-500/20 text-rose-400 rounded transition-colors">
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
