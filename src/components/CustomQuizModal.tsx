import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  X,
  Sparkles,
  Loader2,
  Atom,
  HelpCircle,
  AlertCircle,
} from 'lucide-react';
import { QuizQuestion, DifficultyLevel } from '../types';

interface CustomQuizModalProps {
  onClose: () => void;
  onQuestionsGenerated: (questions: QuizQuestion[], topicTitle: string) => void;
}

export const CustomQuizModal: React.FC<CustomQuizModalProps> = ({
  onClose,
  onQuestionsGenerated,
}) => {
  const [topic, setTopic] = useState('Astrophysics & Black Holes');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const presets = [
    'General Relativity & Black Holes',
    'Quantum Computing & Superconductors',
    'Thermodynamics & Heat Engines',
    'Electromagnetism & Particle Accelerators',
    'Fluid Dynamics & Aerodynamics',
    'Acoustics & Sound Physics',
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          difficulty,
          count,
        }),
      });

      const data = await response.json();

      if (!data.success || !data.questions || data.questions.length === 0) {
        throw new Error(data.error || 'Failed to generate custom quiz questions.');
      }

      onQuestionsGenerated(data.questions, topic.trim());
      onClose();
    } catch (err: any) {
      console.error('Error generating custom AI quiz:', err);
      setError(err.message || 'Server error generating quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-custom-modal-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between gap-4 bg-gradient-to-r from-indigo-950/50 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">AI Custom Quiz Generator</h3>
              <p className="text-xs text-slate-400">
                Powered by Gemini 3.6 Flash
              </p>
            </div>
          </div>

          <button
            id="btn-close-ai-modal"
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Topic Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Topic or Physics Concept
            </label>
            <input
              id="input-ai-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Thermodynamics, Dark Matter, Laser Physics..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {/* Quick Presets */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {presets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setTopic(preset)}
                  className="text-[11px] bg-slate-800/80 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700/80 transition-colors"
                >
                  + {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty & Count */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Difficulty
              </label>
              <select
                id="select-ai-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="easy">Easy (Fundamentals)</option>
                <option value="medium">Medium (Standard)</option>
                <option value="hard">Hard (Advanced STEM)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Number of Questions
              </label>
              <select
                id="select-ai-count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value={5}>5 Questions (Quick)</option>
                <option value={8}>8 Questions (Standard)</option>
                <option value={10}>10 Questions (Full)</option>
              </select>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-rose-950/50 border border-rose-500/40 rounded-xl text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800 bg-slate-900 flex items-center justify-end gap-3">
          <button
            id="btn-cancel-ai-gen"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>

          <button
            id="btn-submit-ai-gen"
            disabled={loading || !topic.trim()}
            onClick={handleGenerate}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-extrabold text-white transition-all shadow-lg ${
              loading || !topic.trim()
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-indigo-600/30'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Quiz...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>Generate AI Quiz</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
