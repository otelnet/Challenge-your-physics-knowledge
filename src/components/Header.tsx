import React from 'react';
import { Atom, Volume2, VolumeX, Settings, History, Sparkles, Home } from 'lucide-react';
import { ActiveView, QuizSettings } from '../types';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  settings: QuizSettings;
  setSettings: React.Dispatch<React.SetStateAction<QuizSettings>>;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
  onOpenCustomAI: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  settings,
  setSettings,
  onOpenSettings,
  onOpenHistory,
  onOpenCustomAI,
}) => {
  const toggleSound = () => {
    setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  return (
    <header id="main-app-header" className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <button
          id="btn-header-home"
          onClick={() => setActiveView('home')}
          className="flex items-center gap-3 group text-left focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Atom className="w-6 h-6 text-indigo-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-slate-100 via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
                Aether Physics
              </h1>
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">
                Interactive Quiz
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Master Physics with 30s Timed Challenges</p>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {activeView !== 'home' && (
            <button
              id="btn-header-back-home"
              onClick={() => setActiveView('home')}
              className="flex items-center gap-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg border border-slate-700 transition-colors"
              title="Return to Category Select"
            >
              <Home className="w-4 h-4 text-indigo-400" />
              <span className="hidden md:inline">Topics</span>
            </button>
          )}

          <button
            id="btn-header-ai-gen"
            onClick={onOpenCustomAI}
            className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-3 py-2 rounded-lg shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
            <span className="hidden sm:inline">AI Custom Quiz</span>
          </button>

          <button
            id="btn-header-sound-toggle"
            onClick={toggleSound}
            className={`p-2 rounded-lg border transition-colors ${
              settings.soundEnabled
                ? 'bg-slate-800 border-slate-700 text-indigo-400 hover:bg-slate-700'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800'
            }`}
            title={settings.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            id="btn-header-history"
            onClick={onOpenHistory}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition-colors"
            title="View Past Quiz History"
          >
            <History className="w-4 h-4" />
          </button>

          <button
            id="btn-header-settings"
            onClick={onOpenSettings}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition-colors"
            title="Quiz Settings (Timer, Pass Threshold)"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
