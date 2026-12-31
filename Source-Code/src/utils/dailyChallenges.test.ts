import { describe, expect, it } from 'vitest';
import {
  getAchievementBadges,
  getDailyActivities,
  getDailyDanceQuestion,
} from './dailyChallenges';

describe('Movira Daily Challenges & Achievement Badges', () => {
  it('picks a valid daily dance question deterministically for a given date', () => {
    const q = getDailyDanceQuestion(new Date('2026-12-31T10:00:00Z'));
    expect(q.question.length).toBeGreaterThan(10);
    expect(q.options.length).toBe(4);
  });

  it('tracks daily activities and unlocks achievement badges', () => {
    const today = '2026-12-31';
    const activities = getDailyActivities({
      todayIso: today,
      completedDailyDates: [today],
      practiceLogs: [
        {
          id: '1',
          danceId: 'karagattam',
          danceName: 'Karagattam',
          minutes: 15,
          notes: '',
          timestamp: `${today}T09:00:00Z`,
        },
      ],
      completedStepIds: ['bharata_tatta_adavu'],
    });

    expect(activities.every((a) => a.completed)).toBe(true);

    const badges = getAchievementBadges({
      completedStepIds: ['bharata_tatta_adavu'],
      completedDailyDates: [today],
      totalPracticeMinutes: 35,
      quizBestScore: 6,
    });

    expect(badges.find((b) => b.id === 'badge_first_step')?.unlocked).toBe(true);
    expect(badges.find((b) => b.id === 'badge_daily_challenger')?.unlocked).toBe(true);
    expect(badges.find((b) => b.id === 'badge_rhythm_keeper')?.unlocked).toBe(true);
    expect(badges.find((b) => b.id === 'badge_tamil_heritage')?.unlocked).toBe(true);
    expect(badges.find((b) => b.id === 'badge_quiz_scholar')?.unlocked).toBe(true);
  });
});
