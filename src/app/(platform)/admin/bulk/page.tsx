"use client";

import React, { useState, useRef } from "react";
import { Download, FileText, FileUp, Database, Users, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function BulkOperationsPage() {
  const [dragActive, setDragActive] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(id);
    } else if (e.type === "dragleave") {
      setDragActive(null);
    }
  };

  const handleDrop = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);
    setUploading(id);
    setTimeout(() => setUploading(null), 2000);
  };

  const handleExport = (type: string) => {
    // Export logic
  };

  const fileInputRefs = {
    problems: useRef<HTMLInputElement>(null),
    users: useRef<HTMLInputElement>(null),
  };

  const zones = [
    { 
      id: "problems", 
      title: "Upload Problems", 
      icon: Database, 
      desc: "Upload problem statements, test cases, and difficulty constraints.",
      colors: {
        gradient: "from-emerald-500/10",
        text: "text-emerald-400",
        border: dragActive === "problems" ? "border-emerald-500" : "border-slate-700",
        bg: dragActive === "problems" ? "bg-emerald-500/10" : "bg-slate-800/50",
        hover: "hover:border-emerald-500/50 hover:bg-slate-800",
        link: "text-emerald-400 hover:text-emerald-300"
      }
    },
    { 
      id: "users", 
      title: "Upload Users", 
      icon: Users, 
      desc: "Import user accounts, set initial roles, and provision access.",
      colors: {
        gradient: "from-cyan-500/10",
        text: "text-cyan-400",
        border: dragActive === "users" ? "border-cyan-500" : "border-slate-700",
        bg: dragActive === "users" ? "bg-cyan-500/10" : "bg-slate-800/50",
        hover: "hover:border-cyan-500/50 hover:bg-slate-800",
        link: "text-cyan-400 hover:text-cyan-300"
      }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
              Bulk Operations
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-xl">
            Manage large-scale data imports and exports. Drag and drop CSV files to securely update platform records.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => handleExport('problems')} className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl border border-slate-700/50 transition-all text-sm font-medium shadow-lg hover:shadow-emerald-500/10">
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export Problems</span>
          </button>
          <button onClick={() => handleExport('users')} className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl border border-slate-700/50 transition-all text-sm font-medium shadow-lg hover:shadow-cyan-500/10">
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export Users</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {zones.map((zone) => (
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative group rounded-2xl border border-slate-800/60 bg-slate-900/40 backdrop-blur-xl p-8 overflow-hidden shadow-2xl"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${zone.colors.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            
            <div className="relative z-10">
              <div className="flex items-center space-x-4 mb-8">
                <div className={`p-3 rounded-xl bg-slate-800/80 border border-slate-700/50 ${zone.colors.text} shadow-inner`}>
                  <zone.icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-100 tracking-tight">{zone.title}</h2>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">{zone.desc}</p>
                </div>
              </div>

              <div
                onDragEnter={(e) => handleDrag(e, zone.id)}
                onDragOver={(e) => handleDrag(e, zone.id)}
                onDragLeave={(e) => handleDrag(e, zone.id)}
                onDrop={(e) => handleDrop(e, zone.id)}
                onClick={() => fileInputRefs[zone.id as keyof typeof fileInputRefs].current?.click()}
                className={`relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${zone.colors.border} ${zone.colors.bg} ${zone.colors.hover}`}
              >
                <input 
                  type="file" 
                  ref={fileInputRefs[zone.id as keyof typeof fileInputRefs]} 
                  className="hidden" 
                  accept=".csv" 
                  onChange={() => {
                    setUploading(zone.id);
                    setTimeout(() => setUploading(null), 2000);
                  }}
                />
                
                {uploading === zone.id ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center space-y-4"
                  >
                    <RefreshCw className={`w-12 h-12 animate-spin ${zone.colors.text}`} />
                    <span className="text-sm font-medium text-slate-300">Processing CSV...</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="p-4 rounded-full bg-slate-800/80 mb-5 group-hover:-translate-y-1 transition-transform duration-300 shadow-xl border border-slate-700/50">
                      <FileUp className={`w-8 h-8 ${zone.colors.text}`} />
                    </div>
                    <p className="text-base font-medium text-slate-200">
                      Drag & drop your CSV here
                    </p>
                    <p className="text-sm text-slate-500 mt-2 max-w-[200px]">
                      or click to browse from your computer
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between text-sm text-slate-500 border-t border-slate-800/60 pt-5">
                <span className="flex items-center font-medium"><FileText className="w-4 h-4 mr-2 opacity-70" /> Max size: 50MB</span>
                <a href="#" className={`font-medium transition-colors ${zone.colors.link}`}>Download Template</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
