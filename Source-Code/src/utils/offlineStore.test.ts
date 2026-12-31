import { describe, expect, it } from 'vitest';
import {
  DEFAULT_OFFLINE_STATE,
  buildOfflineStudyPackText,
  estimateOfflineStorageMb,
  getOfflineStats,
} from './offlineStore';

describe('Movira Offline Mode Store', () => {
  it('computes offline storage size and download statistics', () => {
    const stats = getOfflineStats({
      offlineModeEnabled: true,
      downloadedDanceIds: ['bharathanatyam', 'karagattam'],
      downloadedVideoIds: ['vid_bharathanatyam'],
    });

    expect(stats.dancesCount).toBe(2);
    expect(stats.videosCount).toBe(1);
    expect(Number(estimateOfflineStorageMb(DEFAULT_OFFLINE_STATE))).toBeGreaterThan(0);
  });

  it('builds a complete offline study pack for any folk dance', () => {
    const pack = buildOfflineStudyPackText('karagattam');
    expect(pack).toContain('KARAGATTAM');
    expect(pack).toContain('STEP-BY-STEP LESSONS');
    expect(pack).toContain('Thavil');
  });
});
