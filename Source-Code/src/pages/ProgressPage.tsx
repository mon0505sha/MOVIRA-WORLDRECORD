import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  Film,
  Flame,
  GraduationCap,
  Heart,
  Image as ImageIcon,
  LogOut,
  Monitor,
  Moon,
  Music,
  Pencil,
  Play,
  Settings,
  Sun,
  Trash2,
  Trophy,
  WifiOff,
} from 'lucide-react';
import { PhotoLightboxModal, VideoPlayerModal } from '../components/MediaViewerModal';
import { MiniAiMentor } from '../components/MiniAiMentor';
import { ProgressChartsCard } from '../components/ProgressChartsCard';
import { SettingsModal } from '../components/SettingsModal';
import { UserProfileModal } from '../components/UserProfileModal';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import {
  FOLK_PHOTO_GALLERY,
  POPULAR_FOLK_VIDEOS,
  type FolkVideoItem,
} from '../data/mediaCatalog';
import type { FolkDance, PracticeLogEntry, ThemePreference } from '../models/danceModels';
import type { AuthUser } from '../state/authStore';
import { computeDanceProgress, computeTotalSteps } from '../state/moviraStore';
import { getAchievementBadges } from '../utils/dailyChallenges';
import {
  buildOfflineStudyPackText,
  getOfflineStats,
  type OfflineState,
} from '../utils/offlineStore';
import type { NotificationPreferences } from '../utils/notificationsStore';
import type { UserProfile } from '../utils/profileStore';
import type { AppSettings } from '../utils/settingsStore';

type FavTab = 'all' | 'dances' | 'tutorials' | 'videos' | 'images';

interface ProgressPageProps {
  user: AuthUser | null;
  userProfile: UserProfile;
  offlineState: OfflineState;
  appSettings: AppSettings;
  notifPrefs: NotificationPreferences;
  completedStepIds: string[];
  completedDailyDates: string[];
  enrolledDanceIds: string[];
  recentlyWatchedVideoIds: string[];
  bookmarkedDanceIds: string[];
  favoriteVideoIds: string[];
  favoritePhotoIds: string[];
  favoriteStepIds: string[];
  practiceLogs: PracticeLogEntry[];
  totalXp: number;
  streakDays: number;
  totalPracticeMinutes: number;
  quizBestScore: number;
  themePreference: ThemePreference;
  onSaveProfile: (next: UserProfile) => void;
  onUpdateSettings: (next: AppSettings) => void;
  onUpdateNotifPrefs: (next: NotificationPreferences) => void;
  onToggleOfflineMode: () => void;
  onToggleDownloadDance: (danceId: string) => void;
  onToggleDownloadVideo: (videoId: string) => void;
  onChangeTheme: (pref: ThemePreference) => void;
  onOpenDance: (dance: FolkDance) => void;
  onOpenLesson: (dance: FolkDance, stepIndex: number) => void;
  onWatchVideo: (videoId: string) => void;
  onToggleBookmark: (danceId: string) => void;
  onToggleFavoriteVideo: (videoId: string) => void;
  onToggleFavoritePhoto: (photoId: string) => void;
  onToggleFavoriteStep: (stepId: string) => void;
  onResetProgress: () => void;
  onSignOut: () => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  user,
  userProfile,
  offlineState,
  appSettings,
  notifPrefs,
  completedStepIds,
  completedDailyDates,
  enrolledDanceIds,
  recentlyWatchedVideoIds,
  bookmarkedDanceIds,
  favoriteVideoIds,
  favoritePhotoIds,
  favoriteStepIds,
  practiceLogs,
  totalXp,
  streakDays,
  totalPracticeMinutes,
  quizBestScore,
  themePreference,
  onSaveProfile,
  onUpdateSettings,
  onUpdateNotifPrefs,
  onToggleOfflineMode,
  onToggleDownloadDance,
  onToggleDownloadVideo,
  onChangeTheme,
  onOpenDance,
  onOpenLesson,
  onWatchVideo,
  onToggleBookmark,
  onToggleFavoriteVideo,
  onToggleFavoritePhoto,
  onToggleFavoriteStep,
  onResetProgress,
  onSignOut,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [favTab, setFavTab] = useState<FavTab>('all');
  const [activeVideo, setActiveVideo] = useState<FolkVideoItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const offlineStats = getOfflineStats(offlineState);
  const downloadedDances = FOLK_DANCE_CATALOG.filter((d) =>
    offlineState.downloadedDanceIds.includes(d.id),
  );
  const downloadedVideos = POPULAR_FOLK_VIDEOS.filter((v) =>
    offlineState.downloadedVideoIds.includes(v.id),
  );

