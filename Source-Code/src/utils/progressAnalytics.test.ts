import { describe, expect, it } from 'vitest';
import { computeCategoryMastery, computeWeeklyPracticeSeries } from './progressAnalytics';

describe('Movira Progress Analytics', () => {
  it('builds a 7-day weekly practice series from practice logs', () => {
    const ref = new Date('2026-12-31T12:00:00Z');
    const series = computeWeeklyPracticeSeries(
      [
        {
          id: '1',
          danceId: 'bharathanatyam',
          danceName: 'Bharathanatyam',
          minutes: 20,
          notes: '',
          timestamp: '2026-12-31T09:00:00Z',
        },
        {
          id: '2',
          danceId: 'bhangra',
          danceName: 'Bhangra',
          minutes: 15,
          notes: '',
          timestamp: '2026-12-29T09:00:00Z',
        },
      ],
      ref,
    );

    expect(series.length).toBe(7);
    expect(series[6].minutes).toBe(20);
    expect(series[4].minutes).toBe(15);
  });

  it('computes category mastery across Tamil, Indian Folk, and World Folk', () => {
    const mastery = computeCategoryMastery(['bharata_tatta_adavu', 'bhangra_chaal']);
    expect(mastery.length).toBe(3);
    expect(mastery[0].completed).toBe(1);
    expect(mastery[1].completed).toBe(1);
    expect(mastery[2].completed).toBe(0);
  });
});
