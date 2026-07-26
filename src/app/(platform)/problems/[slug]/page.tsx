"use client";

import { useState, useEffect, useRef, use } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Sparkles,
  Play,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  ArrowLeft,
  Clock,
  MessageSquare,
  BookOpen,
  Code2,
} from "lucide-react";
import { useProblem } from "@/features/problems/hooks/useProblem";
import {
  IS_HOSTED_JUDGE,
  JUDGE_LANGUAGES,
  JudgeLanguage,
  isLanguageRunnable,
} from "@/lib/judge/languages";
import MentorChat from "@/features/ai-mentor/components/MentorChat";
import CodeReview from "@/features/ai-mentor/components/CodeReview";

// Dynamically import Monaco Editor to bypass SSR issues
const CodeEditor = dynamic(
  () => import("@/features/problems/components/CodeEditor"),
  { ssr: false }
);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProblemArenaPage({ params }: PageProps) {
  const { slug } = use(params);
  const {
    problem,
    code,
    setCode,
    language,
    handleLanguageChange,
    isRunning,
    isSubmitting,
    runResults,
    runCode,
    submitCode,
    currentSubmission,
    hintsUsed,
    setHintsUsed,
  } = useProblem(slug);

  const [activeTab, setActiveTab] = useState<"description" | "hints" | "editorial">("description");
  const [consoleTab, setConsoleTab] = useState<"testcase" | "result" | "debug">("testcase");
  const [isMentorOpen, setIsMentorOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [secondsSpent, setSecondsSpent] = useState(0);

  // Split panes sizes
  const [leftWidth, setLeftWidth] = useState(45); // in percentage
  const [topHeight, setTopHeight] = useState(65); // in percentage

  // Resizing hooks
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // Timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsSpent((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);



  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleLeftResize = (e: MouseEvent) => {
    if (!containerRef.current) return;
    const containerWidth = containerRef.current.clientWidth;
    const newWidth = (e.clientX / containerWidth) * 100;
    if (newWidth > 20 && newWidth < 80) {
      setLeftWidth(newWidth);
    }
  };

  const handleTopResize = (e: MouseEvent) => {
    if (!rightPaneRef.current) return;
    const rightHeight = rightPaneRef.current.clientHeight;
    const rect = rightPaneRef.current.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const newHeight = (relativeY / rightHeight) * 100;
    if (newHeight > 25 && newHeight < 85) {
      setTopHeight(newHeight);
    }
  };

  const startResizeLeft = () => {
    document.addEventListener("mousemove", handleLeftResize);
    document.addEventListener("mouseup", () => {
      document.removeEventListener("mousemove", handleLeftResize);
    });
  };

  const startResizeTop = () => {
    document.addEventListener("mousemove", handleTopResize);
    document.addEventListener("mouseup", () => {
      document.removeEventListener("mousemove", handleTopResize);
    });
  };

  if (!problem) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-4rem)] bg-slate-950 text-white">
        <AlertTriangle className="w-12 h-12 text-rose-500 mb-4" />
        <h2 className="text-xl font-bold mb-2">Problem Not Found</h2>
        <Link href="/problems" className="text-violet-400 hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Problem Arena
        </Link>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col bg-slate-950 select-none" ref={containerRef}>
      {/* Top Action Header Bar */}
      <div className="h-12 border-b border-slate-900 px-4 flex items-center justify-between shrink-0 bg-slate-950">
        <div className="flex items-center gap-3">
          <Link
            href="/problems"
            className="p-1.5 rounded-lg hover:bg-slate-900 border border-slate-900 hover:border-slate-850 text-slate-400 hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-sm text-slate-100">{problem.title}</h1>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-500 font-bold uppercase">
              {problem.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Socratic Mentor Toggle */}
          <button
            onClick={() => setIsMentorOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-650 hover:bg-violet-600 border border-violet-500/20 text-xs font-bold text-white shadow-md shadow-violet-500/10 hover:shadow-violet-500/20 transition-all cursor-pointer animate-pulse-glow"
          >
            <Sparkles className="w-3.5 h-3.5 fill-white/20" />
            AI Mentor
          </button>
        </div>
      </div>

      {/* Main Workspace split panel */}
      <div className="flex-grow flex min-h-0 relative">
        {/* Left Information Pane */}
        <div className="flex flex-col min-w-0" style={{ width: `${leftWidth}%` }}>
          {/* Pane tabs header */}
          <div className="h-10 bg-slate-900/60 border-b border-slate-900 flex items-center px-4 justify-between shrink-0">
            <div className="flex gap-2">
              {[
                { id: "description", label: "Description", icon: Code2 },
                { id: "hints", label: "Hints", icon: Lightbulb },
                { id: "editorial", label: "Editorial", icon: BookOpen },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "description" | "hints" | "editorial")}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === tab.id
                      ? "text-white bg-slate-800"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pane Scrollable Content */}
          <div className="flex-grow overflow-y-auto p-6 text-left text-slate-300 space-y-6 bg-slate-900/10 select-text">
            {activeTab === "description" && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-white">{problem.title}</h2>
                    <span className="text-[10px] px-2 py-0.5 rounded font-extrabold uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
                      {problem.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
                    <span>Time Limit: {problem.timeLimitMs}ms</span>
                    <span>Memory Limit: {problem.memoryLimitKb / 1020}MB</span>
                  </div>
                </div>

                {/* Problem details text */}
                <div className="prose prose-invert text-sm leading-relaxed whitespace-pre-line">
                  {problem.description}
                </div>

                {/* Examples */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white">Examples</h3>
                  {problem.testCases.map((tc, index) => {
                    if (!tc.isSample) return null;
                    return (
                      <div key={tc.id} className="bg-slate-900/60 border border-slate-900 rounded-xl p-4 space-y-2 font-mono text-xs">
                        <p className="text-slate-400 font-bold uppercase tracking-wider">Example {index + 1}</p>
                        <div className="pl-2 border-l border-violet-500/30 space-y-1">
                          <p><span className="text-slate-500">Input:</span> {tc.input}</p>
                          <p><span className="text-slate-500">Output:</span> {tc.expectedOutput}</p>
                          {tc.explanation && (
                            <p className="text-slate-500 text-[11px] font-sans mt-2"><span className="font-semibold text-slate-400">Explanation:</span> {tc.explanation}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Constraints */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-white">Constraints</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1 font-mono">
                    {problem.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "hints" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white mb-2">Progressive AI Hints</h3>
                <p className="text-xs text-slate-400 mb-4 leading-normal">
                  Try finding the solution level-by-level. Using higher levels reduces XP gains.
                </p>
                <div className="space-y-3">
                  {problem.hints.map((hint, index) => {
                    const isRevealed = hintsUsed > index;
                    return (
                      <div
                        key={index}
                        className={`border rounded-xl p-4 transition-all ${
                          isRevealed
                            ? "bg-slate-900/40 border-slate-800"
                            : "bg-slate-950/40 border-slate-900"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-400">
                            Hint Level {index + 1}: {index === 0 ? "Conceptual" : index === 4 ? "Full Solution" : "Approach"}
                          </span>
                          {!isRevealed && (
                            <button
                              onClick={() => setHintsUsed(index + 1)}
                              className="text-[10px] font-extrabold text-violet-400 hover:text-violet-300 border border-violet-800/40 hover:border-violet-500/40 px-2 py-0.5 rounded bg-violet-950/20 cursor-pointer transition-colors"
                            >
                              Unlock Hint
                            </button>
                          )}
                        </div>
                        {isRevealed ? (
                          <p className="text-xs text-slate-300 leading-relaxed font-sans">{hint}</p>
                        ) : (
                          <div className="h-6 flex items-center justify-start gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-800 animate-pulse" />
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-800 animate-pulse delay-75" />
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-800 animate-pulse delay-150" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "editorial" && (
              <div className="prose prose-invert text-xs space-y-4">
                <div className="whitespace-pre-line leading-relaxed select-text">
                  {problem.editorial ?? "Editorial is not available for this problem yet. Try unlocking hints or asking the Socratic AI mentor for guidance."}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Drag handle splitter vertical */}
        <div
          className="w-1 hover:w-1.5 bg-slate-900 hover:bg-violet-600/40 cursor-col-resize transition-all shrink-0 z-10"
          onMouseDown={startResizeLeft}
        />

        {/* Right workspace wrapper */}
        <div
          className="flex-grow flex flex-col min-w-0"
          style={{ width: `${100 - leftWidth}%` }}
          ref={rightPaneRef}
        >
          {/* Top part: Code Editor */}
          <div className="relative flex-grow flex flex-col min-h-0" style={{ height: `${topHeight}%` }}>
            {/* Editor toolbar */}
            <div className="h-10 bg-slate-900/60 border-b border-slate-900 px-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-semibold">Language:</span>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value as JudgeLanguage)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-violet-500/50"
                >
                  {JUDGE_LANGUAGES.map(({ id, label }) => (
                    <option key={id} value={id} disabled={!isLanguageRunnable(id)}>
                      {label}{isLanguageRunnable(id) ? "" : " — local only"}
                    </option>
                  ))}
                </select>
                {IS_HOSTED_JUDGE && (
                  <span className="text-xs text-slate-500">
                    This demo runs JavaScript; the other runtimes need a local checkout.
                  </span>
                )}
              </div>

              {/* Reset layout or settings could go here */}
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-mono">{formatTime(secondsSpent)}</span>
              </div>
            </div>

            {/* Actual Code editor */}
            <div className="flex-grow min-h-0 p-2">
              <CodeEditor
                value={code}
                onChange={(val) => setCode(val ?? "")}
                language={language}
              />
            </div>
          </div>

          {/* Drag handle splitter horizontal */}
          <div
            className="h-1 hover:h-1.5 bg-slate-900 hover:bg-violet-600/40 cursor-row-resize transition-all shrink-0 z-10"
            onMouseDown={startResizeTop}
          />

          {/* Bottom part: Console / Test results */}
          <div className="min-h-0 flex flex-col" style={{ height: `${100 - topHeight}%` }}>
            {/* Console headers tabs */}
            <div className="h-10 bg-slate-900/60 border-b border-slate-900 px-4 flex items-center justify-between shrink-0">
              <div className="flex gap-2">
                {[
                  { id: "testcase", label: "Test Cases" },
                  { id: "result", label: "Results" },
                  { id: "debug", label: "Diagnostic Debug" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setConsoleTab(tab.id as "testcase" | "result")}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      consoleTab === tab.id
                        ? "text-white bg-slate-800"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Console display area */}
            <div className="flex-grow overflow-y-auto p-4 bg-slate-950 font-mono text-xs text-slate-300 text-left">
              {consoleTab === "testcase" && (
                <div className="space-y-4">
                  {problem.testCases.map((tc, index) => {
                    if (!tc.isSample) return null;
                    return (
                      <div key={tc.id} className="space-y-1.5 border-b border-slate-900 pb-3 last:border-0 last:pb-0">
                        <p className="text-slate-500 font-bold uppercase text-[10px]">Test Case #{index + 1}</p>
                        <div className="space-y-1">
                          <p><span className="text-slate-600">Input:</span> {tc.input}</p>
                          <p><span className="text-slate-600">Expected:</span> {tc.expectedOutput}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {consoleTab === "result" && (
                <div>
                  {isRunning && (
                    <div className="flex items-center gap-2 text-slate-500 py-4 justify-center">
                      <div className="w-4 h-4 border-2 border-slate-800 border-t-violet-400 rounded-full animate-spin" />
                      <span>Compiling and running sample test cases...</span>
                    </div>
                  )}

                  {!isRunning && !runResults && !currentSubmission && (
                    <p className="text-slate-600 text-center py-6">Run code to see compile and execution results.</p>
                  )}

                  {!isRunning && runResults && (
                    <div className="space-y-4">
                      {runResults.compileError ? (
                        <div className="bg-rose-950/20 border border-rose-900/40 rounded-xl p-4 text-left font-mono">
                          <div className="flex items-center gap-2 text-rose-400 font-bold text-xs mb-2 pb-1.5 border-b border-rose-900/20">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>COMPILATION ERROR</span>
                          </div>
                          <pre className="text-rose-300 text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed">
                            {runResults.compileError}
                          </pre>
                        </div>
                      ) : runResults.runtimeError ? (
                        <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-4 text-left font-mono">
                          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs mb-2 pb-1.5 border-b border-amber-900/20">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>RUNTIME EXCEPTION</span>
                          </div>
                          <pre className="text-amber-300 text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed">
                            {runResults.runtimeError}
                          </pre>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 pb-2 border-b border-slate-900">
                            {runResults.passed ? (
                              <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm">
                                <CheckCircle className="w-4.5 h-4.5" />
                                <span>Accepted (All sample test cases passed!)</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5 text-rose-400 font-bold text-sm">
                                <AlertTriangle className="w-4.5 h-4.5" />
                                <span>Wrong Answer (Check inputs and logic)</span>
                              </div>
                            )}
                          </div>

                          {runResults.results.map((res, index) => (
                            <div key={index} className="space-y-1 border-b border-slate-900 pb-3 last:border-0 last:pb-0">
                              <div className="flex justify-between">
                                <span className="text-[10px] text-slate-500 font-bold">SAMPLE CASE #{index + 1}</span>
                                <span className={res.passed ? "text-emerald-400 font-bold text-[10px]" : "text-rose-400 font-bold text-[10px]"}>
                                  {res.passed ? "Passed" : "Failed"}
                                </span>
                              </div>
                              <p><span className="text-slate-600">Input:</span> {res.input}</p>
                              <p><span className="text-slate-600">Expected:</span> {res.expected}</p>
                              <p><span className={res.passed ? "text-slate-300" : "text-rose-400"}>
                                <span className="text-slate-600">Output:</span> {res.actual}
                              </span></p>
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  )}

                  {!isRunning && currentSubmission && !runResults && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-slate-900">
                        {currentSubmission.status === "Accepted" ? (
                          <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm">
                            <CheckCircle className="w-4.5 h-4.5" />
                            <span>Accepted ({currentSubmission.testCasesPassed} / {currentSubmission.totalTestCases} passed)</span>
                          </div>
                        ) : currentSubmission.status === "Compilation Error" ? (
                          <div className="flex items-center gap-1.5 text-rose-400 font-bold text-sm">
                            <AlertTriangle className="w-4.5 h-4.5" />
                            <span>Compilation Error</span>
                          </div>
                        ) : currentSubmission.status === "Runtime Error" ? (
                          <div className="flex items-center gap-1.5 text-amber-400 font-bold text-sm">
                            <AlertTriangle className="w-4.5 h-4.5" />
                            <span>Runtime Error</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-rose-400 font-bold text-sm">
                            <AlertTriangle className="w-4.5 h-4.5" />
                            <span>Wrong Answer ({currentSubmission.testCasesPassed} / {currentSubmission.totalTestCases} passed)</span>
                          </div>
                        )}
                      </div>

                      {currentSubmission.status === "Compilation Error" && currentSubmission.compileError && (
                        <div className="bg-rose-950/20 border border-rose-900/40 rounded-xl p-3 text-left font-mono">
                          <pre className="text-rose-300 text-[11px] overflow-x-auto whitespace-pre-wrap">
                            {currentSubmission.compileError}
                          </pre>
                        </div>
                      )}

                      {currentSubmission.status === "Runtime Error" && currentSubmission.runtimeError && (
                        <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-3 text-left font-mono">
                          <pre className="text-amber-300 text-[11px] overflow-x-auto whitespace-pre-wrap">
                            {currentSubmission.runtimeError}
                          </pre>
                        </div>
                      )}

                      <div className="text-xs space-y-1.5 text-slate-400">
                        {currentSubmission.runtimeMs && <p>Runtime: <span className="text-slate-200 font-bold">{currentSubmission.runtimeMs}ms</span></p>}
                        {currentSubmission.memoryKb && <p>Memory: <span className="text-slate-200 font-bold">{Math.round(currentSubmission.memoryKb / 1024)}MB</span></p>}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Execute Buttons Bar */}
            <div className="h-14 border-t border-slate-900 px-6 flex items-center justify-between shrink-0 bg-slate-950">
              <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 font-semibold transition-colors">
                <MessageSquare className="w-4 h-4" />
                Console Panel
              </button>

              <div className="flex items-center gap-3">
                <button
                  disabled={isRunning || isSubmitting}
                  onClick={() => {
                    setConsoleTab("result");
                    runCode();
                  }}
                  className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900 hover:bg-slate-850 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-slate-300 hover:fill-white" />
                  Run Code
                </button>

                <button
                  disabled={isRunning || isSubmitting}
                  onClick={async () => {
                    setConsoleTab("result");
                    const passed = await submitCode();
                    if (passed) {
                      setIsReviewOpen(true);
                    }
                  }}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white rounded-xl shadow-md shadow-emerald-950/20 transition-all disabled:opacity-40 cursor-pointer"
                >
                  {isSubmitting ? "Judging..." : "Submit Solution"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Socratic Mentor Chat Pane Slider */}
      <MentorChat
        isOpen={isMentorOpen}
        onClose={() => setIsMentorOpen(false)}
        problemTitle={problem.title}
      />

      {/* Code Review Modal */}
      <CodeReview
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
      />
    </div>
  );
}
