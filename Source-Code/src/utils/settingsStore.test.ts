import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_APP_SETTINGS,
  LOCALIZED_STRINGS,
  loadAppSettings,
  saveAppSettings,
} from './settingsStore';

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

describe('Movira Settings Store', () => {
  beforeEach(() => {
    (globalThis as unknown as { window: { localStorage: ReturnType<typeof createMemoryStorage> } }).window = {
      localStorage: createMemoryStorage(),
    };
  });

  it('persists language selection and privacy settings', () => {
    saveAppSettings({
      language: 'ta',
      privacy: {
        ...DEFAULT_APP_SETTINGS.privacy,
        publicCommunityProfile: false,
      },
    });

    const loaded = loadAppSettings();
    expect(loaded.language).toBe('ta');
    expect(loaded.privacy.publicCommunityProfile).toBe(false);
    expect(LOCALIZED_STRINGS.ta.homeTab).toBe('முகப்பு');
  });
});
