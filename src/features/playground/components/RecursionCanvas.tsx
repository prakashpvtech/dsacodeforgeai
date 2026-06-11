"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RecursionCanvasProps {
  algoId: string;
  data: any; // E.g. value or number
  highlights: {
    recursionStack?: { label: string; depth: number }[];
    hanoiState?: { pegs: number[][] };
    nqueensBoard?: number[];
  };
}

export default function RecursionCanvas({ algoId, data, highlights }: RecursionCanvasProps) {
  // If highlights is undefined or null
  if (!highlights) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
        Loading Recursion State...
      </div>
    );
  }

  // --- 1. TOWER OF HANOI RENDER ---
  if (algoId === "hanoi") {
    const pegs = highlights.hanoiState?.pegs;
    if (!Array.isArray(pegs) || pegs.some(p => !Array.isArray(p))) {
      return (
        <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
          Initializing Tower of Hanoi pegs...
        </div>
      );
    }

    return (
      <div className="w-full flex flex-col items-center py-6 min-h-[280px]">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-8">
          Tower of Hanoi Pegs
        </div>

        <div className="w-full max-w-md flex justify-around items-end h-40 bg-slate-950/40 border border-slate-900 rounded-2xl relative p-4">
          {pegs.map((peg, pegIdx) => (
            <div key={pegIdx} className="w-24 flex flex-col items-center relative h-full justify-end">
              {/* Vertical peg post */}
              <div className="w-2 h-32 bg-slate-700 rounded-t-full absolute bottom-0 z-0" />

              {/* Stacked Disks */}
              <div className="w-full flex flex-col-reverse items-center gap-1 z-10">
                {peg.map((disk, diskIdx) => {
                  const widthPct = 25 + disk * 20; // Scale disk width
                  const colors = ["bg-rose-500", "bg-amber-500", "bg-cyan-500", "bg-violet-500", "bg-emerald-500"];
                  const color = colors[disk % colors.length];

                  return (
                    <motion.div
                      key={diskIdx}
                      layout
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className={cn("h-4 rounded-full text-[9px] font-bold text-slate-950 flex items-center justify-center shadow-md", color)}
                      style={{ width: `${widthPct}%` }}
                    >
                      {disk}
                    </motion.div>
                  );
                })}
              </div>

              {/* Peg Label */}
              <span className="text-[10px] font-mono font-bold text-slate-500 absolute bottom-[-24px]">
                Peg {String.fromCharCode(65 + pegIdx)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- 2. N-QUEENS CHESSBOARD RENDER ---
  if (algoId === "nqueens") {
    const board = highlights.nqueensBoard;
    if (!Array.isArray(board)) {
      return (
        <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
          Initializing N-Queens board...
        </div>
      );
    }
    const N = board.length;

    return (
      <div className="w-full flex flex-col items-center py-4 min-h-[280px]">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-4">
          N-Queens Board (N = {N})
        </div>

        {N > 0 ? (
          <div
            className="grid border-2 border-slate-800 rounded-xl overflow-hidden bg-slate-950 shadow-lg"
            style={{
              gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))`,
              width: `${Math.min(240, N * 50)}px`,
              height: `${Math.min(240, N * 50)}px`,
            }}
          >
            {Array.from({ length: N }).map((_, r) =>
              Array.from({ length: N }).map((_, c) => {
                const isDark = (r + c) % 2 === 1;
                const hasQueen = board[r] === c;

                return (
                  <div
                    key={`${r}-${c}`}
                    className={cn(
                      "flex items-center justify-center text-lg select-none relative transition-colors duration-250",
                      isDark ? "bg-slate-900" : "bg-slate-800",
                      hasQueen && "bg-violet-950/40 border border-violet-500/50"
                    )}
                  >
                    {hasQueen && (
                      <motion.span
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="text-xl drop-shadow-md text-amber-400"
                      >
                        👑
                      </motion.span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="text-xs text-slate-655 font-medium">Empty Board</div>
        )}
      </div>
    );
  }

  // --- 3. FACTORIAL & FIBONACCI STACK RENDER ---
  const stack = highlights.recursionStack;
  if (!Array.isArray(stack)) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
        Loading stack trace...
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center py-6 min-h-[280px]">
      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-4">
        Recursion Call Stack
      </div>

      <div className="w-full max-w-xs border border-slate-900 bg-slate-950/40 p-3 rounded-2xl flex flex-col-reverse gap-2 h-48 justify-start overflow-y-auto">
        {stack.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-655 font-medium">
            Empty Stack Frame
          </div>
        ) : (
          stack.map((frame, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "w-full py-1.5 px-3 rounded-xl text-left text-xs font-mono font-bold border flex justify-between items-center glass",
                idx === stack.length - 1
                  ? "bg-violet-950/40 border-violet-500 text-violet-300 shadow-md shadow-violet-950/15"
                  : "bg-slate-900 border-slate-850 text-slate-500"
              )}
            >
              <span>{frame.label}</span>
              <span className="text-[9px] text-slate-600 font-bold">Depth {frame.depth}</span>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
