"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArrayCanvasProps {
  array: number[];
  activeIndices: number[];
  sortedIndices: number[];
  pointers?: { name: string; index: number; color?: string }[];
}

export default function ArrayCanvas({
  array,
  activeIndices,
  sortedIndices,
  pointers = [],
}: ArrayCanvasProps) {
  if (!Array.isArray(array) || array.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
        Loading Array Elements...
      </div>
    );
  }

  // Find max value in array to scale heights
  const maxVal = Math.max(...array, 1);

  return (
    <div className="w-full flex flex-col justify-between items-center py-6 min-h-[280px]">
      <div className="w-full flex items-end justify-center gap-2.5 sm:gap-4 h-52 relative px-2">
        {array.map((value, idx) => {
          const isActive = activeIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);

          // Find if there are pointers on this index
          const activePointers = pointers.filter((p) => p.index === idx);

          // Calculate height percentage
          const heightPct = Math.max(10, Math.min(100, (value / maxVal) * 100));

          return (
            <motion.div
              key={idx}
              layout
              className="flex flex-col items-center justify-end h-full relative"
              style={{ width: `${Math.max(6, 90 / array.length)}%` }}
            >
              {/* Pointer indicators */}
              {activePointers.length > 0 && (
                <div className="absolute top-[-36px] flex flex-col items-center gap-0.5 z-20">
                  <div className="flex gap-1">
                    {activePointers.map((p, pIdx) => (
                      <span
                        key={pIdx}
                        className={cn(
                          "text-[9px] font-extrabold px-1 py-0.5 rounded bg-slate-900 border border-slate-800",
                          p.color || "text-violet-400"
                        )}
                      >
                        {p.name}
                      </span>
                    ))}
                  </div>
                  <div className="w-1.5 h-1.5 rotate-45 bg-slate-800 border-r border-b border-slate-700 mt-[-2px]" />
                </div>
              )}

              {/* Bar Value representation */}
              <span className="text-[10px] font-mono font-bold text-slate-500 mb-1">
                {value}
              </span>

              {/* Bar graphical item */}
              <motion.div
                layout
                className={cn(
                  "w-full rounded-t-lg transition-all duration-300",
                  isActive
                    ? "bg-gradient-to-t from-violet-600 to-violet-400 shadow-md shadow-violet-500/30 border border-violet-450"
                    : isSorted
                    ? "bg-gradient-to-t from-emerald-600 to-emerald-450 border border-emerald-500"
                    : "bg-gradient-to-t from-slate-800 to-slate-700 border border-slate-700"
                )}
                style={{ height: `${heightPct}%` }}
              />

              {/* Index representation */}
              <span className="text-[9px] font-mono font-bold text-slate-600 mt-1.5">
                [{idx}]
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
