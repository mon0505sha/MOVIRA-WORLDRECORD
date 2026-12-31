export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type DanceRegion = 'South Asia' | 'Europe' | 'Americas' | 'Oceania';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface FootPosition {
  x: number; // -1.0 (left) to +1.0 (right)
  y: number; // -1.0 (front) to +1.0 (back)
  isLifted?: boolean;
}

export interface StepCountCue {
  countLabel: string;
  footAction: string;
  leftFoot: FootPosition;
  rightFoot: FootPosition;
  armCue: string;
  isAccented?: boolean;
}

export interface DanceStep {
  id: string;
  title: string;
  durationMinutes: number;
  difficulty: DifficultyLevel;
  summary: string;
  postureCue: string;
  armAndHandCue: string;
  commonMistake: string;
  proTip: string;
  counts: StepCountCue[];
}

export interface FolkDance {
  id: string;
  name: string;
  origin: string;
  country: string;
  region: DanceRegion;
  tagline: string;
  description: string;
  culturalHistory: string;
  traditionalAttire: string;
  instruments: string[];
  culturalImportance: string;
  interestingFacts: string[];
  rhythmMeter: string;
  defaultBpm: number;
  difficulty: DifficultyLevel;
  accentColor: string;
  secondaryColor: string;
  steps: DanceStep[];
}

export interface PracticeLogEntry {
  id: string;
  danceId: string;
  danceName: string;
  minutes: number;
  notes: string;
  timestamp: string;
}

export type QuizCategory = 'Tamil Folk & Classical' | 'Indian Folk' | 'World Folk & Rhythms';

export interface FolkQuizQuestion {
  id: string;
  danceId: string;
  category: QuizCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
