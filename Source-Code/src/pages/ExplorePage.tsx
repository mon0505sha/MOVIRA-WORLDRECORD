import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Calendar,
  ChevronRight,
  Film,
  Globe2,
  Landmark,
  Music,
  Play,
  Search,
  Shirt,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { FolkDanceCard } from '../components/FolkDanceCard';
import { VideoPlayerModal } from '../components/MediaViewerModal';
import { FAMOUS_FOLK_ARTISTS, type FolkArtist } from '../data/artistsCatalog';
import {
  CULTURAL_LIBRARY,
  type CulturalCategory,
} from '../data/culturalLibrary';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { FolkVideoItem } from '../data/mediaCatalog';
import type { DanceRegion, DifficultyLevel, FolkDance } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';
import { runSmartSearch, type SearchResultKind, type SmartSearchResult } from '../utils/smartSearch';

const REGIONS: DanceRegion[] = ['South Asia', 'Europe', 'Americas', 'Oceania'];
const LEVELS: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const CULTURAL_CATEGORIES: CulturalCategory[] = [
  'Costumes',
  'Instruments',
  'Festivals',
  'Regional Traditions',
];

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
  const [browseMode, setBrowseMode] = useState<'dances' | 'culture' | 'artists'>('dances');
  const [culturalCategory, setCulturalCategory] = useState<'All' | CulturalCategory>('All');
  const [selectedArtist, setSelectedArtist] = useState<FolkArtist | null>(null);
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

  const filteredCulturalEntries = useMemo(() => {
    if (culturalCategory === 'All') return CULTURAL_LIBRARY;
    return CULTURAL_LIBRARY.filter((e) => e.category === culturalCategory);
  }, [culturalCategory]);

  const renderCulturalIcon = (cat: CulturalCategory, color: string) => {
    switch (cat) {
      case 'Costumes':
        return <Shirt size={17} color={color} />;
      case 'Instruments':
        return <Music size={17} color={color} />;
      case 'Festivals':
        return <Calendar size={17} color={color} />;
      case 'Regional Traditions':
        return <Landmark size={17} color={color} />;
    }
  };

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

      {/* Browse Mode Toggle: Dances vs Cultural Library vs Artists */}
      {!hasQuery && (
        <div
          className="card"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            padding: 4,
            marginBottom: 12,
            borderRadius: 15,
            gap: 4,
          }}
        >
          <button
            type="button"
            className="btn"
            style={{
              padding: '8px 6px',
              fontSize: 12,
              background: browseMode === 'dances' ? 'var(--primary)' : 'transparent',
              color: browseMode === 'dances' ? '#ffffff' : 'var(--text-muted)',
            }}
            onClick={() => setBrowseMode('dances')}
          >
            <Sparkles size={13} /> Dances
          </button>
          <button
            type="button"
            className="btn"
            style={{
              padding: '8px 6px',
              fontSize: 12,
              background: browseMode === 'culture' ? 'var(--primary)' : 'transparent',
              color: browseMode === 'culture' ? '#ffffff' : 'var(--text-muted)',
            }}
            onClick={() => setBrowseMode('culture')}
          >
            <Landmark size={13} /> Culture
          </button>
          <button
            type="button"
            className="btn"
            style={{
              padding: '8px 6px',
              fontSize: 12,
              background: browseMode === 'artists' ? 'var(--primary)' : 'transparent',
              color: browseMode === 'artists' ? '#ffffff' : 'var(--text-muted)',
            }}
            onClick={() => setBrowseMode('artists')}
          >
            <Users size={13} /> Artists
          </button>
        </div>
      )}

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
      ) : browseMode === 'artists' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {FAMOUS_FOLK_ARTISTS.map((artist) => (
            <div
              key={artist.id}
              className="card card-interactive"
              onClick={() => setSelectedArtist(artist)}
              style={{ overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ position: 'relative', height: 170 }}>
                <img
                  src={artist.photoSrc}
                  alt={artist.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 35%, rgba(0,0,0,0.78) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 14,
                    color: '#ffffff',
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 800, opacity: 0.9 }}>
                    {artist.tradition} • {artist.region}
                  </span>
                  <div className="font-display" style={{ fontSize: 21, fontWeight: 900 }}>
                    {artist.name}
                  </div>
                </div>
              </div>
              <div style={{ padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: artist.accentColor, marginBottom: 6 }}>
                  {artist.honorific}
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  {artist.biography}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>
                    <Award size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {artist.achievements.length} Honours & Awards
                  </span>
                  <span className="chip" style={{ cursor: 'pointer' }}>
                    View Profile
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : browseMode === 'culture' ? (
        <div>
          <div className="h-scroll" style={{ marginBottom: 14 }}>
            <button
              type="button"
              className={`chip ${culturalCategory === 'All' ? 'active' : ''}`}
              onClick={() => setCulturalCategory('All')}
            >
              All ({CULTURAL_LIBRARY.length})
            </button>
            {CULTURAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${culturalCategory === cat ? 'active' : ''}`}
                onClick={() => setCulturalCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filteredCulturalEntries.map((entry) => {
              const relatedDance = FOLK_DANCE_CATALOG.find((d) => d.id === entry.relatedDanceId);
              return (
                <div key={entry.id} className="card" style={{ padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div
                      className="icon-badge"
                      style={{ background: `${entry.accentColor}1f`, boxShadow: 'none' }}
                    >
                      {renderCulturalIcon(entry.category, entry.accentColor)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: entry.accentColor }}>
                        {entry.category} • {entry.region}
                      </div>
                      <div className="font-display" style={{ fontSize: 17, fontWeight: 800 }}>
                        {entry.title}
                      </div>
                    </div>
                  </div>
                  <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    {entry.summary}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 12 }}>
                    {entry.highlights.map((h) => (
                      <div
                        key={h}
                        style={{
                          fontSize: 12,
                          padding: '6px 10px',
                          borderRadius: 10,
                          background: 'var(--surface-alt)',
                        }}
                      >
                        • {h}
                      </div>
                    ))}
                  </div>
                  {relatedDance && (
                    <button
                      type="button"
                      className="btn btn-tonal"
                      style={{ width: '100%', padding: '9px 12px', fontSize: 13 }}
                      onClick={() => onOpenDance(relatedDance)}
                    >
                      Explore {entry.relatedDanceName} <ChevronRight size={15} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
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

      {selectedArtist && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArtist.name}
          onClick={() => setSelectedArtist(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(12, 9, 10, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            zIndex: 80,
          }}
        >
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: 440, maxHeight: '86dvh', overflowY: 'auto' }}
          >
            <div style={{ position: 'relative', height: 200 }}>
              <img
                src={selectedArtist.photoSrc}
                alt={selectedArtist.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <button
                type="button"
                aria-label="Close artist profile"
                onClick={() => setSelectedArtist(null)}
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  border: 'none',
                  background: 'rgba(0,0,0,0.65)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: selectedArtist.accentColor }}>
                {selectedArtist.honorific}
              </div>
              <h2 className="font-display" style={{ margin: '4px 0 4px', fontSize: 22, fontWeight: 900 }}>
                {selectedArtist.name}
              </h2>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                {selectedArtist.tradition} • {selectedArtist.region}
              </div>

              <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 4 }}>Biography</div>
              <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {selectedArtist.biography}
              </p>

              <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 6 }}>Achievements & Honours</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                {selectedArtist.achievements.map((ach) => (
                  <div
                    key={ach}
                    style={{ fontSize: 12, padding: '7px 10px', borderRadius: 10, background: 'var(--surface-alt)' }}
                  >
                    ★ {ach}
                  </div>
                ))}
              </div>

              <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 6 }}>Contributions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                {selectedArtist.contributions.map((con) => (
                  <div
                    key={con}
                    style={{ fontSize: 12, padding: '7px 10px', borderRadius: 10, background: 'var(--surface-alt)' }}
                  >
                    • {con}
                  </div>
                ))}
              </div>

              {(() => {
                const dance = FOLK_DANCE_CATALOG.find((d) => d.id === selectedArtist.relatedDanceId);
                if (!dance) return null;
                return (
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ width: '100%', background: selectedArtist.accentColor }}
                    onClick={() => {
                      setSelectedArtist(null);
                      onOpenDance(dance);
                    }}
                  >
                    Learn {dance.name} <ChevronRight size={15} />
                  </button>
                );
              })()}
            </div>
          </div>
        </div>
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
