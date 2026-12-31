import type { DifficultyLevel } from '../models/danceModels';

export interface UserProfile {
  name: string;
  email: string;
  city: string;
  bio: string;
  skillLevel: DifficultyLevel;
  favoriteTradition: string;
  photoUrl: string;
}

const PROFILE_KEY = 'movira_user_profile';

export const PRESET_AVATAR_PHOTOS: { label: string; url: string }[] = [
  { label: 'Bharathanatyam', url: './gallery/bharathanatyam.jpg' },
  { label: 'Karagattam', url: './gallery/karagattam.jpg' },
  { label: 'Mayilattam', url: './gallery/mayilattam.jpg' },
  { label: 'Bhangra', url: './gallery/bhangra.jpg' },
  { label: 'Garba', url: './gallery/garba.jpg' },
  { label: 'Movira Emblem', url: './movira-logo.png' },
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Guest Dancer',
  email: 'dancer@movira.app',
  city: 'Chennai, India',
  bio: 'Exploring Tamil folk & classical dance rhythms one step at a time.',
  skillLevel: 'Beginner',
  favoriteTradition: 'Bharathanatyam',
  photoUrl: './movira-logo.png',
};

export function loadUserProfile(authName?: string, authEmail?: string): UserProfile {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {
      ...DEFAULT_USER_PROFILE,
      name: authName || DEFAULT_USER_PROFILE.name,
      email: authEmail || DEFAULT_USER_PROFILE.email,
    };
  }
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_USER_PROFILE,
        name: authName || DEFAULT_USER_PROFILE.name,
        email: authEmail || DEFAULT_USER_PROFILE.email,
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      ...DEFAULT_USER_PROFILE,
      ...parsed,
      name: parsed.name || authName || DEFAULT_USER_PROFILE.name,
      email: parsed.email || authEmail || DEFAULT_USER_PROFILE.email,
    };
  } catch {
    return DEFAULT_USER_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): UserProfile {
  const sanitized: UserProfile = {
    ...profile,
    name: profile.name.trim() || DEFAULT_USER_PROFILE.name,
    email: profile.email.trim() || DEFAULT_USER_PROFILE.email,
    city: profile.city.trim(),
    bio: profile.bio.trim(),
  };
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(sanitized));
    } catch {
      // Ignore storage quota errors
    }
  }
  return sanitized;
}
