import React from 'react';
import { motion } from 'motion/react';
import {
  Zap,
  Sparkles,
  Flame,
  Atom,
  Globe,
  Waves,
  ArrowRight,
  Clock,
  Award,
  BookOpen,
} from 'lucide-react';
import { QuizCategory, DifficultyLevel } from '../types';
import { PHYSICS_CATEGORIES } from '../data/physicsQuestions';

interface CategorySelectionProps {
  onSelectCategory: (categoryId: string, difficulty: DifficultyLevel) => void;
  onOpenCustomAI: () => void;
  selectedDifficulty: DifficultyLevel;
  setSelectedDifficulty: (diff: DifficultyLevel) => void;
}

export const CategorySelection: React.FC<CategorySelectionProps> = ({
  onSelectCategory,
  onOpenCustomAI,
  selectedDifficulty,
  setSelectedDifficulty,
}) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Flame':
        return <Flame className="w-6 h-6" />;
      case 'Atom':
        return <Atom className="w-6 h-6" />;
      case 'Globe':
        return <Globe className="w-6 h-6" />;
      case 'Waves':
        return <Waves className="w-6 h-6" />;
      default:
        return <BookOpen className="w-6 h-6" />;
    }
  };

  return (
    <div id="category-selection-container" className="space-y-8 max-w-6xl mx-auto">
      {/* Hero Welcome Banner */}
      <div className="relative bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>30-Second Question Timers</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Challenge Your Physics Knowledge
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Answer interactive multiple-choice questions with 30s timers, real-time score tracking, immediate scientific explanations, and pass/fail evaluation.
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/80">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>30s Countdown per Question</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/80">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Pass/Fail Score Analysis</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/80">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Gemini AI Custom Quizzes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Difficulty Selector Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-md">
        <div>
          <h3 className="text-sm font-bold text-white">Select Challenge Difficulty</h3>
          <p className="text-xs text-slate-400">Applies to curated physics topics</p>
        </div>

        <div className="flex items-center gap-2">
          {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((diff) => (
            <button
              key={diff}
              id={`btn-difficulty-${diff}`}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider border transition-all ${
                selectedDifficulty === diff
                  ? diff === 'easy'
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/30'
                    : diff === 'medium'
                    ? 'bg-amber-600 border-amber-500 text-white shadow-md shadow-amber-600/30'
                    : 'bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-600/30'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PHYSICS_CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.id}
            id={`category-card-${cat.id}`}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectCategory(cat.id, selectedDifficulty)}
            className="bg-slate-900 border border-slate-800 hover:border-indigo-500/60 rounded-3xl p-6 shadow-xl cursor-pointer transition-all duration-300 group relative overflow-hidden flex flex-col justify-between"
          >
            {/* Top Icon Banner */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${cat.badgeColor} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {getCategoryIcon(cat.iconName)}
              </div>

              <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                {cat.questionCount} Questions
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-2 mb-6">
              <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                {cat.description}
              </p>
            </div>

            {/* Start Button Link */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-indigo-400 group-hover:text-cyan-300 transition-colors">
              <span>Start {selectedDifficulty.toUpperCase()} Quiz</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}

        {/* AI Custom Quiz Generator Special Card */}
        <motion.div
          id="category-card-ai-custom"
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenCustomAI}
          className="bg-gradient-to-br from-indigo-950/80 via-slate-900 to-cyan-950/60 border border-indigo-500/40 hover:border-cyan-400 rounded-3xl p-6 shadow-xl cursor-pointer transition-all duration-300 group relative overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
              </div>

              <span className="text-xs font-bold text-yellow-300 bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-full">
                Gemini AI
              </span>
            </div>

            <div className="space-y-2 mb-6">
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                AI Custom Physics Quiz
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Generate tailored multiple-choice physics quizzes on any custom topic or sub-field (e.g. Quantum Computing, Aerodynamics).
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-indigo-500/30 flex items-center justify-between text-xs font-bold text-cyan-300 group-hover:text-white transition-colors">
            <span>Generate Prompt</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
