import React from 'react';
import { Award, CheckCircle2, ChevronRight, Clock, Flame, Music, Play, Zap } from 'lucide-react';
import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';
import type { DanceRegion, FolkDance } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';

const REGIONS: DanceRegion[] = ['South Asia', 'Europe', 'Americas', 'Oceania'];

interface HomePageProps {
  completedStepIds: string[];
  totalXp: number;
  streakDays: number;
  totalPracticeMinutes: number;
  quizBestScore: number;
  continueDance: FolkDance;
  onOpenDance: (dance: FolkDance) => void;
  onResumeLesson: (dance: FolkDance) => void;
  onExploreRegion: (region: DanceRegion | null) => void;
  onOpenPractice: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedStepIds,
  totalXp,
  streakDays,
  totalPracticeMinutes,
  quizBestScore,
  continueDance,
  onOpenDance,
  onResumeLesson,
  onExploreRegion,
  onOpenPractice,
}) => {
  const totalSteps = FOLK_DANCE_CATALOG.reduce((s, d) => s + d.steps.length, 0);
  const continueProgress = computeDanceProgress(continueDance, completedStepIds);

  return (
    <div className="page-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src="./movira-logo.png"
            alt="Movira logo"
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              objectFit: 'cover',
              boxShadow: '0 4px 12px rgba(184, 59, 46, 0.25)',
            }}
          />
          <div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, letterSpacing: -0.5 }}>Movira</h1>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Folk Dance Academy</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 10px',
              borderRadius: 999,
              background: 'rgba(217, 107, 39, 0.14)',
              color: '#D96B27',
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            <Flame size={14} /> {streakDays}d
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 10px',
              borderRadius: 999,
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            <Zap size={14} /> {totalXp} XP
          </span>
        </div>
      </div>

      {/* Hero Continue Learning Card */}
      <div
        style={{
          background: `linear-gradient(135deg, ${continueDance.accentColor}, ${continueDance.secondaryColor})`,
          borderRadius: 24,
          padding: 20,
          color: '#ffffff',
          boxShadow: '0 12px 28px rgba(0,0,0,0.16)',
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 0.7,
              background: 'rgba(255,255,255,0.22)',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            CONTINUE LEARNING
          </span>
          <span style={{ fontWeight: 800, fontSize: 14 }}>{Math.round(continueProgress * 100)}%</span>
        </div>

        <div className="font-display" style={{ fontSize: 25, fontWeight: 900 }}>{continueDance.name}</div>
        <div style={{ fontSize: 13, opacity: 0.85, marginTop: 3 }}>
          {continueDance.origin}, {continueDance.country} • {continueDance.rhythmMeter}
        </div>

        <div
          style={{
            marginTop: 14,
            height: 6,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.25)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${Math.round(continueProgress * 100)}%`,
              height: '100%',
              background: '#ffffff',
              borderRadius: 999,
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button
            type="button"
            className="btn"
            style={{ background: '#ffffff', color: continueDance.accentColor }}
            onClick={() => onResumeLesson(continueDance)}
          >
            <Play size={16} fill="currentColor" /> Resume Step
          </button>
          <button
            type="button"
            className="btn"
            style={{ background: 'transparent', color: '#ffffff', border: '1px solid rgba(255,255,255,0.5)' }}
            onClick={() => onOpenDance(continueDance)}
          >
            Curriculum
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
        <div className="card card-interactive" style={{ padding: '12px 10px', textAlign: 'center' }}>
          <div
            className="icon-badge"
            style={{ width: 34, height: 34, borderRadius: 11, background: 'rgba(42, 123, 76, 0.14)', margin: '0 auto 6px', boxShadow: 'none' }}
          >
            <CheckCircle2 size={18} color="var(--success)" />
          </div>
          <div style={{ fontSize: 16, fontWeight: 900 }}>
            {completedStepIds.length}/{totalSteps}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Steps Mastered</div>
        </div>
        <div className="card card-interactive" style={{ padding: '12px 10px', textAlign: 'center' }}>
          <div
            className="icon-badge"
            style={{ width: 34, height: 34, borderRadius: 11, background: 'rgba(40, 75, 126, 0.14)', margin: '0 auto 6px', boxShadow: 'none' }}
          >
            <Clock size={18} color="var(--tertiary)" />
          </div>
          <div style={{ fontSize: 16, fontWeight: 900 }}>{totalPracticeMinutes}m</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Logged Time</div>
        </div>
        <div className="card card-interactive" style={{ padding: '12px 10px', textAlign: 'center' }}>
          <div
            className="icon-badge"
            style={{ width: 34, height: 34, borderRadius: 11, background: 'rgba(223, 134, 38, 0.15)', margin: '0 auto 6px', boxShadow: 'none' }}
          >
            <Award size={18} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: 16, fontWeight: 900 }}>
            {quizBestScore}/{FOLK_QUIZ_QUESTIONS.length}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Quiz Best</div>
        </div>
      </div>

      {/* Region Shortcuts */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Explore by Region</h2>
        <button
          type="button"
          onClick={() => onExploreRegion(null)}
          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
        >
          View all
        </button>
      </div>
      <div className="h-scroll" style={{ marginBottom: 22 }}>
        {REGIONS.map((region) => (
          <button key={region} type="button" className="chip" onClick={() => onExploreRegion(region)}>
            {region}
          </button>
        ))}
      </div>

      {/* Featured Traditions */}
      <h2 style={{ margin: '0 0 10px', fontSize: 17, fontWeight: 800 }}>Featured Traditions</h2>
      <div className="h-scroll" style={{ marginBottom: 20 }}>
        {FOLK_DANCE_CATALOG.map((dance) => (
          <div
            key={dance.id}
            className="card card-interactive"
            onClick={() => onOpenDance(dance)}
            style={{ minWidth: 220, maxWidth: 220, padding: 14, cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>{dance.origin}</span>
              <span style={{ fontSize: 11, fontWeight: 800, color: dance.accentColor }}>{dance.defaultBpm} BPM</span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>{dance.name}</div>
            <p style={{ margin: '0 0 10px', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>
              {dance.tagline}
            </p>
            <div style={{ fontSize: 11, fontWeight: 700 }}>
              {dance.steps.length} lessons • {dance.difficulty}
            </div>
          </div>
        ))}
      </div>

      {/* Practice Studio Shortcut */}
      <div
        className="card card-interactive"
        onClick={onOpenPractice}
        style={{
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            background: 'var(--primary-soft)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Music size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 14 }}>Practice Studio & Cultural Quiz</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Train with the live folk metronome and test your rhythm knowledge.
          </div>
        </div>
        <ChevronRight size={18} color="var(--text-muted)" />
      </div>
    </div>
  );
};
