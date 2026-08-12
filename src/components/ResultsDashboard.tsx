import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Trophy,
  XCircle,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  Sparkles,
  Award,
  ArrowRight,
  Zap,
  Target,
  Clock,
  Flame,
  Home,
} from 'lucide-react';
import { QuizResult } from '../types';
import { soundManager } from '../utils/soundEffects';

interface ResultsDashboardProps {
  result: QuizResult;
  soundEnabled: boolean;
  onRetry: () => void;
  onReview: () => void;
  onHome: () => void;
  onCustomAI: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  result,
  soundEnabled,
  onRetry,
  onReview,
  onHome,
  onCustomAI,
}) => {
  const {
    categoryName,
    score,
    maxPossibleScore,
    correctCount,
    totalQuestions,
    passed,
    passThresholdPercent,
    accuracyPercentage,
    highestStreak,
    timeSpentTotalSeconds,
  } = result;

  // Sound trigger on results screen mount
  useEffect(() => {
    if (passed) {
      soundManager.playVictory(soundEnabled);
    } else {
      soundManager.playDefeat(soundEnabled);
    }
  }, [passed, soundEnabled]);

  // Star calculation
  let starCount = 0;
  if (accuracyPercentage >= 90) starCount = 3;
  else if (accuracyPercentage >= passThresholdPercent) starCount = 2;
  else if (accuracyPercentage >= 50) starCount = 1;

  const timedOutCount = result.userAnswers.filter((a) => a.selectedOptionIndex === null).length;
  const incorrectCount = totalQuestions - correctCount - timedOutCount;

  return (
    <div id="results-dashboard-container" className="w-full max-w-4xl mx-auto space-y-6">
      {/* Pass / Fail Banner */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`w-full rounded-3xl p-6 sm:p-8 border shadow-2xl relative overflow-hidden text-center ${
          passed
            ? 'bg-gradient-to-b from-slate-900 via-emerald-950/40 to-slate-900 border-emerald-500/50 shadow-emerald-500/10'
            : 'bg-gradient-to-b from-slate-900 via-rose-950/40 to-slate-900 border-rose-500/50 shadow-rose-500/10'
        }`}
      >
        {/* Pass/Fail Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 font-black uppercase text-xs tracking-wider shadow-md">
          {passed ? (
            <span className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 flex items-center gap-1.5 px-3 py-1 rounded-full border">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> PASSED (Required: {passThresholdPercent}%)
            </span>
          ) : (
            <span className="bg-rose-500/20 text-rose-300 border-rose-500/40 flex items-center gap-1.5 px-3 py-1 rounded-full border">
              <XCircle className="w-4 h-4 text-rose-400" /> FAILED (Required: {passThresholdPercent}%)
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
          {passed ? 'Congratulations! Quiz Passed' : 'Quiz Not Passed'}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-6">
          {passed
            ? `Fantastic work! You demonstrated solid mastery in ${categoryName}.`
            : `You scored ${accuracyPercentage}%. You need at least ${passThresholdPercent}% to pass this physics topic. Review your mistakes and try again!`}
        </p>

        {/* Star Rating Display */}
        <div className="flex justify-center items-center gap-2 mb-8">
          {[1, 2, 3].map((star) => (
            <motion.div
              key={star}
              initial={{ scale: 0 }}
              animate={{ scale: star <= starCount ? 1 : 0.8 }}
              transition={{ delay: 0.2 + star * 0.1, type: 'spring' }}
            >
              <Award
                className={`w-10 h-10 sm:w-12 sm:h-12 ${
                  star <= starCount
                    ? 'text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.6)]'
                    : 'text-slate-700'
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Big Score Numbers */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 max-w-lg mx-auto grid grid-cols-2 gap-4">
          <div className="text-center border-r border-slate-800 pr-2">
            <span className="text-xs uppercase font-bold text-slate-400 block mb-1">
              Final Score
            </span>
            <div className="text-3xl sm:text-4xl font-black text-indigo-400">
              {score}
              <span className="text-xs text-slate-500 font-normal"> / {maxPossibleScore}</span>
            </div>
          </div>
          <div className="text-center pl-2">
            <span className="text-xs uppercase font-bold text-slate-400 block mb-1">
              Accuracy
            </span>
            <div
              className={`text-3xl sm:text-4xl font-black ${
                passed ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {accuracyPercentage}%
            </div>
          </div>
        </div>
      </motion.div>

      {/* Metrics Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Correct Count */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Correct</span>
            <span className="text-lg font-black text-white">
              {correctCount} <span className="text-xs font-normal text-slate-400">/ {totalQuestions}</span>
            </span>
          </div>
        </div>

        {/* Incorrect Count */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
            <XCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Incorrect / Timeout</span>
            <span className="text-lg font-black text-white">
              {incorrectCount + timedOutCount}
            </span>
          </div>
        </div>

        {/* Streak */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Best Streak</span>
            <span className="text-lg font-black text-white">{highestStreak}x</span>
          </div>
        </div>

        {/* Time Spent */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Time Spent</span>
            <span className="text-lg font-black text-white">{timeSpentTotalSeconds}s</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button
          id="btn-review-answers"
          onClick={onReview}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md"
        >
          <BookOpen className="w-4 h-4 text-indigo-400" />
          <span>Review Answers & Explanations</span>
        </button>

        <button
          id="btn-retry-quiz"
          onClick={onRetry}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/30"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retry Quiz</span>
        </button>

        <button
          id="btn-home-categories"
          onClick={onHome}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-5 py-3 rounded-xl font-bold text-sm transition-all"
        >
          <Home className="w-4 h-4 text-cyan-400" />
          <span>Choose New Topic</span>
        </button>

        <button
          id="btn-ai-gen-custom"
          onClick={onCustomAI}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-cyan-600/20"
        >
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>Generate AI Quiz</span>
        </button>
      </div>
    </div>
  );
};
