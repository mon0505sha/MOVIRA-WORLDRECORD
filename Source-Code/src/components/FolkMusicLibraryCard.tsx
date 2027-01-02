import React, { useEffect, useMemo, useState } from 'react';
import {
  Disc3,
  Film,
  Music2,
  Pause,
  Play,
  Repeat,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  FOLK_MUSIC_TRACKS,
  type FolkMusicTrack,
  type MusicCategory,
} from '../data/musicCatalog';
import { folkAudioPlayer } from '../utils/folkAudioPlayer';

const MUSIC_CATEGORIES: ('All' | MusicCategory)[] = [
  'All',
  'Tamil & South Indian',
  'North & West Indian',
  'World Folk',
];

export const FolkMusicLibraryCard: React.FC = () => {
  const [category, setCategory] = useState<'All' | MusicCategory>('All');
  const [activeTrack, setActiveTrack] = useState<FolkMusicTrack>(FOLK_MUSIC_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showYoutubeStream, setShowYoutubeStream] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    folkAudioPlayer.setOnEnded(() => setIsPlaying(false));
    return () => {
      folkAudioPlayer.stop();
    };
  }, []);

  useEffect(() => {
    folkAudioPlayer.setRepeat(repeat);
  }, [repeat]);

  useEffect(() => {
    folkAudioPlayer.setVolume(muted ? 0 : volume);
  }, [volume, muted]);

  const filteredTracks = useMemo(() => {
    if (category === 'All') return FOLK_MUSIC_TRACKS;
    return FOLK_MUSIC_TRACKS.filter((t) => t.category === category);
  }, [category]);

  const handleSelectTrack = (track: FolkMusicTrack) => {
    if (activeTrack.id === track.id && isPlaying) {
      folkAudioPlayer.pause();
      setIsPlaying(false);
      return;
    }
    setActiveTrack(track);
    if (!showYoutubeStream) {
      folkAudioPlayer.play(track);
      setIsPlaying(true);
    }
  };

  const handleTogglePlayPause = () => {
    if (isPlaying) {
      folkAudioPlayer.pause();
      setIsPlaying(false);
    } else {
      folkAudioPlayer.play(activeTrack);
      setIsPlaying(true);
    }
  };

  return (
    <div className="card" style={{ padding: 18, marginTop: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Music2 size={18} color="var(--primary)" />
          <div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>Traditional Folk Music Library</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Topic-specific folk rhythms & YouTube music
            </div>
          </div>
        </div>
        <button
          type="button"
          className={`chip ${showYoutubeStream ? 'active' : ''}`}
          onClick={() => {
            const next = !showYoutubeStream;
            if (next && isPlaying) {
              folkAudioPlayer.pause();
              setIsPlaying(false);
            }
            setShowYoutubeStream(next);
          }}
        >
          <Film size={12} /> {showYoutubeStream ? 'Synth Beat' : 'YouTube Audio'}
        </button>
      </div>

      {/* Category Filter */}
      <div className="h-scroll" style={{ marginBottom: 12 }}>
        {MUSIC_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Now Playing Controller or Embedded YouTube Music Player */}
      {showYoutubeStream ? (
        <div
          style={{
            borderRadius: 16,
            overflow: 'hidden',
            marginBottom: 14,
            background: '#141110',
          }}
        >
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9' }}>
            <iframe
              key={activeTrack.id}
              title={activeTrack.title}
              src={`https://www.youtube.com/embed/${activeTrack.youtubeId}?rel=0&playsinline=1&modestbranding=1&origin=https://movira.academy`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
          </div>
          <div style={{ padding: '10px 12px', color: '#ffffff', fontSize: 12, fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{activeTrack.title} • {activeTrack.tradition}</span>
            <a
              href={`https://www.youtube.com/watch?v=${activeTrack.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FDE68A', textDecoration: 'none', fontSize: 11 }}
            >
              YouTube ↗
            </a>
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: 14,
            borderRadius: 16,
            background: `linear-gradient(135deg, ${activeTrack.accentColor}, #231926)`,
            color: '#ffffff',
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Disc3 size={22} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {activeTrack.title}
              </div>
              <div style={{ fontSize: 11, opacity: 0.86 }}>
                {activeTrack.instruments} • {activeTrack.bpm} BPM
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: 'none',
                background: '#ffffff',
                color: activeTrack.accentColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
            </button>

            <button
              type="button"
              onClick={() => setRepeat((r) => !r)}
              aria-label={repeat ? 'Disable repeat' : 'Enable repeat'}
              style={{
                padding: '7px 10px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.35)',
                background: repeat ? 'rgba(255,255,255,0.24)' : 'transparent',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11,
                fontWeight: 800,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Repeat size={13} /> {repeat ? 'Repeat On' : 'Once'}
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute' : 'Mute'}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                padding: 4,
              }}
            >
              {muted || volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                setMuted(false);
                setVolume(Number(e.target.value));
              }}
              aria-label="Music volume"
              style={{ flex: 1, accentColor: '#ffffff', minWidth: 60 }}
            />
          </div>
        </div>
      )}

      {/* Track List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filteredTracks.map((track) => {
          const isCurrent = activeTrack.id === track.id;
          return (
            <div
              key={track.id}
              onClick={() => handleSelectTrack(track)}
              style={{
                padding: '10px 12px',
                borderRadius: 14,
                background: isCurrent ? `${track.accentColor}16` : 'var(--surface-alt)',
                border: `1px solid ${isCurrent ? track.accentColor : 'transparent'}`,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: isCurrent ? track.accentColor : 'var(--surface)',
                  color: isCurrent ? '#ffffff' : track.accentColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {isCurrent && isPlaying && !showYoutubeStream ? (
                  <Pause size={15} fill="currentColor" />
                ) : (
                  <Play size={15} fill="currentColor" />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{track.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {track.tradition} • {track.region} • {track.bpm} BPM
                </div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>
                {Math.floor(track.durationSec / 60)}:{String(track.durationSec % 60).padStart(2, '0')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
