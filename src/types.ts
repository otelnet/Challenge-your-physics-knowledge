export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  category: string;
  difficulty: DifficultyLevel;
  formula?: string;
  hint?: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
  badgeColor: string;
  questionCount: number;
}

export interface QuizSettings {
  timePerQuestion: number; // default 30
  passThresholdPercent: number; // default 70
  soundEnabled: boolean;
  autoNext: boolean;
}

export interface UserAnswer {
  questionId: string;
  questionText: string;
  options: string[];
  selectedOptionIndex: number | null; // null if timed out
  correctAnswerIndex: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
  pointsEarned: number;
  explanation: string;
  usedHint?: boolean;
  hintPenalty?: number;
}

export interface QuizResult {
  id: string;
  categoryName: string;
  score: number;
  maxPossibleScore: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  passThresholdPercent: number;
  accuracyPercentage: number;
  highestStreak: number;
  timeSpentTotalSeconds: number;
  userAnswers: UserAnswer[];
  timestamp: number;
}

export type ActiveView = 'home' | 'quiz' | 'results' | 'review' | 'custom-ai' | 'history';
