export type AppLanguage = 'en' | 'ta' | 'hi' | 'es';

export interface PrivacySettings {
  publicCommunityProfile: boolean;
  shareAchievementsAuto: boolean;
  saveSearchHistory: boolean;
  offlineAnalyticsOptIn: boolean;
}

export interface AppSettings {
  language: AppLanguage;
  privacy: PrivacySettings;
}

const SETTINGS_KEY = 'movira_app_settings';

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
];

export const LOCALIZED_STRINGS: Record<
  AppLanguage,
  {
    academySubtitle: string;
    homeTab: string;
    exploreTab: string;
    videosTab: string;
    practiceTab: string;
    communityTab: string;
    learningTab: string;
  }
> = {
  en: {
    academySubtitle: 'Folk Dance Academy',
    homeTab: 'Home',
    exploreTab: 'Explore',
    videosTab: 'Videos',
    practiceTab: 'Practice',
    communityTab: 'Community',
    learningTab: 'My Learning',
  },
  ta: {
    academySubtitle: 'நாட்டுப்புற நடனக் கலைக்கூடம்',
    homeTab: 'முகப்பு',
    exploreTab: 'ஆராய்',
    videosTab: 'வீடியோ',
    practiceTab: 'பயிற்சி',
    communityTab: 'சமூகம்',
    learningTab: 'கற்றல்',
  },
  hi: {
    academySubtitle: 'लोक नृत्य अकादमी',
    homeTab: 'होम',
    exploreTab: 'खोजें',
    videosTab: 'वीडियो',
    practiceTab: 'अभ्यास',
    communityTab: 'समुदाय',
    learningTab: 'मेरा सीखना',
  },
  es: {
    academySubtitle: 'Academia de Danza Folclórica',
    homeTab: 'Inicio',
    exploreTab: 'Explorar',
    videosTab: 'Videos',
    practiceTab: 'Práctica',
    communityTab: 'Comunidad',
    learningTab: 'Mi Aprendizaje',
  },
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  language: 'en',
  privacy: {
    publicCommunityProfile: true,
    shareAchievementsAuto: true,
    saveSearchHistory: true,
    offlineAnalyticsOptIn: false,
  },
};

export function loadAppSettings(): AppSettings {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_APP_SETTINGS;
  }
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_APP_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      language: parsed.language ?? DEFAULT_APP_SETTINGS.language,
      privacy: {
        ...DEFAULT_APP_SETTINGS.privacy,
        ...(parsed.privacy ?? {}),
      },
    };
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
}

export function saveAppSettings(settings: AppSettings): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}
