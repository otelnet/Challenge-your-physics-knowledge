import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  X,
  CheckCircle2,
  XCircle,
  ClockAlert,
  Info,
  Filter,
  RotateCcw,
  Lightbulb,
} from 'lucide-react';
import { UserAnswer } from '../types';

interface ReviewModalProps {
  userAnswers: UserAnswer[];
  onClose: () => void;
  onRetry: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  userAnswers,
  onClose,
  onRetry,
}) => {
  const [filter, setFilter] = useState<'all' | 'incorrect' | 'correct'>('all');

  const filteredAnswers = userAnswers.filter((item) => {
    if (filter === 'correct') return item.isCorrect;
    if (filter === 'incorrect') return !item.isCorrect;
    return true;
  });

  return (
    <div id="review-modal-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-900/90 sticky top-0 z-10">
          <div>
            <h3 className="text-xl font-extrabold text-white">Question Review</h3>
            <p className="text-xs text-slate-400">
              Analyze your answers and read the physics explanations
            </p>
          </div>

          <button
            id="btn-close-review-modal"
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="px-5 py-3 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-semibold">Filter:</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              All ({userAnswers.length})
            </button>
            <button
              onClick={() => setFilter('incorrect')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                filter === 'incorrect'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              Incorrect ({userAnswers.filter((a) => !a.isCorrect).length})
            </button>
            <button
              onClick={() => setFilter('correct')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                filter === 'correct'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              Correct ({userAnswers.filter((a) => a.isCorrect).length})
            </button>
          </div>
        </div>

        {/* Answers List */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {filteredAnswers.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No questions found for this filter.
            </div>
          ) : (
            filteredAnswers.map((item, idx) => {
              const isTimedOut = item.selectedOptionIndex === null;

              return (
                <div
                  key={item.questionId || idx}
                  className={`p-5 rounded-2xl border ${
                    item.isCorrect
                      ? 'bg-slate-900/60 border-emerald-500/30'
                      : 'bg-slate-900/60 border-rose-500/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Question {idx + 1}
                      </span>
                      {item.usedHint && (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full flex items-center gap-1">
                          <Lightbulb className="w-3 h-3 text-amber-400" />
                          Hint Used (-{item.hintPenalty || 25} pts)
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${
                        item.isCorrect
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : isTimedOut
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      }`}
                    >
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct (+{item.pointsEarned} pts)
                        </>
                      ) : isTimedOut ? (
                        <>
                          <ClockAlert className="w-3.5 h-3.5" /> Timed Out
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> Incorrect
                        </>
                      )}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-white mb-4">
                    {item.questionText}
                  </h4>

                  {/* Options List */}
                  <div className="space-y-2 mb-4">
                    {item.options.map((opt, optIdx) => {
                      const isCorrectOpt = optIdx === item.correctAnswerIndex;
                      const isUserSelected = optIdx === item.selectedOptionIndex;

                      let optStyle = 'bg-slate-950/60 border-slate-800 text-slate-400';
                      if (isCorrectOpt) {
                        optStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                      } else if (isUserSelected && !isCorrectOpt) {
                        optStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 font-semibold';
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 ${optStyle}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-bold text-xs uppercase opacity-75">
                              {['A', 'B', 'C', 'D'][optIdx]}.
                            </span>
                            <span>{opt}</span>
                          </div>

                          {isCorrectOpt && (
                            <span className="text-[10px] uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                              Correct Answer
                            </span>
                          )}
                          {isUserSelected && !isCorrectOpt && (
                            <span className="text-[10px] uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded font-bold">
                              Your Answer
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation box */}
                  <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-2.5 text-xs text-slate-300">
                    <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-indigo-300 font-semibold block mb-0.5">
                        Scientific Explanation:
                      </strong>
                      <p className="leading-relaxed">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between gap-4">
          <button
            id="btn-review-close"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-colors"
          >
            Close Review
          </button>

          <button
            id="btn-review-retry"
            onClick={() => {
              onClose();
              onRetry();
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-colors shadow-md shadow-indigo-600/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry This Quiz</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
