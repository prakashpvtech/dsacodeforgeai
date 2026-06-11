'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  description: string;
  color: string;
}

const stats: StatItem[] = [
  {
    label: '500+',
    value: 500,
    suffix: '+',
    description: 'Curated Problems',
    color: 'from-violet-500 to-purple-500',
  },
  {
    label: '16',
    value: 16,
    suffix: '',
    description: 'DSA Topics',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    label: '5',
    value: 5,
    suffix: '',
    description: 'Difficulty Levels',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    label: 'AI',
    value: -1,
    suffix: '',
    description: 'Powered Hints',
    color: 'from-orange-500 to-amber-500',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (val) => Math.round(val));
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView && value > 0) {
      const controls = animate(count, value, {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
      });
      return controls.stop;
    }
  }, [inView, value, count]);

  if (value < 0) {
    // Static label (e.g. "AI")
    return (
      <span ref={ref} className="text-5xl font-extrabold tracking-tight text-slate-50 sm:text-6xl">
        AI
      </span>
    );
  }

  return (
    <span ref={ref} className="flex items-baseline gap-0.5 text-5xl font-extrabold tracking-tight text-slate-50 sm:text-6xl">
      <motion.span>{rounded}</motion.span>
      {suffix && <span className="text-4xl sm:text-5xl">{suffix}</span>}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="stats" className="relative bg-slate-950 py-32">
      {/* Top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />

      {/* Background gradient accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            By The Numbers
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Built for{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              serious learners
            </span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.description}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative flex flex-col items-center rounded-2xl border border-slate-800/60 bg-slate-900/30 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-slate-700/60 hover:bg-slate-900/60"
            >
              {/* Top gradient bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r ${stat.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <span className="mt-3 text-sm font-medium text-slate-400">
                {stat.description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
