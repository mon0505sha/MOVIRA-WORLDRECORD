import { describe, expect, it } from 'vitest';
import { runSmartSearch } from './smartSearch';

describe('Movira Smart Search Engine', () => {
  it('finds dances, videos, tutorials, artists, and cultural info for Tamil & Indian queries', () => {
    const bharataResults = runSmartSearch('Bharathanatyam');
    expect(bharataResults.some((r) => r.kind === 'dance')).toBe(true);
    expect(bharataResults.some((r) => r.kind === 'video')).toBe(true);
    expect(bharataResults.some((r) => r.kind === 'tutorial')).toBe(true);
    expect(bharataResults.some((r) => r.kind === 'culture')).toBe(true);
  });

  it('finds artists/instructors and instruments across cultural info', () => {
    const artistResults = runSmartSearch('Kalakshetra', 'artist');
    expect(artistResults.length).toBeGreaterThan(0);
    expect(artistResults[0].kind).toBe('artist');

    const instrumentResults = runSmartSearch('Mridangam', 'culture');
    expect(instrumentResults.length).toBeGreaterThan(0);
    expect(instrumentResults[0].kind).toBe('culture');
  });

  it('returns empty list for blank queries', () => {
    expect(runSmartSearch('   ')).toEqual([]);
  });
});
