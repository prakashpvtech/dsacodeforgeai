'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Code2,
  Map,
  Terminal,
  Swords,
  Trophy,
  User,
  Medal,
  ChevronLeft,
  ChevronRight,
  Search,
  Flame,
  Sparkles,
  Zap,
} from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Problems', href: '/problems', icon: Code2 },
  { label: 'Roadmap', href: '/roadmap', icon: Map },
  { label: 'Playground', href: '/playground', icon: Terminal },
  { label: 'Battles', href: '/battles', icon: Swords },
  { label: 'Contests', href: '/contests', icon: Trophy },
  { label: 'Profile', href: '/profile', icon: User },
  { label: 'Leaderboard', href: '/leaderboard', icon: Medal },
];

function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // Auto-collapse on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <aside
      className={clsx(
        'relative flex flex-col border-r border-slate-800/60 bg-slate-900 transition-all duration-300',
        collapsed ? 'w-[68px]' : 'w-60',
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-slate-800/60 px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
          <Zap className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-lg font-bold text-transparent">
            CodeForge
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-violet-500/15 to-indigo-500/10 text-violet-300 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200',
              )}
              title={collapsed ? label : undefined}
            >
              <Icon
                className={clsx(
                  'h-5 w-5 shrink-0 transition-colors',
                  isActive ? 'text-violet-400' : 'text-slate-500 group-hover:text-slate-300',
                )}
              />
              {!collapsed && <span>{label}</span>}
              {isActive && !collapsed && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400 shadow-lg shadow-violet-400/50" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-20 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-400 shadow-lg transition-colors hover:bg-slate-700 hover:text-white"
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </button>

      {/* Bottom Pro Badge */}
      {!collapsed && (
        <div className="m-3 rounded-lg border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 p-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span className="text-xs font-semibold text-violet-300">Pro Plan</span>
          </div>
          <p className="mt-1 text-[10px] leading-tight text-slate-400">
            Unlock AI mentor & all features
          </p>
        </div>
      )}
    </aside>
  );
}

function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-800/60 bg-slate-900/80 px-4 backdrop-blur-xl">
      {/* Search */}
      <div className="relative max-w-md flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search problems, topics..."
          className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2 pl-10 pr-4 text-sm text-slate-300 placeholder-slate-600 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* XP Display */}
        <div className="flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-bold text-emerald-400">2,450 XP</span>
        </div>

        {/* Streak */}
        <div className="flex items-center gap-1.5 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5">
          <Flame className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-xs font-bold text-amber-400">7 day streak</span>
        </div>

        {/* Avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-xs font-bold text-white shadow-lg shadow-violet-500/20">
          PK
        </div>
      </div>
    </header>
  );
}

export default function PlatformShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
