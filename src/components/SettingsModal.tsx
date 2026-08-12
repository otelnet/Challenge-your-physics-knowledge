import React from 'react';
import { motion } from 'motion/react';
import { X, Settings, Volume2, VolumeX, Clock, Award, Check } from 'lucide-react';
import { QuizSettings } from '../types';

interface SettingsModalProps {
  settings: QuizSettings;
  setSettings: React.Dispatch<React.SetStateAction<QuizSettings>>;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  setSettings,
  onClose,
}) => {
  return (
    <div id="settings-modal-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-extrabold text-white">Quiz Settings</h3>
          </div>

          <button
            id="btn-close-settings-modal"
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Form */}
        <div className="p-6 space-y-6">
          {/* Time per Question */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              Time Limit Per Question
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 45, 60].map((seconds) => (
                <button
                  key={seconds}
                  onClick={() => setSettings((prev) => ({ ...prev, timePerQuestion: seconds }))}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                    settings.timePerQuestion === seconds
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {seconds}s
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Default is 30 seconds per question with urgent visual warning.
            </p>
          </div>

          {/* Pass Threshold */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              Passing Grade Threshold (%)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[50, 60, 70, 80].map((pct) => (
                <button
                  key={pct}
                  onClick={() => setSettings((prev) => ({ ...prev, passThresholdPercent: pct }))}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                    settings.passThresholdPercent === pct
                      ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/30'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Determines if your final results pass or fail the quiz.
            </p>
          </div>

          {/* Sound Effects */}
          <div className="flex items-center justify-between gap-4 p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3">
              {settings.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-indigo-400" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-500" />
              )}
              <div>
                <span className="text-sm font-bold text-white block">Sound Effects</span>
                <span className="text-xs text-slate-400">Audio chimes for answers & timer ticks</span>
              </div>
            </div>

            <button
              onClick={() =>
                setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                settings.soundEnabled ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-800 bg-slate-900 flex justify-end">
          <button
            id="btn-save-settings"
            onClick={onClose}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-colors shadow-md shadow-indigo-600/30"
          >
            Save Settings
          </button>
        </div>
      </motion.div>
    </div>
  );
};
