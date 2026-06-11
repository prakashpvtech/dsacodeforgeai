"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  BarChart3,
  Bot,
  Activity,
  Database,
  BrainCircuit,
  Map,
  Trophy,
  Users,
  ShieldAlert,
  ListOrdered,
  Award,
  Layers,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  FileCode2
} from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();

  const navigation = [
    {
      title: "Overview",
      items: [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Learning Analytics", href: "/admin/analytics", icon: BarChart3 },
        { name: "AI Monitor", href: "/admin/ai-monitor", icon: Bot },
        { name: "System Health", href: "/admin/health", icon: Activity },
      ]
    },
    {
      title: "Content Management",
      items: [
        { name: "Problem Bank", href: "/admin/problems", icon: Database },
        { name: "AI Generator", href: "/admin/problems/generator", icon: BrainCircuit },
        { name: "Official Solutions", href: "/admin/solutions", icon: FileCode2 },
        { name: "Roadmaps", href: "/admin/roadmaps", icon: Map },
        { name: "Contests", href: "/admin/contests", icon: Trophy },
      ]
    },
    {
      title: "User Operations",
      items: [
        { name: "Users", href: "/admin/users", icon: Users },
        { name: "Moderation", href: "/admin/moderation", icon: ShieldAlert },
        { name: "Leaderboard", href: "/admin/leaderboard", icon: ListOrdered },
        { name: "Achievements", href: "/admin/achievements", icon: Award },
      ]
    },
    {
      title: "System & Settings",
      items: [
        { name: "Bulk Operations", href: "/admin/bulk", icon: Layers },
        { name: "Notifications", href: "/admin/notifications", icon: Bell },
        { name: "Platform Settings", href: "/admin/settings", icon: Settings },
      ]
    }
  ];

  return (
    <div className="w-64 shrink-0 border-r border-slate-900 bg-slate-950/50 backdrop-blur-xl flex flex-col h-full overflow-y-auto">
      <div className="p-4 border-b border-slate-900">
        <Link href="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-bold mb-4">
          <ChevronLeft className="w-4 h-4" />
          Back to Platform
        </Link>
        <div className="flex items-center gap-2 text-violet-400 font-bold text-[10px] uppercase tracking-wider">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Founder Control Center</span>
        </div>
      </div>

      <div className="flex-1 py-4 flex flex-col gap-6">
        {navigation.map((group, idx) => (
          <div key={idx} className="px-3">
            <h3 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              {group.title}
            </h3>
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all",
                      isActive
                        ? "bg-violet-600/10 text-violet-400 border border-violet-500/20"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border border-transparent"
                    )}
                  >
                    <item.icon className={cn("w-4 h-4", isActive ? "text-violet-400" : "text-slate-500")} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-slate-900 mt-auto">
        <button className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-950/30 transition-all border border-transparent hover:border-rose-900/50">
          <LogOut className="w-4 h-4" />
          Sign Out Admin
        </button>
      </div>
    </div>
  );
}