  const handleExportStudyPack = (danceId: string, danceName: string) => {
    const text = buildOfflineStudyPackText(danceId);
    if (!text || typeof document === 'undefined') return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `movira-${danceName.toLowerCase().replace(/\s+/g, '-')}-offline-guide.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalSteps = computeTotalSteps();
  const overallPct = totalSteps === 0 ? 0 : Math.round((completedStepIds.length / totalSteps) * 100);

  const badges = getAchievementBadges({
    completedStepIds,
    completedDailyDates,
    totalPracticeMinutes,
    quizBestScore,
  });
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const enrolledDances = FOLK_DANCE_CATALOG.filter((d) => enrolledDanceIds.includes(d.id));
  const completedTutorials = FOLK_DANCE_CATALOG.flatMap((d) =>
    d.steps
      .map((s, idx) => ({ dance: d, step: s, stepIndex: idx }))
      .filter((item) => completedStepIds.includes(item.step.id)),
  );
  const recentVideos = recentlyWatchedVideoIds
    .map((id) => POPULAR_FOLK_VIDEOS.find((v) => v.id === id))
    .filter((v): v is FolkVideoItem => Boolean(v));

  const favDances = FOLK_DANCE_CATALOG.filter((d) => bookmarkedDanceIds.includes(d.id));
  const favVideos = POPULAR_FOLK_VIDEOS.filter((v) => favoriteVideoIds.includes(v.id));
  const favPhotos = FOLK_PHOTO_GALLERY.filter((p) => favoritePhotoIds.includes(p.id));
  const favTutorials = FOLK_DANCE_CATALOG.flatMap((d) =>
    d.steps
      .map((s, idx) => ({ dance: d, step: s, stepIndex: idx }))
      .filter((item) => favoriteStepIds.includes(item.step.id)),
  );

  const totalFavs =
    favDances.length + favVideos.length + favPhotos.length + favTutorials.length;

  return (
    <div className="page-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>My Learning & Settings</h1>
        <button
          type="button"
          className="btn btn-outline"
          style={{ padding: '8px 12px', fontSize: 12 }}
          onClick={() => setShowSettingsModal(true)}
        >
          <Settings size={15} /> Settings
        </button>
      </div>

      {/* Dancer Profile Card */}
      <div className="card" style={{ padding: '14px 16px', marginBottom: 14 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div
            onClick={() => setShowProfileModal(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', flex: 1 }}
          >
            <img
              src={userProfile.photoUrl}
              alt={userProfile.name}
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--primary)',
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{userProfile.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {userProfile.city || (user ? user.email : 'Tap to edit profile')} • {userProfile.skillLevel}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn btn-tonal"
              style={{ padding: '8px 10px', fontSize: 12 }}
              onClick={() => setShowProfileModal(true)}
              aria-label="Edit profile"
            >
              <Pencil size={14} /> Edit
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: '8px 10px', fontSize: 12 }}
              onClick={onSignOut}
              aria-label={user ? 'Sign Out' : 'Sign In'}
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
        {userProfile.bio && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.4 }}>
            {userProfile.bio}
          </div>
        )}
      </div>

      {/* Overall Mastery Card */}
      <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 18, marginBottom: 16 }}>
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

      {/* Interactive Progress Charts */}
      <ProgressChartsCard completedStepIds={completedStepIds} practiceLogs={practiceLogs} />

      {/* Mini-AI Folk Dance Mentor */}
      <MiniAiMentor onOpenDance={onOpenDance} />

      {/* Personal Records & Achievement Badges */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Records & Achievement Badges</h2>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--secondary)' }}>
          {unlockedCount}/{badges.length} unlocked
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
        <div className="card" style={{ padding: '10px 8px', textAlign: 'center' }}>
          <Flame size={17} color="#D96B27" style={{ margin: '0 auto 3px' }} />
          <div style={{ fontWeight: 900, fontSize: 15 }}>{streakDays}d</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Active Streak</div>
        </div>
        <div className="card" style={{ padding: '10px 8px', textAlign: 'center' }}>
          <Trophy size={17} color="var(--secondary)" style={{ margin: '0 auto 3px' }} />
          <div style={{ fontWeight: 900, fontSize: 15 }}>{completedDailyDates.length}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Daily Wins</div>
        </div>
        <div className="card" style={{ padding: '10px 8px', textAlign: 'center' }}>
          <Award size={17} color="var(--primary)" style={{ margin: '0 auto 3px' }} />
          <div style={{ fontWeight: 900, fontSize: 15 }}>{quizBestScore}/15</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Quiz Record</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
        {badges.map((badge) => (
          <div
            key={badge.id}
            className="card"
            style={{
              padding: 12,
              opacity: badge.unlocked ? 1 : 0.55,
              borderColor: badge.unlocked ? badge.color : 'var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div
                className="icon-badge"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  background: badge.unlocked ? badge.color : 'var(--surface-muted)',
                  color: badge.unlocked ? '#ffffff' : 'var(--text-muted)',
                  boxShadow: 'none',
                }}
              >
                <Award size={15} />
              </div>
              <div style={{ fontWeight: 800, fontSize: 12 }}>{badge.title}</div>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.35 }}>
              {badge.description}
            </div>
          </div>
        ))}
      </div>

      {/* Enrolled Lessons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Enrolled Lessons</h2>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
          {enrolledDances.length} active
        </span>
      </div>
      <div className="h-scroll" style={{ marginBottom: 18 }}>
        {enrolledDances.map((dance) => {
          const p = Math.round(computeDanceProgress(dance, completedStepIds) * 100);
          return (
            <div
              key={`enrolled-${dance.id}`}
              className="card card-interactive"
              onClick={() => onOpenDance(dance)}
              style={{ minWidth: 210, maxWidth: 210, padding: 14, cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div
                  className="icon-badge"
                  style={{ width: 32, height: 32, borderRadius: 10, background: dance.accentColor, color: '#fff', boxShadow: 'none' }}
                >
                  <GraduationCap size={16} />
                </div>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{dance.name}</div>
              </div>
              <div className="progress-track" style={{ marginBottom: 6 }}>
                <div className="progress-fill" style={{ width: `${p}%`, background: dance.accentColor }} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>
                {p}% complete • {dance.steps.length} lessons
              </div>
            </div>
          );
        })}
      </div>

      {/* Completed Tutorials */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Completed Tutorials</h2>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>
          {completedTutorials.length} mastered
        </span>
      </div>
      {completedTutorials.length === 0 ? (
        <div className="card" style={{ padding: 14, marginBottom: 18, fontSize: 13, color: 'var(--text-muted)' }}>
          Complete any step in the Lesson Player to see your mastered tutorials here.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {completedTutorials.slice(0, 5).map(({ dance, step, stepIndex }) => (
            <div
              key={`done-${step.id}`}
              className="card card-interactive"
              onClick={() => onOpenLesson(dance, stepIndex)}
              style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
            >
              <div
                className="icon-badge"
                style={{ background: 'rgba(42, 123, 76, 0.14)', color: 'var(--success)', boxShadow: 'none' }}
              >
                <CheckCircle2 size={17} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{step.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {dance.name} • {step.difficulty}
                </div>
              </div>
              <Play size={16} color={dance.accentColor} />
            </div>
          ))}
        </div>
      )}

      {/* Recently Watched Videos */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Recently Watched Videos</h2>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
          {recentVideos.length} watched
        </span>
      </div>
      {recentVideos.length === 0 ? (
        <div className="card" style={{ padding: 14, marginBottom: 18, fontSize: 13, color: 'var(--text-muted)' }}>
          Videos you watch in Movira will appear here for quick replay.
        </div>
      ) : (
        <div className="h-scroll" style={{ marginBottom: 18 }}>
          {recentVideos.map((vid) => (
            <div
              key={`rec-${vid.id}`}
              className="card card-interactive"
              onClick={() => {
                onWatchVideo(vid.id);
                setActiveVideo(vid);
              }}
              style={{ minWidth: 210, maxWidth: 210, overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ position: 'relative', height: 100, background: vid.accentColor }}>
                <img
                  src={vid.thumbnailUrl}
                  alt={vid.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.28)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                  }}
                >
                  <Play size={22} fill="#fff" />
                </div>
              </div>
              <div style={{ padding: 10 }}>
                <div style={{ fontWeight: 800, fontSize: 12, lineHeight: 1.3 }}>{vid.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{vid.duration}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* My Favourites Manager */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>My Favourites</h2>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>{totalFavs} saved</span>
      </div>
      <div className="h-scroll" style={{ marginBottom: 12 }}>
        {(
          [
            { id: 'all', label: `All (${totalFavs})` },
            { id: 'dances', label: `Dances (${favDances.length})` },
            { id: 'tutorials', label: `Tutorials (${favTutorials.length})` },
            { id: 'videos', label: `Videos (${favVideos.length})` },
            { id: 'images', label: `Images (${favPhotos.length})` },
          ] as { id: FavTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`chip ${favTab === tab.id ? 'active' : ''}`}
            onClick={() => setFavTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {totalFavs === 0 ? (
        <div className="card" style={{ padding: 16, marginBottom: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          Tap the heart or bookmark icon on any Dance, Tutorial, Video, or Gallery Image to save it here.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
          {(favTab === 'all' || favTab === 'dances') &&
            favDances.map((dance) => (
              <div
                key={`fav-d-${dance.id}`}
                className="card"
                onClick={() => onOpenDance(dance)}
                style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
              >
                <div className="icon-badge" style={{ background: dance.accentColor, color: '#fff', boxShadow: 'none' }}>
                  <Bookmark size={16} fill="#fff" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{dance.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Dance • {dance.origin}, {dance.country}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Remove dance from favourites"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(dance.id);
                  }}
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 6 }}
                >
                  <Heart size={16} fill="currentColor" />
                </button>
                <ChevronRight size={17} color="var(--text-muted)" />
              </div>
            ))}

          {(favTab === 'all' || favTab === 'tutorials') &&
            favTutorials.map(({ dance, step, stepIndex }) => (
              <div
                key={`fav-t-${step.id}`}
                className="card"
                onClick={() => onOpenLesson(dance, stepIndex)}
                style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
              >
                <div className="icon-badge" style={{ background: `${dance.accentColor}20`, color: dance.accentColor, boxShadow: 'none' }}>
                  <BookOpen size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Tutorial • {dance.name} ({step.difficulty})
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Remove tutorial from favourites"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavoriteStep(step.id);
                  }}
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 6 }}
                >
                  <Heart size={16} fill="currentColor" />
                </button>
                <ChevronRight size={17} color="var(--text-muted)" />
              </div>
            ))}

          {(favTab === 'all' || favTab === 'videos') &&
            favVideos.map((vid) => (
              <div
                key={`fav-v-${vid.id}`}
                className="card"
                onClick={() => setActiveVideo(vid)}
                style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
              >
                <div className="icon-badge" style={{ background: `${vid.accentColor}20`, color: vid.accentColor, boxShadow: 'none' }}>
                  <Film size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{vid.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Video • {vid.danceName} ({vid.duration})
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Remove video from favourites"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavoriteVideo(vid.id);
                  }}
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 6 }}
                >
                  <Heart size={16} fill="currentColor" />
                </button>
                <ChevronRight size={17} color="var(--text-muted)" />
              </div>
            ))}

          {(favTab === 'all' || favTab === 'images') &&
            favPhotos.map((photo) => {
              const idx = FOLK_PHOTO_GALLERY.findIndex((p) => p.id === photo.id);
              return (
                <div
                  key={`fav-p-${photo.id}`}
                  className="card"
                  onClick={() => setPhotoIndex(idx >= 0 ? idx : 0)}
                  style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
                >
                  <img
                    src={photo.imageSrc}
                    alt={photo.title}
                    style={{ width: 42, height: 42, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{photo.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      Image • {photo.danceName}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove image from favourites"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavoritePhoto(photo.id);
                    }}
                    style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 6 }}
                  >
                    <Heart size={16} fill="currentColor" />
                  </button>
                  <ImageIcon size={16} color="var(--text-muted)" />
                </div>
              );
            })}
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

      {/* Offline Mode & Downloads Manager */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Offline Mode & Downloads</h2>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>
          {offlineStats.storageMb} MB cached
        </span>
      </div>
      <div className="card" style={{ padding: 16, marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              className="icon-badge"
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                background: offlineState.offlineModeEnabled ? 'rgba(42, 123, 76, 0.14)' : 'var(--surface-alt)',
                color: offlineState.offlineModeEnabled ? 'var(--success)' : 'var(--text-muted)',
                boxShadow: 'none',
              }}
            >
              <WifiOff size={17} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14 }}>Offline Practice Mode</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                {offlineStats.dancesCount} lessons • {offlineStats.videosCount} videos saved locally
              </div>
            </div>
          </div>
          <button
            type="button"
            className={`chip ${offlineState.offlineModeEnabled ? 'active' : ''}`}
            onClick={onToggleOfflineMode}
          >
            {offlineState.offlineModeEnabled ? 'Enabled' : 'Enable'}
          </button>
        </div>

        {downloadedDances.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
            {downloadedDances.map((d) => (
              <div
                key={`off-d-${d.id}`}
                style={{
                  padding: '9px 11px',
                  borderRadius: 12,
                  background: 'var(--surface-alt)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Download size={14} color="var(--success)" />
                <div style={{ flex: 1, fontSize: 13, fontWeight: 700 }} onClick={() => onOpenDance(d)}>
                  {d.name} Study Pack ({d.steps.length} steps)
                </div>
                <button
                  type="button"
                  className="chip"
                  onClick={() => handleExportStudyPack(d.id, d.name)}
                >
                  Export
                </button>
                <button
                  type="button"
                  aria-label="Remove offline dance"
                  onClick={() => onToggleDownloadDance(d.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {downloadedVideos.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {downloadedVideos.map((v) => (
              <div
                key={`off-v-${v.id}`}
                style={{
                  padding: '9px 11px',
                  borderRadius: 12,
                  background: 'var(--surface-alt)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Film size={14} color={v.accentColor} />
                <div
                  style={{ flex: 1, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
                  onClick={() => {
                    onWatchVideo(v.id);
                    setActiveVideo(v);
                  }}
                >
                  {v.danceName} Video Demo ({v.duration})
                </div>
                <button
                  type="button"
                  aria-label="Remove offline video"
                  onClick={() => onToggleDownloadVideo(v.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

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

      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          isFavorite={favoriteVideoIds.includes(activeVideo.id)}
          onToggleFavorite={onToggleFavoriteVideo}
          onClose={() => setActiveVideo(null)}
          onOpenDanceLesson={(dance) => onOpenLesson(dance, 0)}
        />
      )}
      {photoIndex !== null && (
        <PhotoLightboxModal
          photos={FOLK_PHOTO_GALLERY}
          initialIndex={photoIndex}
          favoritePhotoIds={favoritePhotoIds}
          onToggleFavoritePhoto={onToggleFavoritePhoto}
          onClose={() => setPhotoIndex(null)}
        />
      )}
      {showProfileModal && (
        <UserProfileModal
          profile={userProfile}
          savedDances={favDances}
          completedStepCount={completedStepIds.length}
          practiceLogs={practiceLogs}
          onSaveProfile={onSaveProfile}
          onOpenDance={onOpenDance}
          onClose={() => setShowProfileModal(false)}
        />
      )}
      {showSettingsModal && (
        <SettingsModal
          themePreference={themePreference}
          appSettings={appSettings}
          notifPrefs={notifPrefs}
          onChangeTheme={onChangeTheme}
          onUpdateSettings={onUpdateSettings}
          onUpdateNotifPrefs={onUpdateNotifPrefs}
          onClose={() => setShowSettingsModal(false)}
        />
      )}
    </div>
  );
};
