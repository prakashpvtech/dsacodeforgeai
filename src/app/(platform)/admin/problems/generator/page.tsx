"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Save, BrainCircuit, Type, Target, LayoutTemplate, 
  Settings2, RefreshCw, Eye, Code2, CheckCircle2, FileCode2
} from 'lucide-react';

export default function ProblemGeneratorPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState('');
  const [generateSolution, setGenerateSolution] = useState(true);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation delay
    setTimeout(() => {
      setGeneratedMarkdown(`## Alien Dictionary
**Difficulty:** Hard
**Topics:** Graph, Topological Sort, String

---

There is a new alien language that uses the English alphabet. However, the order among the letters is unknown to you.

You are given a list of strings \`words\` from the alien language's dictionary, where the strings in \`words\` are sorted lexicographically by the rules of this new language.

Return a string of the unique letters in the new alien language sorted in lexicographically increasing order by the new language's rules. If there is no solution, return \`""\`. If there are multiple solutions, return any of them.

### Example 1:
\`\`\`
Input: words = ["wrt","wrf","er","ett","rftt"]
Output: "wertf"
\`\`\`

### Example 2:
\`\`\`
Input: words = ["z","x"]
Output: "zx"
\`\`\`

### Constraints:
* \`1 <= words.length <= 100\`
* \`1 <= words[i].length <= 100\`
* \`words[i]\` consists of only lowercase English letters.
`);
      setIsGenerating(false);
    }, 2000);
  };

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setIsPublished(true);
      setTimeout(() => setIsPublished(false), 3000);
    }, generateSolution ? 2500 : 1000); // Takes longer if generating solution
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-8 font-sans">
      <div className="max-w-[1600px] mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <BrainCircuit className="w-8 h-8 text-purple-500" />
              AI Problem Generator
            </h1>
            <p className="text-zinc-400 mt-1">Harness AI to instantly create high-quality coding challenges.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-200px)] min-h-[600px]">
          
          {/* Left Panel - Inputs */}
          <div className="lg:col-span-4 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 flex flex-col backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-zinc-800">
              <Settings2 className="w-5 h-5 text-zinc-400" />
              <h2 className="text-lg font-semibold text-zinc-100">Generation Parameters</h2>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <Type className="w-4 h-4 text-purple-400" /> Topic / Concept
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Graph theory, Dynamic Programming..." 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" /> Target Difficulty
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Easy', 'Medium', 'Hard'].map((diff) => (
                    <button key={diff} className="py-2 px-3 rounded-lg border border-zinc-800 bg-zinc-900/50 text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors">
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-blue-400" /> Target Skill
                </label>
                <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all appearance-none">
                  <option>Algorithm Optimization</option>
                  <option>Data Structure Design</option>
                  <option>Math & Logic</option>
                  <option>System Design Fundamentals</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <LayoutTemplate className="w-4 h-4 text-amber-400" /> Additional Context (Optional)
                </label>
                <textarea 
                  rows={4}
                  placeholder="e.g. Make it a story about space exploration..." 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-purple-500/20 bg-purple-500/5 mt-4">
                <div className="flex items-start space-x-3">
                  <FileCode2 className="w-5 h-5 text-purple-400 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-200">Auto-Generate Official Solution</h4>
                    <p className="text-xs text-zinc-500 mt-0.5">Generate Brute, Better, Optimal code and Test Cases automatically.</p>
                  </div>
                </div>
                <button
                  onClick={() => setGenerateSolution(!generateSolution)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${
                    generateSolution ? "bg-purple-600" : "bg-zinc-700"
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    generateSolution ? "translate-x-6" : "translate-x-1"
                  }`} />
                </button>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-800">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate with AI
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col shadow-inner overflow-hidden relative">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/80">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-zinc-400" />
                <h2 className="font-semibold text-zinc-100">Markdown Preview</h2>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors px-3 py-1.5 rounded-lg hover:bg-zinc-800">
                  Edit Source
                </button>
                <button 
                  disabled={!generatedMarkdown || isPublishing}
                  onClick={handlePublish}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                    isPublished 
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50" 
                      : "bg-zinc-100 hover:bg-white text-zinc-900"
                  }`}
                >
                  {isPublishing ? (
                    <div className="w-4 h-4 border-2 border-zinc-800/30 border-t-zinc-800 rounded-full animate-spin" />
                  ) : isPublished ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {isPublishing ? "Publishing..." : isPublished ? "Published" : "Publish to Database"}
                </button>
              </div>
            </div>

            <div className="flex-1 p-8 overflow-y-auto bg-zinc-950/50 custom-scrollbar relative">
              {generatedMarkdown ? (
                <div className="prose prose-invert prose-purple max-w-none">
                  <pre className="bg-transparent p-0 text-zinc-300 font-sans whitespace-pre-wrap leading-relaxed">
                    {generatedMarkdown}
                  </pre>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 space-y-4">
                  <BrainCircuit className="w-16 h-16 opacity-20" />
                  <p className="text-lg">Configure parameters and generate a problem</p>
                </div>
              )}
              
               {/* Overlay while generating or publishing */}
              {(isGenerating || isPublishing) && (
                <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm flex items-center justify-center z-10">
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-purple-500/30 rounded-full animate-pulse"></div>
                      <div className="w-16 h-16 border-4 border-purple-500 rounded-full border-t-transparent animate-spin absolute inset-0"></div>
                    </div>
                    <span className="text-purple-400 font-medium tracking-wide animate-pulse">
                      {isPublishing 
                        ? (generateSolution ? "Synthesizing Official Solutions & Tests..." : "Saving to Database...")
                        : "Synthesizing Challenge..."}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3f3f46;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
