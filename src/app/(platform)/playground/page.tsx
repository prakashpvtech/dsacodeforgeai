"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Code2,
  ListOrdered,
  Search,
  Binary,
  Layers,
  Network,
  Share2,
  Workflow,
  MousePointer,
  HelpCircle,
  Database,
  Sliders,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

import { AlgorithmCategory, AlgorithmId } from "@/features/playground/types";
import { ALGORITHM_METADATA } from "@/features/playground/metadata";
import { generateHistory } from "@/features/playground/generators";

// Canvas Imports
import ArrayCanvas from "@/features/playground/components/ArrayCanvas";
import ListCanvas from "@/features/playground/components/ListCanvas";
import TreeCanvas from "@/features/playground/components/TreeCanvas";
import GraphCanvas from "@/features/playground/components/GraphCanvas";
import RecursionCanvas from "@/features/playground/components/RecursionCanvas";
import DPCanvas from "@/features/playground/components/DPCanvas";

export default function PlaygroundPage() {
  const [selectedCategory, setSelectedCategory] = useState<AlgorithmCategory>("sorting");
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmId>("bubble");

  // Input states
  const [inputVal, setInputVal] = useState("45, 12, 85, 32, 64, 23, 75, 50");
  const [targetVal, setTargetVal] = useState("32");

  // Playback control states
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(600); // ms per step

  // Step history
  const [history, setHistory] = useState<any[]>([]);

  // Categories definition
  const categories = [
    { id: "sorting", label: "Sorting", icon: ListOrdered },
    { id: "searching", label: "Searching", icon: Search },
    { id: "linkedlist", label: "Linked Lists", icon: Share2 },
    { id: "stacksqueues", label: "Stacks & Queues", icon: Layers },
    { id: "trees", label: "Trees", icon: Network },
    { id: "graphs", label: "Graphs", icon: Workflow },
    { id: "recursion", label: "Recursion", icon: RotateCcw },
    { id: "dp", label: "Dynamic Programming", icon: Database },
    { id: "twopointer", label: "Two Pointer", icon: MousePointer },
  ];

  // Get algorithms in selected category
  const algorithms = useMemo(() => {
    return Object.values(ALGORITHM_METADATA).filter(
      (algo) => algo.category === selectedCategory
    );
  }, [selectedCategory]);

  // Set default algorithm when category changes
  useEffect(() => {
    if (algorithms.length > 0) {
      setSelectedAlgo(algorithms[0].id);
      setDefaultInput(algorithms[0].id);
    }
  }, [selectedCategory, algorithms]);

  // Set default inputs per algorithm category
  const setDefaultInput = (algoId: AlgorithmId) => {
    setIsPlaying(false);
    setStep(0);
    const meta = ALGORITHM_METADATA[algoId];
    if (meta.category === "sorting" || meta.category === "searching" || meta.category === "twopointer") {
      setInputVal("45, 12, 85, 32, 64, 23, 75, 50");
      setTargetVal("32");
    } else if (meta.category === "linkedlist" || meta.category === "stacksqueues") {
      setInputVal("10, 20, 30, 40");
    } else if (meta.category === "recursion") {
      if (algoId === "factorial") setInputVal("5");
      else if (algoId === "fibonacci_rec") setInputVal("4");
      else if (algoId === "hanoi") setInputVal("3");
      else if (algoId === "nqueens") setInputVal("4");
    } else if (meta.category === "dp") {
      if (algoId === "fibonacci_dp") setInputVal("6");
      else setInputVal("5"); // Knapsack/CoinChange/LCS defaults
    }
  };

  // Generate visualization steps
  const triggerGenerate = () => {
    const steps = generateHistory(selectedAlgo, inputVal, targetVal);
    setHistory(steps);
    setStep(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    triggerGenerate();
  }, [selectedAlgo, inputVal, targetVal]);

  // Playback timer loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setTimeout(() => {
        if (step < history.length - 1) {
          setStep((prev) => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step, history, speed]);

  // Random input generator helper
  const handleRandomize = () => {
    setIsPlaying(false);
    const meta = ALGORITHM_METADATA[selectedAlgo];
    if (meta.category === "sorting" || meta.category === "searching" || meta.category === "twopointer") {
      const arr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 90) + 10);
      setInputVal(arr.join(", "));
      if (meta.category === "searching") {
        setTargetVal(String(arr[Math.floor(Math.random() * arr.length)]));
      }
    } else if (meta.category === "linkedlist" || meta.category === "stacksqueues") {
      const arr = Array.from({ length: 4 }, () => Math.floor(Math.random() * 80) + 10);
      setInputVal(arr.join(", "));
    } else if (meta.category === "recursion") {
      if (selectedAlgo === "hanoi") setInputVal("3");
      else if (selectedAlgo === "nqueens") setInputVal("4");
      else setInputVal(String(Math.floor(Math.random() * 3) + 3)); // 3 to 5
    } else if (meta.category === "dp") {
      setInputVal(String(Math.floor(Math.random() * 3) + 4)); // 4 to 6
    }
  };

  const stepForward = () => {
    if (step < history.length - 1) setStep((prev) => prev + 1);
  };

  const stepBackward = () => {
    if (step > 0) setStep((prev) => prev - 1);
  };

  const handleRestart = () => {
    setStep(0);
    setIsPlaying(false);
  };

  const metadata = ALGORITHM_METADATA[selectedAlgo] || {
    name: "Visualizer",
    description: "",
    complexity: { timeBest: "-", timeAvg: "-", timeWorst: "-", space: "-" },
    pseudocode: [],
  };

  const currentStep = history[step] || {
    data: null,
    highlights: {},
    line: 1,
    explanation: "Ready to simulate.",
  };

  // Select matching canvas based on category
  const renderCanvas = () => {
    // Prevent mismatched category rendering during state transition race conditions
    const currentAlgoMeta = ALGORITHM_METADATA[selectedAlgo];
    if (!currentAlgoMeta || currentAlgoMeta.category !== selectedCategory) {
      return (
        <div className="flex flex-col items-center justify-center text-slate-500 gap-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-500"></div>
          <p className="text-xs">Loading visualization...</p>
        </div>
      );
    }

    if (selectedCategory === "sorting" || selectedCategory === "searching" || selectedCategory === "twopointer") {
      const arr = Array.isArray(currentStep.data) ? currentStep.data : [];
      return (
        <ArrayCanvas
          array={arr}
          activeIndices={currentStep.highlights.indices ?? []}
          sortedIndices={currentStep.highlights.sorted ?? []}
          pointers={currentStep.highlights.pointers}
        />
      );
    }

    if (selectedCategory === "linkedlist" || selectedCategory === "stacksqueues") {
      const arr = Array.isArray(currentStep.data) ? currentStep.data : [];
      return (
        <ListCanvas
          list={arr}
          highlights={currentStep.highlights}
          algoId={selectedAlgo}
        />
      );
    }

    if (selectedCategory === "trees") {
      return (
        <TreeCanvas
          rootNode={currentStep.data}
          highlights={currentStep.highlights}
        />
      );
    }

    if (selectedCategory === "graphs") {
      return (
        <GraphCanvas
          graph={currentStep.data}
          highlights={currentStep.highlights}
        />
      );
    }

    if (selectedCategory === "recursion") {
      return (
        <RecursionCanvas
          algoId={selectedAlgo}
          data={currentStep.data}
          highlights={currentStep.highlights}
        />
      );
    }

    if (selectedCategory === "dp") {
      return (
        <DPCanvas
          algoId={selectedAlgo}
          dpTable={currentStep.data}
          highlights={currentStep.highlights}
        />
      );
    }

    return null;
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 overflow-hidden">
      {/* Category Left Sidebar */}
      <aside className="w-56 border-r border-slate-900 bg-slate-950 shrink-0 flex flex-col justify-between overflow-y-auto">
        <div className="p-3">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-3">
            Categories
          </div>
          <nav className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all",
                  selectedCategory === cat.id
                    ? "bg-violet-600/10 border-l-2 border-violet-500 text-white"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/40"
                )}
              >
                <cat.icon className="w-4 h-4 shrink-0" />
                <span>{cat.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main visual arena split */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top algorithm header / select */}
        <header className="border-b border-slate-900 p-4 bg-slate-950/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
          <div>
            <div className="flex items-center gap-2">
              <select
                value={selectedAlgo}
                onChange={(e) => {
                  setSelectedAlgo(e.target.value as any);
                  setDefaultInput(e.target.value as any);
                }}
                className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
              >
                {algorithms.map((algo) => (
                  <option key={algo.id} value={algo.id}>
                    {algo.name}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 max-w-xl">
              {metadata.description}
            </p>
          </div>

          {/* Complexity tags */}
          <div className="flex flex-wrap gap-2">
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-850 text-[10px]">
              <span className="text-slate-500 font-bold mr-1">Time Best:</span>
              <span className="text-emerald-400 font-mono font-bold">{metadata.complexity.timeBest}</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-850 text-[10px]">
              <span className="text-slate-500 font-bold mr-1">Time Avg:</span>
              <span className="text-amber-400 font-mono font-bold">{metadata.complexity.timeAvg}</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-850 text-[10px]">
              <span className="text-slate-500 font-bold mr-1">Time Worst:</span>
              <span className="text-rose-400 font-mono font-bold">{metadata.complexity.timeWorst}</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-850 text-[10px]">
              <span className="text-slate-500 font-bold mr-1">Space:</span>
              <span className="text-cyan-400 font-mono font-bold">{metadata.complexity.space}</span>
            </div>
          </div>
        </header>

        {/* Inner Canvas Workspace Split */}
        <div className="flex-grow flex overflow-hidden">
          {/* Canvas column (Left) */}
          <div className="flex-grow flex flex-col justify-between p-6 overflow-y-auto">
            {/* Visual simulation canvas */}
            <div className="flex-grow flex items-center justify-center min-h-[300px]">
              {renderCanvas()}
            </div>

            {/* Stepper Toolbar and custom input configs */}
            <div className="border-t border-slate-900 pt-4 flex flex-col gap-4 text-left">
              {/* Stepper control items */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={stepBackward}
                    disabled={isPlaying || step === 0}
                    className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-xl bg-violet-650 hover:bg-violet-600 border border-violet-500/20 flex items-center justify-center text-white transition-all shadow-md shadow-violet-500/10 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4.5 h-4.5 fill-white" /> : <Play className="w-4.5 h-4.5 fill-white pl-0.5" />}
                  </button>

                  <button
                    onClick={stepForward}
                    disabled={isPlaying || step >= history.length - 1}
                    className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleRestart}
                    className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Speed dropdown and steps stats */}
                <div className="flex items-center gap-4 text-[11px] text-slate-500 font-semibold">
                  <div className="flex items-center gap-2">
                    <span>Speed:</span>
                    <select
                      value={speed}
                      onChange={(e) => setSpeed(Number(e.target.value))}
                      className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 focus:outline-none"
                    >
                      <option value={1000}>Slow (1.0s)</option>
                      <option value={600}>Normal (0.6s)</option>
                      <option value={200}>Fast (0.2s)</option>
                    </select>
                  </div>
                  <span className="font-mono text-slate-400">
                    Step: {step} / {Math.max(0, history.length - 1)}
                  </span>
                </div>
              </div>

              {/* Data input panel */}
              <div className="flex flex-wrap items-center gap-3 bg-slate-950/80 border border-slate-900 p-3 rounded-2xl">
                <div className="flex items-center gap-2 flex-grow min-w-[200px]">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Input:</span>
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="e.g. 45, 12, 85, 32"
                    className="flex-grow bg-slate-900 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-slate-655 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  />
                </div>

                {selectedCategory === "searching" && (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Target:</span>
                    <input
                      type="number"
                      value={targetVal}
                      onChange={(e) => setTargetVal(e.target.value)}
                      className="w-16 bg-slate-900 border border-slate-850 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-violet-500 text-center"
                    />
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={triggerGenerate}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-bold text-white rounded-xl transition-all"
                  >
                    Apply Input
                  </button>
                  <button
                    onClick={handleRandomize}
                    className="px-3 py-1.5 bg-violet-600/10 hover:bg-violet-600/20 border border-violet-500/20 text-xs font-bold text-violet-400 rounded-xl transition-all"
                  >
                    Randomize
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Code panel & Insight detail column (Right) */}
          <aside className="w-80 border-l border-slate-900 p-6 flex flex-col justify-between overflow-y-auto shrink-0 bg-slate-950/40 text-left">
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Code2 className="w-4.5 h-4.5 text-violet-400" />
                Algorithm Walkthrough
              </h3>

              {/* Pseudo-code block */}
              <div className="bg-slate-950 rounded-xl border border-slate-900 p-3 font-mono text-[11px] text-slate-400 space-y-1 leading-relaxed">
                {metadata.pseudocode.map((line, idx) => {
                  const isActive = currentStep.line === idx + 1;
                  return (
                    <div
                      key={idx}
                      className={cn(
                        "py-0.5 px-2 rounded transition-all",
                        isActive
                          ? "bg-violet-950/60 border border-violet-850 text-violet-300 font-bold"
                          : "border-transparent"
                      )}
                    >
                      <pre className="whitespace-pre overflow-x-auto">{line}</pre>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explanation box */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 mt-6">
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="text-xs font-bold text-white">Visualizer Insight</span>
              </div>
              <p className="text-[11px] text-slate-550 leading-relaxed">
                {currentStep.explanation}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
