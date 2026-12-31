import { describe, expect, it } from 'vitest';
import { CULTURAL_LIBRARY, type CulturalCategory } from './culturalLibrary';
import { FOLK_DANCE_CATALOG } from './folkDanceCatalog';

describe('Movira Cultural Library', () => {
  it('covers Costumes, Instruments, Festivals, and Regional Traditions', () => {
    const categories: CulturalCategory[] = [
      'Costumes',
      'Instruments',
      'Festivals',
      'Regional Traditions',
    ];
    for (const cat of categories) {
      expect(CULTURAL_LIBRARY.some((entry) => entry.category === cat)).toBe(true);
    }
  });

  it('links every cultural entry to a valid dance in FOLK_DANCE_CATALOG', () => {
    const danceIds = new Set(FOLK_DANCE_CATALOG.map((d) => d.id));
    for (const entry of CULTURAL_LIBRARY) {
      expect(danceIds.has(entry.relatedDanceId)).toBe(true);
      expect(entry.highlights.length).toBeGreaterThan(0);
    }
  });
});
