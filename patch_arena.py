import re

with open("src/app/(platform)/problems/[slug]/page.tsx", "r") as f:
    content = f.read()

# 1. Update consoleTab state type
content = content.replace('const [consoleTab, setConsoleTab] = useState<"testcase" | "result">("testcase");', 'const [consoleTab, setConsoleTab] = useState<"testcase" | "result" | "debug">("testcase");')

# 2. Add debugInfo to useProblem destructuring
old_useproblem = """    isRunning,
    isSubmitting,
    runResults,
    hintsUsed,
    setHintsUsed,"""
new_useproblem = """    isRunning,
    isSubmitting,
    runResults,
    hintsUsed,
    setHintsUsed,
    // @ts-ignore
    debugInfo,"""
content = content.replace(old_useproblem, new_useproblem)

# 3. Add debug tab
old_tabs = """                  { id: "testcase", label: "Test Cases" },
                  { id: "result", label: "Results" },"""
new_tabs = """                  { id: "testcase", label: "Test Cases" },
                  { id: "result", label: "Results" },
                  { id: "debug", label: "Diagnostic Debug" },"""
content = content.replace(old_tabs, new_tabs)

# 4. Add debug console view
# I will append it before the end of the Console display area
debug_ui = """
              {consoleTab === "debug" && (
                <div className="space-y-4">
                  {!debugInfo ? (
                    <div className="text-slate-500 flex flex-col items-center justify-center py-8">
                      <div className="w-8 h-8 mb-2 opacity-50"><Bug className="w-full h-full" /></div>
                      <p>Run your code to view the Internal Diagnostics.</p>
                      <p className="text-xs mt-1">This panel shows how your code is wrapped and executed by the Judge engine.</p>
                    </div>
                  ) : (
                    <div className="space-y-6 pb-8">
                      <div className="flex items-center gap-2 text-violet-400 border-b border-slate-800 pb-2">
                        <Terminal className="w-4 h-4" />
                        <span className="font-semibold text-sm">Execution Wrapper Diagnostic</span>
                      </div>
                      
                      <div className="space-y-4 text-xs">
                        <div>
                          <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">1. User Source Code</div>
                          <pre className="p-3 bg-slate-900 rounded-lg overflow-x-auto border border-slate-800 text-slate-300">{debugInfo.userCode}</pre>
                        </div>

                        <div>
                          <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">2. Generated Wrapper Code (LeetCode-Style Execution)</div>
                          <pre className="p-3 bg-slate-900 rounded-lg overflow-x-auto border border-violet-500/30 text-violet-300">{debugInfo.wrapperCode}</pre>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">3. Function Called</div>
                            <div className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300">{debugInfo.funcName}(...)</div>
                          </div>
                          <div>
                            <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">4. Input Passed</div>
                            <div className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300">{debugInfo.inputPassed}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">5. Returned Value</div>
                            <div className="p-2 bg-slate-900 rounded border border-slate-800 text-amber-300">{debugInfo.returnedValue}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">6. Serialized Value (JSON)</div>
                            <div className="p-2 bg-slate-900 rounded border border-slate-800 text-emerald-300">{debugInfo.serializedValue}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">7. Expected Output</div>
                            <div className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300">{debugInfo.expectedValue}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 mb-1 font-semibold uppercase tracking-wider text-[10px]">8. Comparison Result</div>
                            <div className={`p-2 rounded border font-bold flex items-center gap-2 ${debugInfo.comparisonResult ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                              {debugInfo.comparisonResult ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                              {debugInfo.comparisonResult ? 'MATCHED' : 'FAILED'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
"""

content = content.replace('            </div>\n\n            {/* Bottom bar */}', debug_ui + '            </div>\n\n            {/* Bottom bar */}')

# 5. Add lucide imports if needed
content = content.replace('Clock, Terminal, CheckCircle2, ChevronRight, MessageSquare, AlertCircle', 'Clock, Terminal, CheckCircle2, ChevronRight, MessageSquare, AlertCircle, Bug')

with open("src/app/(platform)/problems/[slug]/page.tsx", "w") as f:
    f.write(content)
