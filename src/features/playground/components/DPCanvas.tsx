"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DPCanvasProps {
  algoId: string;
  dpTable: number[][] | number[];
  highlights: {
    matrixCells?: { r: number; c: number; status: "active" | "check" | "found" | "inactive" }[];
  };
}

export default function DPCanvas({ algoId, dpTable, highlights }: DPCanvasProps) {
  if (!dpTable || !Array.isArray(dpTable)) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
        Loading DP Matrix...
      </div>
    );
  }
  const cells = highlights?.matrixCells ?? [];

  // Normalize dpTable to 2D array even if it's 1D
  const matrix: number[][] = Array.isArray(dpTable[0])
    ? (dpTable as number[][])
    : ([dpTable] as number[][]);

  const numRows = matrix.length;
  const numCols = matrix[0]?.length ?? 0;

  // Helpers to get cell styling
  const getCellStatus = (r: number, c: number) => {
    const matched = cells.find((cell) => cell.r === r && cell.c === c);
    return matched ? matched.status : "inactive";
  };

  return (
    <div className="w-full flex flex-col items-center py-4 min-h-[280px]">
      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-4">
        {algoId === "knapsack"
          ? "DP Matrix: dp[items][weight]"
          : algoId === "lcs"
          ? "DP Matrix: dp[S1_idx][S2_idx]"
          : "DP Memoization Array"}
      </div>

      <div className="w-full max-w-xl overflow-auto border border-slate-900 bg-slate-950/40 p-4 rounded-2xl flex justify-center items-center backdrop-blur-sm max-h-[250px]">
        {numCols > 0 ? (
          <div className="flex flex-col gap-1.5">
            {matrix.map((row, r) => (
              <div key={r} className="flex gap-1.5">
                {row.map((val, c) => {
                  const status = getCellStatus(r, c);

                  return (
                    <motion.div
                      key={c}
                      layout
                      className={cn(
                        "w-9 h-9 sm:w-11 sm:h-11 border text-[11px] sm:text-xs font-mono font-bold flex flex-col items-center justify-center rounded-lg transition-colors duration-250 glass relative",
                        status === "active"
                          ? "bg-violet-650/40 border-violet-500 text-violet-300 shadow-md shadow-violet-950/15"
                          : status === "check"
                          ? "bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-950/15"
                          : status === "found"
                          ? "bg-emerald-950/40 border-emerald-500 text-emerald-300"
                          : "bg-slate-900 border-slate-850 text-slate-400"
                      )}
                    >
                      {/* Cell coordinates */}
                      <span className="text-[7px] text-slate-600 absolute top-0.5 left-1">
                        {r},{c}
                      </span>
                      {/* Cell value */}
                      <span className="mt-1.5">{val === 99 ? "∞" : val}</span>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-xs text-slate-600 font-medium">Empty DP Table</div>
        )}
      </div>
    </div>
  );
}
