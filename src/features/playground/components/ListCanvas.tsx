"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowLeftRight, RotateCw, CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface ListCanvasProps {
  list: number[];
  highlights: {
    indices?: number[];
  };
  algoId: string;
}

export default function ListCanvas({ list, highlights, algoId }: ListCanvasProps) {
  if (!Array.isArray(list)) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
        Loading list items...
      </div>
    );
  }
  const activeIdx = highlights?.indices?.[0] ?? -1;

  // --- STACK RENDER ---
  if (algoId === "stack") {
    return (
      <div className="w-full flex flex-col items-center py-6 min-h-[280px]">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-3">
          Stack (LIFO Tower)
        </div>
        <div className="w-48 border-x-2 border-b-2 border-slate-700 bg-slate-950/40 rounded-b-2xl p-3 flex flex-col-reverse gap-2 h-56 justify-start overflow-y-auto">
          {list.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-slate-600 font-medium">
              Empty Stack
            </div>
          ) : (
            list.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "w-full py-2 rounded-xl text-center text-xs font-mono font-bold border glass",
                  idx === list.length - 1
                    ? "bg-violet-950/40 border-violet-500 text-violet-300 shadow-md shadow-violet-950/20"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                )}
              >
                {value} {idx === list.length - 1 && <span className="text-[9px] text-violet-400 font-extrabold ml-1">(Top)</span>}
              </motion.div>
            ))
          )}
        </div>
      </div>
    );
  }

  // --- QUEUE RENDER ---
  if (algoId === "queue") {
    return (
      <div className="w-full flex flex-col items-center py-6 min-h-[280px]">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-6">
          Queue (FIFO Channel)
        </div>
        <div className="w-full max-w-lg border-y-2 border-slate-700 bg-slate-950/40 p-4 flex gap-3 items-center h-28 justify-start overflow-x-auto relative rounded-lg">
          <div className="absolute left-2 top-[-20px] text-[9px] text-cyan-400 font-extrabold flex items-center gap-1">
            <CornerDownLeft className="w-3 h-3" /> Dequeue (Front/Head)
          </div>
          <div className="absolute right-2 top-[-20px] text-[9px] text-violet-400 font-extrabold flex items-center gap-1">
            Enqueue (Back/Tail) <ArrowRight className="w-3 h-3" />
          </div>

          {list.length === 0 ? (
            <div className="w-full text-center text-xs text-slate-600 font-medium">
              Empty Queue
            </div>
          ) : (
            list.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-center text-xs font-mono font-bold border shrink-0 glass",
                  idx === 0
                    ? "bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-950/20"
                    : idx === list.length - 1
                    ? "bg-violet-950/40 border-violet-500 text-violet-300 shadow-md shadow-violet-950/20"
                    : "bg-slate-900 border-slate-850 text-slate-400"
                )}
              >
                {value}
                <div className="text-[8px] font-bold text-slate-500 mt-0.5">
                  {idx === 0 ? "Head" : idx === list.length - 1 ? "Tail" : `[${idx}]`}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    );
  }

  // --- LINKED LISTS RENDER ---
  return (
    <div className="w-full flex flex-col items-center py-6 min-h-[280px]">
      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-6">
        {algoId === "singly" ? "Singly Linked List" : algoId === "doubly" ? "Doubly Linked List" : "Circular Linked List"}
      </div>

      <div className="w-full flex flex-wrap items-center justify-center gap-x-2 gap-y-6 px-4 py-2 overflow-x-auto">
        {list.length === 0 ? (
          <div className="text-xs text-slate-600 font-medium">List Empty</div>
        ) : (
          list.map((value, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div key={idx} className="flex items-center gap-2">
                <motion.div
                  layout
                  className={cn(
                    "flex flex-col border rounded-xl overflow-hidden glass transition-all min-w-[70px]",
                    isActive
                      ? "border-violet-500 bg-violet-950/40 shadow-lg shadow-violet-550/15"
                      : "border-slate-800 bg-slate-900"
                  )}
                >
                  {/* Node Header */}
                  <div className="bg-slate-950/80 px-2 py-0.5 text-[8px] font-bold text-slate-500 border-b border-slate-850">
                    Node [{idx}]
                  </div>
                  {/* Node Value */}
                  <div className="p-3 text-center text-xs font-mono font-bold text-white">
                    {value}
                  </div>
                </motion.div>

                {/* Connectors */}
                {idx < list.length - 1 ? (
                  <div className="flex items-center text-slate-600">
                    {algoId === "doubly" ? (
                      <ArrowLeftRight className="w-4 h-4 text-violet-400" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                ) : (
                  // Last node connector
                  <div className="flex items-center gap-1.5 text-slate-600 pl-1">
                    {algoId === "circular" ? (
                      <div className="flex items-center gap-1 text-emerald-400 font-bold text-[9px]">
                        <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
                        <span>Loop to Head</span>
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-655 font-bold uppercase">null</span>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
