import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Film,
  Heart,
  Image as ImageIcon,
  Play,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { FolkPhotoItem, FolkVideoItem } from '../data/mediaCatalog';
import type { FolkDance } from '../models/danceModels';
import { audioMetronome } from '../utils/audioMetronome';
import { fetchLiveYouTubeMetadata, type YouTubeOEmbedInfo } from '../services/moviraBackendApi';
import { FootworkStageVisualizer } from './FootworkStageVisualizer';

interface VideoPlayerModalProps {
  video: FolkVideoItem;
  isFavorite?: boolean;
  isDownloaded?: boolean;
  offlineMode?: boolean;
  onToggleFavorite?: (videoId: string) => void;
  onToggleDownload?: (videoId: string) => void;
  onClose: () => void;
  onOpenDanceLesson: (dance: FolkDance) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  isFavorite = false,
  isDownloaded = false,
  offlineMode = false,
  onToggleFavorite,
  onToggleDownload,
  onClose,
  onOpenDanceLesson,
}) => {
  const [viewMode, setViewMode] = useState<'stream' | 'interactive'>(
    offlineMode ? 'interactive' : 'stream',
  );
  const [countIndex, setCountIndex] = useState(0);
  const [playingDemo, setPlayingDemo] = useState(true);
  const [liveMeta, setLiveMeta] = useState<YouTubeOEmbedInfo | null>(null);

  useEffect(() => {
    let active = true;
    setLiveMeta(null);
    void fetchLiveYouTubeMetadata(video.youtubeId).then((info) => {
      if (active && info) setLiveMeta(info);
    });
    return () => {
      active = false;
    };
  }, [video.youtubeId]);

  const dance = FOLK_DANCE_CATALOG.find((d) => d.id === video.danceId) ?? FOLK_DANCE_CATALOG[0];
  const step = dance.steps[0];
  const cue = step.counts[countIndex] ?? step.counts[0];

  useEffect(() => {
    if (viewMode !== 'interactive' || !playingDemo) return;
    const intervalMs = Math.round(60000 / dance.defaultBpm);
    const id = window.setInterval(() => {
      setCountIndex((prev) => {
        const next = (prev + 1) % step.counts.length;
        audioMetronome.playBeat(next === 0);
        return next;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [viewMode, playingDemo, dance.defaultBpm, step.counts.length]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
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
      onClick={onClose}
    >
      <div
        className="card"
        style={{ width: '100%', maxWidth: 460, overflow: 'hidden', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Film size={16} color={video.accentColor} />
            <span style={{ fontWeight: 800, fontSize: 13 }}>{video.danceName} • {video.duration}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {onToggleDownload && (
              <button
                type="button"
                onClick={() => onToggleDownload(video.id)}
                aria-label={isDownloaded ? 'Saved offline' : 'Download for offline access'}
                style={{
                  background: isDownloaded ? 'rgba(42, 123, 76, 0.14)' : 'var(--surface-alt)',
                  border: 'none',
                  borderRadius: 10,
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isDownloaded ? 'var(--success)' : 'var(--text)',
                  cursor: 'pointer',
                }}
              >
                {isDownloaded ? <CheckCircle2 size={16} /> : <Download size={16} />}
              </button>
            )}
            {onToggleFavorite && (
              <button
                type="button"
                onClick={() => onToggleFavorite(video.id)}
                aria-label={isFavorite ? 'Remove video from favourites' : 'Save video to favourites'}
                style={{
                  background: isFavorite ? 'var(--primary-soft)' : 'var(--surface-alt)',
                  border: 'none',
                  borderRadius: 10,
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isFavorite ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                }}
              >
                <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              style={{
                background: 'var(--surface-alt)',
                border: 'none',
                borderRadius: 10,
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div style={{ display: 'flex', gap: 8, padding: '10px 16px 0', alignItems: 'center' }}>
          <button
            type="button"
            className={`chip ${viewMode === 'stream' ? 'active' : ''}`}
            onClick={() => setViewMode('stream')}
          >
            <Play size={12} /> Watch Video
          </button>
          <button
            type="button"
            className={`chip ${viewMode === 'interactive' ? 'active' : ''}`}
            onClick={() => setViewMode('interactive')}
          >
            <Sparkles size={12} /> Offline Step Demo
          </button>
          {offlineMode && (
            <span style={{ fontSize: 10, fontWeight: 800, color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <WifiOff size={11} /> Offline Ready
            </span>
          )}
        </div>

        {/* Player Area */}
        <div style={{ padding: '12px 16px' }}>
          {viewMode === 'stream' ? (
            <div>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: '#141110',
                }}
              >
                <iframe
                  title={liveMeta?.title ?? video.title}
                  src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&playsinline=1&modestbranding=1&origin=https://movira.academy`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {liveMeta ? `Verified: ${liveMeta.authorName}` : 'Topic video playing in Movira'}
                </span>
                <a
                  href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textDecoration: 'none' }}
                >
                  Open in YouTube ↗
                </a>
              </div>
            </div>
          ) : (
            <div>
              <FootworkStageVisualizer cue={cue} accentColor={video.accentColor} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                  {cue.footAction}
                </span>
                <button
                  type="button"
                  className="chip"
                  onClick={() => setPlayingDemo((p) => !p)}
                >
                  {playingDemo ? 'Pause Beat' : 'Play Beat'}
                </button>
              </div>
            </div>
          )}

          <h2 className="font-display" style={{ margin: '12px 0 4px', fontSize: 18, fontWeight: 800 }}>
            {video.title}
          </h2>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
            {video.instructor} • {video.region}
          </div>
          <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
            {video.description}
          </p>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', background: video.accentColor }}
            onClick={() => {
              onClose();
              onOpenDanceLesson(dance);
            }}
          >
            <Play size={15} fill="currentColor" /> Practice Full {dance.name} Lesson
          </button>
        </div>
      </div>
    </div>
  );
};

interface PhotoLightboxModalProps {
  photos: FolkPhotoItem[];
  initialIndex: number;
  favoritePhotoIds?: string[];
  onToggleFavoritePhoto?: (photoId: string) => void;
  onClose: () => void;
}

export const PhotoLightboxModal: React.FC<PhotoLightboxModalProps> = ({
  photos,
  initialIndex,
  favoritePhotoIds = [],
  onToggleFavoritePhoto,
  onClose,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const photo = photos[index] ?? photos[0];
  const isFav = favoritePhotoIds.includes(photo.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(12, 9, 10, 0.84)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 80,
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{ width: '100%', maxWidth: 420, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 13 }}>
            <ImageIcon size={15} color={photo.accentColor} /> Gallery ({index + 1}/{photos.length})
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {onToggleFavoritePhoto && (
              <button
                type="button"
                onClick={() => onToggleFavoritePhoto(photo.id)}
                aria-label={isFav ? 'Remove image from favourites' : 'Save image to favourites'}
                style={{
                  background: isFav ? 'var(--primary-soft)' : 'var(--surface-alt)',
                  border: 'none',
                  borderRadius: 10,
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isFav ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                }}
              >
                <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              style={{
                background: 'var(--surface-alt)',
                border: 'none',
                borderRadius: 10,
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div
          style={{
            height: 256,
            background: '#141110',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <img
            src={photo.imageSrc}
            alt={photo.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <span
            style={{
              position: 'absolute',
              bottom: 10,
              left: 12,
              fontSize: 11,
              fontWeight: 800,
              background: 'rgba(0,0,0,0.68)',
              color: '#ffffff',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            {photo.danceName} • {photo.region}
          </span>
        </div>

        <div style={{ padding: 16 }}>
          <h3 className="font-display" style={{ margin: '0 0 4px', fontSize: 19, fontWeight: 800 }}>
            {photo.title}
          </h3>
          <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
            {photo.caption}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <button
              type="button"
              className="btn btn-outline"
              style={{ flex: 1 }}
              onClick={() => setIndex((i) => (i - 1 + photos.length) % photos.length)}
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ flex: 1 }}
              onClick={() => setIndex((i) => (i + 1) % photos.length)}
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
