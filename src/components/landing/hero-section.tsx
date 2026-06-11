'use client';

import { motion } from 'framer-motion';

function FloatingCodeSnippet({
  code,
  className,
  delay = 0,
}: {
  code: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className={`absolute rounded-xl glass px-4 py-3 font-mono text-xs text-slate-300 shadow-2xl ${className}`}
    >
      <pre className="whitespace-pre">{code}</pre>
    </motion.div>
  );
}

function AnimatedOrb({
  className,
  color,
}: {
  className?: string;
  color: string;
}) {
  return (
    <div
      className={`absolute rounded-full blur-3xl animate-pulse-glow ${className}`}
      style={{ background: color }}
    />
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 pt-24 pb-20">
      {/* Background orbs */}
      <AnimatedOrb
        className="top-20 -left-32 h-96 w-96 opacity-30"
        color="radial-gradient(circle, rgba(139,92,246,0.4), transparent 70%)"
      />
      <AnimatedOrb
        className="top-40 -right-32 h-80 w-80 opacity-25"
        color="radial-gradient(circle, rgba(6,182,212,0.4), transparent 70%)"
      />
      <AnimatedOrb
        className="bottom-20 left-1/3 h-72 w-72 opacity-20"
        color="radial-gradient(circle, rgba(16,185,129,0.3), transparent 70%)"
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Gradient mesh top fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
              </span>
              Now in Beta — Join 2,000+ developers
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-slate-50 sm:text-6xl lg:text-7xl"
          >
            Master DSA.{' '}
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Think Like a Developer.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            AI-powered platform that teaches you how to{' '}
            <span className="text-slate-200 font-medium">think</span>, not just
            code. Progressive hints, visual algorithms, and personalized
            learning paths.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:scale-105"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative flex items-center gap-2">
                Start Learning Free
                <svg
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </span>
            </a>
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/50 px-8 py-4 text-base font-semibold text-slate-200 backdrop-blur-sm transition-all duration-300 hover:border-slate-600 hover:bg-slate-800/50 hover:scale-105"
            >
              <svg
                className="h-5 w-5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
              Explore Problems
            </a>
          </motion.div>

          {/* Code Editor Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="relative mt-20 w-full max-w-4xl"
          >
            {/* Floating code snippets */}
            <FloatingCodeSnippet
              code={`// Binary Search\nO(log n) ✨`}
              className="animate-float -top-8 -left-4 z-10 hidden lg:block"
              delay={1.2}
            />
            <FloatingCodeSnippet
              code={`function merge(l, r) {\n  return [...sorted];\n}`}
              className="animate-float-delayed -top-4 -right-8 z-10 hidden lg:block"
              delay={1.5}
            />
            <FloatingCodeSnippet
              code={`✅ All tests passed`}
              className="animate-float -bottom-6 -left-6 z-10 hidden lg:block border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              delay={1.8}
            />

            {/* Editor glow */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-violet-500/20 via-cyan-500/20 to-emerald-500/20 blur-xl" />

            {/* Editor window */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/80 shadow-2xl backdrop-blur-sm">
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-slate-700/60 bg-slate-800/50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  two-sum.py — CodeForge AI
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
                    Easy
                  </span>
                </div>
              </div>

              {/* Code content */}
              <div className="relative p-6">
                <pre className="font-mono text-sm leading-7">
                  <code>
                    <span className="text-violet-400">def</span>{' '}
                    <span className="text-cyan-300">two_sum</span>
                    <span className="text-slate-300">(</span>
                    <span className="text-orange-300">nums</span>
                    <span className="text-slate-500">: list</span>
                    <span className="text-slate-300">, </span>
                    <span className="text-orange-300">target</span>
                    <span className="text-slate-500">: int</span>
                    <span className="text-slate-300">):</span>
                    {'\n'}
                    <span className="text-slate-500">    # Use a hash map for O(n) lookup</span>
                    {'\n'}
                    <span className="text-slate-300">    seen = {'{}'}</span>
                    {'\n'}
                    <span className="text-violet-400">    for</span>{' '}
                    <span className="text-slate-300">i, num</span>{' '}
                    <span className="text-violet-400">in</span>{' '}
                    <span className="text-cyan-300">enumerate</span>
                    <span className="text-slate-300">(nums):</span>
                    {'\n'}
                    <span className="text-slate-300">        complement = target - num</span>
                    {'\n'}
                    <span className="text-violet-400">        if</span>{' '}
                    <span className="text-slate-300">complement</span>{' '}
                    <span className="text-violet-400">in</span>{' '}
                    <span className="text-slate-300">seen:</span>
                    {'\n'}
                    <span className="text-violet-400">            return</span>{' '}
                    <span className="text-slate-300">[seen[complement], i]</span>
                    {'\n'}
                    <span className="text-slate-300">        seen[num] = i</span>
                  </code>
                </pre>

                {/* AI Hint overlay */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 2 }}
                  className="absolute top-4 right-4 max-w-xs rounded-xl border border-violet-500/30 bg-violet-500/10 p-4 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-violet-300">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z"
                      />
                    </svg>
                    AI Hint
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Think about what data structure gives O(1) lookup time...
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
