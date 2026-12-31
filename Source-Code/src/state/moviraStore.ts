import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { FolkDance, PracticeLogEntry, ThemePreference } from '../models/danceModels';

const STORAGE_KEYS = {
  completedSteps: 'movira_completed_steps',
  completedDailyDates: 'movira_daily_dates',
  enrolledDances: 'movira_enrolled_dances',
  recentVideos: 'movira_recent_videos',
  bookmarks: 'movira_bookmarks',
  favoriteVideos: 'movira_fav_videos',
  favoritePhotos: 'movira_fav_photos',
  favoriteSteps: 'movira_fav_steps',
  practiceLogs: 'movira_practice_logs',
  lastDanceId: 'movira_last_dance_id',
  quizBest: 'movira_quiz_best',
  theme: 'movira_theme_mode',
} as const;

export interface MoviraStateSnapshot {
  completedStepIds: string[];
  completedDailyDates: string[];
  enrolledDanceIds: string[];
  recentlyWatchedVideoIds: string[];
  bookmarkedDanceIds: string[];
  favoriteVideoIds: string[];
  favoritePhotoIds: string[];
  favoriteStepIds: string[];
  practiceLogs: PracticeLogEntry[];
  lastDanceId: string | null;
  quizBestScore: number;
  themePreference: ThemePreference;
}

export function loadInitialState(): MoviraStateSnapshot {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {
      completedStepIds: [],
      completedDailyDates: [],
      enrolledDanceIds: ['bharathanatyam', 'bhangra'],
      recentlyWatchedVideoIds: [],
      bookmarkedDanceIds: [],
      favoriteVideoIds: [],
      favoritePhotoIds: [],
      favoriteStepIds: [],
      practiceLogs: [],
      lastDanceId: null,
      quizBestScore: 0,
      themePreference: 'system',
    };
  }

  const readJson = <T,>(key: string, fallback: T): T => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  };

  const completedStepIds = readJson<string[]>(STORAGE_KEYS.completedSteps, []);
  const completedDailyDates = readJson<string[]>(STORAGE_KEYS.completedDailyDates, []);
  const enrolledDanceIds = readJson<string[]>(STORAGE_KEYS.enrolledDances, ['bharathanatyam', 'bhangra']);
  const recentlyWatchedVideoIds = readJson<string[]>(STORAGE_KEYS.recentVideos, []);
  const bookmarkedDanceIds = readJson<string[]>(STORAGE_KEYS.bookmarks, []);
  const favoriteVideoIds = readJson<string[]>(STORAGE_KEYS.favoriteVideos, []);
  const favoritePhotoIds = readJson<string[]>(STORAGE_KEYS.favoritePhotos, []);
  const favoriteStepIds = readJson<string[]>(STORAGE_KEYS.favoriteSteps, []);
  const practiceLogs = readJson<PracticeLogEntry[]>(STORAGE_KEYS.practiceLogs, []);
  const lastDanceId = window.localStorage.getItem(STORAGE_KEYS.lastDanceId);
  const quizBestScore = Number(window.localStorage.getItem(STORAGE_KEYS.quizBest) ?? '0') || 0;
  const rawTheme = window.localStorage.getItem(STORAGE_KEYS.theme);
  const themePreference: ThemePreference =
    rawTheme === 'light' || rawTheme === 'dark' ? rawTheme : 'system';

  return {
    completedStepIds,
    completedDailyDates,
    enrolledDanceIds,
    recentlyWatchedVideoIds,
    bookmarkedDanceIds,
    favoriteVideoIds,
    favoritePhotoIds,
    favoriteStepIds,
    practiceLogs,
    lastDanceId,
    quizBestScore,
    themePreference,
  };
}

export function persistState(snapshot: MoviraStateSnapshot): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.completedSteps, JSON.stringify(snapshot.completedStepIds));
    window.localStorage.setItem(STORAGE_KEYS.completedDailyDates, JSON.stringify(snapshot.completedDailyDates));
    window.localStorage.setItem(STORAGE_KEYS.enrolledDances, JSON.stringify(snapshot.enrolledDanceIds));
    window.localStorage.setItem(STORAGE_KEYS.recentVideos, JSON.stringify(snapshot.recentlyWatchedVideoIds));
    window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(snapshot.bookmarkedDanceIds));
    window.localStorage.setItem(STORAGE_KEYS.favoriteVideos, JSON.stringify(snapshot.favoriteVideoIds));
    window.localStorage.setItem(STORAGE_KEYS.favoritePhotos, JSON.stringify(snapshot.favoritePhotoIds));
    window.localStorage.setItem(STORAGE_KEYS.favoriteSteps, JSON.stringify(snapshot.favoriteStepIds));
    window.localStorage.setItem(STORAGE_KEYS.practiceLogs, JSON.stringify(snapshot.practiceLogs));
    if (snapshot.lastDanceId) {
      window.localStorage.setItem(STORAGE_KEYS.lastDanceId, snapshot.lastDanceId);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.lastDanceId);
    }
    window.localStorage.setItem(STORAGE_KEYS.quizBest, String(snapshot.quizBestScore));
    window.localStorage.setItem(STORAGE_KEYS.theme, snapshot.themePreference);
  } catch {
    // Ignore quota errors in restricted storage environments.
  }
}

export function clearPersistedProgress(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  Object.values(STORAGE_KEYS).forEach((k) => {
    if (k !== STORAGE_KEYS.theme) {
      window.localStorage.removeItem(k);
    }
  });
}

export function computeTotalSteps(): number {
  return FOLK_DANCE_CATALOG.reduce((sum, d) => sum + d.steps.length, 0);
}

export function computeDanceProgress(dance: FolkDance, completedStepIds: string[]): number {
  if (dance.steps.length === 0) return 0;
  const done = dance.steps.filter((s) => completedStepIds.includes(s.id)).length;
  return done / dance.steps.length;
}

export function computeTotalPracticeMinutes(logs: PracticeLogEntry[]): number {
  return logs.reduce((sum, entry) => sum + entry.minutes, 0);
}

export function computeTotalXp(
  completedCount: number,
  practiceMinutes: number,
  quizBestScore: number,
  dailyChallengeCount = 0,
): number {
  return completedCount * 50 + practiceMinutes * 5 + quizBestScore * 20 + dailyChallengeCount * 30;
}

export function computeStreakDays(logs: PracticeLogEntry[]): number {
  if (logs.length === 0) return 0;
  const dayStrings = Array.from(
    new Set(logs.map((l) => l.timestamp.slice(0, 10))),
  ).sort((a, b) => (a > b ? -1 : 1));

  const today = new Date();
  const toIsoDay = (d: Date) => d.toISOString().slice(0, 10);
  const todayIso = toIsoDay(today);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayIso = toIsoDay(yesterday);

  if (dayStrings[0] !== todayIso && dayStrings[0] !== yesterdayIso) {
    return 0;
  }

  let streak = 1;
  for (let i = 0; i < dayStrings.length - 1; i++) {
    const curr = new Date(dayStrings[i]);
    const next = new Date(dayStrings[i + 1]);
    const diffDays = Math.round((curr.getTime() - next.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function prependUniqueId(list: string[], id: string, maxItems = 8): string[] {
  return [id, ...list.filter((item) => item !== id)].slice(0, maxItems);
}
