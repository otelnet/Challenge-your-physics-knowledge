import React, { useState, useEffect, useRef } from 'react';
import { ActiveView, QuizQuestion, QuizResult, QuizSettings, UserAnswer, DifficultyLevel } from './types';
import { PHYSICS_CATEGORIES, CURATED_QUESTIONS } from './data/physicsQuestions';
import { soundManager } from './utils/soundEffects';
import { Header } from './components/Header';
import { CategorySelection } from './components/CategorySelection';
import { AnimatedProgressBar } from './components/AnimatedProgressBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ReviewModal } from './components/ReviewModal';
import { CustomQuizModal } from './components/CustomQuizModal';
import { SettingsModal } from './components/SettingsModal';
import { HistoryModal } from './components/HistoryModal';

export default function App() {
  // Navigation View & Modals
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isCustomAIOpen, setIsCustomAIOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // Settings
  const [settings, setSettings] = useState<QuizSettings>({
    timePerQuestion: 30, // 30 seconds required timer
    passThresholdPercent: 70, // Pass/fail threshold
    soundEnabled: true,
    autoNext: false,
  });

  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('medium');

  // History Log
  const [history, setHistory] = useState<QuizResult[]>(() => {
    try {
      const saved = localStorage.getItem('aether_quiz_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Active Quiz State
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentCategoryName, setCurrentCategoryName] = useState<string>('Physics');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [highestStreak, setHighestStreak] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(30);
  const [currentTimeLimit, setCurrentTimeLimit] = useState<number>(30);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isHintRevealed, setIsHintRevealed] = useState<boolean>(false);
  const [usedHintInCurrentQuestion, setUsedHintInCurrentQuestion] = useState<boolean>(false);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [quizStartTime, setQuizStartTime] = useState<number>(Date.now());
  const [activeResult, setActiveResult] = useState<QuizResult | null>(null);

  const getDifficultyTimeLimit = (diff: DifficultyLevel): number => {
    switch (diff) {
      case 'easy':
        return 40;
      case 'hard':
        return 20;
      case 'medium':
      default:
        return 30;
    }
  };

  const getDifficultyMultiplier = (diff: DifficultyLevel): number => {
    switch (diff) {
      case 'easy':
        return 1.0;
      case 'medium':
        return 1.5;
      case 'hard':
        return 2.0;
      default:
        return 1.0;
    }
  };

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('aether_quiz_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save quiz history', e);
    }
  }, [history]);

  // Timer Ref for Question Countdown
  useEffect(() => {
    if (activeView !== 'quiz' || isAnswered) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeExpired();
          return 0;
        }

        // Play subtle warning tick sound under 5s
        if (prev <= 6 && settings.soundEnabled) {
          soundManager.playTick(settings.soundEnabled);
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeView, isAnswered, currentIndex, settings.soundEnabled]);

  // Handle Timer Expiration (0s remaining)
  const handleTimeExpired = () => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedOptionIndex(null); // null represents timeout
    setStreak(0);
    soundManager.playWrong(settings.soundEnabled);

    const currentQ = questions[currentIndex];
    const answerLog: UserAnswer = {
      questionId: currentQ.id,
      questionText: currentQ.question,
      options: currentQ.options,
      selectedOptionIndex: null,
      correctAnswerIndex: currentQ.correctAnswerIndex,
      isCorrect: false,
      timeSpentSeconds: currentTimeLimit,
      pointsEarned: 0,
      explanation: currentQ.explanation,
      usedHint: usedHintInCurrentQuestion,
      hintPenalty: usedHintInCurrentQuestion ? 25 : 0,
    };

    setUserAnswers((prev) => [...prev, answerLog]);
  };

  // Start Curated Category Quiz
  const startCategoryQuiz = (categoryId: string, difficulty: DifficultyLevel) => {
    setSelectedDifficulty(difficulty);
    const rawQuestions = CURATED_QUESTIONS[categoryId] || CURATED_QUESTIONS['mechanics'];
    const catObj = PHYSICS_CATEGORIES.find((c) => c.id === categoryId);

    // Filter by chosen difficulty if available, otherwise fallback to all
    const filteredByDifficulty = rawQuestions.filter((q) => q.difficulty === difficulty);
    const questionsToUse = filteredByDifficulty.length > 0 ? filteredByDifficulty : rawQuestions;

    const timeLimit = getDifficultyTimeLimit(difficulty);
    setCurrentTimeLimit(timeLimit);
    setQuestions(questionsToUse);
    setCurrentCategoryName(catObj?.name || 'Physics');
    resetQuizState(questionsToUse.length, timeLimit);
  };

  // Start Custom AI Quiz
  const startCustomAIQuiz = (aiQuestions: QuizQuestion[], topicTitle: string) => {
    const aiDiff = aiQuestions[0]?.difficulty || selectedDifficulty;
    const timeLimit = getDifficultyTimeLimit(aiDiff);
    setCurrentTimeLimit(timeLimit);
    setQuestions(aiQuestions);
    setCurrentCategoryName(topicTitle);
    resetQuizState(aiQuestions.length, timeLimit);
  };

  const resetQuizState = (questionCount: number, timeLimit: number = currentTimeLimit) => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setHighestStreak(0);
    setTimeRemaining(timeLimit);
    setIsAnswered(false);
    setIsHintRevealed(false);
    setUsedHintInCurrentQuestion(false);
    setSelectedOptionIndex(null);
    setUserAnswers([]);
    setQuizStartTime(Date.now());
    setActiveResult(null);
    setActiveView('quiz');
  };

  // Request Hint Action
  const handleRequestHint = () => {
    if (isAnswered || isHintRevealed) return;
    setIsHintRevealed(true);
    setUsedHintInCurrentQuestion(true);
    soundManager.playHint(settings.soundEnabled);
  };

  // Handle Option Selection
  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered || activeView !== 'quiz') return;

    const currentQ = questions[currentIndex];
    const isCorrect = optionIndex === currentQ.correctAnswerIndex;
    const timeSpent = currentTimeLimit - timeRemaining;

    let pointsEarned = 0;
    let newStreak = streak;

    if (isCorrect) {
      newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > highestStreak) {
        setHighestStreak(newStreak);
      }

      // Calculate score = (base 100 + speed bonus up to 50) * difficulty multiplier * streak multiplier - hint penalty
      const difficultyMult = getDifficultyMultiplier(selectedDifficulty);
      const speedBonus = Math.round((timeRemaining / currentTimeLimit) * 50);
      const streakMultiplier = newStreak >= 3 ? 1.5 : newStreak >= 2 ? 1.2 : 1.0;
      const rawPoints = Math.round((100 + speedBonus) * difficultyMult * streakMultiplier);

      const hintPenalty = usedHintInCurrentQuestion ? 25 : 0;
      pointsEarned = Math.max(0, rawPoints - hintPenalty);

      setScore((prev) => prev + pointsEarned);
      soundManager.playCorrect(settings.soundEnabled);
    } else {
      setStreak(0);
      soundManager.playWrong(settings.soundEnabled);
    }

    setIsAnswered(true);
    setSelectedOptionIndex(optionIndex);

    const answerLog: UserAnswer = {
      questionId: currentQ.id,
      questionText: currentQ.question,
      options: currentQ.options,
      selectedOptionIndex: optionIndex,
      correctAnswerIndex: currentQ.correctAnswerIndex,
      isCorrect,
      timeSpentSeconds: timeSpent,
      pointsEarned,
      explanation: currentQ.explanation,
      usedHint: usedHintInCurrentQuestion,
      hintPenalty: usedHintInCurrentQuestion ? 25 : 0,
    };

    setUserAnswers((prev) => [...prev, answerLog]);
  };

  // Handle Transition to Next Question or Final Results
  const handleNextQuestion = () => {
    soundManager.playNext(settings.soundEnabled);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setTimeRemaining(currentTimeLimit);
      setIsAnswered(false);
      setIsHintRevealed(false);
      setUsedHintInCurrentQuestion(false);
      setSelectedOptionIndex(null);
    } else {
      // Quiz Finished - Compile Results & Pass/Fail Evaluation
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const totalQuestions = questions.length;
    const correctCount = userAnswers.filter((a) => a.isCorrect).length;
    const accuracyPercentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = accuracyPercentage >= settings.passThresholdPercent;
    const timeSpentTotalSeconds = Math.round((Date.now() - quizStartTime) / 1000);
    const maxPossibleScore = totalQuestions * 150 * 1.5; // Theoretical max with speed & streak

    const resultObj: QuizResult = {
      id: `res_${Date.now()}`,
      categoryName: currentCategoryName,
      score,
      maxPossibleScore: Math.round(maxPossibleScore),
      correctCount,
      totalQuestions,
      passed,
      passThresholdPercent: settings.passThresholdPercent,
      accuracyPercentage,
      highestStreak,
      timeSpentTotalSeconds,
      userAnswers,
      timestamp: Date.now(),
    };

    setActiveResult(resultObj);
    setHistory((prev) => [resultObj, ...prev.slice(0, 19)]); // Keep last 20 attempts
    setActiveView('results');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      {/* App Header */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        settings={settings}
        setSettings={setSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenCustomAI={() => setIsCustomAIOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {activeView === 'home' && (
          <CategorySelection
            onSelectCategory={startCategoryQuiz}
            onOpenCustomAI={() => setIsCustomAIOpen(true)}
            selectedDifficulty={selectedDifficulty}
            setSelectedDifficulty={setSelectedDifficulty}
          />
        )}

        {activeView === 'quiz' && questions.length > 0 && (
          <div className="space-y-6 max-w-3xl mx-auto">
            {/* Top Animated Progress Header */}
            <AnimatedProgressBar
              currentIndex={currentIndex}
              totalQuestions={questions.length}
              score={score}
              streak={streak}
              categoryName={currentCategoryName}
            />

            {/* Interactive Question Card */}
            <QuestionCard
              question={questions[currentIndex]}
              questionIndex={currentIndex}
              totalQuestions={questions.length}
              selectedOptionIndex={selectedOptionIndex}
              isAnswered={isAnswered}
              timeRemaining={timeRemaining}
              totalTime={currentTimeLimit}
              onSelectOption={handleSelectOption}
              onNextQuestion={handleNextQuestion}
              autoNext={settings.autoNext}
              isHintRevealed={isHintRevealed}
              onRevealHint={handleRequestHint}
            />
          </div>
        )}

        {activeView === 'results' && activeResult && (
          <ResultsDashboard
            result={activeResult}
            soundEnabled={settings.soundEnabled}
            onRetry={() => resetQuizState(questions.length)}
            onReview={() => setIsReviewOpen(true)}
            onHome={() => setActiveView('home')}
            onCustomAI={() => setIsCustomAIOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <p>© 2026 Aether Physics & Science Quiz Challenge. All rights reserved.</p>
      </footer>

      {/* Modals */}
      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          setSettings={setSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {isHistoryOpen && (
        <HistoryModal
          history={history}
          onClose={() => setIsHistoryOpen(false)}
          onClearHistory={() => setHistory([])}
        />
      )}

      {isCustomAIOpen && (
        <CustomQuizModal
          onClose={() => setIsCustomAIOpen(false)}
          onQuestionsGenerated={startCustomAIQuiz}
        />
      )}

      {isReviewOpen && activeResult && (
        <ReviewModal
          userAnswers={activeResult.userAnswers}
          onClose={() => setIsReviewOpen(false)}
          onRetry={() => {
            setIsReviewOpen(false);
            resetQuizState(questions.length);
          }}
        />
      )}
    </div>
  );
}
