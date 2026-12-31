import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlipHorizontal2,
  Hand,
  Heart,
  Lightbulb,
  Pause,
  Play,
  UserCheck,
} from 'lucide-react';
import { FootworkStageVisualizer } from '../components/FootworkStageVisualizer';
import type { FolkDance } from '../models/danceModels';
import { audioMetronome } from '../utils/audioMetronome';

interface LessonPlayerPageProps {
  dance: FolkDance;
  initialStepIndex: number;
  completedStepIds: string[];
  favoriteStepIds: string[];
  onBack: () => void;
  onToggleMastered: (stepId: string) => void;
  onToggleFavoriteStep: (stepId: string) => void;
}

export const LessonPlayerPage: React.FC<LessonPlayerPageProps> = ({
  dance,
  initialStepIndex,
  completedStepIds,
  favoriteStepIds,
  onBack,
  onToggleMastered,
  onToggleFavoriteStep,
}) => {
  const [stepIndex, setStepIndex] = useState(() =>
    Math.max(0, Math.min(initialStepIndex, dance.steps.length - 1)),
  );
  const [countIndex, setCountIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mirrored, setMirrored] = useState(false);
  const [tempoMultiplier, setTempoMultiplier] = useState<0.75 | 1 | 1.25>(1);

  const step = dance.steps[stepIndex];
  const cue = step.counts[countIndex] ?? step.counts[0];
  const isMastered = completedStepIds.includes(step.id);

  useEffect(() => {
    if (!isPlaying) return;
    const effectiveBpm = Math.max(50, Math.min(180, Math.round(dance.defaultBpm * tempoMultiplier)));
    const intervalMs = Math.round(60000 / effectiveBpm);
    const id = window.setInterval(() => {
      setCountIndex((prev) => {
        const next = (prev + 1) % step.counts.length;
        audioMetronome.playBeat(next === 0);
        return next;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isPlaying, dance.defaultBpm, tempoMultiplier, step.counts.length]);

  const goToStep = (index: number) => {
    setIsPlaying(false);
    setCountIndex(0);
    setStepIndex(index);
  };

  return (
    <div className="page-scroll" style={{ paddingBottom: 100 }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: '8px 10px' }}
            onClick={onBack}
            aria-label="Back to curriculum"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>{dance.name}</div>
            <div style={{ fontSize: 16, fontWeight: 900 }}>
              Step {stepIndex + 1} of {dance.steps.length}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`chip ${favoriteStepIds.includes(step.id) ? 'active' : ''}`}
            onClick={() => onToggleFavoriteStep(step.id)}
            aria-label="Toggle tutorial favourite"
          >
            <Heart size={14} fill={favoriteStepIds.includes(step.id) ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className={`chip ${mirrored ? 'active' : ''}`}
            onClick={() => setMirrored((m) => !m)}
          >
            <FlipHorizontal2 size={14} /> Mirror
          </button>
        </div>
      </div>

      {/* Step Indicator Bars */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {dance.steps.map((s, i) => {
          const active = i === stepIndex;
          const done = completedStepIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goToStep(i)}
              aria-label={`Go to step ${i + 1}`}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 4,
                border: 'none',
                cursor: 'pointer',
                background: active ? dance.accentColor : done ? 'var(--success)' : 'var(--surface-muted)',
              }}
            />
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <span
          className="chip"
          style={{
            cursor: 'default',
            background: `${dance.accentColor}18`,
            color: dance.accentColor,
            borderColor: 'transparent',
          }}
        >
          {step.difficulty} Level
        </span>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
          {step.durationMinutes} min • {step.counts.length} counts
        </span>
      </div>
      <h1 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 900 }}>{step.title}</h1>
      <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.45 }}>
        {step.summary}
      </p>

      {/* Footwork Visualizer */}
      <FootworkStageVisualizer cue={cue} accentColor={dance.accentColor} mirrored={mirrored} />

      {/* Active Cue Card */}
      <div
        className="card"
        style={{
          marginTop: 12,
          padding: 14,
          background: `${dance.accentColor}12`,
          borderColor: `${dance.accentColor}40`,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 14 }}>Footwork: {cue.footAction}</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
          Arms & Framing: {cue.armCue}
        </div>
      </div>

      {/* Count Selector */}
      <div className="h-scroll" style={{ marginTop: 12, marginBottom: 12 }}>
        {step.counts.map((c, idx) => (
          <button
            key={c.countLabel}
            type="button"
            className={`chip ${idx === countIndex ? 'active' : ''}`}
            onClick={() => setCountIndex(idx)}
          >
            Count {c.countLabel}
          </button>
        ))}
      </div>

      {/* Playback & Tempo Controls */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 1, background: dance.accentColor }}
          onClick={() => setIsPlaying((p) => !p)}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          {isPlaying ? 'Pause Auto-Count' : 'Play Auto-Count'}
        </button>
        <div style={{ display: 'flex', gap: 4 }}>
          {([0.75, 1, 1.25] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`chip ${tempoMultiplier === t ? 'active' : ''}`}
              onClick={() => setTempoMultiplier(t)}
            >
              {t}x
            </button>
          ))}
        </div>
      </div>

      {/* Step-by-Step Instructions & Demonstration Sequence */}
      <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 900 }}>Step-by-Step Instructions</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
        {step.counts.map((c, idx) => {
          const active = idx === countIndex;
          return (
            <button
              key={c.countLabel}
              type="button"
              className="card"
              onClick={() => setCountIndex(idx)}
              style={{
                textAlign: 'left',
                padding: '11px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
                borderColor: active ? dance.accentColor : 'var(--border)',
                background: active ? `${dance.accentColor}12` : 'var(--surface)',
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 13,
                  flexShrink: 0,
                  background: active ? dance.accentColor : 'var(--surface-muted)',
                  color: active ? '#ffffff' : 'var(--text)',
                }}
              >
                {c.countLabel}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13, color: 'var(--text)' }}>{c.footAction}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                  Arms: {c.armCue}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Coaching Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <CoachingCard
          icon={<UserCheck size={18} color="var(--primary)" />}
          title="Posture & Alignment"
          body={step.postureCue}
        />
        <CoachingCard
          icon={<Hand size={18} color="var(--secondary)" />}
          title="Arms, Hands & Mudras"
          body={step.armAndHandCue}
        />
        <CoachingCard
          icon={<AlertTriangle size={18} color="var(--danger)" />}
          title="Common Mistake to Avoid"
          body={step.commonMistake}
        />
        <CoachingCard
          icon={<Lightbulb size={18} color="var(--success)" />}
          title="Pro Tip"
          body={step.proTip}
        />
      </div>

      {/* Bottom Action Bar */}
      <div
        className="bottom-nav"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 16px calc(10px + env(safe-area-inset-bottom))',
        }}
      >
        <button
          type="button"
          className="btn btn-outline"
          disabled={stepIndex === 0}
          onClick={() => goToStep(stepIndex - 1)}
          aria-label="Previous step"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="btn btn-primary"
          style={{
            flex: 1,
            background: isMastered ? 'var(--success)' : 'var(--primary)',
          }}
          onClick={() => onToggleMastered(step.id)}
        >
          <CheckCircle2 size={16} />
          {isMastered ? 'Step Mastered' : 'Mark Mastered (+50 XP)'}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          disabled={stepIndex === dance.steps.length - 1}
          onClick={() => goToStep(stepIndex + 1)}
          aria-label="Next step"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

const CoachingCard: React.FC<{ icon: React.ReactNode; title: string; body: string }> = ({
  icon,
  title,
  body,
}) => (
  <div className="card" style={{ padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 12,
        background: 'var(--surface-alt)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div>
      <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 3 }}>{title}</div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>{body}</div>
    </div>
  </div>
);
