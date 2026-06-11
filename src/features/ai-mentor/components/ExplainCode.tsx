"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, HelpCircle, ChevronRight, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExplainCodeProps {
  code: string;
  language: string;
}

export function ExplainCode({ code, language }: ExplainCodeProps) {
  const [mode, setMode] = useState<"beginner" | "expert">("beginner");

  const beginnerExplanations = [
    "1. We start by creating an empty dictionary (hash map) called 'seen' to store numbers and their indices.",
    "2. We loop through each number in our array, keeping track of its index 'i'.",
    "3. For each number, we calculate its 'complement' (the difference between target and the current number).",
    "4. We check if this complement is already in our 'seen' dictionary. If it is, we've found our pair!",
    "5. If it is found, we return the index of the complement and our current index. We're done!",
    "6. If it's not found, we store the current number and its index in 'seen' so we can check it in future iterations.",
  ];

  const expertExplanations = [
    "1. Initialize a hash map to achieve O(1) average-time complexity lookup for complements.",
    "2. Perform a single-pass linear scan over the array to compute search values.",
    "3. Complement calculation: delta = target - current_value.",
    "4. Search the hash map for delta. If delta key matches, return tuple [seen[delta], current_index].",
    "5. Short-circuit on match to ensure optimal exit condition.",
    "6. Update hash map state with current value and index to resolve downstream pairs.",
  ];

  const activeExplanations = mode === "beginner" ? beginnerExplanations : expertExplanations;

  return (
    <div className="glass border border-slate-900 rounded-3xl p-6 text-left space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-violet-400" />
          <h3 className="font-bold text-white">Explain My Code</h3>
        </div>

        <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-900">
          {[
            { id: "beginner", label: "Beginner" },
            { id: "expert", label: "Developer" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id as "beginner" | "expert")}
              className={cn(
                "px-2.5 py-1 rounded-md text-[10px] font-bold transition-all",
                mode === tab.id
                  ? "bg-slate-800 text-white"
                  : "text-slate-500 hover:text-slate-350"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 font-sans text-xs">
        {activeExplanations.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-start gap-3 p-2.5 bg-slate-900/40 rounded-xl border border-slate-900"
          >
            <div className="w-5 h-5 rounded-md bg-slate-950 flex items-center justify-center font-bold text-slate-500 text-[10px] shrink-0">
              {idx + 1}
            </div>
            <p className="text-slate-300 leading-normal">{exp.substring(3)}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
export default ExplainCode;
