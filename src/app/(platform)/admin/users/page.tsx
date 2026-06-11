"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  MoreVertical,
  Shield,
  ShieldAlert,
  ArrowUpCircle,
  Zap,
  UserX,
  UserCheck,
  Award,
  ChevronDown,
} from "lucide-react";

// Mock Data
const MOCK_USERS = [
  { id: "1", name: "Alex Rivera", email: "alex@example.com", xp: 12450, rank: "Diamond", status: "Active", role: "User" },
  { id: "2", name: "Sam Chen", email: "sam@example.com", xp: 8200, rank: "Platinum", status: "Suspended", role: "User" },
  { id: "3", name: "Jordan Lee", email: "jordan@example.com", xp: 15600, rank: "Master", status: "Active", role: "Moderator" },
  { id: "4", name: "Casey Smith", email: "casey@example.com", xp: 4100, rank: "Gold", status: "Active", role: "User" },
  { id: "5", name: "Taylor Swift", email: "taylor@example.com", xp: 21000, rank: "Grandmaster", status: "Banned", role: "User" },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const toggleMenu = (id: string) => {
    setActiveMenu(activeMenu === id ? null : id);
  };

  return (
    <div className="min-h-screen p-8 bg-zinc-950 text-zinc-100 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              User Management
            </h1>
            <p className="text-zinc-400 mt-1">Manage platform users, roles, and progression.</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-zinc-600"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors text-sm font-medium">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/80 text-zinc-400 border-b border-zinc-800/50">
                <tr>
                  <th className="px-6 py-4 font-medium">User</th>
                  <th className="px-6 py-4 font-medium">Experience (XP)</th>
                  <th className="px-6 py-4 font-medium">Rank</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {MOCK_USERS.map((user, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={user.id} 
                    className="hover:bg-zinc-800/20 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-semibold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-zinc-200">{user.name}</div>
                          <div className="text-zinc-500 text-xs">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-emerald-400" />
                        <span className="font-mono text-zinc-300">{user.xp.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-purple-400" />
                        <span className="text-zinc-300">{user.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        user.status === 'Suspended' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        onClick={() => toggleMenu(user.id)}
                        className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-zinc-200"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {activeMenu === user.id && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                            className="absolute right-12 top-0 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden"
                          >
                            <div className="py-1">
                              <button className="w-full px-4 py-2 text-left text-sm text-emerald-400 hover:bg-zinc-800 flex items-center gap-2 transition-colors">
                                <ArrowUpCircle className="w-4 h-4" /> Grant XP
                              </button>
                              <button className="w-full px-4 py-2 text-left text-sm text-blue-400 hover:bg-zinc-800 flex items-center gap-2 transition-colors">
                                <Shield className="w-4 h-4" /> Promote Role
                              </button>
                              <div className="h-px bg-zinc-800 my-1"></div>
                              <button className="w-full px-4 py-2 text-left text-sm text-amber-400 hover:bg-zinc-800 flex items-center gap-2 transition-colors">
                                <ShieldAlert className="w-4 h-4" /> Suspend
                              </button>
                              <button className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-zinc-800 flex items-center gap-2 transition-colors">
                                <UserX className="w-4 h-4" /> Ban User
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="p-4 border-t border-zinc-800/50 flex items-center justify-between text-sm text-zinc-500 bg-zinc-900/30">
            <div>Showing 1 to 5 of 124 users</div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors disabled:opacity-50">Previous</button>
              <button className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors bg-zinc-800 text-zinc-200">1</button>
              <button className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors">2</button>
              <button className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors">3</button>
              <button className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors">Next</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
