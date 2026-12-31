import React, { useState } from 'react';
import { ArrowLeft, Bookmark, Check, Film, Gauge, Music, Play, PlusCircle, Signal } from 'lucide-react';
import { VideoPlayerModal } from '../components/MediaViewerModal';
import { POPULAR_FOLK_VIDEOS } from '../data/mediaCatalog';
import type { FolkDance } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';

interface DanceDetailPageProps {
  dance: FolkDance;
  completedStepIds: string[];
  isBookmarked: boolean;
  onBack: () => void;
  onToggleBookmark: () => void;
  onStartLesson: (stepIndex: number) => void;
  onLogPractice: (minutes: number, notes: string) => void;
}

export const DanceDetailPage: React.FC<DanceDetailPageProps> = ({
  dance,
  completedStepIds,
  isBookmarked,
  onBack,
  onToggleBookmark,
  onStartLesson,
  onLogPractice,
}) => {
  const [showLogModal, setShowLogModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [minutes, setMinutes] = useState(15);
  const [notes, setNotes] = useState('');

  const matchingVideo = POPULAR_FOLK_VIDEOS.find((v) => v.danceId === dance.id);

  const progress = computeDanceProgress(dance, completedStepIds);
  const completedCount = dance.steps.filter((s) => completedStepIds.includes(s.id)).length;
  const nextStepIndex = Math.max(
    0,
    dance.steps.findIndex((s) => !completedStepIds.includes(s.id)),
  );

  return (
    <div className="page-scroll" style={{ paddingTop: 0, paddingLeft: 0, paddingRight: 0 }}>
      {/* Hero Banner */}
      <div
        style={{
          background: `linear-gradient(135deg, ${dance.accentColor}, ${dance.secondaryColor})`,
          padding: '16px 18px 24px',
          color: '#ffffff',
          borderBottomLeftRadius: 26,
          borderBottomRightRadius: 26,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              background: 'rgba(255,255,255,0.2)',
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
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            onClick={onToggleBookmark}
            style={{
              background: 'rgba(255,255,255,0.2)',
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
            aria-label="Toggle bookmark"
          >
            <Bookmark size={18} fill={isBookmarked ? '#ffffff' : 'none'} />
          </button>
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.88 }}>
          {dance.origin}, {dance.country}
        </div>
        <h1 style={{ margin: '4px 0 6px', fontSize: 28, fontWeight: 900 }}>{dance.name}</h1>
        <p style={{ margin: 0, fontSize: 14, opacity: 0.9, lineHeight: 1.4 }}>{dance.tagline}</p>
      </div>

      <div style={{ padding: '18px 18px 24px' }}>
        {/* Progress & Actions */}
        <div className="card" style={{ padding: 16, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontWeight: 800, fontSize: 14 }}>Curriculum Progress</span>
            <span style={{ fontWeight: 800, fontSize: 13, color: dance.accentColor }}>
              {completedCount}/{dance.steps.length} steps
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: 14 }}>
            <div
              className="progress-fill"
              style={{ width: `${Math.round(progress * 100)}%`, background: dance.accentColor }}
            />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1, background: dance.accentColor }}
              onClick={() => onStartLesson(nextStepIndex)}
            >
              <Play size={16} fill="currentColor" /> Start Lesson
            </button>
            {matchingVideo && (
              <button
                type="button"
                className="btn btn-tonal"
                onClick={() => setShowVideoModal(true)}
              >
                <Film size={16} /> Watch Video
              </button>
            )}
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowLogModal(true)}
            >
              <PlusCircle size={16} /> Log
            </button>
          </div>
        </div>

        {/* Quick Facts */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          <span className="chip" style={{ cursor: 'default' }}>
            <Music size={13} /> {dance.rhythmMeter}
          </span>
          <span className="chip" style={{ cursor: 'default' }}>
            <Gauge size={13} /> {dance.defaultBpm} BPM
          </span>
          <span className="chip" style={{ cursor: 'default' }}>
            <Signal size={13} /> {dance.difficulty}
          </span>
        </div>

        {/* Step-by-Step Curriculum */}
        <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 900 }}>Step-by-Step Curriculum</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
          {dance.steps.map((step, index) => {
            const done = completedStepIds.includes(step.id);
            return (
              <div
                key={step.id}
                className="card"
                onClick={() => onStartLesson(index)}
                style={{
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    background: done ? 'var(--success)' : `${dance.accentColor}20`,
                    color: done ? '#ffffff' : dance.accentColor,
                  }}
                >
                  {done ? <Check size={18} /> : index + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {step.durationMinutes} min • {step.difficulty} • {step.counts.length} counts
                  </div>
                </div>
                <Play size={18} color={dance.accentColor} />
              </div>
            );
          })}
        </div>

        {/* Cultural Context */}
        <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 900 }}>Cultural Context & Heritage</h2>
        <div className="card" style={{ padding: 16 }}>
          <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.5 }}>{dance.description}</p>
          <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 4 }}>Origins & History</div>
          <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {dance.culturalHistory}
          </p>
          <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 4 }}>Traditional Attire</div>
          <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {dance.traditionalAttire}
          </p>
          <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 8 }}>Live Instruments</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {dance.instruments.map((inst) => (
              <span key={inst} className="chip" style={{ cursor: 'default' }}>
                {inst}
              </span>
            ))}
          </div>
        </div>
      </div>

      {showVideoModal && matchingVideo && (
        <VideoPlayerModal
          video={matchingVideo}
          onClose={() => setShowVideoModal(false)}
          onOpenDanceLesson={() => onStartLesson(nextStepIndex)}
        />
      )}

      {/* Practice Log Modal */}
      {showLogModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 60,
          }}
        >
          <div className="card" style={{ width: '100%', maxWidth: 380, padding: 20 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 900 }}>Log {dance.name} Practice</h3>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Duration: {minutes} minutes</div>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              style={{ width: '100%', accentColor: dance.accentColor, marginBottom: 12 }}
            />
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Session notes (optional)..."
              style={{
                width: '100%',
                borderRadius: 12,
                border: '1px solid var(--border)',
                padding: 10,
                background: 'var(--surface-alt)',
                color: 'var(--text)',
                marginBottom: 14,
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-outline" onClick={() => setShowLogModal(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onLogPractice(minutes, notes);
                  setNotes('');
                  setShowLogModal(false);
                }}
              >
                Save Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
