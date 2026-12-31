import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Download,
  Film,
  Gauge,
  Globe2,
  Heart,
  History,
  Lightbulb,
  MapPin,
  Music,
  Play,
  PlusCircle,
  Shirt,
  Signal,
  Sparkles,
} from 'lucide-react';
import { VideoPlayerModal } from '../components/MediaViewerModal';
import { POPULAR_FOLK_VIDEOS } from '../data/mediaCatalog';
import type { DifficultyLevel, FolkDance } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';

interface DanceDetailPageProps {
  dance: FolkDance;
  completedStepIds: string[];
  favoriteStepIds: string[];
  favoriteVideoIds: string[];
  isBookmarked: boolean;
  isDownloadedOffline: boolean;
  onBack: () => void;
  onToggleBookmark: () => void;
  onToggleDownloadOffline: () => void;
  onToggleFavoriteStep: (stepId: string) => void;
  onToggleFavoriteVideo: (videoId: string) => void;
  onWatchVideo: (videoId: string) => void;
  onStartLesson: (stepIndex: number) => void;
  onLogPractice: (minutes: number, notes: string) => void;
}

export const DanceDetailPage: React.FC<DanceDetailPageProps> = ({
  dance,
  completedStepIds,
  favoriteStepIds,
  favoriteVideoIds,
  isBookmarked,
  isDownloadedOffline,
  onBack,
  onToggleBookmark,
  onToggleDownloadOffline,
  onToggleFavoriteStep,
  onToggleFavoriteVideo,
  onWatchVideo,
  onStartLesson,
  onLogPractice,
}) => {
  const [showLogModal, setShowLogModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'All'>('All');
  const [minutes, setMinutes] = useState(15);
  const [notes, setNotes] = useState('');

  const filteredSteps =
    levelFilter === 'All'
      ? dance.steps
      : dance.steps.filter((s) => s.difficulty === levelFilter);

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
          {dance.region} • {dance.origin}, {dance.country}
        </div>
        <h1 style={{ margin: '4px 0 6px', fontSize: 28, fontWeight: 900 }}>{dance.name}</h1>
        <p style={{ margin: 0, fontSize: 14, opacity: 0.9, lineHeight: 1.4 }}>{dance.tagline}</p>
      </div>

      <div style={{ padding: '18px 18px 28px' }}>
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
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
                onClick={() => {
                  onWatchVideo(matchingVideo.id);
                  setShowVideoModal(true);
                }}
              >
                <Film size={16} /> Watch Video
              </button>
            )}
            <button
              type="button"
              className="btn btn-outline"
              onClick={onToggleDownloadOffline}
              style={{
                color: isDownloadedOffline ? 'var(--success)' : 'var(--text)',
                borderColor: isDownloadedOffline ? 'var(--success)' : 'var(--border)',
              }}
            >
              {isDownloadedOffline ? <CheckCircle2 size={16} /> : <Download size={16} />}
              {isDownloadedOffline ? 'Offline' : 'Save Offline'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowLogModal(true)}
            >
              <PlusCircle size={16} /> Log
            </button>
          </div>
        </div>

        {/* Origin & Rhythm Facts */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          <span className="chip" style={{ cursor: 'default' }}>
            <MapPin size={13} /> {dance.origin}, {dance.country}
          </span>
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>Step-by-Step Lessons</h2>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
            {filteredSteps.length} {filteredSteps.length === 1 ? 'lesson' : 'lessons'}
          </span>
        </div>
        <div className="h-scroll" style={{ marginBottom: 12 }}>
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip ${levelFilter === lvl ? 'active' : ''}`}
              onClick={() => setLevelFilter(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
          {filteredSteps.length === 0 ? (
            <div className="card" style={{ padding: 14, fontSize: 13, color: 'var(--text-muted)' }}>
              No {levelFilter} lessons in this tradition yet. Try selecting All.
            </div>
          ) : (
            filteredSteps.map((step) => {
              const originalIndex = dance.steps.findIndex((s) => s.id === step.id);
              const done = completedStepIds.includes(step.id);
              return (
                <div
                  key={step.id}
                  className="card card-interactive"
                  onClick={() => onStartLesson(originalIndex)}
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
                    {done ? <Check size={18} /> : originalIndex + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{step.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {step.durationMinutes} min • {step.difficulty} • {step.counts.length} counts
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Toggle tutorial favourite"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavoriteStep(step.id);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 6,
                      cursor: 'pointer',
                      color: favoriteStepIds.includes(step.id) ? 'var(--primary)' : 'var(--text-muted)',
                    }}
                  >
                    <Heart size={17} fill={favoriteStepIds.includes(step.id) ? 'currentColor' : 'none'} />
                  </button>
                  <Play size={18} color={dance.accentColor} />
                </div>
              );
            })
          )}
        </div>

        {/* Dance History & Origin */}
        <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 900 }}>History & Origin</h2>
        <div className="card" style={{ padding: 16, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14, marginBottom: 6 }}>
            <History size={16} color={dance.accentColor} /> Dance History
          </div>
          <p style={{ margin: '0 0 10px', fontSize: 14, lineHeight: 1.5 }}>{dance.description}</p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {dance.culturalHistory}
          </p>
        </div>

        {/* Costumes & Instruments */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginBottom: 14 }}>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14, marginBottom: 6 }}>
              <Shirt size={16} color={dance.accentColor} /> Costumes & Traditional Attire
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
              {dance.traditionalAttire}
            </p>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14, marginBottom: 8 }}>
              <Music size={16} color={dance.accentColor} /> Traditional Instruments
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {dance.instruments.map((inst) => (
                <span key={inst} className="chip" style={{ cursor: 'default' }}>
                  {inst}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Cultural Importance */}
        <div className="card" style={{ padding: 16, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14, marginBottom: 6 }}>
            <Globe2 size={16} color={dance.accentColor} /> Cultural Importance
          </div>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {dance.culturalImportance}
          </p>
        </div>

        {/* Interesting Facts */}
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14, marginBottom: 10 }}>
            <Sparkles size={16} color={dance.accentColor} /> Interesting Facts
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {dance.interestingFacts.map((fact) => (
              <div
                key={fact}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: 'var(--surface-alt)',
                }}
              >
                <Lightbulb size={15} color={dance.accentColor} style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, lineHeight: 1.45 }}>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showVideoModal && matchingVideo && (
        <VideoPlayerModal
          video={matchingVideo}
          isFavorite={favoriteVideoIds.includes(matchingVideo.id)}
          onToggleFavorite={onToggleFavoriteVideo}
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
