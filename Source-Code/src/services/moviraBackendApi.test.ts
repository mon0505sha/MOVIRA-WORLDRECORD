import { describe, expect, it } from 'vitest';
import { dbGetAllRecords, dbGetRecord, dbPutRecord } from './moviraDatabase';
import { syncRecordToBackend } from './moviraBackendApi';

describe('Movira Database & Backend API Integration', () => {
  it('stores and retrieves records in the local relational store', async () => {
    await dbPutRecord('progress', {
      id: 'user_test_progress',
      xp: 120,
      completedSteps: 4,
    });
    const record = await dbGetRecord<{ id: string; xp: number; completedSteps: number }>(
      'progress',
      'user_test_progress',
    );
    expect(record).not.toBeNull();
    expect(record?.xp).toBe(120);
    expect(record?.completedSteps).toBe(4);
  });

  it('syncs community posts to the database layer cleanly', async () => {
    const res = await syncRecordToBackend('community_posts', {
      id: 'post_db_1',
      author: 'Kavya',
      message: 'Completed Karagattam lesson!',
    });
    expect(res.ok).toBe(true);
    const allPosts = await dbGetAllRecords<{ id: string; author: string }>('community_posts');
    expect(allPosts.some((p) => p.id === 'post_db_1')).toBe(true);
  });
});
