import React from 'react';
import { motion } from 'motion/react';
import { Clock, AlertTriangle } from 'lucide-react';

interface QuestionTimerRingProps {
  timeRemaining: number;
  totalTime: number;
  isAnswered: boolean;
}

export const QuestionTimerRing: React.FC<QuestionTimerRingProps> = ({
  timeRemaining,
  totalTime,
  isAnswered,
}) => {
  const fraction = timeRemaining / totalTime;
  const isWarning = timeRemaining <= 10 && timeRemaining > 5;
  const isCritical = timeRemaining <= 5;

  // Circle parameters
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - fraction * circumference;

  let colorClass = 'text-cyan-400 stroke-cyan-400';
  let badgeBg = 'bg-slate-800 text-slate-200 border-slate-700';

  if (isCritical) {
    colorClass = 'text-red-500 stroke-red-500';
    badgeBg = 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
  } else if (isWarning) {
    colorClass = 'text-amber-400 stroke-amber-400';
    badgeBg = 'bg-amber-500/20 text-amber-300 border-amber-500/40';
  }

  return (
    <div id="question-timer-container" className="flex items-center gap-3">
      {/* Radial Ring Timer */}
      <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
        <svg className="w-16 h-16 transform -rotate-90">
          {/* Background track */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="5"
            fill="transparent"
          />
          {/* Animated Countdown Circle */}
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            className={colorClass}
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            initial={false}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.3, ease: 'linear' }}
          />
        </svg>

        {/* Inner Number Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`text-base font-black tracking-tighter ${
              isCritical
                ? 'text-red-400 scale-110 animate-ping-once'
                : isWarning
                ? 'text-amber-300'
                : 'text-white'
            }`}
          >
            {timeRemaining}
            <span className="text-[10px] font-semibold text-slate-400">s</span>
          </span>
        </div>
      </div>

      {/* Timer Status Label */}
      <div className="hidden xs:block">
        <div
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold ${badgeBg}`}
        >
          {isCritical ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 animate-bounce" />
              <span>Time Running Out!</span>
            </>
          ) : isWarning ? (
            <>
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Hurry Up!</span>
            </>
          ) : (
            <>
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>30s Countdown</span>
            </>
          )}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          {isAnswered ? 'Time locked' : 'Answer before timer ends'}
        </p>
      </div>
    </div>
  );
};
