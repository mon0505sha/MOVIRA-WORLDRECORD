import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';
import type { FolkQuizQuestion, PracticeLogEntry } from '../models/danceModels';

export interface DailyActivityItem {
  id: string;
  title: string;
  rewardXp: number;
  completed: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  color: string;
  unlocked: boolean;
}

export function getTodayIsoDate(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Deterministically selects today's Daily Dance Question based on calendar date.
 */
export function getDailyDanceQuestion(date = new Date()): FolkQuizQuestion {
  const dayNumber = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
  const index = Math.abs(dayNumber) % FOLK_QUIZ_QUESTIONS.length;
  return FOLK_QUIZ_QUESTIONS[index];
}

export function getDailyActivities(params: {
  todayIso: string;
  completedDailyDates: string[];
  practiceLogs: PracticeLogEntry[];
  completedStepIds: string[];
}): DailyActivityItem[] {
  const todayMinutes = params.practiceLogs
    .filter((l) => l.timestamp.slice(0, 10) === params.todayIso)
    .reduce((sum, l) => sum + l.minutes, 0);

  return [
    {
      id: 'daily_question',
      title: 'Answer today’s Daily Dance Question',
      rewardXp: 30,
      completed: params.completedDailyDates.includes(params.todayIso),
    },
    {
      id: 'daily_practice_10m',
      title: 'Log 10+ minutes of folk practice today',
      rewardXp: 50,
      completed: todayMinutes >= 10,
    },
    {
      id: 'daily_master_step',
      title: 'Master at least 1 dance step',
      rewardXp: 50,
      completed: params.completedStepIds.length >= 1,
    },
  ];
}

const TAMIL_DANCE_IDS = new Set([
  'bharathanatyam',
  'karagattam',
  'kummi',
  'kolattam',
  'oyilattam',
  'mayilattam',
]);

export function getAchievementBadges(params: {
  completedStepIds: string[];
  completedDailyDates: string[];
  totalPracticeMinutes: number;
  quizBestScore: number;
}): AchievementBadge[] {
  const tamilSteps = FOLK_DANCE_CATALOG.filter((d) => TAMIL_DANCE_IDS.has(d.id)).flatMap((d) =>
    d.steps.map((s) => s.id),
  );
  const hasTamilMastery = params.completedStepIds.some((id) => tamilSteps.includes(id));

  return [
    {
      id: 'badge_first_step',
      title: 'First Step',
      description: 'Master your first dance step in Movira.',
      color: '#2A7B4C',
      unlocked: params.completedStepIds.length >= 1,
    },
    {
      id: 'badge_daily_challenger',
      title: 'Daily Challenger',
      description: 'Complete a Daily Dance Question challenge.',
      color: '#D96B27',
      unlocked: params.completedDailyDates.length >= 1,
    },
    {
      id: 'badge_rhythm_keeper',
      title: 'Rhythm Keeper',
      description: 'Log 30+ minutes of folk dance practice.',
      color: '#284B7E',
      unlocked: params.totalPracticeMinutes >= 30,
    },
    {
      id: 'badge_tamil_heritage',
      title: 'Tamil Heritage Explorer',
      description: 'Master a step from Tamil folk or classical traditions.',
      color: '#A61C3C',
      unlocked: hasTamilMastery,
    },
    {
      id: 'badge_quiz_scholar',
      title: 'Quiz Scholar',
      description: 'Score 5 or more in the Folk Dance Quiz.',
      color: '#8E24AA',
      unlocked: params.quizBestScore >= 5,
    },
    {
      id: 'badge_folk_maestro',
      title: 'Folk Maestro',
      description: 'Master 10 or more dance steps across traditions.',
      color: '#DF8626',
      unlocked: params.completedStepIds.length >= 10,
    },
  ];
}
