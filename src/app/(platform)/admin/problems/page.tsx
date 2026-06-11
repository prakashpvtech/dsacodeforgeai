"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Filter, MoreVertical, Edit2, Trash2, 
  Code, AlignLeft, TestTube, X, Hash, Clock, Cpu
} from 'lucide-react';

import { useAdminStore } from '@/features/admin/store/admin-store';
import { Problem } from '@/types/problem';

export default function ProblemsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { problems, addProblem, deleteProblem, archiveProblem, publishProblem, bulkUpdateDifficulty } = useAdminStore();
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  const [isBulkDifficultyMenuOpen, setIsBulkDifficultyMenuOpen] = useState(false);

  // Form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Arrays & Hashing');
  const [newDifficulty, setNewDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [newDesc, setNewDesc] = useState('');
  
  const filteredProblems = problems.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.id.includes(searchQuery) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    setSelectedProblems(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const handleBulkUpdate = (level: "Easy" | "Medium" | "Hard") => {
    bulkUpdateDifficulty(selectedProblems, level);
    setIsBulkDifficultyMenuOpen(false);
    setSelectedProblems([]);
  };

  const handleCreate = (isDraft: boolean) => {
    const slug = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newProb: Problem = {
      id: (problems.length + 1).toString(),
      title: newTitle || 'Untitled Problem',
      slug: slug || 'untitled',
      difficulty: newDifficulty,
      category: newCategory,
      acceptanceRate: 0,
      timeLimitMs: 2000,
      memoryLimitKb: 256000,
      description: newDesc || 'Add description here...',
      constraints: [],
      starterCode: { python: '', javascript: '', java: '', cpp: '' },
      solutionCode: { python: '', javascript: '', java: '', cpp: '' },
      hints: [],
      testCases: [],
      metadata: {
        functionName: "solution",
        returnType: "any",
        parameters: [],
        supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
        expectedComplexity: { time: "O(n)", space: "O(1)" },
        outputType: "any",
        comparator: "exact",
        version: 1,
        status: "Draft"
      },
      isPublished: !isDraft,
      isArchived: false,
      solutionVerificationStatus: 'Missing'
    };
    addProblem(newProb);
    setIsCreateModalOpen(false);
    // Reset
    setNewTitle('');
    setNewDesc('');
  };
  
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Problem Library</h1>
            <p className="text-zinc-400 mt-1">Manage, create, and organize coding challenges.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-5 h-5" />
            Create Problem
          </motion.button>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search problems by title, ID, or category..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-3">
            {selectedProblems.length > 0 && (
              <div className="relative">
                <button 
                  onClick={() => setIsBulkDifficultyMenuOpen(!isBulkDifficultyMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-lg hover:bg-indigo-600/30 transition-colors font-medium"
                >
                  Bulk Update Difficulty ({selectedProblems.length})
                </button>
                {isBulkDifficultyMenuOpen && (
                  <div className="absolute top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl overflow-hidden z-50">
                    <button onClick={() => handleBulkUpdate('Easy')} className="w-full text-left px-4 py-2 hover:bg-zinc-800 text-emerald-400 font-medium text-sm">Set to Easy</button>
                    <button onClick={() => handleBulkUpdate('Medium')} className="w-full text-left px-4 py-2 hover:bg-zinc-800 text-amber-400 font-medium text-sm">Set to Medium</button>
                    <button onClick={() => handleBulkUpdate('Hard')} className="w-full text-left px-4 py-2 hover:bg-zinc-800 text-rose-400 font-medium text-sm">Set to Hard</button>
                  </div>
                )}
              </div>
            )}
            <button className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/30 backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-zinc-900/80 text-zinc-400 border-b border-zinc-800">
                <tr>
                  <th className="px-6 py-4 font-medium w-12">
                    <input 
                      type="checkbox" 
                      className="rounded bg-zinc-800 border-zinc-700 text-indigo-500"
                      onChange={(e) => setSelectedProblems(e.target.checked ? filteredProblems.map(p => p.id) : [])}
                      checked={selectedProblems.length === filteredProblems.length && filteredProblems.length > 0}
                    />
                  </th>
                  <th className="px-6 py-4 font-medium">ID / Title</th>
                  <th className="px-6 py-4 font-medium">Difficulty</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Success Rate</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {filteredProblems.map((problem) => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={problem.id} 
                    className="hover:bg-zinc-800/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <input 
                        type="checkbox" 
                        className="rounded bg-zinc-800 border-zinc-700 text-indigo-500"
                        checked={selectedProblems.includes(problem.id)}
                        onChange={() => toggleSelect(problem.id)}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-xs font-mono text-zinc-400 shrink-0">
                          {problem.id}
                        </div>
                        <span className="font-medium text-zinc-100 truncate max-w-[200px]" title={problem.title}>{problem.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{problem.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          problem.isArchived ? 'bg-zinc-500' :
                          problem.isPublished ? 'bg-emerald-500' : 'bg-amber-500'
                        }`} />
                        <span className="text-zinc-300">
                          {problem.isArchived ? 'Archived' : problem.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-zinc-200">{problem.acceptanceRate}%</span>
                        <span className="text-xs text-zinc-500">{(Math.random() * 10000).toFixed(0)} subs</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 relative group">
                        <button onClick={() => publishProblem(problem.id)} className="text-xs font-medium px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded transition-colors" title="Publish/Draft">
                          {problem.isPublished ? 'Unpublish' : 'Publish'}
                        </button>
                        <button onClick={() => archiveProblem(problem.id)} className="p-1.5 text-zinc-500 hover:text-amber-400 rounded hover:bg-amber-400/10 transition-colors" title="Archive">
                          <X className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteProblem(problem.id)} className="p-1.5 text-zinc-500 hover:text-rose-400 rounded hover:bg-rose-400/10 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Problem Modal Overlay */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-zinc-900/50">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Code className="w-5 h-5 text-indigo-400" />
                  Create New Problem
                </h2>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <Hash className="w-4 h-4" /> Basic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-zinc-300">Problem Title</label>
                      <input 
                        type="text" 
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" 
                        placeholder="e.g. Reverse Linked List" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-zinc-300">Category</label>
                      <select 
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none"
                      >
                        <option value="Arrays & Hashing">Arrays & Hashing</option>
                        <option value="Two Pointers">Two Pointers</option>
                        <option value="Dynamic Programming">Dynamic Programming</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-zinc-300">Difficulty</label>
                      <select 
                        value={newDifficulty}
                        onChange={(e) => setNewDifficulty(e.target.value as any)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-zinc-300">Time Limit (ms)</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input type="number" defaultValue={2000} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-zinc-300">Memory Limit (MB)</label>
                      <div className="relative">
                        <Cpu className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input type="number" defaultValue={256} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-zinc-800" />

                {/* Description */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <AlignLeft className="w-4 h-4" /> Description (Markdown)
                  </h3>
                  <textarea 
                    rows={8}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-300 font-mono text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none resize-none"
                    placeholder="Write problem description, constraints, and examples here..."
                  />
                </div>

                <hr className="border-zinc-800" />

                {/* Test Cases */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                      <TestTube className="w-4 h-4" /> Test Cases
                    </h3>
                    <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">
                      + Add Test Case
                    </button>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-zinc-500 mb-1 block">Input (stdin)</label>
                        <textarea rows={2} className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-300 font-mono text-sm outline-none focus:border-indigo-500/50" defaultValue="[2,7,11,15]\n9" />
                      </div>
                      <div>
                        <label className="text-xs text-zinc-500 mb-1 block">Expected Output (stdout)</label>
                        <textarea rows={2} className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-300 font-mono text-sm outline-none focus:border-indigo-500/50" defaultValue="[0,1]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="hidden1" className="rounded bg-zinc-800 border-zinc-700 text-indigo-500 focus:ring-indigo-500/50" />
                      <label htmlFor="hidden1" className="text-sm text-zinc-400">Hidden Test Case (Used for evaluation only)</label>
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 flex items-center justify-end gap-3">
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-5 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button onClick={() => handleCreate(true)} className="px-5 py-2 text-sm font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
                  Save as Draft
                </button>
                <button onClick={() => handleCreate(false)} className="px-5 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                  Publish
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3f3f46;
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
}
