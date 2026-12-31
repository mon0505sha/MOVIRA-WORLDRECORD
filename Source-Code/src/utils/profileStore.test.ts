import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_USER_PROFILE,
  loadUserProfile,
  saveUserProfile,
} from './profileStore';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

describe('Movira User Profile Store', () => {
  beforeEach(() => {
    (globalThis as unknown as { window: { localStorage: ReturnType<typeof createMemoryStorage> } }).window = {
      localStorage: createMemoryStorage(),
    };
  });

  it('saves and loads editable personal details and profile photo', () => {
    const saved = saveUserProfile({
      ...DEFAULT_USER_PROFILE,
      name: 'Monisha S',
      city: 'Madurai, India',
      bio: 'Practicing Karagattam & Bharathanatyam daily.',
      skillLevel: 'Intermediate',
      favoriteTradition: 'Karagattam',
      photoUrl: './gallery/karagattam.jpg',
    });

    expect(saved.name).toBe('Monisha S');
    const loaded = loadUserProfile();
    expect(loaded.city).toBe('Madurai, India');
    expect(loaded.skillLevel).toBe('Intermediate');
    expect(loaded.photoUrl).toBe('./gallery/karagattam.jpg');
  });
});
