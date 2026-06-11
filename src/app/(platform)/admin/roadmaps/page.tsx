"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Route, Plus, GitMerge, Layers, Clock, ArrowRight, MoreHorizontal, MoveRight } from 'lucide-react';

const mockRoadmaps = [
  { id: 1, title: "Frontend Mastery 2024", nodes: 42, estimatedTime: "12 weeks", status: "Active", color: "from-blue-500 to-cyan-400" },
  { id: 2, title: "System Design Essentials", nodes: 28, estimatedTime: "8 weeks", status: "Draft", color: "from-purple-500 to-pink-500" },
  { id: 3, title: "Data Structures Crash Course", nodes: 15, estimatedTime: "4 weeks", status: "Active", color: "from-emerald-500 to-teal-400" },
];

export default function RoadmapsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-8 font-sans flex flex-col">
      <div className="max-w-[1600px] w-full mx-auto space-y-8 flex-1 flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Route className="w-8 h-8 text-blue-500" />
              Roadmap Builder
            </h1>
            <p className="text-zinc-400 mt-1">Design and orchestrate learning paths for your users.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
          >
            <Plus className="w-5 h-5" />
            Create Roadmap
          </motion.button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 flex-1">
          
          {/* Left Panel - Roadmaps List */}
          <div className="xl:col-span-3 space-y-4">
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-4 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4 px-2">Your Roadmaps</h2>
              <div className="space-y-3">
                {mockRoadmaps.map((roadmap) => (
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    key={roadmap.id}
                    className="group relative bg-zinc-950 border border-zinc-800 p-4 rounded-lg cursor-pointer hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-zinc-100 group-hover:text-blue-400 transition-colors">{roadmap.title}</h3>
                      <button className="text-zinc-500 hover:text-zinc-300">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-zinc-500 mt-3">
                      <span className="flex items-center gap-1.5">
                        <GitMerge className="w-3.5 h-3.5" /> {roadmap.nodes} Nodes
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> {roadmap.estimatedTime}
                      </span>
                    </div>
                    <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-lg bg-gradient-to-b ${roadmap.color} opacity-70`} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Visual Builder Placeholder */}
          <div className="xl:col-span-9 bg-zinc-950 border border-zinc-800 rounded-2xl relative overflow-hidden flex flex-col shadow-inner bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:20px_20px]">
            {/* Toolbar */}
            <div className="absolute top-4 left-4 right-4 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-3 rounded-xl flex items-center justify-between z-10 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="px-3 py-1 bg-zinc-800 rounded-md text-sm font-medium text-zinc-200">
                  Editing: Frontend Mastery 2024
                </div>
                <div className="h-4 w-px bg-zinc-700" />
                <button className="text-zinc-400 hover:text-zinc-200 flex items-center gap-2 text-sm font-medium transition-colors">
                  <Layers className="w-4 h-4" /> Add Node
                </button>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors">Discard</button>
                <button className="px-4 py-1.5 text-sm font-medium text-zinc-900 bg-white hover:bg-zinc-200 rounded-md transition-colors shadow-sm">
                  Save Changes
                </button>
              </div>
            </div>

            {/* Canvas Area (Visual Placeholder) */}
            <div className="flex-1 relative flex items-center justify-center p-20">
              
              {/* Mock Flow Nodes */}
              <div className="relative flex flex-col items-center gap-16 w-full max-w-2xl mt-12">
                
                {/* Node 1 */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-zinc-900 border border-blue-500/30 rounded-xl p-5 w-64 shadow-2xl shadow-blue-900/20 relative z-10"
                >
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg">1</div>
                  <h4 className="font-semibold text-zinc-100 mb-1">HTML & CSS Basics</h4>
                  <p className="text-xs text-zinc-400">Semantic tags, Flexbox, Grid</p>
                  <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between items-center text-xs">
                    <span className="text-blue-400 bg-blue-400/10 px-2 py-1 rounded">5 Problems</span>
                    <span className="text-zinc-500">2 Weeks</span>
                  </div>
                </motion.div>

                {/* Connection Line */}
                <div className="absolute top-24 bottom-32 w-0.5 bg-gradient-to-b from-blue-500/50 to-purple-500/50 left-1/2 -translate-x-1/2 z-0">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-2 text-zinc-600">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>

                {/* Node 2 */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="bg-zinc-900 border border-purple-500/30 rounded-xl p-5 w-64 shadow-2xl shadow-purple-900/20 relative z-10 ml-48"
                >
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg">2</div>
                  <h4 className="font-semibold text-zinc-100 mb-1">JavaScript Essentials</h4>
                  <p className="text-xs text-zinc-400">ES6+, DOM Manipulation, APIs</p>
                  <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between items-center text-xs">
                    <span className="text-purple-400 bg-purple-400/10 px-2 py-1 rounded">12 Problems</span>
                    <span className="text-zinc-500">3 Weeks</span>
                  </div>
                </motion.div>

                {/* Node 3 */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="bg-zinc-900 border border-zinc-700 border-dashed rounded-xl p-5 w-64 flex flex-col items-center justify-center gap-3 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer relative z-10 bg-zinc-950/50"
                >
                  <Plus className="w-8 h-8" />
                  <span className="text-sm font-medium">Add Next Milestone</span>
                </motion.div>
                
              </div>
            </div>

            {/* Bottom Panel */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 pointer-events-none">
              <div className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-lg px-4 py-2 text-xs text-zinc-400 font-mono pointer-events-auto shadow-lg">
                Zoom: 100% | Pos: x:0 y:0
              </div>
              <div className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg px-4 py-2 text-sm font-medium pointer-events-auto backdrop-blur-sm">
                Visual Builder Mode Active
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
