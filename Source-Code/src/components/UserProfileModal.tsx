import React, { useState } from 'react';
import {
  Bookmark,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Save,
  User,
  X,
} from 'lucide-react';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { DifficultyLevel, FolkDance, PracticeLogEntry } from '../models/danceModels';
import { PRESET_AVATAR_PHOTOS, type UserProfile } from '../utils/profileStore';

interface UserProfileModalProps {
  profile: UserProfile;
  savedDances: FolkDance[];
  completedStepCount: number;
  practiceLogs: PracticeLogEntry[];
  onSaveProfile: (next: UserProfile) => void;
  onOpenDance: (dance: FolkDance) => void;
  onClose: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  profile,
  savedDances,
  completedStepCount,
  practiceLogs,
  onSaveProfile,
  onOpenDance,
  onClose,
}) => {
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [savedToast, setSavedToast] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, photoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit User Profile"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(12, 9, 10, 0.76)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 90,
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 460,
          maxHeight: '88dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <User size={18} color="var(--primary)" />
            <span style={{ fontWeight: 900, fontSize: 16 }}>Dancer Profile</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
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

        {/* Scrollable Body */}
        <div style={{ padding: 16, overflowY: 'auto', flex: 1 }}>
          {/* Avatar & Photo Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <div style={{ position: 'relative' }}>
              <img
                src={draft.photoUrl}
                alt={draft.name}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2.5px solid var(--primary)',
                }}
              />
              <label
                title="Upload custom photo"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Camera size={13} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{draft.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={12} /> {draft.city || 'Location not set'}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', marginTop: 3 }}>
                {draft.skillLevel} • Loves {draft.favoriteTradition}
              </div>
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', marginBottom: 6 }}>
            Choose Profile Avatar
          </div>
          <div className="h-scroll" style={{ marginBottom: 16 }}>
            {PRESET_AVATAR_PHOTOS.map((preset) => {
              const selected = draft.photoUrl === preset.url;
              return (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, photoUrl: preset.url }))}
                  style={{
                    border: selected ? '2px solid var(--primary)' : '1px solid var(--border)',
                    borderRadius: 12,
                    padding: 3,
                    background: 'var(--surface-alt)',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    style={{ width: 42, height: 42, borderRadius: 9, objectFit: 'cover', display: 'block' }}
                  />
                </button>
              );
            })}
          </div>

          {/* Personal Details Form */}
          <form onSubmit={handleSave} style={{ marginBottom: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>Full Name</label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>City / Region</label>
                <input
                  type="text"
                  value={draft.city}
                  onChange={(e) => setDraft((p) => ({ ...p, city: e.target.value }))}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>Skill Level</label>
                <select
                  value={draft.skillLevel}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, skillLevel: e.target.value as DifficultyLevel }))
                  }
                  style={inputStyle}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>
                  Favourite Tradition
                </label>
                <select
                  value={draft.favoriteTradition}
                  onChange={(e) => setDraft((p) => ({ ...p, favoriteTradition: e.target.value }))}
                  style={inputStyle}
                >
                  {FOLK_DANCE_CATALOG.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 10 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>Bio / Learning Goal</label>
              <textarea
                rows={2}
                value={draft.bio}
                onChange={(e) => setDraft((p) => ({ ...p, bio: e.target.value }))}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Save size={15} /> Save Profile Details
            </button>

            {savedToast && (
              <div style={{ marginTop: 8, fontSize: 12, fontWeight: 800, color: 'var(--success)', textAlign: 'center' }}>
                ✓ Profile updated and saved!
              </div>
            )}
          </form>

          {/* Saved Dances */}
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Bookmark size={15} color="var(--primary)" /> Saved Dances ({savedDances.length})
          </div>
          {savedDances.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>
              No saved dances yet. Bookmark any dance in Explore to see it here.
            </div>
          ) : (
            <div className="h-scroll" style={{ marginBottom: 16 }}>
              {savedDances.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="chip"
                  onClick={() => {
                    onClose();
                    onOpenDance(d);
                  }}
                >
                  {d.name}
                </button>
              ))}
            </div>
          )}

          {/* Learning History */}
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} color="var(--tertiary)" /> Learning History ({completedStepCount} steps mastered)
          </div>
          {practiceLogs.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              No practice sessions logged yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {practiceLogs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'var(--surface-alt)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                  }}
                >
                  <CheckCircle2 size={14} color="var(--success)" />
                  <span style={{ flex: 1, fontWeight: 700 }}>
                    {log.danceName} • {log.minutes} min
                  </span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {new Date(log.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '8px 10px',
  borderRadius: 10,
  border: '1px solid var(--border)',
  background: 'var(--surface-alt)',
  color: 'var(--text)',
  fontSize: 12,
  outline: 'none',
};
