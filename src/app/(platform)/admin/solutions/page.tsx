'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertCircle, CheckCircle, Clock, FileText, BarChart, Code2, 
  Search, Filter, ArrowUpRight, ArrowDownRight, MoreVertical, Settings, ChevronLeft, ChevronRight, Zap
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAdminStore } from '@/features/admin/store/admin-store';

export default function SolutionsAdminPage() {
  const router = useRouter();
  const { problems, autoGenerateMissingSolutions } = useAdminStore();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const missingCount = problems.filter(p => !p.adminSolutions).length;
  const unverifiedCount = problems.filter(p => p.solutionVerificationStatus !== 'Verified').length;
  const missingEditorialsCount = problems.filter(p => !p.adminSolutions?.editorialText).length;
  
  const stats = [
    {
      title: "Problems Missing Solutions",
      value: missingCount.toString(),
      change: "0",
      changeType: "positive",
      icon: <FileText className="w-6 h-6 text-orange-400" />,
      color: "from-orange-500/20 to-orange-500/0"
    },
    {
      title: "Unverified Problems",
      value: unverifiedCount.toString(),
      change: "0",
      changeType: "positive",
      icon: <Clock className="w-6 h-6 text-blue-400" />,
      color: "from-blue-500/20 to-blue-500/0"
    },
    {
      title: "Missing Editorials",
      value: missingEditorialsCount.toString(),
      change: "0",
      changeType: "positive",
      icon: <AlertCircle className="w-6 h-6 text-rose-400" />,
      color: "from-rose-500/20 to-rose-500/0",
      subtitle: undefined
    }
  ];

  const totalPages = Math.ceil(problems.length / itemsPerPage);
  const currentProblems = problems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getMockAuthor = (id: string) => {
    const numId = parseInt(id) || 1;
    if (numId % 5 === 0) return 'Admin';
    if (numId % 2 === 0) return 'Moderator';
    return 'System';
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Verified':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><CheckCircle className="w-3.5 h-3.5" /> Verified</span>;
      case 'Draft':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"><Clock className="w-3.5 h-3.5" /> Draft</span>;
      case 'Missing':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20"><AlertCircle className="w-3.5 h-3.5" /> Missing</span>;
      default:
        return null;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'text-emerald-400';
      case 'Medium': return 'text-amber-400';
      case 'Hard': return 'text-rose-400';
      default: return 'text-zinc-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Code2 className="w-8 h-8 text-indigo-400" />
              Official Solutions
            </h1>
            <p className="text-zinc-400 mt-1">Manage, verify, and publish high-quality editorial solutions.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 text-zinc-300 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <Settings className="w-4 h-4" /> Config
            </button>
            <button 
              onClick={() => autoGenerateMissingSolutions()}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2"
            >
              <Zap className="w-4 h-4" /> Auto-Generate All Missing
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${stat.color} opacity-20 pointer-events-none`} />
              <div className="relative flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-zinc-400">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-white mt-2 tracking-tight">{stat.value}</h3>
                  {stat.subtitle && <p className="text-xs text-zinc-500 mt-1">{stat.subtitle}</p>}
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
                  {stat.icon}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className={`flex items-center font-medium ${stat.changeType === 'positive' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {stat.changeType === 'positive' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                  {stat.change}
                </span>
                <span className="text-zinc-500">vs last week</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-zinc-900/50 p-4 border border-zinc-800/50 rounded-2xl backdrop-blur-xl">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search problems or solutions..." 
              className="w-full bg-zinc-950/50 border border-zinc-800 text-zinc-200 placeholder:text-zinc-500 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors w-full sm:w-auto justify-center">
              <Filter className="w-4 h-4" /> Status
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors w-full sm:w-auto justify-center">
              <Filter className="w-4 h-4" /> Difficulty
            </button>
          </div>
        </div>

        {/* Data Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl overflow-hidden backdrop-blur-xl"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800/50 bg-zinc-950/30 text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-6 py-4 font-semibold">Problem</th>
                  <th className="px-6 py-4 font-semibold">Difficulty</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Last Updated</th>
                  <th className="px-6 py-4 font-semibold">Author</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {currentProblems.map((problem) => (
                  <tr 
                    key={problem.id} 
                    onClick={() => router.push(`/admin/solutions/${problem.slug}`)}
                    className="hover:bg-zinc-800/20 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-500 font-mono text-sm">{problem.id}.</span>
                        <span className="font-medium text-zinc-200 group-hover:text-indigo-400 transition-colors">
                          {problem.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium ${getDifficultyColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(problem.solutionVerificationStatus || 'Missing')}
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-400">
                      Just now
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-medium text-zinc-300 border border-zinc-700">
                          {getMockAuthor(problem.id)[0]}
                        </div>
                        <span className="text-sm text-zinc-300">{getMockAuthor(problem.id)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="px-6 py-4 border-t border-zinc-800/50 flex items-center justify-between text-sm text-zinc-400 bg-zinc-950/30">
            <span>Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, problems.length)} of {problems.length} entries</span>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded border border-zinc-800 hover:bg-zinc-800 disabled:opacity-50 transition-colors flex items-center"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <span className="px-3 font-medium text-zinc-300">Page {currentPage} of {totalPages}</span>
              <button 
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded border border-zinc-800 hover:bg-zinc-800 disabled:opacity-50 transition-colors flex items-center"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
