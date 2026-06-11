"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  LayoutDashboard,
  Code2,
  TrendingUp,
  Play,
  Trophy,
  Swords,
  Users,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Settings,
} from "lucide-react";
import { RankBadge } from "@/features/gamification/components/RankBadge";
import { StreakCounter } from "@/features/gamification/components/StreakCounter";
import { LearningMemoryProvider } from "@/features/memory/LearningMemoryProvider";
import { useAuth } from "@/features/auth/AuthProvider";
import { AntiCheatingProvider } from "@/features/anti-cheating/AntiCheatingProvider";
import { AntiCheatingEnforcer } from "@/features/anti-cheating/components/AntiCheatingEnforcer";

import { useLearningMemory } from "@/features/memory/LearningMemoryProvider";

interface PlatformLayoutProps {
  children: React.ReactNode;
}

function InnerPlatformLayout({ children, isSidebarCollapsed, setIsSidebarCollapsed, pathname, authState }: any) {
  const { state } = useLearningMemory();
  const userXP = state?.xp || 0;
  const userStreak = state?.currentStreak || 0;

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Problems", href: "/problems", icon: Code2 },
    { name: "Roadmap", href: "/roadmap", icon: TrendingUp },
    { name: "Playground", href: "/playground", icon: Play },
    { name: "Battles", href: "/battles", icon: Swords },
    { name: "Contests", href: "/contests", icon: Trophy },
    { name: "Leaderboard", href: "/leaderboard", icon: Users },
    { name: "Profile", href: "/profile", icon: User },
    ...(authState?.email?.includes("admin") || authState?.name?.toLowerCase().includes("admin") ? [{ name: "Admin Panel", href: "/admin", icon: Settings }] : []),
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden">
        {/* Sidebar Navigation */}
      <motion.aside
        animate={{ width: isSidebarCollapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="glass border-r border-slate-900 flex flex-col justify-between z-40 shrink-0 relative"
      >
        <div>
          {/* Sidebar Header / Logo */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-900/60">
            <Link href="/" className="flex items-center gap-2 group overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-md shadow-violet-500/15 group-hover:shadow-violet-500/30 transition-shadow">
                <Flame className="w-4.5 h-4.5 text-white" />
              </div>
              {!isSidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-bold text-white text-lg tracking-tight whitespace-nowrap"
                >
                  Code<span className="gradient-text-primary">Forge</span>
                </motion.span>
              )}
            </Link>

            {/* Collapse Toggle button */}
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden lg:flex w-5 h-5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 items-center justify-center text-slate-400 hover:text-white transition-colors absolute right-[-10px] top-[22px] z-50"
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="w-3 h-3" />
              ) : (
                <ChevronLeft className="w-3 h-3" />
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1.5">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all relative group ${
                    isActive
                      ? "text-white bg-violet-600/10 border-l-[3px] border-violet-500 pl-[9px]"
                      : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? "text-violet-400" : "text-slate-400 group-hover:text-white transition-colors"
                    }`}
                  />
                  {!isSidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                  {/* Tooltip for collapsed mode */}
                  {isSidebarCollapsed && (
                    <div className="absolute left-[80px] px-2 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-white shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-900/60 space-y-3">
          {/* Simple User profile preview */}
          <div className="flex items-center gap-3 px-2 py-1.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/40 flex items-center justify-center font-bold text-violet-400 shrink-0 text-sm uppercase">
              {authState?.name ? authState.name.substring(0, 2) : "U"}
            </div>
            {!isSidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-left leading-none"
              >
                <p className="text-xs font-bold text-white truncate max-w-[140px]">{authState?.name || "User"}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">xp: {userXP}</p>
              </motion.div>
            )}
          </div>

          <Link
            href="/login"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-950/10 hover:text-rose-300 transition-all group relative"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!isSidebarCollapsed && <span className="whitespace-nowrap">Sign Out</span>}
            {isSidebarCollapsed && (
              <div className="absolute left-[80px] px-2 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-rose-400 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Sign Out
              </div>
            )}
          </Link>
        </div>
      </motion.aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Navbar */}
        <header className="h-16 border-b border-slate-900/60 px-6 flex items-center justify-between shrink-0 glass z-30">
          {/* Left Side: Page Title or search */}
          <div className="flex items-center gap-4 max-w-md w-full">
            <div className="relative w-full hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search problems, concepts, solutions..."
                className="w-full pl-9 pr-4 py-1.5 bg-slate-900/60 border border-slate-850 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-violet-500/50 transition-all"
              />
            </div>
          </div>

          {/* Right Side: XP display, Streak counter, notifications, avatar */}
          <div className="flex items-center gap-4">
            {/* Realtime Streak and Rank stats */}
            <StreakCounter streak={userStreak} bestStreak={7} />
            <RankBadge xp={userXP} />

            <div className="w-px h-6 bg-slate-900" />

            {/* Notification Bell */}
            <button className="w-8 h-8 rounded-lg hover:bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
            </button>

            {/* Avatar image / button */}
            <Link
              href="/profile"
              className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center text-xs font-bold text-white shadow-md shadow-violet-600/10 hover:shadow-violet-600/25 hover:scale-105 active:scale-95 transition-all uppercase"
            >
              {authState?.name ? authState.name.substring(0, 2) : "U"}
            </Link>
          </div>
        </header>

        {/* Content Workspace Area */}
        <main className="flex-grow overflow-y-auto min-h-0 bg-slate-950/60 relative">
          <AntiCheatingEnforcer />
          {children}
        </main>
      </div>
    </div>
  );
}

export default function PlatformLayout({ children }: PlatformLayoutProps) {
  const pathname = usePathname();
  const { authState } = useAuth();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <LearningMemoryProvider userId={authState.userId || undefined}>
      <AntiCheatingProvider>
        <InnerPlatformLayout 
          pathname={pathname} 
          authState={authState}
          isSidebarCollapsed={isSidebarCollapsed}
          setIsSidebarCollapsed={setIsSidebarCollapsed}
        >
          {children}
        </InnerPlatformLayout>
      </AntiCheatingProvider>
    </LearningMemoryProvider>
  );
}
