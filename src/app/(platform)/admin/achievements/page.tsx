"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Edit2, Check, X, Shield, Star, Zap, Code, Terminal, Target } from "lucide-react";

const INITIAL_ACHIEVEMENTS = [
  { id: 1, title: "First Blood", description: "Complete your first task", xp: 100, icon: Target, color: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400/30" },
  { id: 2, title: "Code Ninja", description: "Write 10,000 lines of code", xp: 500, icon: Code, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/30" },
  { id: 3, title: "Bug Squasher", description: "Resolve 50 issues", xp: 300, icon: Terminal, color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/30" },
  { id: 4, title: "Speed Demon", description: "Solve a ticket in under 1hr", xp: 250, icon: Zap, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/30" },
  { id: 5, title: "Guardian", description: "Moderate 100 posts", xp: 1000, icon: Shield, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/30" },
  { id: 6, title: "Superstar", description: "Receive 50 upvotes", xp: 750, icon: Star, color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/30" },
];

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState(INITIAL_ACHIEVEMENTS);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: "", description: "", xp: 0 });

  const handleEdit = (ach: typeof INITIAL_ACHIEVEMENTS[0]) => {
    setEditingId(ach.id);
    setEditForm({ title: ach.title, description: ach.description, xp: ach.xp });
  };

  const handleSave = () => {
    setAchievements(prev => prev.map(a => a.id === editingId ? { ...a, ...editForm } : a));
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="min-h-screen p-8 bg-zinc-950 text-zinc-100 font-sans relative overflow-hidden">
      {/* Decorative gradient background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              Achievement Configuration
            </h1>
            <p className="text-zinc-400 mt-1">Design badges, define requirements, and balance XP rewards.</p>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg hover:bg-purple-500/20 transition-colors text-sm font-medium text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <Award className="w-4 h-4" />
            Create New Badge
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => {
            const isEditing = editingId === ach.id;

            return (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                key={ach.id} 
                className={`bg-zinc-900/60 backdrop-blur-xl border rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ${isEditing ? 'border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.1)] ring-1 ring-purple-500/50' : 'border-zinc-800/50 hover:border-zinc-700'}`}
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-lg ${ach.bg} ${ach.color} ${ach.border}`}>
                      <ach.icon className="w-7 h-7" />
                    </div>
                    {!isEditing && (
                      <button 
                        onClick={() => handleEdit(ach)}
                        className="p-2 bg-zinc-800/50 hover:bg-zinc-700/50 text-zinc-400 hover:text-zinc-200 rounded-lg transition-colors border border-zinc-700/50"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-4 flex-1">
                      <div>
                        <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1 block">Title</label>
                        <input 
                          type="text" 
                          value={editForm.title}
                          onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1 block">Description</label>
                        <textarea 
                          value={editForm.description}
                          onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none h-20"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1 block">XP Reward</label>
                        <input 
                          type="number" 
                          value={editForm.xp}
                          onChange={(e) => setEditForm({...editForm, xp: parseInt(e.target.value) || 0})}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 font-mono"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-zinc-100 mb-2">{ach.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed mb-4">{ach.description}</p>
                      
                      <div className="mt-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 rounded-lg border border-zinc-800">
                        <Zap className="w-4 h-4 text-emerald-400" />
                        <span className="font-mono font-medium text-emerald-400">+{ach.xp} XP</span>
                      </div>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {isEditing && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-zinc-800/50 bg-zinc-950/50 p-4 flex justify-end gap-2"
                    >
                      <button 
                        onClick={handleCancel}
                        className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSave}
                        className="px-4 py-2 text-sm bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center gap-2 font-medium"
                      >
                        <Check className="w-4 h-4" /> Save
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
