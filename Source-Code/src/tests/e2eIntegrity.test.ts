import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { FAMOUS_FOLK_ARTISTS } from '../data/artistsCatalog';
import { CULTURAL_LIBRARY } from '../data/culturalLibrary';
import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';
import { FOLK_PHOTO_GALLERY, POPULAR_FOLK_VIDEOS } from '../data/mediaCatalog';
import { FOLK_MUSIC_TRACKS } from '../data/musicCatalog';
import {
  clearActiveSession,
  loadActiveSession,
  loginUser,
  requestPasswordResetCode,
  resetUserPassword,
  signUpUser,
} from '../state/authStore';
import {
  addPostComment,
  createCommunityPost,
  INITIAL_COMMUNITY_POSTS,
  togglePostLike,
} from '../utils/communityStore';
import { getAchievementBadges, getDailyActivities, getDailyDanceQuestion } from '../utils/dailyChallenges';
import { askMoviraMentor } from '../utils/moviraMentorAgent';
import { buildOfflineStudyPackText, getOfflineStats } from '../utils/offlineStore';
import { PRESET_AVATAR_PHOTOS } from '../utils/profileStore';
import { LOCALIZED_STRINGS } from '../utils/settingsStore';
import { runSmartSearch } from '../utils/smartSearch';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

describe('Movira Comprehensive App Integrity & E2E Flow Suite', () => {
  it('verifies every gallery, artist, and avatar image file exists on disk in public/', () => {
    const referencedPaths = new Set<string>([
      './movira-logo.png',
      ...FOLK_PHOTO_GALLERY.map((p) => p.imageSrc),
      ...FAMOUS_FOLK_ARTISTS.map((a) => a.photoSrc),
      ...PRESET_AVATAR_PHOTOS.map((p) => p.url),
    ]);

    for (const rel of referencedPaths) {
      const normalized = rel.replace(/^\.\//, '');
      const fullPath = path.join(PUBLIC_DIR, normalized);
      expect(fs.existsSync(fullPath), `Missing image asset: ${fullPath}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(1000);
    }
  });

  it('verifies every video, cultural item, quiz question, and music track maps cleanly', () => {
    const danceIds = new Set(FOLK_DANCE_CATALOG.map((d) => d.id));
    expect(FOLK_DANCE_CATALOG.length).toBe(17);

    for (const v of POPULAR_FOLK_VIDEOS) {
      expect(danceIds.has(v.danceId)).toBe(true);
      expect(v.youtubeId.length).toBeGreaterThanOrEqual(8);
      expect(v.thumbnailUrl).toContain(v.youtubeId);
    }

    for (const q of FOLK_QUIZ_QUESTIONS) {
      expect(danceIds.has(q.danceId)).toBe(true);
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }

    for (const c of CULTURAL_LIBRARY) {
      expect(danceIds.has(c.relatedDanceId)).toBe(true);
    }

    expect(FOLK_MUSIC_TRACKS.length).toBeGreaterThanOrEqual(8);
  });

  it('verifies full authentication lifecycle: signup, session, logout, login, and password reset', async () => {
    const store = new Map<string, string>();
    (globalThis as unknown as { window: { localStorage: Storage } }).window = {
      localStorage: {
        length: 0,
        clear: () => store.clear(),
        key: () => null,
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v);
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
      },
    };

    const signup = await signUpUser('Test Dancer', 'test@movira.app', 'DancePass1');
    expect(signup.ok).toBe(true);
    expect(loadActiveSession()?.email).toBe('test@movira.app');

    clearActiveSession();
    expect(loadActiveSession()).toBeNull();

    const login = await loginUser('test@movira.app', 'DancePass1');
    expect(login.ok).toBe(true);

    const codeRes = requestPasswordResetCode('test@movira.app');
    expect(codeRes.ok).toBe(true);

    const resetRes = await resetUserPassword('test@movira.app', 'DancePass2');
    expect(resetRes.ok).toBe(true);

    const newLogin = await loginUser('test@movira.app', 'DancePass2');
    expect(newLogin.ok).toBe(true);
  });

  it('verifies Smart Search, Mini-AI Mentor, Daily Challenges, Community, Offline, and Localization', () => {
    expect(runSmartSearch('Karagattam').length).toBeGreaterThanOrEqual(3);
    expect(askMoviraMentor('How do I practice Bhangra?').answer.length).toBeGreaterThan(20);
    expect(getDailyDanceQuestion().question.length).toBeGreaterThan(10);
    expect(
      getDailyActivities({
        todayIso: '2026-12-31',
        completedDailyDates: ['2026-12-31'],
        practiceLogs: [],
        completedStepIds: ['bharata_tatta_adavu'],
      }).length,
    ).toBe(3);
    expect(
      getAchievementBadges({
        completedStepIds: ['bharata_tatta_adavu'],
        completedDailyDates: ['2026-12-31'],
        totalPracticeMinutes: 30,
        quizBestScore: 5,
      }).some((b) => b.unlocked),
    ).toBe(true);

    const posts = createCommunityPost(INITIAL_COMMUNITY_POSTS, {
      authorName: 'Monisha',
      postType: 'experience',
      danceName: 'Kummi',
      content: 'Loved the Pongal Kummi circle step!',
      accentColor: '#C2185B',
    });
    const liked = togglePostLike(posts, posts[0].id);
    const commented = addPostComment(liked, posts[0].id, 'Aarav', 'Keep dancing!');
    expect(commented[0].likes).toBe(1);
    expect(commented[0].comments.length).toBe(1);

    expect(buildOfflineStudyPackText('mayilattam')).toContain('MAYILATTAM');
    expect(
      getOfflineStats({
        offlineModeEnabled: true,
        downloadedDanceIds: ['mayilattam'],
        downloadedVideoIds: ['vid_mayilattam'],
      }).dancesCount,
    ).toBe(1);

    expect(Object.keys(LOCALIZED_STRINGS)).toEqual(['en', 'ta', 'hi', 'es']);
  });
});
