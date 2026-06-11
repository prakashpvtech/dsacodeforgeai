"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, CheckCircle2, Circle, AlertCircle, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { PROBLEMS } from "@/lib/problems-data";
import { cn } from "@/lib/utils";

export default function ProblemsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 12;

  // Reset to page 1 on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedDifficulty, selectedCategory, selectedStatus]);

  const categories = useMemo(() => {
    const list = new Set(PROBLEMS.map((p) => p.category));
    return ["All", ...Array.from(list)];
  }, []);

  const getDifficultyColor = (diff: "Easy" | "Medium" | "Hard") => {
    switch (diff) {
      case "Easy":
        return "bg-emerald-950/40 text-emerald-400 border-emerald-800/60";
      case "Medium":
        return "bg-amber-950/40 text-amber-400 border-amber-800/60";
      default:
        return "bg-rose-950/40 text-rose-400 border-rose-800/60";
    }
  };

  const filteredProblems = useMemo(() => {
    return PROBLEMS.filter((prob) => {
      const matchesSearch = prob.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prob.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDifficulty = selectedDifficulty === "All" || prob.difficulty === selectedDifficulty;
      const matchesCategory = selectedCategory === "All" || prob.category === selectedCategory;
      
      // Mock status assignment:
      let status = "Todo";
      if (prob.id === "1" || prob.id === "2") status = "Solved";
      if (prob.id === "3") status = "Attempted";

      const matchesStatus = selectedStatus === "All" || status === selectedStatus;

      return matchesSearch && matchesDifficulty && matchesCategory && matchesStatus;
    });
  }, [searchQuery, selectedDifficulty, selectedCategory, selectedStatus]);

  const totalPages = Math.ceil(filteredProblems.length / itemsPerPage);

  const paginatedProblems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProblems.slice(start, start + itemsPerPage);
  }, [filteredProblems, currentPage]);

  // Page index helpers
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Problem Arena</h1>
          <p className="text-xs text-slate-500 font-medium">
            Sharpen your algorithmic thinking. Choose a topic and begin solving with Socratic AI feedback.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-violet-950/30 border border-violet-850 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
          <span className="text-xs font-bold text-slate-300">
            Onboarding Roadmap: <span className="text-violet-400">Arrays Week</span>
          </span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="glass border border-slate-900 rounded-2xl p-4 mb-6 flex flex-col gap-4">
        {/* Search and status row */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by title, topic, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950/80 border border-slate-850 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            />
          </div>
          
          <div className="flex gap-2">
            {/* Status Selector */}
            {["All", "Solved", "Attempted", "Todo"].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  "px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all",
                  selectedStatus === status
                    ? "bg-violet-600 border-violet-500 text-white"
                    : "bg-slate-900 border-slate-850 text-slate-400 hover:text-white"
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Category & Difficulty Filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-900 pt-3">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-500 font-semibold mr-1.5">Topics:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all border",
                  selectedCategory === cat
                    ? "bg-violet-950/60 border-violet-800 text-violet-400 shadow-md shadow-violet-950/10"
                    : "bg-slate-900/60 border-slate-900 text-slate-400 hover:text-white hover:border-slate-800"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Difficulty levels */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs text-slate-500 font-semibold mr-1.5">Difficulty:</span>
            {["All", "Easy", "Medium", "Hard"].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all border",
                  selectedDifficulty === diff
                    ? "bg-slate-50 text-slate-950 border-slate-50 font-bold"
                    : "bg-slate-900/60 border-slate-900 text-slate-400 hover:text-white hover:border-slate-800"
                )}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Problem Cards list */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 gap-3 mb-6"
      >
        {paginatedProblems.length === 0 ? (
          <div className="glass border border-slate-900 rounded-2xl p-16 text-center">
            <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-3" />
            <h3 className="font-bold text-white mb-1">No Problems Found</h3>
            <p className="text-xs text-slate-400">Try adjusting your filters or search query.</p>
          </div>
        ) : (
          paginatedProblems.map((prob) => {
            // Mock status for styling
            let status: "Solved" | "Attempted" | "Todo" = "Todo";
            if (prob.id === "1" || prob.id === "2") status = "Solved";
            if (prob.id === "3") status = "Attempted";

            return (
              <Link
                key={prob.id}
                href={`/problems/${prob.slug}`}
                className="group glass hover:bg-slate-900/40 border border-slate-900 hover:border-slate-850/80 rounded-2xl p-4 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Status Indicator */}
                  <div className="shrink-0">
                    {status === "Solved" ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950/20" />
                    ) : status === "Attempted" ? (
                      <Circle className="w-5 h-5 text-amber-500 fill-amber-950/20 stroke-dasharray-[2,2]" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-700" />
                    )}
                  </div>

                  {/* Title & metadata */}
                  <div className="text-left min-w-0">
                    <h3 className="font-bold text-sm text-slate-200 group-hover:text-white transition-colors truncate">
                      {prob.title}
                    </h3>
                    <div className="flex items-center flex-wrap gap-x-3 gap-y-1.5 mt-1 text-[11px] text-slate-500 font-medium">
                      <span>ID: #{prob.id}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-800" />
                      <span>Acceptance: {prob.acceptanceRate}%</span>
                      <span className="w-1 h-1 rounded-full bg-slate-800" />
                      <span className="text-slate-400">{prob.category}</span>
                    </div>
                  </div>
                </div>

                {/* Right side attributes */}
                <div className="flex items-center gap-3 shrink-0">
                  {/* Difficulty Badge */}
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-md text-[10px] font-bold border",
                      getDifficultyColor(prob.difficulty)
                    )}
                  >
                    {prob.difficulty}
                  </span>

                  {/* CTA Arrow */}
                  <div className="w-8 h-8 rounded-lg bg-slate-900/60 group-hover:bg-violet-600/10 border border-slate-850 group-hover:border-violet-500/20 flex items-center justify-center text-slate-500 group-hover:text-violet-400 transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </motion.div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center bg-slate-950/40 border border-slate-900/60 px-4 py-3 rounded-2xl glass mt-6">
          <div className="text-slate-500 text-xs font-semibold">
            Showing <span className="text-slate-300">{(currentPage - 1) * itemsPerPage + 1}</span> to{" "}
            <span className="text-slate-300">
              {Math.min(currentPage * itemsPerPage, filteredProblems.length)}
            </span>{" "}
            of <span className="text-slate-300">{filteredProblems.length}</span> problems
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-850 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Programmatic rendering of page numbers */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              // Sliding window page numbering
              let pageNum = i + 1;
              if (currentPage > 3 && totalPages > 5) {
                pageNum = currentPage - 3 + i;
                if (pageNum + (4 - i) > totalPages) {
                  pageNum = totalPages - 4 + i;
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => handlePageChange(pageNum)}
                  className={cn(
                    "w-8 h-8 text-xs font-bold rounded-lg border transition-all",
                    currentPage === pageNum
                      ? "bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-950/20"
                      : "bg-slate-900 border-slate-850 text-slate-400 hover:text-white"
                  )}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-850 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
