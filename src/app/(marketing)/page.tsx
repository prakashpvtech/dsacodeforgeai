"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Lightbulb,
  Award,
  Terminal,
  Trophy,
  BrainCircuit,
  ChevronRight,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

export default function MarketingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const features = [
    {
      icon: Sparkles,
      title: "Socratic AI Mentor",
      desc: "Never get solutions spoiled. Our AI mentor guides you with progressive hints, helping you find the answer on your own.",
      color: "from-violet-500 to-indigo-500",
    },
    {
      icon: BrainCircuit,
      title: "Visual DSA Playground",
      desc: "Visualize sorting, trees, and graphs step-by-step. See how arrays shift and pointers traverse nodes in real time.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: TrendingUp,
      title: "Smart Learning Roadmaps",
      desc: "Get a personalized weekly schedule based on your current skill level, career goal, and preferred programming language.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Terminal,
      title: "AI Code Reviewer",
      desc: "Submit your code and receive instant feedback on time complexity, naming conventions, redundancy, and best practices.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Trophy,
      title: "1v1 Coding Battles",
      desc: "Challenge friends or match with global developers in live real-time speed battles. Gain ranking points and XP.",
      color: "from-rose-500 to-red-500",
    },
    {
      icon: Award,
      title: "Gamification & Badges",
      desc: "Earn XP, maintain daily streaks, climb the rank tiers from Newbie to Legend, and unlock achievements as you practice.",
      color: "from-fuchsia-500 to-pink-500",
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Choose Your Path",
      desc: "Select your experience level, preferred language, and career goals during onboarding.",
    },
    {
      num: "02",
      title: "Follow Your Roadmap",
      desc: "Get weekly milestones mapped out dynamically, adjusting as you improve.",
    },
    {
      num: "03",
      title: "Solve with Mentorship",
      desc: "Solve coding problems using the progressive hint system and build true problem-solving intuition.",
    },
  ];

  return (
    <div className="overflow-hidden bg-slate-950 pb-20">
      {/* Background orbs */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[20%] w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-float" />
        <div className="absolute top-[10%] right-[10%] w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-3xl animate-float-delayed" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-950/40 border border-violet-800/50 mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-xs font-semibold text-violet-300 tracking-wide">
              Introducing CodeForge AI Mentor
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Master DSA. <br />
            <span className="gradient-text">Think Like a Developer.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The first free coding platform that teaches you how to design algorithms, write optimal code, and ace interviews without getting solutions spoiled.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              Start Learning Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/problems"
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-850 text-slate-100 font-semibold rounded-xl border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              Explore Coding Arena
            </Link>
          </div>
        </motion.div>

        {/* Floating Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative mt-20 max-w-5xl mx-auto glass rounded-2xl p-2 border border-slate-800/80 shadow-2xl shadow-violet-950/10"
        >
          <div className="rounded-xl overflow-hidden aspect-[16/9] relative bg-slate-900 border border-slate-800 flex flex-col">
            {/* Mock Header */}
            <div className="h-10 bg-slate-950 border-b border-slate-800 px-4 flex items-center gap-2 justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="text-xs text-slate-500 font-medium">Problem: Two Sum (Arrays)</div>
              <div className="w-16" />
            </div>
            {/* Mock Editor Workspace */}
            <div className="flex-grow flex">
              <div className="w-1/2 border-r border-slate-850 p-6 text-left overflow-y-auto">
                <div className="text-xs text-emerald-400 font-bold tracking-wider mb-2">EASY</div>
                <h3 className="text-lg font-bold text-white mb-4">1. Two Sum</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  Given an array of integers <code className="bg-slate-950 px-1 py-0.5 rounded text-violet-400 font-mono text-xs">nums</code> and an integer <code className="bg-slate-950 px-1 py-0.5 rounded text-violet-400 font-mono text-xs">target</code>, return <em>indices of the two numbers such that they add up to target</em>.
                </p>
                <div className="bg-slate-950 rounded-lg p-3 border border-slate-850 font-mono text-xs text-slate-400">
                  <p><span className="text-slate-500">Input:</span> nums = [2,7,11,15], target = 9</p>
                  <p><span className="text-slate-500">Output:</span> [0,1]</p>
                  <p className="text-slate-500 mt-1">Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].</p>
                </div>
              </div>
              <div className="w-1/2 bg-slate-950 p-6 text-left font-mono text-xs text-slate-300 flex flex-col justify-between">
                <div className="space-y-1">
                  <p><span className="text-indigo-400">class</span> <span className="text-emerald-400">Solution</span>:</p>
                  <p className="pl-4"><span className="text-indigo-400">def</span> <span className="text-cyan-400">twoSum</span>(self, nums: List[int], target: int) -&gt; List[int]:</p>
                  <p className="pl-8 text-slate-500"># Write your solution here</p>
                  <p className="pl-8"><span className="text-slate-500">seen</span> = &#123;&#125;</p>
                  <p className="pl-8"><span className="text-indigo-400">for</span> i, num <span className="text-indigo-400">in</span> <span className="text-cyan-400">enumerate</span>(nums):</p>
                  <p className="pl-12">complement = target - num</p>
                  <p className="pl-12"><span className="text-indigo-400">if</span> complement <span className="text-indigo-400">in</span> seen:</p>
                  <p className="pl-16"><span className="text-indigo-400">return</span> [seen[complement], i]</p>
                  <p className="pl-12">seen[num] = i</p>
                </div>
                {/* Mock AI Suggestion overlay */}
                <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
                    <span className="text-xs font-bold text-white">AI Mentor Hint (Level 1)</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal font-sans">
                    &quot;Your space complexity looks perfect, and the lookup is near constant-time! Have you considered what happens when the complement is the number itself? We want to avoid using the same index twice.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Features Built for Complete Learning
          </h2>
          <p className="text-slate-400">
            Traditional platforms test your knowledge. CodeForge AI actively teaches you coding logic, algorithmic optimizations, and analytical thinking.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feat) => (
            <motion.div
              key={feat.title}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              className="glass rounded-2xl p-6 border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col gap-4 text-left"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center shadow-lg shadow-indigo-950/20`}>
                <feat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-slate-900/30 border-y border-slate-900 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            How CodeForge Works
          </h2>
          <p className="text-slate-400">
            A dynamic path designed to scale with your ability and build permanent memory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st) => (
            <div key={st.num} className="text-left relative p-6 bg-slate-900/40 border border-slate-850 rounded-2xl">
              <span className="text-4xl font-black text-violet-500/20 absolute right-6 top-6">{st.num}</span>
              <h3 className="text-xl font-bold text-white mb-2">{st.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: "500+", label: "Practice Problems" },
            { value: "16+", label: "DSA Topics Covered" },
            { value: "5", label: "Difficulty Tiers" },
            { value: "100%", label: "Free & Ad-Free" },
          ].map((stat, i) => (
            <div key={i} className="space-y-1 p-6 glass rounded-2xl border border-slate-800/80">
              <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">{stat.value}</p>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* final CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="bg-gradient-to-r from-violet-900/50 to-cyan-900/50 border border-violet-700/30 rounded-3xl p-8 sm:p-16 text-center relative overflow-hidden">
          {/* subtle mesh bg */}
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm z-0" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Ready to Upgrade Your Problem Solving?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Create a free account, outline your roadmap in 2 minutes, and start coding alongside a world-class Socratic mentor.
            </p>
            <div className="pt-4 flex justify-center">
              <Link
                href="/register"
                className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-xl shadow-lg shadow-white/5 hover:scale-[1.01] transition-transform flex items-center gap-2 group"
              >
                Sign Up Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
