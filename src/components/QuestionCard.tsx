import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
  Info,
  ClockAlert,
  Zap,
  Lightbulb,
} from 'lucide-react';
import { QuizQuestion } from '../types';
import { QuestionTimerRing } from './QuestionTimerRing';

interface QuestionCardProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedOptionIndex: number | null;
  isAnswered: boolean;
  timeRemaining: number;
  totalTime: number;
  onSelectOption: (optionIndex: number) => void;
  onNextQuestion: () => void;
  autoNext: boolean;
  isHintRevealed: boolean;
  onRevealHint: () => void;
  hintPenaltyCost?: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionIndex,
  totalQuestions,
  selectedOptionIndex,
  isAnswered,
  timeRemaining,
  totalTime,
  onSelectOption,
  onNextQuestion,
  autoNext,
  isHintRevealed,
  onRevealHint,
  hintPenaltyCost = 25,
}) => {
  const [isHoveringNext, setIsHoveringNext] = useState(false);

  const isTimedOut = isAnswered && selectedOptionIndex === null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 40, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -40, scale: 0.98 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        id={`question-card-${questionIndex}`}
        className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-teal-400" />

        {/* Top Header: Metadata & Countdown Ring */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-800/80 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              {question.category}
            </span>
            <span
              className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                question.difficulty === 'easy'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : question.difficulty === 'medium'
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}
            >
              {question.difficulty}
            </span>
            {isHintRevealed && (
              <span className="text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hint Used
              </span>
            )}
          </div>

          {/* Countdown Timer Ring */}
          <QuestionTimerRing
            timeRemaining={timeRemaining}
            totalTime={totalTime}
            isAnswered={isAnswered}
          />
        </div>

        {/* Optional Physics Formula Banner */}
        {question.formula && (
          <div className="mb-4 p-3 bg-indigo-950/40 border border-indigo-800/50 rounded-xl flex items-center gap-3 text-indigo-200 text-xs sm:text-sm font-mono">
            <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong className="text-slate-400 font-sans">Formula Hint: </strong>
              {question.formula}
            </span>
          </div>
        )}

        {/* Question Text */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-relaxed mb-5">
          {question.question}
        </h2>

        {/* Hint Trigger / Hint Content Box */}
        {question.hint && (
          <div className="mb-6">
            {!isHintRevealed && !isAnswered ? (
              <div className="flex items-center justify-between gap-3 p-3.5 bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl transition-colors">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Stuck on this concept? Reveal a physics clue.</span>
                </div>

                <motion.button
                  id="btn-reveal-hint"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onRevealHint}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 border border-amber-500/50 text-amber-300 font-extrabold text-xs rounded-xl transition-all shadow-md shadow-amber-500/10 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  <span>Request Hint (-{hintPenaltyCost} pts)</span>
                </motion.button>
              </div>
            ) : isHintRevealed ? (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="p-4 bg-amber-950/30 border border-amber-500/40 rounded-2xl relative overflow-hidden"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 mt-0.5 border border-amber-500/30">
                    <Lightbulb className="w-4.5 h-4.5 text-amber-400" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                        Physics Concept Clue
                      </h4>
                      <span className="text-[10px] font-bold text-amber-300/90 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/30">
                        -{hintPenaltyCost} Pts Penalty Applied
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                      {question.hint}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </div>
        )}

        {/* Answer Options Grid */}
        <div className="grid grid-cols-1 gap-3.5 mb-8">
          {question.options.map((option, idx) => {
            const isSelected = selectedOptionIndex === idx;
            const isCorrectOption = idx === question.correctAnswerIndex;

            let cardStyle =
              'bg-slate-800/60 border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-indigo-500/60';
            let icon = null;

            if (isAnswered) {
              if (isCorrectOption) {
                cardStyle =
                  'bg-emerald-950/60 border-emerald-500 text-emerald-100 shadow-lg shadow-emerald-500/10';
                icon = <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
              } else if (isSelected && !isCorrectOption) {
                cardStyle =
                  'bg-rose-950/60 border-rose-500 text-rose-100 shadow-lg shadow-rose-500/10';
                icon = <XCircle className="w-5 h-5 text-rose-400 shrink-0" />;
              } else {
                cardStyle = 'bg-slate-900/40 border-slate-800/80 text-slate-500 opacity-60';
              }
            } else if (isSelected) {
              cardStyle =
                'bg-indigo-900/40 border-indigo-500 text-white shadow-md shadow-indigo-500/20';
            }

            const optionLetters = ['A', 'B', 'C', 'D'];

            return (
              <motion.button
                key={idx}
                id={`btn-option-${idx}`}
                disabled={isAnswered}
                onClick={() => onSelectOption(idx)}
                whileHover={!isAnswered ? { scale: 1.01 } : {}}
                whileTap={!isAnswered ? { scale: 0.99 } : {}}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 group ${cardStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-8 h-8 rounded-xl font-extrabold text-xs flex items-center justify-center transition-colors ${
                      isAnswered && isCorrectOption
                        ? 'bg-emerald-500 text-slate-950'
                        : isAnswered && isSelected && !isCorrectOption
                        ? 'bg-rose-500 text-slate-950'
                        : 'bg-slate-700/80 text-slate-300 group-hover:bg-indigo-600 group-hover:text-white'
                    }`}
                  >
                    {optionLetters[idx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-normal">
                    {option}
                  </span>
                </div>

                {icon}
              </motion.button>
            );
          })}
        </div>

        {/* Timeout Alert if Timed Out */}
        {isTimedOut && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-amber-950/40 border border-amber-500/40 rounded-2xl flex items-center gap-3 text-amber-300 text-xs sm:text-sm"
          >
            <ClockAlert className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <p className="font-bold">Time expired! ({totalTime}s limit reached)</p>
              <p className="text-slate-400 text-xs">
                No option was selected. The correct answer has been revealed below.
              </p>
            </div>
          </motion.div>
        )}

        {/* Scientific Explanation Drop-in */}
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: 10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8 p-5 bg-slate-950/80 border border-slate-800 rounded-2xl relative overflow-hidden"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                <Info className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1">
                  Scientific Explanation
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Next Question Navigation Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            {isAnswered ? (
              <span className="text-indigo-400 font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Ready for next question
              </span>
            ) : (
              <span>Select an option or wait for timer</span>
            )}
          </div>

          <motion.button
            id="btn-next-question"
            disabled={!isAnswered}
            onClick={onNextQuestion}
            onMouseEnter={() => setIsHoveringNext(true)}
            onMouseLeave={() => setIsHoveringNext(false)}
            whileHover={isAnswered ? { scale: 1.03 } : {}}
            whileTap={isAnswered ? { scale: 0.97 } : {}}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-sm shadow-xl transition-all duration-300 ${
              isAnswered
                ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-indigo-500/25 ring-2 ring-indigo-400/50 animate-pulse'
                : 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed'
            }`}
          >
            <span>
              {questionIndex === totalQuestions - 1 ? 'Finish & View Results' : 'Next Question'}
            </span>
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-200 ${
                isHoveringNext && isAnswered ? 'translate-x-1' : ''
              }`}
            />
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

