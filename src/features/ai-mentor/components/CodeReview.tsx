'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Clock,
  HardDrive,
  TrendingUp,
  BookOpen,
  Zap,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryScore {
  score: number;
  feedback: string;
}

interface ReviewData {
  overallScore: number;
  categories: {
    codeQuality: CategoryScore;
    readability: CategoryScore;
    performance: CategoryScore;
    bestPractices: CategoryScore;
  };
  strengths: string[];
  improvements: string[];
  timeComplexity: string;
  spaceComplexity: string;
}

interface CodeReviewProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOCK_REVIEW: ReviewData = {
  overallScore: 82,
  categories: {
    codeQuality: {
      score: 85,
      feedback:
        'Solid solution with correct output for all test cases. Edge cases for empty arrays are handled. Consider adding input validation for non-array inputs.',
    },
    readability: {
      score: 78,
      feedback:
        'Good variable naming overall. The main loop could benefit from a descriptive comment explaining the two-pointer technique. Consider extracting the inner logic into a helper function.',
    },
    performance: {
      score: 90,
      feedback:
        'Excellent use of a hash map for O(n) lookup. Single-pass solution is optimal. Memory usage is proportional to input size which is expected.',
    },
    bestPractices: {
      score: 75,
      feedback:
        'Good use of const/let. Consider using early returns for edge cases. The solution could benefit from TypeScript type annotations for better maintainability.',
    },
  },
  strengths: [
    'Optimal O(n) time complexity using hash map',
    'Clean variable naming with descriptive identifiers',
    'Handles the basic edge case of empty input',
    'Single-pass solution avoids unnecessary iterations',
  ],
  improvements: [
    'Add input validation for edge cases (null, undefined)',
    'Consider using TypeScript for type safety',
    'Add JSDoc comments for function documentation',
    'Extract magic numbers into named constants',
  ],
  timeComplexity: 'O(n) — Single pass through the array with O(1) hash map lookups',
  spaceComplexity: 'O(n) — Hash map stores at most n elements in the worst case',
};

const categoryInfo = {
  codeQuality: { label: 'Code Quality', icon: CheckCircle2, color: 'emerald' },
  readability: { label: 'Readability', icon: BookOpen, color: 'blue' },
  performance: { label: 'Performance', icon: Zap, color: 'violet' },
  bestPractices: { label: 'Best Practices', icon: Award, color: 'amber' },
};

function CircularProgress({
  score,
  size = 120,
}: {
  score: number;
  size?: number;
}) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const scoreColor =
    score >= 80
      ? 'text-emerald-500'
      : score >= 60
        ? 'text-amber-500'
        : 'text-rose-500';

  const strokeColor =
    score >= 80
      ? 'stroke-emerald-500'
      : score >= 60
        ? 'stroke-amber-500'
        : 'stroke-rose-500';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="rotate-[-90deg]" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="fill-none stroke-slate-800"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className={cn('fill-none', strokeColor)}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className={cn('text-3xl font-bold', scoreColor)}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {score}
        </motion.span>
        <span className="text-xs text-slate-400">/ 100</span>
      </div>
    </div>
  );
}

function ScoreBar({
  score,
  color,
  delay = 0,
}: {
  score: number;
  color: string;
  delay?: number;
}) {
  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    violet: 'bg-violet-500',
    amber: 'bg-amber-500',
  };

  return (
    <div className="h-2 flex-1 rounded-full bg-slate-800">
      <motion.div
        className={cn('h-full rounded-full', colorClasses[color] ?? 'bg-violet-500')}
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, ease: 'easeOut', delay }}
      />
    </div>
  );
}

export default function CodeReview({ isOpen, onClose }: CodeReviewProps) {
  const [review] = useState<ReviewData>(MOCK_REVIEW);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-4 z-50 mx-auto max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2xl backdrop-blur-xl sm:inset-8 md:inset-y-12"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/90 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-cyan-500">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Code Review
                  </h2>
                  <p className="text-xs text-slate-400">
                    AI-powered analysis of your submission
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Overall Score */}
              <motion.div
                className="mb-8 flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <CircularProgress score={review.overallScore} />
                <p className="mt-3 text-sm font-medium text-slate-300">
                  Overall Score
                </p>
                <p className="text-xs text-slate-500">
                  {review.overallScore >= 80
                    ? 'Great job! Your code is well-written.'
                    : review.overallScore >= 60
                      ? 'Good effort! Some areas to improve.'
                      : 'Keep practicing! Review the feedback below.'}
                </p>
              </motion.div>

              {/* Category Scores */}
              <div className="mb-8 space-y-4">
                <h3 className="text-sm font-semibold text-white">
                  Category Breakdown
                </h3>
                {(
                  Object.keys(review.categories) as Array<
                    keyof typeof review.categories
                  >
                ).map((key, index) => {
                  const cat = review.categories[key];
                  const info = categoryInfo[key];
                  const Icon = info.icon;

                  return (
                    <motion.div
                      key={key}
                      className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-slate-400" />
                          <span className="text-sm font-medium text-slate-200">
                            {info.label}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-white">
                          {cat.score}
                        </span>
                      </div>
                      <ScoreBar
                        score={cat.score}
                        color={info.color}
                        delay={0.5 + index * 0.1}
                      />
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {cat.feedback}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Strengths */}
              <motion.div
                className="mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="mb-3 text-sm font-semibold text-emerald-400">
                  ✅ Strengths
                </h3>
                <div className="space-y-2">
                  {review.strengths.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                      <span className="text-xs text-emerald-200">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Improvements */}
              <motion.div
                className="mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <h3 className="mb-3 text-sm font-semibold text-amber-400">
                  ⚠️ Areas for Improvement
                </h3>
                <div className="space-y-2">
                  {review.improvements.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
                      <span className="text-xs text-amber-200">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Complexity Analysis */}
              <motion.div
                className="grid grid-cols-2 gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
              >
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                  <div className="mb-1 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-violet-400" />
                    <span className="text-xs font-semibold text-slate-300">
                      Time Complexity
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {review.timeComplexity}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                  <div className="mb-1 flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-cyan-400" />
                    <span className="text-xs font-semibold text-slate-300">
                      Space Complexity
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {review.spaceComplexity}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
