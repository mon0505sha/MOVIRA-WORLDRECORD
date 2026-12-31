import React from 'react';
import { Bookmark, Clock, Music, Signal } from 'lucide-react';
import type { FolkDance } from '../models/danceModels';

interface FolkDanceCardProps {
  dance: FolkDance;
  progress: number;
  completedSteps: number;
  isBookmarked: boolean;
  onTap: () => void;
  onBookmarkToggle: () => void;
}

export const FolkDanceCard: React.FC<FolkDanceCardProps> = ({
  dance,
  progress,
  completedSteps,
  isBookmarked,
  onTap,
  onBookmarkToggle,
}) => {
  const totalMinutes = dance.steps.reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <div className="card card-interactive" style={{ overflow: 'hidden' }}>
      <div
        onClick={onTap}
        style={{
          background: `linear-gradient(135deg, ${dance.accentColor}, ${dance.secondaryColor})`,
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          color: '#ffffff',
        }}
      >
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85 }}>
            {dance.region} • {dance.origin}, {dance.country}
          </div>
          <div className="font-display" style={{ fontSize: 21, fontWeight: 900, marginTop: 2 }}>{dance.name}</div>
        </div>
        <button
          type="button"
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark dance'}
          onClick={(e) => {
            e.stopPropagation();
            onBookmarkToggle();
          }}
          style={{
            background: 'rgba(255,255,255,0.18)',
            border: 'none',
            borderRadius: 12,
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            cursor: 'pointer',
          }}
        >
          <Bookmark size={18} fill={isBookmarked ? '#ffffff' : 'none'} />
        </button>
      </div>

      <div onClick={onTap} style={{ padding: 16, cursor: 'pointer' }}>
        <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.45 }}>
          {dance.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <span className="chip" style={{ cursor: 'default' }}>
            <Music size={13} /> {dance.defaultBpm} BPM • {dance.rhythmMeter}
          </span>
          <span className="chip" style={{ cursor: 'default' }}>
            <Signal size={13} /> {dance.difficulty}
          </span>
          <span className="chip" style={{ cursor: 'default' }}>
            <Clock size={13} /> {dance.steps.length} steps • {totalMinutes}m
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="progress-track" style={{ flex: 1 }}>
            <div
              className="progress-fill"
              style={{ width: `${Math.round(progress * 100)}%`, background: dance.accentColor }}
            />
          </div>
          <span style={{ fontSize: 12, fontWeight: 800 }}>
            {completedSteps}/{dance.steps.length} mastered
          </span>
        </div>
      </div>
    </div>
  );
};
