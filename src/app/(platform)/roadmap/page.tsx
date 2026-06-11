"use client";

import { motion } from "framer-motion";
import { Lock, CheckCircle, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLearningMemory } from "@/features/memory/LearningMemoryProvider";
import { TopicCategory } from "@/features/memory/types";
import Link from "next/link";

interface SkillNode {
  id: TopicCategory;
  title: string;
  level: number;
  dependencies: TopicCategory[];
  x: number;
  y: number;
}

const SKILL_NODES: SkillNode[] = [
  { id: "Arrays", title: "Arrays & Strings", level: 1, dependencies: [], x: 50, y: 10 },
  { id: "Two Pointers", title: "Two Pointers", level: 2, dependencies: ["Arrays"], x: 25, y: 30 },
  { id: "Strings", title: "String Manipulation", level: 2, dependencies: ["Arrays"], x: 75, y: 30 },
  { id: "Linked Lists", title: "Linked Lists", level: 3, dependencies: ["Two Pointers"], x: 25, y: 55 },
  { id: "Stacks", title: "Stacks & Queues", level: 3, dependencies: ["Strings"], x: 75, y: 55 },
  { id: "Trees", title: "Trees & BST", level: 4, dependencies: ["Linked Lists", "Stacks"], x: 50, y: 75 },
  { id: "Graphs", title: "Graph Algorithms", level: 5, dependencies: ["Trees"], x: 25, y: 95 },
  { id: "Dynamic Programming", title: "Dynamic Prog.", level: 5, dependencies: ["Trees"], x: 75, y: 95 },
];

export default function RoadmapPage() {
  const { state } = useLearningMemory();

  // Draw lines connecting dependencies
  const renderConnections = () => {
    return SKILL_NODES.map((node) => {
      return node.dependencies.map((depId) => {
        const depNode = SKILL_NODES.find((n) => n.id === depId);
        if (!depNode) return null;

        // Calculate line coordinates
        const isUnlocked = state.topicMastery[depId]?.masteryPercentage >= 50;

        return (
          <svg key={`${depId}-${node.id}`} className="absolute top-0 left-0 w-full h-[800px] pointer-events-none z-0">
            <line
              x1={`${depNode.x}%`}
              y1={`${depNode.y + 3}%`}
              x2={`${node.x}%`}
              y2={`${node.y - 3}%`}
              stroke={isUnlocked ? "#8b5cf6" : "#1e293b"} // violet-500 or slate-800
              strokeWidth="3"
              strokeDasharray={isUnlocked ? "0" : "5,5"}
              className="transition-colors duration-1000"
            />
          </svg>
        );
      });
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8 min-h-[900px] relative">
      <div className="text-center mb-12 relative z-10">
        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 mb-2">
          Mastery Skill Tree
        </h1>
        <p className="text-sm text-slate-400 font-medium max-w-lg mx-auto">
          Unlock nodes by solving problems. Achieve 50% mastery in parent topics to unlock advanced concepts.
        </p>
      </div>

      <div className="relative w-full h-[800px]">
        {renderConnections()}

        {SKILL_NODES.map((node) => {
          const mastery = state.topicMastery[node.id]?.masteryPercentage || 0;
          const isCompleted = mastery >= 100;
          
          // Check if unlocked (all dependencies must have >= 50% mastery)
          const isUnlocked = node.dependencies.length === 0 || node.dependencies.every(
            (dep) => (state.topicMastery[dep]?.masteryPercentage || 0) >= 50
          );

          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={isUnlocked ? { scale: 1.05 } : {}}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className={cn(
                "w-48 p-4 rounded-2xl border-2 backdrop-blur-md shadow-xl flex flex-col items-center text-center transition-all cursor-pointer group",
                isCompleted ? "bg-emerald-950/80 border-emerald-500 shadow-emerald-500/20" :
                isUnlocked ? "bg-slate-900/90 border-violet-500 shadow-violet-500/20" :
                "bg-slate-950/80 border-slate-800 shadow-none opacity-60 grayscale"
              )}>
                <div className="mb-2">
                  {isCompleted ? (
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                  ) : isUnlocked ? (
                    <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                      <Star className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">
                      <Lock className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <h3 className="font-bold text-white text-sm whitespace-nowrap">{node.title}</h3>
                
                {isUnlocked ? (
                  <div className="w-full mt-3">
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-bold">
                      <span>MASTERY</span>
                      <span className={mastery >= 100 ? "text-emerald-400" : "text-violet-400"}>
                        {mastery}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${mastery}%` }}
                        className={cn("h-full rounded-full", isCompleted ? "bg-emerald-500" : "bg-violet-500")}
                      />
                    </div>
                    <Link href={`/problems?category=${node.id}`} className="mt-3 block w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-bold tracking-widest uppercase transition-colors">
                      PRACTICE
                    </Link>
                  </div>
                ) : (
                  <div className="mt-3 text-[10px] text-slate-500 font-medium">
                    Locked. Master parent nodes.
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
