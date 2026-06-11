"use client";

import React, { useState } from "react";
import { Send, Bell, Clock, Users, Mail, MessageSquare, Megaphone, CheckCircle2, Database, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function NotificationsPage() {
  const [notificationType, setNotificationType] = useState("in-app");
  const [targetAudience, setTargetAudience] = useState("all");
  const [isScheduled, setIsScheduled] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 lg:p-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <Bell className="w-7 h-7 text-indigo-400" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            Notification Center
          </span>
        </h1>
        <p className="mt-3 text-sm text-slate-400 max-w-2xl">
          Broadcast announcements, manage push notifications, and schedule platform-wide alerts to keep your users informed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/60 rounded-2xl p-6 md:p-8 shadow-2xl"
            onSubmit={handleSend}
          >
            <div className="space-y-8">
              {/* Target Audience */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Target Audience</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "all", label: "All Users", icon: Users },
                    { id: "active", label: "Active", icon: CheckCircle2 },
                    { id: "inactive", label: "Inactive", icon: Clock },
                    { id: "custom", label: "Custom", icon: Database },
                  ].map((aud) => (
                    <button
                      key={aud.id}
                      type="button"
                      onClick={() => setTargetAudience(aud.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                        targetAudience === aud.id
                          ? "bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-inner shadow-indigo-500/10"
                          : "bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
                      }`}
                    >
                      <aud.icon className="w-5 h-5 mb-2" />
                      <span className="text-xs font-medium">{aud.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Notification Type */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Delivery Method</label>
                <div className="flex flex-wrap gap-3">
                  {[
                    { id: "in-app", label: "In-App Banner", icon: Megaphone },
                    { id: "email", label: "Email", icon: Mail },
                    { id: "push", label: "Push Notification", icon: MessageSquare },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setNotificationType(type.id)}
                      className={`flex items-center px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                        notificationType === type.id
                          ? "bg-purple-500/10 border-purple-500 text-purple-400"
                          : "bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
                      }`}
                    >
                      <type.icon className="w-4 h-4 mr-2" />
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Content */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Message Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Platform Maintenance Scheduled" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-600 shadow-inner"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Message Body</label>
                  <textarea 
                    rows={4}
                    placeholder="Enter the notification details..." 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-600 resize-none shadow-inner"
                    required
                  />
                </div>
              </div>

              {/* Scheduling */}
              <div className="flex items-center justify-between p-5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700/50 text-slate-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">Schedule for later</h4>
                    <p className="text-xs text-slate-500 mt-1">Send this notification at a specific time in the future</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsScheduled(!isScheduled)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none ${
                    isScheduled ? 'bg-indigo-500' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isScheduled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {isScheduled && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Date</label>
                    <input type="date" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Time</label>
                    <input type="time" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                </motion.div>
              )}

              <div className="pt-6 border-t border-slate-800/60 flex justify-end">
                <button 
                  type="submit"
                  disabled={isSending}
                  className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-medium text-sm transition-all shadow-lg ${
                    sent 
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50" 
                      : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white shadow-indigo-500/20 hover:shadow-indigo-500/40"
                  }`}
                >
                  {isSending ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : sent ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>
                    {isSending ? "Sending..." : sent ? "Sent Successfully" : isScheduled ? "Schedule Notification" : "Send Now"}
                  </span>
                </button>
              </div>
            </div>
          </motion.form>
        </div>

        {/* Sidebar / Preview */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/60 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center">
              <Megaphone className="w-4 h-4 mr-2 text-slate-400" />
              Live Preview
            </h3>
            
            <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden shadow-inner">
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">User View</span>
              </div>
              <div className="p-4 bg-slate-950 min-h-[160px] flex items-center justify-center">
                {notificationType === "in-app" && (
                  <div className="w-full rounded-lg bg-indigo-500/10 border border-indigo-500/20 p-4 flex items-start space-x-3">
                    <Megaphone className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-indigo-100">Message Title</h4>
                      <p className="text-xs text-indigo-200/70 mt-1.5 leading-relaxed line-clamp-3">Enter the notification details in the form to see the preview here. It supports multiple lines and formatting.</p>
                    </div>
                  </div>
                )}
                {notificationType === "email" && (
                  <div className="w-full space-y-3 p-2">
                    <div className="h-4 w-3/4 bg-slate-800 rounded animate-pulse" />
                    <div className="h-2 w-full bg-slate-800 rounded animate-pulse" />
                    <div className="h-2 w-5/6 bg-slate-800 rounded animate-pulse" />
                    <div className="h-8 w-24 bg-indigo-500/20 rounded mt-4" />
                  </div>
                )}
                {notificationType === "push" && (
                  <div className="w-full rounded-2xl bg-slate-800/80 p-4 shadow-xl border border-slate-700/50 flex items-start space-x-3 max-w-[260px] mx-auto">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-inner">
                      <span className="text-white text-xs font-bold">CF</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className="text-sm font-semibold text-white">CodeForge</h4>
                        <span className="text-[9px] text-slate-400">now</span>
                      </div>
                      <p className="text-xs text-slate-200 mt-0.5 font-medium">Message Title</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-tight">Notification details are shown here in a condensed format for mobile.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/60 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-slate-400" />
              Recent Broadcasts
            </h3>
            <div className="space-y-4">
              {[
                { title: "Weekly Challenge Live", time: "2 hours ago", type: "Push", color: "indigo" },
                { title: "System Update v2.1", time: "1 day ago", type: "Email", color: "purple" },
                { title: "Maintenance Complete", time: "3 days ago", type: "In-App", color: "emerald" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800/50">
                  <div>
                    <h4 className="text-sm font-medium text-slate-300">{item.title}</h4>
                    <span className="text-[10px] text-slate-500 mt-1 block font-medium">{item.time}</span>
                  </div>
                  <span className={`px-2 py-1 rounded bg-${item.color}-500/10 border border-${item.color}-500/20 text-[10px] font-semibold text-${item.color}-400`}>
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
