import { FAMOUS_FOLK_ARTISTS } from '../data/artistsCatalog';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import { POPULAR_FOLK_VIDEOS, type FolkVideoItem } from '../data/mediaCatalog';
import type { DanceStep, FolkDance } from '../models/danceModels';

export type SearchResultKind = 'dance' | 'tutorial' | 'video' | 'artist' | 'culture';

export interface SmartSearchResult {
  id: string;
  kind: SearchResultKind;
  title: string;
  subtitle: string;
  snippet: string;
  accentColor: string;
  score: number;
  dance?: FolkDance;
  stepIndex?: number;
  step?: DanceStep;
  video?: FolkVideoItem;
}

/**
 * Searches across Dances, Tutorials (steps), Videos, Artists/Instructors,
 * and Cultural Information (history, costumes, instruments, facts).
 */
export function runSmartSearch(
  rawQuery: string,
  scope: 'all' | SearchResultKind = 'all',
): SmartSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const results: SmartSearchResult[] = [];
  const seenArtists = new Set<string>();

  // 1. Dances, Tutorials & Cultural Information
  for (const dance of FOLK_DANCE_CATALOG) {
    if (scope === 'all' || scope === 'dance') {
      const nameHit = dance.name.toLowerCase().includes(q);
      const originHit =
        dance.origin.toLowerCase().includes(q) ||
        dance.country.toLowerCase().includes(q) ||
        dance.region.toLowerCase().includes(q);
      const tagHit = dance.tagline.toLowerCase().includes(q);

      if (nameHit || originHit || tagHit) {
        results.push({
          id: `dance:${dance.id}`,
          kind: 'dance',
          title: dance.name,
          subtitle: `${dance.origin}, ${dance.country} • ${dance.difficulty}`,
          snippet: dance.tagline,
          accentColor: dance.accentColor,
          score: nameHit ? 100 : originHit ? 80 : 60,
          dance,
        });
      }
    }

    if (scope === 'all' || scope === 'tutorial') {
      dance.steps.forEach((step, idx) => {
        const titleHit = step.title.toLowerCase().includes(q);
        const danceHit = dance.name.toLowerCase().includes(q);
        const bodyHit =
          step.summary.toLowerCase().includes(q) ||
          step.armAndHandCue.toLowerCase().includes(q) ||
          step.postureCue.toLowerCase().includes(q);
        if (titleHit || danceHit || bodyHit) {
          results.push({
            id: `tut:${step.id}`,
            kind: 'tutorial',
            title: step.title,
            subtitle: `${dance.name} Tutorial • ${step.difficulty} • ${step.durationMinutes}m`,
            snippet: step.summary,
            accentColor: dance.accentColor,
            score: titleHit ? 92 : danceHit ? 75 : 65,
            dance,
            stepIndex: idx,
            step,
          });
        }
      });
    }

    if (scope === 'all' || scope === 'culture') {
      const matchingInstrument = dance.instruments.find((i) => i.toLowerCase().includes(q));
      const matchingFact = dance.interestingFacts.find((f) => f.toLowerCase().includes(q));
      const attireHit = dance.traditionalAttire.toLowerCase().includes(q);
      const historyHit =
        dance.culturalHistory.toLowerCase().includes(q) ||
        dance.culturalImportance.toLowerCase().includes(q);

      if (matchingInstrument || matchingFact || attireHit || historyHit) {
        const snippet = matchingInstrument
          ? `Instrument: ${matchingInstrument}`
          : matchingFact
            ? matchingFact
            : attireHit
              ? `Attire: ${dance.traditionalAttire}`
              : dance.culturalImportance;
        results.push({
          id: `culture:${dance.id}`,
          kind: 'culture',
          title: `${dance.name} — Cultural Heritage`,
          subtitle: `History, Costumes & Instruments • ${dance.origin}`,
          snippet,
          accentColor: dance.accentColor,
          score: matchingInstrument || attireHit ? 78 : 68,
          dance,
        });
      }
    }
  }

  // 2. Videos & Artists/Instructors
  for (const video of POPULAR_FOLK_VIDEOS) {
    if (scope === 'all' || scope === 'video') {
      const titleHit = video.title.toLowerCase().includes(q);
      const metaHit =
        video.danceName.toLowerCase().includes(q) ||
        video.category.toLowerCase().includes(q) ||
        video.description.toLowerCase().includes(q);
      if (titleHit || metaHit) {
        results.push({
          id: `video:${video.id}`,
          kind: 'video',
          title: video.title,
          subtitle: `Video • ${video.category} • ${video.duration}`,
          snippet: video.description,
          accentColor: video.accentColor,
          score: titleHit ? 95 : 72,
          video,
        });
      }
    }

    if (scope === 'all' || scope === 'artist') {
      const artistKey = video.instructor.toLowerCase();
      if (
        (artistKey.includes(q) || video.region.toLowerCase().includes(q)) &&
        !seenArtists.has(artistKey)
      ) {
        seenArtists.add(artistKey);
        results.push({
          id: `artist:${video.id}`,
          kind: 'artist',
          title: video.instructor,
          subtitle: `Featured Artist / Troupe • ${video.danceName}`,
          snippet: `Teaches "${video.title}" (${video.region})`,
          accentColor: video.accentColor,
          score: artistKey.includes(q) ? 90 : 58,
          video,
        });
      }
    }
  }

  // 3. Famous Folk Artists
  if (scope === 'all' || scope === 'artist') {
    for (const artist of FAMOUS_FOLK_ARTISTS) {
      const nameHit = artist.name.toLowerCase().includes(q);
      const metaHit =
        artist.tradition.toLowerCase().includes(q) ||
        artist.region.toLowerCase().includes(q) ||
        artist.biography.toLowerCase().includes(q) ||
        artist.achievements.some((a) => a.toLowerCase().includes(q));
      if (nameHit || metaHit) {
        const dance = FOLK_DANCE_CATALOG.find((d) => d.id === artist.relatedDanceId);
        results.push({
          id: `famous:${artist.id}`,
          kind: 'artist',
          title: artist.name,
          subtitle: `${artist.honorific} • ${artist.tradition}`,
          snippet: artist.biography,
          accentColor: artist.accentColor,
          score: nameHit ? 98 : 74,
          dance,
        });
      }
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
