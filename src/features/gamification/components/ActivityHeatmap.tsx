"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ActivityHeatmapProps {
  data?: { date: string; count: number }[];
  className?: string;
}

export function ActivityHeatmap({ data, className }: ActivityHeatmapProps) {
  // Generate mock heatmap squares if not provided
  // Representing 53 weeks * 7 days = 371 squares
  const [hoveredDay, setHoveredDay] = useState<{ date: string; count: number } | null>(null);

  const getHeatmapColor = (count: number) => {
    if (count === 0) return "bg-slate-900 border-slate-950";
    if (count <= 2) return "bg-emerald-950/60 border-slate-950 text-emerald-400";
    if (count <= 4) return "bg-emerald-800/80 border-slate-950 text-emerald-300";
    if (count <= 7) return "bg-emerald-600 border-slate-950 text-white";
    return "bg-emerald-400 border-slate-950 text-white shadow-sm shadow-emerald-500/20";
  };

  const getDaysArray = () => {
    const today = new Date();
    const arr = [];
    for (let i = 364; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateString = d.toISOString().split("T")[0];
      
      // Look up count or mock it
      let count = 0;
      if (data) {
        const item = data.find((x) => x.date === dateString);
        if (item) count = item.count;
      } else {
        // Generate pseudo-random counts to make it look realistic
        const hash = Math.sin(i) * 10000;
        const rand = hash - Math.floor(hash);
        if (rand > 0.85) count = Math.floor(rand * 8) + 1;
        else if (rand > 0.6) count = Math.floor(rand * 3) + 1;
      }

      arr.push({
        date: dateString,
        count,
        dayOfWeek: d.getDay(),
      });
    }
    return arr;
  };

  const days = getDaysArray();

  return (
    <div className={cn("glass border border-slate-800 rounded-2xl p-6 relative overflow-hidden", className)}>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-sm font-bold text-white leading-none mb-1">Activity Heatmap</h3>
          <p className="text-xs text-slate-500 font-medium">Problems solved over the past year</p>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded bg-slate-900" />
          <div className="w-2.5 h-2.5 rounded bg-emerald-950" />
          <div className="w-2.5 h-2.5 rounded bg-emerald-800" />
          <div className="w-2.5 h-2.5 rounded bg-emerald-600" />
          <div className="w-2.5 h-2.5 rounded bg-emerald-400" />
          <span>More</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="relative pt-2">
        {/* We arrange by column (53 columns) */}
        <div className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto select-none pb-2 scrollbar-none">
          {days.map((day, idx) => (
            <div
              key={idx}
              className={cn(
                "w-[10px] h-[10px] rounded-[2px] transition-all hover:scale-125 cursor-pointer",
                getHeatmapColor(day.count)
              )}
              onMouseEnter={() => setHoveredDay(day)}
              onMouseLeave={() => setHoveredDay(null)}
            />
          ))}
        </div>

        {/* Hover Tooltip */}
        {hoveredDay && (
          <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 px-3 py-1 bg-slate-900 border border-slate-750 rounded-lg text-[10px] font-bold text-white shadow-xl z-20 pointer-events-none">
            {hoveredDay.count} problems solved on {new Date(hoveredDay.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
          </div>
        )}
      </div>

      <div className="flex gap-8 text-[11px] text-slate-500 font-medium border-t border-slate-900 mt-4 pt-3">
        <div>
          <span className="text-slate-400 font-semibold">
            {days.filter((d) => d.count > 0).length}
          </span>{" "}
          active days
        </div>
        <div>
          <span className="text-slate-400 font-semibold">
            {days.reduce((acc, d) => acc + d.count, 0)}
          </span>{" "}
          submissions accepted
        </div>
      </div>
    </div>
  );
}
export default ActivityHeatmap;
