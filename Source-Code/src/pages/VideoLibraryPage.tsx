import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, Heart, Play, RefreshCw, Search, Signal, User, X } from 'lucide-react';
import { VideoPlayerModal } from '../components/MediaViewerModal';
import {
  POPULAR_FOLK_VIDEOS,
  type FolkVideoItem,
  type VideoCategory,
} from '../data/mediaCatalog';
import { fetchLiveYouTubeMetadata, type YouTubeOEmbedInfo } from '../services/moviraBackendApi';
import type { FolkDance } from '../models/danceModels';

const CATEGORIES: VideoCategory[] = [
  'Tamil Folk & Classical',
  'North & West Indian',
  'World Folk',
];

interface VideoLibraryPageProps {
  favoriteVideoIds: string[];
  downloadedVideoIds: string[];
  offlineMode: boolean;
  onToggleFavoriteVideo: (videoId: string) => void;
  onToggleDownloadVideo: (videoId: string) => void;
  onWatchVideo: (videoId: string) => void;
  onOpenDanceLesson: (dance: FolkDance) => void;
}

export const VideoLibraryPage: React.FC<VideoLibraryPageProps> = ({
  favoriteVideoIds,
  downloadedVideoIds,
  offlineMode,
  onToggleFavoriteVideo,
  onToggleDownloadVideo,
  onWatchVideo,
  onOpenDanceLesson,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<'Beginner' | 'Intermediate' | null>(null);
  const [activeVideo, setActiveVideo] = useState<FolkVideoItem | null>(null);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});
  const [liveMetaMap, setLiveMetaMap] = useState<Record<string, YouTubeOEmbedInfo>>({});
  const [syncingYouTube, setSyncingYouTube] = useState(false);

  const syncFromYouTube = async () => {
    setSyncingYouTube(true);
    const results = await Promise.all(
      POPULAR_FOLK_VIDEOS.map(async (vid) => {
        const info = await fetchLiveYouTubeMetadata(vid.youtubeId);
        return [vid.youtubeId, info] as const;
      }),
    );
    const nextMap: Record<string, YouTubeOEmbedInfo> = {};
    for (const [ytId, info] of results) {
      if (info) nextMap[ytId] = info;
    }
    setLiveMetaMap((prev) => ({ ...prev, ...nextMap }));
    setFailedThumbIds({});
    setSyncingYouTube(false);
  };

  useEffect(() => {
    void syncFromYouTube();
  }, []);

  const enrichedVideos = useMemo(() => {
    return POPULAR_FOLK_VIDEOS.map((vid) => {
      const live = liveMetaMap[vid.youtubeId];
      if (!live) return vid;
      return {
        ...vid,
        title: live.title || vid.title,
        instructor: live.authorName || vid.instructor,
        thumbnailUrl: live.thumbnailUrl || vid.thumbnailUrl,
      };
    });
  }, [liveMetaMap]);

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedVideos.filter((v) => {
      if (selectedCategory && v.category !== selectedCategory) return false;
      if (selectedLevel && v.level !== selectedLevel) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.danceName.toLowerCase().includes(q) ||
        v.region.toLowerCase().includes(q) ||
        v.instructor.toLowerCase().includes(q)
      );
    });
  }, [enrichedVideos, query, selectedCategory, selectedLevel]);

  const syncedCount = Object.keys(liveMetaMap).length;

  return (
    <div className="page-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, gap: 8 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Video Library</h1>
        <button
          type="button"
          className="chip"
          onClick={() => void syncFromYouTube()}
          disabled={syncingYouTube}
          style={{ cursor: 'pointer' }}
        >
          <RefreshCw size={12} /> {syncingYouTube ? 'Fetching...' : syncedCount > 0 ? `YouTube Synced (${syncedCount})` : `${filteredVideos.length} Tutorials`}
        </button>
      </div>
      <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--text-muted)' }}>
        Watch authentic folk dance tutorials directly inside Movira with interactive step demos.
      </p>

      {/* Search */}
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
          placeholder="Search Bharathanatyam, Karagattam, Bhangra..."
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

      {/* Category Chips */}
      <div className="h-scroll" style={{ marginBottom: 8 }}>
        <button
          type="button"
          className={`chip ${selectedCategory === null ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          All Categories
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory((prev) => (prev === cat ? null : cat))}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Level Chips */}
      <div className="h-scroll" style={{ marginBottom: 16 }}>
        <button
          type="button"
          className={`chip ${selectedLevel === null ? 'active' : ''}`}
          onClick={() => setSelectedLevel(null)}
        >
          All Levels
        </button>
        {(['Beginner', 'Intermediate'] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            className={`chip ${selectedLevel === lvl ? 'active' : ''}`}
            onClick={() => setSelectedLevel((prev) => (prev === lvl ? null : lvl))}
          >
            <Signal size={12} /> {lvl}
          </button>
        ))}
      </div>

      {/* Video List */}
      {filteredVideos.length === 0 ? (
        <div className="card" style={{ padding: 28, textAlign: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>No tutorials match your search</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
            Try clearing your filters to browse all folk dance tutorials.
          </div>
          <button
            type="button"
            className="btn btn-tonal"
            onClick={() => {
              setQuery('');
              setSelectedCategory(null);
              setSelectedLevel(null);
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredVideos.map((vid) => {
            const thumbFailed = Boolean(failedThumbIds[vid.id]);
            return (
              <div
                key={vid.id}
                className="card card-interactive"
                onClick={() => {
                  onWatchVideo(vid.id);
                  setActiveVideo(vid);
                }}
                style={{ overflow: 'hidden', cursor: 'pointer' }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: 176,
                    background: `linear-gradient(135deg, ${vid.accentColor}, #1e1624)`,
                    overflow: 'hidden',
                  }}
                >
                  {!thumbFailed && (
                    <img
                      src={vid.thumbnailUrl}
                      alt={vid.title}
                      loading="lazy"
                      onError={() => setFailedThumbIds((prev) => ({ ...prev, [vid.id]: true }))}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  )}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.72) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: 12,
                      color: '#ffffff',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          background: vid.accentColor,
                          padding: '4px 10px',
                          borderRadius: 999,
                        }}
                      >
                        {vid.category}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 800,
                            background: 'rgba(0,0,0,0.65)',
                            padding: '3px 8px',
                            borderRadius: 8,
                          }}
                        >
                          {vid.duration}
                        </span>
                        <button
                          type="button"
                          aria-label={downloadedVideoIds.includes(vid.id) ? 'Saved offline' : 'Download video for offline'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleDownloadVideo(vid.id);
                          }}
                          style={{
                            background: downloadedVideoIds.includes(vid.id) ? 'rgba(42, 123, 76, 0.9)' : 'rgba(0,0,0,0.65)',
                            border: 'none',
                            borderRadius: 8,
                            width: 28,
                            height: 28,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            cursor: 'pointer',
                          }}
                        >
                          {downloadedVideoIds.includes(vid.id) ? <CheckCircle2 size={14} /> : <Download size={14} />}
                        </button>
                        <button
                          type="button"
                          aria-label={favoriteVideoIds.includes(vid.id) ? 'Remove video from favourites' : 'Save video to favourites'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavoriteVideo(vid.id);
                          }}
                          style={{
                            background: 'rgba(0,0,0,0.65)',
                            border: 'none',
                            borderRadius: 8,
                            width: 28,
                            height: 28,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: favoriteVideoIds.includes(vid.id) ? '#FF6B6B' : '#ffffff',
                            cursor: 'pointer',
                          }}
                        >
                          <Heart size={14} fill={favoriteVideoIds.includes(vid.id) ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: '50%',
                          background: '#ffffff',
                          color: vid.accentColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
                          flexShrink: 0,
                        }}
                      >
                        <Play size={18} fill="currentColor" />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.9 }}>{vid.danceName}</div>
                        <div style={{ fontSize: 11, opacity: 0.85 }}>{vid.region}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: 14 }}>
                  <h2 className="font-display" style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 800 }}>
                    {vid.title}
                  </h2>
                  <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    {vid.description}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                      <User size={13} /> {vid.instructor}
                    </span>
                    <span className="chip" style={{ cursor: 'pointer' }}>
                      {vid.level}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          isFavorite={favoriteVideoIds.includes(activeVideo.id)}
          isDownloaded={downloadedVideoIds.includes(activeVideo.id)}
          offlineMode={offlineMode}
          onToggleFavorite={onToggleFavoriteVideo}
          onToggleDownload={onToggleDownloadVideo}
          onClose={() => setActiveVideo(null)}
          onOpenDanceLesson={onOpenDanceLesson}
        />
      )}
    </div>
  );
};
