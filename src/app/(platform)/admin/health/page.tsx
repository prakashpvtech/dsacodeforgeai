"use client";

import React, { useState, useEffect } from 'react';
import { Server, Database as DBIcon, Activity, AlertCircle, CheckCircle2, Cpu, HardDrive, Wifi, MemoryStick } from 'lucide-react';

export default function SystemHealthDashboard() {
  const [cpuLoad, setCpuLoad] = useState(45);
  const [memUsage, setMemUsage] = useState(62);
  const [dbConns, setDbConns] = useState(128);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(prev => Math.min(100, Math.max(0, prev + (Math.random() * 10 - 5))));
      setMemUsage(prev => Math.min(100, Math.max(0, prev + (Math.random() * 4 - 2))));
      setDbConns(prev => Math.floor(Math.min(500, Math.max(50, prev + (Math.random() * 20 - 10)))));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const Gauge = ({ value, label, icon: Icon, colorClass, gradient }: any) => {
    const dashArray = 251.2; // 2 * pi * r (r=40)
    const dashOffset = dashArray - (dashArray * value) / 100;
    
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Icon className="w-24 h-24" />
        </div>
        <h3 className="text-slate-400 font-medium text-sm mb-4 flex items-center gap-2">
          <Icon className="w-4 h-4" />
          {label}
        </h3>
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle 
              cx="50" cy="50" r="40" 
              fill="transparent" 
              stroke="#1e293b" 
              strokeWidth="8" 
            />
            {/* Value circle */}
            <circle 
              cx="50" cy="50" r="40" 
              fill="transparent" 
              stroke={`url(#${gradient})`} 
              strokeWidth="8" 
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id={gradient} x1="0%" y1="0%" x2="100%" y2="0%">
                {colorClass === 'emerald' && <><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#34d399" /></>}
                {colorClass === 'blue' && <><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#60a5fa" /></>}
                {colorClass === 'amber' && <><stop offset="0%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#fbbf24" /></>}
                {colorClass === 'purple' && <><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#a78bfa" /></>}
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">{Math.round(value)}%</span>
          </div>
        </div>
      </div>
    );
  };

  const StatusRow = ({ name, status, ping, icon: Icon }: any) => (
    <div className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-lg ${status === 'Operational' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-slate-200 font-medium">{name}</h4>
          <p className="text-xs text-slate-500">{status}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-sm font-mono text-slate-300">{ping}</div>
          <div className="text-xs text-slate-500">Latency</div>
        </div>
        {status === 'Operational' ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        ) : (
          <AlertCircle className="w-5 h-5 text-amber-500" />
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-slate-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Activity className="w-8 h-8 text-rose-500" />
              System Health
            </h1>
            <p className="text-slate-400 mt-1">Infrastructure monitoring, VM states, and service uptime.</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-lg">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 text-sm font-medium ml-2">All Systems Operational</span>
          </div>
        </div>

        {/* Gauges Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Gauge value={cpuLoad} label="Judge0 VM CPU" icon={Cpu} colorClass="blue" gradient="grad-blue" />
          <Gauge value={memUsage} label="Server Memory" icon={MemoryStick} colorClass="purple" gradient="grad-purple" />
          <Gauge value={(dbConns / 500) * 100} label="DB Connections" icon={DBIcon} colorClass="emerald" gradient="grad-emerald" />
          <Gauge value={1.2} label="Error Rate" icon={AlertCircle} colorClass="amber" gradient="grad-amber" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Services List */}
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
              <Server className="w-5 h-5 text-indigo-400" />
              Core Services Status
            </h2>
            <div className="space-y-3">
              <StatusRow name="Main API Gateway" status="Operational" ping="24ms" icon={Wifi} />
              <StatusRow name="PostgreSQL Primary" status="Operational" ping="12ms" icon={DBIcon} />
              <StatusRow name="Redis Cache Cluster" status="Operational" ping="3ms" icon={HardDrive} />
              <StatusRow name="Judge0 Code Executor" status="Degraded Performance" ping="145ms" icon={Cpu} />
              <StatusRow name="Authentication Service" status="Operational" ping="38ms" icon={Server} />
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-xl flex flex-col">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
              <Activity className="w-5 h-5 text-rose-400" />
              Real-time Metrics
            </h2>
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 flex flex-col justify-center">
                <p className="text-slate-400 text-sm mb-1">Active WebSocket Conns</p>
                <div className="text-3xl font-bold text-white">4,291</div>
                <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  Steady
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 flex flex-col justify-center">
                <p className="text-slate-400 text-sm mb-1">Requests / Sec</p>
                <div className="text-3xl font-bold text-white">1,842</div>
                <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  Peaking
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 flex flex-col justify-center">
                <p className="text-slate-400 text-sm mb-1">Background Jobs Queued</p>
                <div className="text-3xl font-bold text-white">12</div>
                <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Healthy Queue
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 flex flex-col justify-center">
                <p className="text-slate-400 text-sm mb-1">Disk I/O</p>
                <div className="text-3xl font-bold text-white">42 MB/s</div>
                <div className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <HardDrive className="w-3 h-3" />
                  Normal
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
