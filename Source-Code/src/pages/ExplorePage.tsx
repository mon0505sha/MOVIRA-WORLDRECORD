import React, { useMemo, useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { FolkDanceCard } from '../components/FolkDanceCard';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { DanceRegion, DifficultyLevel, FolkDance } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';

const REGIONS: DanceRegion[] = ['South Asia', 'Europe', 'Americas', 'Oceania'];
const LEVELS: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

interface ExplorePageProps {
  completedStepIds: string[];
  bookmarkedDanceIds: string[];
  initialRegion: DanceRegion | null;
  onToggleBookmark: (danceId: string) => void;
  onOpenDance: (dance: FolkDance) => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({
  completedStepIds,
  bookmarkedDanceIds,
  initialRegion,
  onToggleBookmark,
  onOpenDance,
}) => {
  const [query, setQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<DanceRegion | null>(initialRegion);
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredDances = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOLK_DANCE_CATALOG.filter((dance) => {
      if (selectedRegion && dance.region !== selectedRegion) return false;
      if (
        selectedLevel &&
        dance.difficulty !== selectedLevel &&
        !dance.steps.some((s) => s.difficulty === selectedLevel)
      ) {
        return false;
      }
      if (savedOnly && !bookmarkedDanceIds.includes(dance.id)) return false;
      if (!q) return true;
      const inMeta =
        dance.name.toLowerCase().includes(q) ||
        dance.origin.toLowerCase().includes(q) ||
        dance.country.toLowerCase().includes(q) ||
        dance.rhythmMeter.toLowerCase().includes(q);
      const inSteps = dance.steps.some((s) => s.title.toLowerCase().includes(q));
      return inMeta || inSteps;
    });
  }, [query, selectedRegion, selectedLevel, savedOnly, bookmarkedDanceIds]);

  return (
    <div className="page-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Explore Traditions</h1>
        <button
          type="button"
          className={`chip ${savedOnly ? 'active' : ''}`}
          onClick={() => setSavedOnly((v) => !v)}
        >
          <Bookmark size={13} /> Saved
        </button>
      </div>

      {/* Search Bar */}
      <div
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 14px',
          marginBottom: 12,
        }}
      >
        <Search size={18} color="var(--text-muted)" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dance, country, rhythm, or step..."
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: 'var(--text)',
            fontSize: 14,
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Region Filters */}
      <div className="h-scroll" style={{ marginBottom: 8 }}>
        <button
          type="button"
          className={`chip ${selectedRegion === null ? 'active' : ''}`}
          onClick={() => setSelectedRegion(null)}
        >
          All Regions
        </button>
        {REGIONS.map((region) => (
          <button
            key={region}
            type="button"
            className={`chip ${selectedRegion === region ? 'active' : ''}`}
            onClick={() => setSelectedRegion((prev) => (prev === region ? null : region))}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Difficulty Filters */}
      <div className="h-scroll" style={{ marginBottom: 16 }}>
        <button
          type="button"
          className={`chip ${selectedLevel === null ? 'active' : ''}`}
          onClick={() => setSelectedLevel(null)}
        >
          Any Level
        </button>
        {LEVELS.map((level) => (
          <button
            key={level}
            type="button"
            className={`chip ${selectedLevel === level ? 'active' : ''}`}
            onClick={() => setSelectedLevel((prev) => (prev === level ? null : level))}
          >
            {level}
          </button>
        ))}
      </div>

      {filteredDances.length === 0 ? (
        <div className="card" style={{ padding: 28, textAlign: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>No folk dances match those filters</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
            Try clearing your search or switching regions.
          </div>
          <button
            type="button"
            className="btn btn-tonal"
            onClick={() => {
              setQuery('');
              setSelectedRegion(null);
              setSelectedLevel(null);
              setSavedOnly(false);
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredDances.map((dance) => (
            <FolkDanceCard
              key={dance.id}
              dance={dance}
              progress={computeDanceProgress(dance, completedStepIds)}
              completedSteps={dance.steps.filter((s) => completedStepIds.includes(s.id)).length}
              isBookmarked={bookmarkedDanceIds.includes(dance.id)}
              onBookmarkToggle={() => onToggleBookmark(dance.id)}
              onTap={() => onOpenDance(dance)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
