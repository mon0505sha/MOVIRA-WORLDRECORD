import React, { useState } from 'react';
import { Bookmark, ChevronRight, LogOut, Moon, Music, Sun, Monitor, Trash2, UserCheck } from 'lucide-react';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { FolkDance, PracticeLogEntry, ThemePreference } from '../models/danceModels';
import type { AuthUser } from '../state/authStore';
import { computeDanceProgress, computeTotalSteps } from '../state/moviraStore';

interface ProgressPageProps {
  user: AuthUser | null;
  completedStepIds: string[];
  bookmarkedDanceIds: string[];
  practiceLogs: PracticeLogEntry[];
  totalXp: number;
  totalPracticeMinutes: number;
  themePreference: ThemePreference;
  onChangeTheme: (pref: ThemePreference) => void;
  onOpenDance: (dance: FolkDance) => void;
  onResetProgress: () => void;
  onSignOut: () => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  user,
  completedStepIds,
  bookmarkedDanceIds,
  practiceLogs,
  totalXp,
  totalPracticeMinutes,
  themePreference,
  onChangeTheme,
  onOpenDance,
  onResetProgress,
  onSignOut,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const totalSteps = computeTotalSteps();
  const overallPct = totalSteps === 0 ? 0 : Math.round((completedStepIds.length / totalSteps) * 100);
  const bookmarkedDances = FOLK_DANCE_CATALOG.filter((d) => bookmarkedDanceIds.includes(d.id));

  return (
    <div className="page-scroll">
      <h1 style={{ margin: '0 0 14px', fontSize: 24, fontWeight: 900 }}>Your Progress</h1>

      {/* Dancer Profile Card */}
      <div
        className="card"
        style={{
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: 16,
            }}
          >
            {user ? user.name.charAt(0).toUpperCase() : <UserCheck size={18} />}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{user ? user.name : 'Guest Dancer'}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {user ? user.email : 'Sign in to save your profile'}
            </div>
          </div>
        </div>
        <button type="button" className="btn btn-outline" style={{ padding: '8px 12px' }} onClick={onSignOut}>
          <LogOut size={15} /> {user ? 'Sign Out' : 'Sign In'}
        </button>
      </div>

      {/* Overall Mastery Card */}
      <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: `conic-gradient(var(--primary) ${overallPct * 3.6}deg, var(--surface-muted) 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'var(--surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: 15,
            }}
          >
            {overallPct}%
          </div>
        </div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 900 }}>{totalXp} Total XP</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            {completedStepIds.length} of {totalSteps} steps mastered • {totalPracticeMinutes} min logged
          </div>
        </div>
      </div>

      {/* Saved Traditions */}
      <h2 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800 }}>Saved Traditions</h2>
      {bookmarkedDances.length === 0 ? (
        <div className="card" style={{ padding: 14, marginBottom: 18, fontSize: 13, color: 'var(--text-muted)' }}>
          Bookmark any folk dance in Explore to keep it handy here.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {bookmarkedDances.map((dance) => (
            <div
              key={dance.id}
              className="card"
              onClick={() => onOpenDance(dance)}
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
                  background: dance.accentColor,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bookmark size={16} fill="#ffffff" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{dance.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {dance.origin}, {dance.country}
                </div>
              </div>
              <ChevronRight size={18} color="var(--text-muted)" />
            </div>
          ))}
        </div>
      )}

      {/* Mastery Breakdown */}
      <h2 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800 }}>Mastery by Tradition</h2>
      <div className="card" style={{ padding: 16, marginBottom: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FOLK_DANCE_CATALOG.map((dance) => {
            const p = computeDanceProgress(dance, completedStepIds);
            const done = dance.steps.filter((s) => completedStepIds.includes(s.id)).length;
            return (
              <div key={dance.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                  <span style={{ fontWeight: 700 }}>{dance.name}</span>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>
                    {done}/{dance.steps.length}
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.round(p * 100)}%`, background: dance.accentColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Practice Journal */}
      <h2 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800 }}>Practice Journal</h2>
      {practiceLogs.length === 0 ? (
        <div className="card" style={{ padding: 14, marginBottom: 18, fontSize: 13, color: 'var(--text-muted)' }}>
          No sessions logged yet. Log a session from Practice Studio or any Dance page.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {practiceLogs.slice(0, 8).map((log) => {
            const dateStr = new Date(log.timestamp).toLocaleDateString();
            return (
              <div key={log.id} className="card" style={{ padding: '12px 14px', display: 'flex', gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'var(--primary-soft)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Music size={16} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>
                    {log.danceName} • {log.minutes} min
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {log.notes ? `${log.notes} (${dateStr})` : `Logged on ${dateStr}`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Appearance & Reset */}
      <h2 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800 }}>Appearance & Data</h2>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Theme Mode</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          <button
            type="button"
            className={`chip ${themePreference === 'system' ? 'active' : ''}`}
            style={{ justifyContent: 'center' }}
            onClick={() => onChangeTheme('system')}
          >
            <Monitor size={14} /> System
          </button>
          <button
            type="button"
            className={`chip ${themePreference === 'light' ? 'active' : ''}`}
            style={{ justifyContent: 'center' }}
            onClick={() => onChangeTheme('light')}
          >
            <Sun size={14} /> Light
          </button>
          <button
            type="button"
            className={`chip ${themePreference === 'dark' ? 'active' : ''}`}
            style={{ justifyContent: 'center' }}
            onClick={() => onChangeTheme('dark')}
          >
            <Moon size={14} /> Dark
          </button>
        </div>

        {confirmingReset ? (
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-outline"
              style={{ flex: 1 }}
              onClick={() => setConfirmingReset(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1, background: 'var(--danger)' }}
              onClick={() => {
                onResetProgress();
                setConfirmingReset(false);
              }}
            >
              Confirm Reset
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-outline"
            style={{ width: '100%', color: 'var(--danger)' }}
            onClick={() => setConfirmingReset(true)}
          >
            <Trash2 size={15} /> Reset All Progress
          </button>
        )}
      </div>
    </div>
  );
};
