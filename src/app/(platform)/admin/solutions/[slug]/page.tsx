'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, RefreshCw, Lock, Unlock, ChevronDown, Code, 
  FileText, Activity, ShieldCheck, Play, ArrowLeft,
  TerminalSquare, CheckCircle2, AlertTriangle, Zap,
  BarChart3, Hash, BookOpen, Bug, SearchCode
} from 'lucide-react';
import Link from 'next/link';
import Editor from '@monaco-editor/react';
import { useAdminStore } from '@/features/admin/store/admin-store';
import { useRouter } from 'next/navigation';

export default function SolutionEditorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const router = useRouter();
  const { problems, verifySolution } = useAdminStore();
  
  const problem = problems.find(p => p.slug === slug);
  const problemId = problem?.id || '1';
  const isVerified = problem?.solutionVerificationStatus === 'Verified';
  const [isLocked, setIsLocked] = useState(false);
  const [activeTab, setActiveTab] = useState<'approaches' | 'editorial' | 'verification'>('approaches');
  const [language, setLanguage] = useState('python');
  const [approachTab, setApproachTab] = useState<'brute' | 'better' | 'optimal'>('optimal');

  const [diagnosticStep, setDiagnosticStep] = useState<number>(-1);
  const [isDiagnosticsRunning, setIsDiagnosticsRunning] = useState(false);
  const [diagnosticData, setDiagnosticData] = useState<any>(null);

  const runDiagnostics = async () => {
    setIsDiagnosticsRunning(true);
    setDiagnosticStep(0);
    setDiagnosticData(null);
    try {
      const res = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          language,
          code: getCode(),
          submit: false
        })
      });
      const data = await res.json();
      setDiagnosticData(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isDiagnosticsRunning && diagnosticStep < 10) {
      const timer = setTimeout(() => {
        setDiagnosticStep(prev => prev + 1);
      }, 1500); // 1.5s per step
      return () => clearTimeout(timer);
    } else if (diagnosticStep >= 10) {
      setIsDiagnosticsRunning(false);
    }
  }, [isDiagnosticsRunning, diagnosticStep]);


  const problemName = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const codeSnippets = problem?.adminSolutions?.code || {
    python: { brute: '# TODO', better: '# TODO', optimal: '# TODO' },
    java: { brute: '// TODO', better: '// TODO', optimal: '// TODO' },
    cpp: { brute: '// TODO', better: '// TODO', optimal: '// TODO' },
    javascript: { brute: '// TODO', better: '// TODO', optimal: '// TODO' },
    go: { brute: '// TODO', better: '// TODO', optimal: '// TODO' },
  };

  const getCode = () => {
    return (codeSnippets as any)[language]?.[approachTab] || `// Code for ${language} - ${approachTab}`;
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/admin/solutions" className="p-2 hover:bg-zinc-800/80 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="h-6 w-px bg-zinc-800" />
          <div>
            <h1 className="text-sm font-semibold text-white flex items-center gap-2">
              {problemName} <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-400">ID: {problemId}</span>
            </h1>
            <p className="text-xs text-zinc-500 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'}`}></span> 
              {isVerified ? 'Verified' : 'Draft'} • Last saved 2m ago
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="appearance-none flex items-center gap-2 pl-3 pr-8 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg text-sm font-medium text-zinc-300 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="javascript">JavaScript</option>
              <option value="go">Go</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
          
          <div className="h-6 w-px bg-zinc-800 mx-1" />

          <button 
            onClick={() => setIsLocked(!isLocked)}
            className={`p-2 rounded-lg border transition-colors ${
              isLocked 
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/20' 
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
            }`}
            title={isLocked ? "Unlock Editor" : "Lock Editor"}
          >
            {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
          </button>

          <button className="flex items-center gap-2 px-4 py-1.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-lg text-sm font-medium text-zinc-300 transition-colors">
            <RefreshCw className="w-4 h-4" /> Regenerate
          </button>
          
          <button 
            onClick={() => {
              verifySolution(problemId);
              router.push('/admin/solutions');
            }}
            className="flex items-center gap-2 px-4 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            <CheckCircle2 className="w-4 h-4" /> {isVerified ? 'Update Solution' : 'Verify & Publish'}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Tabs */}
        <aside className="w-64 border-r border-zinc-800/60 bg-zinc-950/30 flex flex-col p-4 gap-2 shrink-0">
          <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 px-2">Editor Modules</div>
          
          <button 
            onClick={() => setActiveTab('approaches')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'approaches' 
                ? 'bg-zinc-800/80 text-white shadow-sm ring-1 ring-zinc-700' 
                : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200'
            }`}
          >
            <Code className={`w-4 h-4 ${activeTab === 'approaches' ? 'text-indigo-400' : ''}`} /> Approaches
          </button>
          
          <button 
            onClick={() => setActiveTab('editorial')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'editorial' 
                ? 'bg-zinc-800/80 text-white shadow-sm ring-1 ring-zinc-700' 
                : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200'
            }`}
          >
            <FileText className={`w-4 h-4 ${activeTab === 'editorial' ? 'text-emerald-400' : ''}`} /> Editorial Details
          </button>
          
          <button 
            onClick={() => setActiveTab('verification')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'verification' 
                ? 'bg-zinc-800/80 text-white shadow-sm ring-1 ring-zinc-700' 
                : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200'
            }`}
          >
            <Activity className={`w-4 h-4 ${activeTab === 'verification' ? 'text-rose-400' : ''}`} /> Verification CI
          </button>

          <div className="mt-auto p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium mb-1">
              <ShieldCheck className="w-4 h-4" /> Quality Score: 94/100
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 w-[94%]" />
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-[#0A0A0B] overflow-y-auto relative">
          <AnimatePresence mode="wait">
            
            {/* APPROACHES TAB */}
            {activeTab === 'approaches' && (
              <motion.div 
                key="approaches"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                <div className="p-6 border-b border-zinc-800/60 bg-zinc-950/30 flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-2">Solution Implementations</h2>
                    <p className="text-sm text-zinc-400">Define code for Brute Force, Better, and Optimal approaches.</p>
                  </div>
                  
                  <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800 shadow-inner">
                    <button 
                      onClick={() => setApproachTab('brute')}
                      className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                        approachTab === 'brute' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      Brute Force
                    </button>
                    <button 
                      onClick={() => setApproachTab('better')}
                      className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                        approachTab === 'better' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      Better
                    </button>
                    <button 
                      onClick={() => setApproachTab('optimal')}
                      className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-1.5 ${
                        approachTab === 'optimal' ? 'bg-zinc-800 text-emerald-400 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" /> Optimal
                    </button>
                  </div>
                </div>

                <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-160px)]">
                  <div className="flex-1 relative border-r border-zinc-800/60 h-full">
                    <div className="absolute top-0 right-0 p-2 z-10 flex gap-2">
                      <button className="bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 p-1.5 rounded backdrop-blur-sm transition-colors border border-zinc-700/50">
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                    <Editor
                      height="100%"
                      defaultLanguage={language}
                      value={getCode()}
                      theme="vs-dark"
                      options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        fontFamily: 'JetBrains Mono, monospace',
                        lineHeight: 1.6,
                        padding: { top: 20 },
                        readOnly: isLocked,
                        scrollBeyondLastLine: false,
                        smoothScrolling: true,
                        cursorBlinking: "smooth",
                        cursorSmoothCaretAnimation: "on",
                        formatOnPaste: true,
                      }}
                    />
                  </div>
                  
                  <div className="w-full lg:w-80 bg-zinc-950/30 p-6 flex flex-col gap-6 overflow-y-auto">
                    <div>
                      <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                        <BarChart3 className="w-4 h-4 text-indigo-400" /> Complexity Analysis
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-medium text-zinc-500 mb-1.5 block">Time Complexity</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-zinc-500">O(</span>
                            <input 
                              type="text" 
                              defaultValue={problem?.adminSolutions?.complexity?.[approachTab]?.time || 'N'}
                              readOnly={isLocked}
                              className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-sm rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                              disabled={isLocked}
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-zinc-500">)</span>
                          </div>
                        </div>
                        
                        <div>
                          <label className="text-xs font-medium text-zinc-500 mb-1.5 block">Space Complexity</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-zinc-500">O(</span>
                            <input 
                              type="text" 
                              defaultValue={problem?.adminSolutions?.complexity?.[approachTab]?.space || '1'}
                              readOnly={isLocked}
                              className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-sm rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                              disabled={isLocked}
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-zinc-500">)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-px w-full bg-zinc-800/60" />

                    <div>
                      <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                        <TerminalSquare className="w-4 h-4 text-indigo-400" /> Approach Notes
                      </h3>
                      <textarea 
                        className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none"
                        placeholder="Internal notes for this approach..."
                        disabled={isLocked}
                        defaultValue={approachTab === 'optimal' ? "Using a single-pass hash map to achieve O(N) time complexity. Most requested solution in FAANG interviews." : ""}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* EDITORIAL TAB */}
            {activeTab === 'editorial' && (
              <motion.div 
                key="editorial"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="p-6 max-w-4xl mx-auto h-full overflow-y-auto"
              >
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-white mb-2">Editorial Content</h2>
                  <p className="text-sm text-zinc-400">Write the detailed explanation, intuition, and dry run using Markdown.</p>
                </div>

                <div className="space-y-6 pb-20">
                  {['Intuition', 'Algorithm Explanation', 'Dry Run', 'Edge Cases', 'Interview Tips'].map((section, i) => (
                    <div key={section} className="bg-zinc-900/50 border border-zinc-800/60 rounded-xl overflow-hidden backdrop-blur-sm">
                      <div className="bg-zinc-950/50 px-4 py-3 border-b border-zinc-800/60 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                          <Hash className="w-4 h-4 text-zinc-500" /> {section}
                        </h3>
                      </div>
                      <textarea 
                        className="w-full h-32 bg-transparent p-4 text-sm text-zinc-300 font-mono resize-y focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500/30"
                        placeholder={`Write the ${section.toLowerCase()} here in markdown...`}
                        disabled={isLocked}
                        defaultValue={i === 0 ? problem?.adminSolutions?.editorialText || '' : ''}
                        readOnly={isLocked || i !== 0}
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* VERIFICATION TAB */}
            {activeTab === 'verification' && (
              <motion.div 
                key="verification"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="p-8 h-full overflow-y-auto bg-zinc-950/20"
              >
                <div className="max-w-5xl mx-auto">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                        Performance Analyzer <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-mono uppercase tracking-wider">Running</span>
                      </h2>
                      <p className="text-sm text-zinc-400">Simulated CI/CD pipeline validating correctness, time complexity, and efficiency.</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-medium transition-colors">
                      <Play className="w-4 h-4" /> Re-run Pipeline
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5 backdrop-blur-md">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-zinc-400 text-sm font-medium">Test Cases</span>
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div className="text-3xl font-bold text-white">104<span className="text-lg text-zinc-500 font-normal">/104</span></div>
                      <p className="text-xs text-emerald-400 mt-2">All passed (incl. 42 hidden)</p>
                    </div>
                    
                    <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5 backdrop-blur-md">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-zinc-400 text-sm font-medium">Execution Efficiency</span>
                        <Zap className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="text-3xl font-bold text-white">98<span className="text-lg text-zinc-500 font-normal">%</span></div>
                      <p className="text-xs text-amber-400 mt-2">Faster than 98.4% of users</p>
                    </div>

                    <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5 backdrop-blur-md">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-zinc-400 text-sm font-medium">Readability Score</span>
                        <BookOpen className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div className="text-3xl font-bold text-white">A+</div>
                      <p className="text-xs text-indigo-400 mt-2">SonarQube + ESLint checks passed</p>
                    </div>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="bg-zinc-900/80 px-4 py-3 border-b border-zinc-800/80 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                        </div>
                        <span className="text-xs text-zinc-500 font-mono">diagnostics ~ debug</span>
                      </div>
                      <button 
                        onClick={runDiagnostics}
                        disabled={isDiagnosticsRunning}
                        className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 rounded-md text-xs font-mono transition-colors disabled:opacity-50"
                      >
                        {isDiagnosticsRunning ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Bug className="w-3 h-3" />}
                        Run Internal Diagnostics
                      </button>
                    </div>
                    <div className="p-4 font-mono text-sm space-y-4 h-[600px] overflow-y-auto">
                      {diagnosticStep === -1 && (
                        <div className="text-zinc-500 flex flex-col items-center justify-center h-full gap-3">
                          <SearchCode className="w-8 h-8 text-zinc-600" />
                          <p>Click &quot;Run Internal Diagnostics&quot; to perform a deep inspection.</p>
                        </div>
                      )}

                      {diagnosticStep >= 0 && (
                        <div className="space-y-6">
                          {/* Step 1 */}
                          <div className="opacity-100 transition-opacity">
                            <div className="text-indigo-400 font-bold mb-2">1. User Source Code</div>
                            <pre className="bg-zinc-900 p-3 rounded border border-zinc-800 text-zinc-300 text-xs overflow-x-auto">
{diagnosticData?.debugInfo?.userCode || getCode()}
                            </pre>
                          </div>

                          {/* Step 2 */}
                          {diagnosticStep >= 1 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                              <div className="text-indigo-400 font-bold mb-2">2. Generated Wrapper Code</div>
                              <pre className="bg-zinc-900 p-3 rounded border border-zinc-800 text-zinc-300 text-xs overflow-x-auto">
{diagnosticData?.debugInfo?.wrapperCode || "Wrapper generation failed."}
                              </pre>
                            </div>
                          )}

                          {/* Step 3 */}
                          {diagnosticStep >= 2 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                              <div className="text-indigo-400 font-bold mb-2">3. Compiled Code</div>
                              <div className="text-emerald-400 text-xs bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
                                {diagnosticData?.compileError ? diagnosticData.compileError : "SUCCESS: Compilation passed (or interpreted language)"}
                              </div>
                            </div>
                          )}

                          {/* Step 4 */}
                          {diagnosticStep >= 3 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                              <div className="text-indigo-400 font-bold mb-2">4. Runtime Logs</div>
                              <div className="text-zinc-300 text-xs">
                                {diagnosticData?.runtimeError ? diagnosticData.runtimeError : "Executing successfully..."}
                              </div>
                            </div>
                          )}

                          {/* Step 5 */}
                          {diagnosticStep >= 4 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                              <div className="text-indigo-400 font-bold mb-2">5. Raw Program Output</div>
                              <div className="bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
                                <div className="text-emerald-300 text-xs">{diagnosticData?.debugInfo?.returnedValue}</div>
                              </div>
                            </div>
                          )}

                          {/* Step 6 & 7 */}
                          {diagnosticStep >= 5 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500 flex gap-4">
                              <div className="flex-1">
                                <div className="text-indigo-400 font-bold mb-2">6. Parsed Output</div>
                                <div className="bg-zinc-900 p-2 rounded border border-zinc-800 text-zinc-300 text-xs">{diagnosticData?.debugInfo?.serializedValue}</div>
                              </div>
                              <div className="flex-1">
                                <div className="text-indigo-400 font-bold mb-2">7. Expected Output</div>
                                <div className="bg-zinc-900 p-2 rounded border border-zinc-800 text-zinc-300 text-xs">{diagnosticData?.debugInfo?.expectedValue}</div>
                              </div>
                            </div>
                          )}

                          {/* Step 8 */}
                          {diagnosticStep >= 7 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                              <div className="text-indigo-400 font-bold mb-2">8. Comparison Result</div>
                              <div className={`text-xs p-2 rounded border ${diagnosticData?.debugInfo?.comparisonResult ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-rose-400 bg-rose-500/10 border-rose-500/20'}`}>
                                RESULT: {diagnosticData?.debugInfo?.comparisonResult ? 'TRUE' : 'FALSE'}
                              </div>
                            </div>
                          )}

                          {/* Step 9 */}
                          {diagnosticStep >= 8 && diagnosticData && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                              <div className="text-indigo-400 font-bold mb-2">9. Payload</div>
                              <div className="text-zinc-300 text-xs bg-zinc-900 p-2 rounded border border-zinc-800">
                                <pre>{JSON.stringify(diagnosticData?.results?.[0] || {}, null, 2)}</pre>
                              </div>
                            </div>
                          )}

                          {/* Step 10 */}
                          {diagnosticStep >= 10 && diagnosticData && (
                            <div className="animate-in fade-in zoom-in duration-500 mt-8 flex justify-center">
                              <div className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 border ${diagnosticData?.passed ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-rose-500/20 text-rose-400 border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.2)]'}`}>
                                {diagnosticData?.passed ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                                {diagnosticData?.passed ? 'DIAGNOSTIC COMPLETE: ALL TESTS PASSED' : 'DIAGNOSTIC COMPLETE: TESTS FAILED'}
                              </div>
                            </div>
                          )}

                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
