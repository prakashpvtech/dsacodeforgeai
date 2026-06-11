"use client";

import React, { useState, useEffect } from 'react';
import { Bot, Cpu, Activity, Clock, Terminal, MessageSquareWarning, Zap, Database } from 'lucide-react';

export default function AIMonitorDashboard() {
  const [logs, setLogs] = useState<string[]>([
    '> Initializing AI Monitor Subsystem...',
    '> Connecting to LLM Gateway...',
    '> Connection established. Latency: 42ms',
    '> Listening for telemetry...'
  ]);

  // Simulate incoming logs
  useEffect(() => {
    const messages = [
      '[INFO] Processed request ID 8839-A (Tokens: 124 in, 480 out)',
      '[WARN] High latency detected on endpoint /v1/chat/completions (840ms)',
      '[ERROR] Rate limit exceeded for user_id: 9948',
      '[INFO] Cache hit for prompt hash a8f9e2',
      '[INFO] Moderation passed for query ID 8840-A',
      '[WARN] Hallucination heuristic triggered for response ID 8832-X',
    ];

    const interval = setInterval(() => {
      const msg = messages[Math.floor(Math.random() * messages.length)];
      const timestamp = new Date().toISOString().split('T')[1].slice(0, -1);
      setLogs(prev => [...prev.slice(-15), `${timestamp} ${msg}`]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const tokenData = Array.from({ length: 30 }).map(() => Math.floor(Math.random() * 5000) + 1000);
  const maxTokens = Math.max(...tokenData);

  const commonQuestions = [
    { q: "Can you explain why my DP solution is TLE?", count: 1240, type: "Performance" },
    { q: "What's the time complexity of this?", count: 980, type: "Complexity" },
    { q: "Give me a hint for the next step.", count: 850, type: "Hint" },
    { q: "Is there a way to solve this without extra space?", count: 620, type: "Optimization" },
    { q: "Explain this compilation error", count: 410, type: "Debugging" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-slate-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Bot className="w-8 h-8 text-blue-500" />
              AI Monitoring Center
            </h1>
            <p className="text-slate-400 mt-1">Real-time LLM gateway telemetry, token usage, and latency tracking.</p>
          </div>
          <div className="flex items-center gap-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-2 rounded-lg backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="font-medium text-sm">Gateway Online</span>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Tokens (24h)', value: '2.4M', icon: Database, color: 'text-indigo-400', sub: '~$48.00 cost' },
            { label: 'Avg Latency', value: '412ms', icon: Clock, color: 'text-emerald-400', sub: '-12ms vs yesterday' },
            { label: 'Cache Hit Rate', value: '34.2%', icon: Zap, color: 'text-amber-400', sub: '+4.1% improvement' },
            { label: 'Error Rate', value: '0.08%', icon: Activity, color: 'text-rose-400', sub: '3 API timeouts' },
          ].map((kpi, i) => (
            <div key={i} className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-xl flex items-start gap-4">
              <div className={`p-3 rounded-lg bg-slate-800/80 border border-slate-700/50 ${kpi.color}`}>
                <kpi.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">{kpi.label}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{kpi.value}</h3>
                <p className="text-slate-500 text-xs mt-1">{kpi.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Token Usage Graph */}
          <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                Token Usage (Last 30 Min)
              </h2>
              <div className="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded">1 min resolution</div>
            </div>
            
            <div className="h-64 flex items-end gap-1 px-2 pb-2 border-b border-l border-slate-800 relative">
              {/* Y Axis labels */}
              <div className="absolute -left-2 top-0 -translate-x-full text-xs text-slate-500">{maxTokens}</div>
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 -translate-x-full text-xs text-slate-500">{Math.floor(maxTokens/2)}</div>
              
              {/* Grid lines */}
              <div className="absolute inset-0 border-t border-slate-800/50 pointer-events-none"></div>
              <div className="absolute inset-0 top-1/2 border-t border-slate-800/50 pointer-events-none"></div>

              {tokenData.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end group relative h-full">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-indigo-900 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none text-indigo-100 whitespace-nowrap">
                    {val} tokens
                  </div>
                  <div 
                    className="w-full bg-gradient-to-t from-indigo-600/20 to-indigo-500/80 hover:to-indigo-400 rounded-t-sm transition-all border-t border-indigo-400/50"
                    style={{ height: `${(val / maxTokens) * 100}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-2 pl-2">
              <span>-30m</span>
              <span>Now</span>
            </div>
          </div>

          {/* Terminal / Live Logs */}
          <div className="bg-[#0c0c0e] border border-slate-800/60 rounded-2xl overflow-hidden flex flex-col font-mono text-sm shadow-2xl">
            <div className="bg-slate-900/80 border-b border-slate-800 px-4 py-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-slate-400" />
              <span className="text-slate-300 text-xs tracking-wider">GATEWAY_SYSLOG</span>
              <div className="ml-auto flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
            </div>
            <div className="p-4 flex-1 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0c0c0e] pointer-events-none z-10 h-full"></div>
              <div className="space-y-1.5 flex flex-col justify-end h-full">
                {logs.map((log, i) => (
                  <div key={i} className={`
                    ${log.includes('ERROR') ? 'text-rose-400' : 
                      log.includes('WARN') ? 'text-amber-400' : 
                      log.includes('INFO') ? 'text-blue-300' : 'text-slate-400'}
                  `}>
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Most Common AI Queries */}
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
            <MessageSquareWarning className="w-5 h-5 text-emerald-400" />
            Most Common AI Inquiries (Semantic Cluster)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commonQuestions.map((q, i) => (
              <div key={i} className="bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl hover:border-slate-600 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-700 text-slate-300">
                    {q.type}
                  </span>
                  <span className="text-sm font-medium text-emerald-400">{q.count} requests</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">&quot;{q.q}&quot;</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
