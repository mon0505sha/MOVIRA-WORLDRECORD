import { describe, expect, it } from 'vitest';
import { FAMOUS_FOLK_ARTISTS } from './artistsCatalog';
import { FOLK_DANCE_CATALOG } from './folkDanceCatalog';

describe('Movira Famous Folk Artists Catalog', () => {
  it('provides famous folk dancers with biographies, achievements, contributions, and photos', () => {
    expect(FAMOUS_FOLK_ARTISTS.length).toBeGreaterThanOrEqual(6);
    for (const artist of FAMOUS_FOLK_ARTISTS) {
      expect(artist.biography.length).toBeGreaterThan(20);
      expect(artist.achievements.length).toBeGreaterThan(0);
      expect(artist.contributions.length).toBeGreaterThan(0);
      expect(artist.photoSrc.startsWith('./gallery/')).toBe(true);
    }
  });

  it('links every artist to a valid dance in FOLK_DANCE_CATALOG', () => {
    const danceIds = new Set(FOLK_DANCE_CATALOG.map((d) => d.id));
    for (const artist of FAMOUS_FOLK_ARTISTS) {
      expect(danceIds.has(artist.relatedDanceId)).toBe(true);
    }
  });
});
