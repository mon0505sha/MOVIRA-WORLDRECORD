import { describe, expect, it } from 'vitest';
import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';
import {
  computeDanceProgress,
  computeStreakDays,
  computeTotalPracticeMinutes,
  computeTotalSteps,
  computeTotalXp,
  prependUniqueId,
  toggleIdInList,
} from './moviraStore';

describe('Movira Folk Dance Catalog & Progress Store', () => {
  it('provides 17 authentic folk & classical dances and 12 quiz questions', () => {
    expect(FOLK_DANCE_CATALOG.length).toBe(17);
    expect(FOLK_QUIZ_QUESTIONS.length).toBe(12);
    expect(computeTotalSteps()).toBeGreaterThanOrEqual(30);
  });

  it('computes dance progress accurately', () => {
    const bhangra = FOLK_DANCE_CATALOG[0];
    expect(computeDanceProgress(bhangra, [])).toBe(0);
    expect(computeDanceProgress(bhangra, [bhangra.steps[0].id])).toBeCloseTo(
      1 / bhangra.steps.length,
    );
  });

  it('computes total XP, practice minutes, and active streak', () => {
    const todayIso = new Date().toISOString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const logs = [
      { id: '1', danceId: 'bhangra', danceName: 'Bhangra', minutes: 15, notes: '', timestamp: todayIso },
      { id: '2', danceId: 'garba', danceName: 'Garba', minutes: 10, notes: '', timestamp: yesterday.toISOString() },
    ];

    const mins = computeTotalPracticeMinutes(logs);
    expect(mins).toBe(25);
    expect(computeTotalXp(2, mins, 5)).toBe(2 * 50 + 25 * 5 + 5 * 20);
    expect(computeStreakDays(logs)).toBe(2);
  });

  it('toggles favourite dances, videos, images, and tutorials cleanly', () => {
    let favVideos = toggleIdInList([], 'vid_bharathanatyam');
    expect(favVideos).toEqual(['vid_bharathanatyam']);
    favVideos = toggleIdInList(favVideos, 'vid_bharathanatyam');
    expect(favVideos).toEqual([]);

    let recent = prependUniqueId(['vid_garba'], 'vid_bharathanatyam');
    expect(recent).toEqual(['vid_bharathanatyam', 'vid_garba']);
    recent = prependUniqueId(recent, 'vid_garba');
    expect(recent).toEqual(['vid_garba', 'vid_bharathanatyam']);
  });
});
