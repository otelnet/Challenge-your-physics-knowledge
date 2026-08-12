import React from 'react';
import { motion } from 'motion/react';
import { Flame, Trophy, HelpCircle } from 'lucide-react';

interface AnimatedProgressBarProps {
  currentIndex: number;
  totalQuestions: number;
  score: number;
  streak: number;
  categoryName: string;
}

export const AnimatedProgressBar: React.FC<AnimatedProgressBarProps> = ({
  currentIndex,
  totalQuestions,
  score,
  streak,
  categoryName,
}) => {
  const progressPercent = Math.min(
    Math.round(((currentIndex + 1) / totalQuestions) * 100),
    100
  );

  return (
    <div id="quiz-progress-header" className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-sm mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        {/* Left: Category & Question Counter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 font-bold text-xs">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 block">
              {categoryName}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold text-white">
                Question {currentIndex + 1}
              </span>
              <span className="text-sm font-semibold text-slate-400">
                of {totalQuestions}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Score & Streak Stats */}
        <div className="flex items-center gap-3 sm:gap-4 ml-auto">
          {/* Streak Counter */}
          {streak > 1 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-1.5 bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-amber-500/40 text-amber-300 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm shadow-amber-500/10"
            >
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>{streak}x Streak!</span>
            </motion.div>
          )}

          {/* Running Score */}
          <div className="flex items-center gap-2 bg-slate-800/90 border border-slate-700/80 px-3.5 py-1.5 rounded-xl shadow-inner">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold leading-none">
                Score
              </span>
              <span className="text-sm font-black text-white leading-tight">
                {score} <span className="text-xs font-normal text-slate-400">pts</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Animated Bar Track */}
      <div className="space-y-1.5">
        <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50 shadow-inner relative">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-teal-400 rounded-full relative shadow-md shadow-cyan-500/30"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {/* Animated shimmer highlight */}
            <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
          </motion.div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 px-1">
          <span>Progress</span>
          <span className="text-indigo-300 font-bold">{progressPercent}% Completed</span>
        </div>
      </div>
    </div>
  );
};
