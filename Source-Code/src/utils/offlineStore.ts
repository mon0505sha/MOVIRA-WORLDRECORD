import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import { POPULAR_FOLK_VIDEOS } from '../data/mediaCatalog';

export interface OfflineState {
  offlineModeEnabled: boolean;
  downloadedDanceIds: string[];
  downloadedVideoIds: string[];
}

const OFFLINE_KEY = 'movira_offline_state';

export const DEFAULT_OFFLINE_STATE: OfflineState = {
  offlineModeEnabled: false,
  downloadedDanceIds: ['bharathanatyam'],
  downloadedVideoIds: ['vid_bharathanatyam'],
};

export function loadOfflineState(): OfflineState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_OFFLINE_STATE;
  }
  try {
    const raw = window.localStorage.getItem(OFFLINE_KEY);
    if (!raw) return DEFAULT_OFFLINE_STATE;
    const parsed = JSON.parse(raw) as Partial<OfflineState>;
    return {
      offlineModeEnabled: Boolean(parsed.offlineModeEnabled),
      downloadedDanceIds: parsed.downloadedDanceIds ?? DEFAULT_OFFLINE_STATE.downloadedDanceIds,
      downloadedVideoIds: parsed.downloadedVideoIds ?? DEFAULT_OFFLINE_STATE.downloadedVideoIds,
    };
  } catch {
    return DEFAULT_OFFLINE_STATE;
  }
}

export function saveOfflineState(state: OfflineState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(OFFLINE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function estimateOfflineStorageMb(state: OfflineState): string {
  // Each full dance learning pack ~1.4 MB; each offline video interactive pack ~18.5 MB
  const mb =
    state.downloadedDanceIds.length * 1.4 + state.downloadedVideoIds.length * 18.5;
  return mb.toFixed(1);
}

export function buildOfflineStudyPackText(danceId: string): string {
  const dance = FOLK_DANCE_CATALOG.find((d) => d.id === danceId);
  if (!dance) return '';
  const lines = [
    `MOVIRA OFFLINE LEARNING PACK — ${dance.name.toUpperCase()}`,
    `Origin: ${dance.origin}, ${dance.country} (${dance.region})`,
    `Rhythm: ${dance.rhythmMeter} | Tempo: ${dance.defaultBpm} BPM | Level: ${dance.difficulty}`,
    '',
    'HISTORY & CULTURAL IMPORTANCE:',
    dance.description,
    dance.culturalHistory,
    dance.culturalImportance,
    '',
    `COSTUMES: ${dance.traditionalAttire}`,
    `INSTRUMENTS: ${dance.instruments.join(', ')}`,
    '',
    'STEP-BY-STEP LESSONS:',
    ...dance.steps.map(
      (s, i) =>
        `${i + 1}. ${s.title} (${s.durationMinutes} min, ${s.difficulty})\n   Summary: ${s.summary}\n   Posture: ${s.postureCue}\n   Arms/Hands: ${s.armAndHandCue}\n   Pro Tip: ${s.proTip}`,
    ),
  ];
  return lines.join('\n');
}

export function getOfflineStats(state: OfflineState): {
  dancesCount: number;
  videosCount: number;
  totalCatalogDances: number;
  totalCatalogVideos: number;
  storageMb: string;
} {
  return {
    dancesCount: state.downloadedDanceIds.length,
    videosCount: state.downloadedVideoIds.length,
    totalCatalogDances: FOLK_DANCE_CATALOG.length,
    totalCatalogVideos: POPULAR_FOLK_VIDEOS.length,
    storageMb: estimateOfflineStorageMb(state),
  };
}
