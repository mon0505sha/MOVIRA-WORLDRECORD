import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Film,
  Globe2,
  Play,
  Search,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { FolkDanceCard } from '../components/FolkDanceCard';
import { VideoPlayerModal } from '../components/MediaViewerModal';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { FolkVideoItem } from '../data/mediaCatalog';
import type { DanceRegion, DifficultyLevel, FolkDance } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';
import { runSmartSearch, type SearchResultKind, type SmartSearchResult } from '../utils/smartSearch';

const REGIONS: DanceRegion[] = ['South Asia', 'Europe', 'Americas', 'Oceania'];
const LEVELS: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

const SCOPE_TABS: { id: 'all' | SearchResultKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dance', label: 'Dances' },
  { id: 'tutorial', label: 'Tutorials' },
  { id: 'video', label: 'Videos' },
  { id: 'artist', label: 'Artists' },
  { id: 'culture', label: 'Cultural Info' },
];

const SUGGESTED_TAGS = ['Bharathanatyam', 'Karagattam', 'Mridangam', 'Kalakshetra', 'Garba', 'Salangai'];

interface ExplorePageProps {
  completedStepIds: string[];
  bookmarkedDanceIds: string[];
  initialRegion: DanceRegion | null;
  onToggleBookmark: (danceId: string) => void;
  onOpenDance: (dance: FolkDance) => void;
  onWatchVideo: (videoId: string) => void;
  onOpenLesson: (dance: FolkDance, stepIndex: number) => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({
  completedStepIds,
  bookmarkedDanceIds,
  initialRegion,
  onToggleBookmark,
  onOpenDance,
  onWatchVideo,
  onOpenLesson,
}) => {
  const [query, setQuery] = useState('');
  const [searchScope, setSearchScope] = useState<'all' | SearchResultKind>('all');
  const [selectedRegion, setSelectedRegion] = useState<DanceRegion | null>(initialRegion);
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeVideo, setActiveVideo] = useState<FolkVideoItem | null>(null);

  const hasQuery = query.trim().length > 0;

  const smartResults = useMemo(() => {
    if (!hasQuery) return [];
    return runSmartSearch(query, searchScope);
  }, [query, searchScope, hasQuery]);

  const filteredDances = useMemo(() => {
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
      return true;
    });
  }, [selectedRegion, selectedLevel, savedOnly, bookmarkedDanceIds]);

  const handleResultTap = (item: SmartSearchResult) => {
    if (item.video) {
      onWatchVideo(item.video.id);
      setActiveVideo(item.video);
      return;
    }
    if (item.dance && item.stepIndex !== undefined) {
      onOpenLesson(item.dance, item.stepIndex);
      return;
    }
    if (item.dance) {
      onOpenDance(item.dance);
    }
  };

  const renderKindIcon = (kind: SearchResultKind, color: string) => {
    switch (kind) {
      case 'dance':
        return <Sparkles size={17} color={color} />;
      case 'tutorial':
        return <BookOpen size={17} color={color} />;
      case 'video':
        return <Film size={17} color={color} />;
      case 'artist':
        return <UserCheck size={17} color={color} />;
      case 'culture':
        return <Globe2 size={17} color={color} />;
    }
  };

  return (
    <div className="page-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Explore & Smart Search</h1>
        <button
          type="button"
          className={`chip ${savedOnly ? 'active' : ''}`}
          onClick={() => setSavedOnly((v) => !v)}
        >
          <Bookmark size={13} /> Saved
        </button>
      </div>

      {/* Smart Search Bar */}
      <div
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 14px',
          marginBottom: 10,
        }}
      >
        <Search size={18} color="var(--primary)" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dances, artists, videos, tutorials, instruments..."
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

      {/* Quick Search Suggestions */}
      {!hasQuery && (
        <div className="h-scroll" style={{ marginBottom: 10 }}>
          {SUGGESTED_TAGS.map((tag) => (
            <button key={tag} type="button" className="chip" onClick={() => setQuery(tag)}>
              <Search size={11} /> {tag}
            </button>
          ))}
        </div>
      )}

      {/* Smart Search Results Mode */}
      {hasQuery ? (
        <div>
          <div className="h-scroll" style={{ marginBottom: 12 }}>
            {SCOPE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`chip ${searchScope === tab.id ? 'active' : ''}`}
                onClick={() => setSearchScope(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>
            {smartResults.length} {smartResults.length === 1 ? 'result' : 'results'} for "{query.trim()}"
          </div>

          {smartResults.length === 0 ? (
            <div className="card" style={{ padding: 26, textAlign: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>No matches found</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
                Try searching for a dance (Karagattam), artist (Madurai Folk Troupe), or instrument (Thavil).
              </div>
              <button
                type="button"
                className="btn btn-tonal"
                onClick={() => {
                  setQuery('');
                  setSearchScope('all');
                }}
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {smartResults.map((item) => (
                <div
                  key={item.id}
                  className="card card-interactive"
                  onClick={() => handleResultTap(item)}
                  style={{
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    cursor: 'pointer',
                  }}
                >
                  <div
                    className="icon-badge"
                    style={{ background: `${item.accentColor}20`, boxShadow: 'none' }}
                  >
                    {renderKindIcon(item.kind, item.accentColor)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{item.title}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: item.accentColor, marginTop: 1 }}>
                      {item.subtitle}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.35 }}>
                      {item.snippet}
                    </div>
                  </div>
                  <Play size={16} color={item.accentColor} />
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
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
                Try clearing your filters or switching regions.
              </div>
              <button
                type="button"
                className="btn btn-tonal"
                onClick={() => {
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
        </>
      )}

      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
          onOpenDanceLesson={(dance) => onOpenLesson(dance, 0)}
        />
      )}
    </div>
  );
};
