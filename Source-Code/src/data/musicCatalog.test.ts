import { describe, expect, it } from 'vitest';
import { FOLK_MUSIC_TRACKS, type MusicCategory } from './musicCatalog';

describe('Movira Folk Music Catalog', () => {
  it('provides traditional folk music across Tamil, Indian, and World categories', () => {
    const categories: MusicCategory[] = [
      'Tamil & South Indian',
      'North & West Indian',
      'World Folk',
    ];
    for (const cat of categories) {
      expect(FOLK_MUSIC_TRACKS.some((t) => t.category === cat)).toBe(true);
    }
  });

  it('has valid BPM, duration, YouTube ID, and synth metadata for every track', () => {
    for (const track of FOLK_MUSIC_TRACKS) {
      expect(track.bpm).toBeGreaterThanOrEqual(60);
      expect(track.durationSec).toBeGreaterThan(30);
      expect(track.youtubeId.length).toBeGreaterThanOrEqual(8);
      expect(track.synthScaleHz.length).toBeGreaterThanOrEqual(4);
    }
  });
});
