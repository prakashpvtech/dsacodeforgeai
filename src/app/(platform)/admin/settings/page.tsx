"use client";

import React, { useState } from "react";
import { Settings, Shield, Zap, Key, Save, AlertTriangle, Database, Globe, CheckCircle2, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { useAntiCheating } from "@/features/anti-cheating/AntiCheatingProvider";
import { SecurityMode } from "@/features/anti-cheating/types";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { mode: securityMode, setMode: setSecurityMode, logs } = useAntiCheating();

  const [toggles, setToggles] = useState({
    maintenance: false,
    registration: true,
    aiAssistant: true,
    betaFeatures: false,
    emailVerifications: true,
  });

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 lg:p-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <Settings className="w-7 h-7 text-orange-400" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-rose-400">
              Platform Settings
            </span>
          </h1>
          <p className="mt-3 text-sm text-slate-400 max-w-2xl">
            Configure core system behavior, AI integrations, and manage platform-wide access controls.
          </p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-medium text-sm transition-all shadow-lg ${
            saved 
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50" 
              : "bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 text-white shadow-orange-500/20 hover:shadow-orange-500/40"
          }`}
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : saved ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>{isSaving ? "Saving..." : saved ? "Settings Saved" : "Save Changes"}</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-64 shrink-0 space-y-1.5">
          {[
            { id: "general", label: "General", icon: Globe, color: "text-blue-400" },
            { id: "api_keys", label: "API Integrations", icon: Key, color: "text-amber-400" },
            { id: "ai", label: "AI Features", icon: Zap, color: "text-indigo-400" },
            { id: "security", label: "Security & Access", icon: Shield, color: "text-emerald-400" },
            { id: "database", label: "Data Management", icon: Database, color: "text-purple-400" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-slate-800 text-white shadow-sm border border-slate-700/50"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? tab.color : ""}`} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/60 rounded-2xl shadow-xl overflow-hidden min-h-[500px]"
          >
            {activeTab === "general" && (
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-100">General Configuration</h2>
                  <p className="text-sm text-slate-400 mt-1.5">Manage global states and platform behavior.</p>
                </div>
                
                <div className="space-y-4">
                  {/* Toggle Component */}
                  <div className="flex items-center justify-between p-5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                    <div className="flex items-start space-x-4">
                      <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-200">Maintenance Mode</h4>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm">Disable access for non-admin users. A maintenance page will be displayed globally.</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle("maintenance")}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${
                        toggles.maintenance ? "bg-orange-500" : "bg-slate-700"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        toggles.maintenance ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                    <div className="flex items-start space-x-4">
                      <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-200">User Registrations</h4>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm">Allow new users to sign up for the platform. Turn off for private beta.</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle("registration")}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${
                        toggles.registration ? "bg-emerald-500" : "bg-slate-700"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        toggles.registration ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-slate-800/60">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Support Email</label>
                    <input 
                      type="email" 
                      defaultValue="support@codeforge.app"
                      className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all shadow-inner"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "api_keys" && (
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-100">API Keys & Integrations</h2>
                  <p className="text-sm text-slate-400 mt-1.5">Manage external service credentials securely.</p>
                </div>

                <div className="space-y-5">
                  {[
                    { name: "OpenAI API Key", desc: "Required for AI Copilot and problem generation features.", placeholder: "sk-proj-..." },
                    { name: "Stripe Secret Key", desc: "For processing Pro subscription payments.", placeholder: "sk_live_..." },
                    { name: "SendGrid API Key", desc: "For transactional emails and bulk notifications.", placeholder: "SG...." },
                  ].map((api, i) => (
                    <div key={i} className="p-6 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                      <div className="mb-4">
                        <label className="block text-sm font-semibold text-slate-200">{api.name}</label>
                        <p className="text-xs text-slate-500 mt-1">{api.desc}</p>
                      </div>
                      <div className="flex relative">
                        <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-slate-800 bg-slate-900 text-slate-500">
                          <Key className="w-4 h-4" />
                        </span>
                        <input
                          type="password"
                          placeholder={api.placeholder}
                          className="flex-1 bg-slate-900 border border-slate-800 rounded-none rounded-r-lg px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "ai" && (
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-100">AI Feature Flags</h2>
                  <p className="text-sm text-slate-400 mt-1.5">Configure intelligent assistant capabilities and models.</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between p-5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                    <div className="flex items-start space-x-4">
                      <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-200">Global AI Copilot</h4>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm">Enable AI assistance across all coding environments for Pro users.</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle("aiAssistant")}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${
                        toggles.aiAssistant ? "bg-indigo-500" : "bg-slate-700"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        toggles.aiAssistant ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>

                  <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Default AI Model</label>
                    <p className="text-xs text-slate-500 mb-4">Select the foundational model used for code explanations and hinting.</p>
                    <select className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none">
                      <option>GPT-4o (Default - Recommended)</option>
                      <option>Claude 3.5 Sonnet</option>
                      <option>GPT-4 Turbo</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-100">Security & Anti-Cheating</h2>
                  <p className="text-sm text-slate-400 mt-1.5">Manage global code editor restrictions and cheating prevention.</p>
                </div>

                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Global Platform Mode</label>
                    <p className="text-xs text-slate-500 mb-4">Set the strictness level for the code editor environment.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {(["LEARNING", "ASSESSMENT", "CONTEST"] as SecurityMode[]).map((m) => (
                        <button
                          key={m}
                          onClick={() => setSecurityMode(m)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            securityMode === m 
                              ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" 
                              : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600"
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-2">
                            <Lock className="w-4 h-4" />
                            <span className="font-semibold">{m}</span>
                          </div>
                          <p className="text-xs opacity-80">
                            {m === "LEARNING" && "Copy/Paste allowed. No restrictions."}
                            {m === "ASSESSMENT" && "Blocks copy/paste and right-click."}
                            {m === "CONTEST" && "Blocks copy/paste, tracks tab switching."}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-400" />
                      Recent Suspicious Activity Logs
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm text-slate-400">
                        <thead className="text-xs uppercase bg-slate-900/50 text-slate-500">
                          <tr>
                            <th className="px-4 py-3 rounded-tl-lg">User</th>
                            <th className="px-4 py-3">Action</th>
                            <th className="px-4 py-3">Score Δ</th>
                            <th className="px-4 py-3 rounded-tr-lg">Time</th>
                          </tr>
                        </thead>
                        <tbody>
                          {logs.length === 0 ? (
                            <tr>
                              <td colSpan={4} className="px-4 py-8 text-center text-slate-500 italic">No suspicious activity recorded yet.</td>
                            </tr>
                          ) : (
                            logs.slice(0, 5).map(log => (
                              <tr key={log.id} className="border-b border-slate-800/50">
                                <td className="px-4 py-3 font-medium text-slate-300">{log.userId}</td>
                                <td className="px-4 py-3 text-rose-400">{log.action}</td>
                                <td className="px-4 py-3 text-rose-500 font-bold">+{log.suspicionScoreDelta}</td>
                                <td className="px-4 py-3 text-xs">{new Date(log.timestamp).toLocaleTimeString()}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "database" && (
              <div className="p-6 sm:p-12 flex flex-col items-center justify-center text-center h-[400px]">
                <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 border border-slate-700 shadow-inner">
                  <Database className="w-8 h-8 text-purple-500/70" />
                </div>
                <h3 className="text-xl font-bold text-slate-200">Advanced Configuration</h3>
                <p className="text-sm text-slate-400 mt-3 max-w-md leading-relaxed">
                  These settings are managed via environment variables or direct infrastructure provisioning in the current deployment environment.
                </p>
                <button className="mt-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg transition-colors border border-slate-700">
                  View Documentation
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
