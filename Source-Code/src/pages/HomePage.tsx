import React, { useState } from 'react';
import {
  Award,
  Bell,
  CheckCircle2,
  Clock,
  Compass,
  Film,
  Flame,
  Heart,
  Music,
  Play,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { PhotoLightboxModal, VideoPlayerModal } from '../components/MediaViewerModal';
import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';
import {
  FOLK_PHOTO_GALLERY,
  POPULAR_FOLK_VIDEOS,
  type FolkVideoItem,
} from '../data/mediaCatalog';
import type { DanceRegion, FolkDance, PracticeLogEntry } from '../models/danceModels';
import { computeDanceProgress } from '../state/moviraStore';
import {
  getDailyActivities,
  getDailyDanceQuestion,
  getTodayIsoDate,
} from '../utils/dailyChallenges';

const REGIONS: DanceRegion[] = ['South Asia', 'Europe', 'Americas', 'Oceania'];

interface HomePageProps {
  academySubtitle?: string;
  completedStepIds: string[];
  completedDailyDates: string[];
  favoriteVideoIds: string[];
  favoritePhotoIds: string[];
  practiceLogs: PracticeLogEntry[];
  totalXp: number;
  streakDays: number;
  unreadNotifications: number;
  totalPracticeMinutes: number;
  quizBestScore: number;
  continueDance: FolkDance;
  onOpenDance: (dance: FolkDance) => void;
  onResumeLesson: (dance: FolkDance) => void;
  onCompleteDailyChallenge: (isoDate: string) => void;
  onOpenNotifications: () => void;
  onWatchVideo: (videoId: string) => void;
  onToggleFavoriteVideo: (videoId: string) => void;
  onToggleFavoritePhoto: (photoId: string) => void;
  onExploreRegion: (region: DanceRegion | null) => void;
  onOpenPractice: () => void;
  onOpenVideos: () => void;
  onOpenCommunity: () => void;
  onOpenProgress: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  academySubtitle = 'Folk Dance Academy',
  completedStepIds,
  completedDailyDates,
  favoriteVideoIds,
  favoritePhotoIds,
  practiceLogs,
  totalXp,
  streakDays,
  unreadNotifications,
  totalPracticeMinutes,
  quizBestScore,
  continueDance,
  onOpenDance,
  onResumeLesson,
  onCompleteDailyChallenge,
  onOpenNotifications,
  onWatchVideo,
  onToggleFavoriteVideo,
  onToggleFavoritePhoto,
  onExploreRegion,
  onOpenPractice,
  onOpenVideos,
  onOpenCommunity,
  onOpenProgress,
}) => {
  const [activeVideo, setActiveVideo] = useState<FolkVideoItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [dailyChoice, setDailyChoice] = useState<number | null>(null);

  const todayIso = getTodayIsoDate();
  const dailyQuestion = getDailyDanceQuestion();
  const dailyDone = completedDailyDates.includes(todayIso);
  const dailyActivities = getDailyActivities({
    todayIso,
    completedDailyDates,
    practiceLogs,
    completedStepIds,
  });

  const totalSteps = FOLK_DANCE_CATALOG.reduce((s, d) => s + d.steps.length, 0);
  const continueProgress = computeDanceProgress(continueDance, completedStepIds);

  // Personalized recommendations: next unmastered dances other than continueDance
  const recommendations = FOLK_DANCE_CATALOG.filter(
    (d) => d.id !== continueDance.id && computeDanceProgress(d, completedStepIds) < 1,
  ).slice(0, 3);

  return (
    <div className="page-scroll">
      {/* Header */}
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
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{academySubtitle}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 9px',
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
              padding: '6px 9px',
              borderRadius: 999,
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            <Zap size={14} /> {totalXp} XP
          </span>
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Open notifications"
            style={{
              position: 'relative',
              width: 36,
              height: 36,
              borderRadius: 12,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              color: 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Bell size={17} />
            {unreadNotifications > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  minWidth: 17,
                  height: 17,
                  borderRadius: 999,
                  background: 'var(--primary)',
                  color: '#ffffff',
                  fontSize: 10,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                {unreadNotifications}
              </span>
            )}
          </button>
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

        <div className="font-display" style={{ fontSize: 25, fontWeight: 900 }}>
          {continueDance.name}
        </div>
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

      {/* Quick Navigation */}
      <h2 style={{ margin: '0 0 10px', fontSize: 17, fontWeight: 800 }}>Quick Navigation</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 18 }}>
        <QuickNavTile
          icon={<Compass size={18} color="var(--primary)" />}
          label="Explore"
          bg="var(--primary-soft)"
          onClick={() => onExploreRegion(null)}
        />
        <QuickNavTile
          icon={<Film size={18} color="#D96B27" />}
          label="Videos"
          bg="rgba(217, 107, 39, 0.14)"
          onClick={onOpenVideos}
        />
        <QuickNavTile
          icon={<Music size={18} color="var(--tertiary)" />}
          label="Metronome"
          bg="rgba(40, 75, 126, 0.14)"
          onClick={onOpenPractice}
        />
        <QuickNavTile
          icon={<Users size={18} color="var(--success)" />}
          label="Community"
          bg="rgba(42, 123, 76, 0.14)"
          onClick={onOpenCommunity}
        />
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

      {/* Daily Challenges & Dance Question */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Daily Challenges</h2>
        <button
          type="button"
          onClick={onOpenProgress}
          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', fontSize: 12 }}
        >
          View Badges
        </button>
      </div>
      <div className="card" style={{ padding: 16, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--primary)' }}>
            DAILY DANCE QUESTION • +30 XP
          </span>
          {dailyDone && (
            <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--success)' }}>✓ Completed</span>
          )}
        </div>
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 10, lineHeight: 1.4 }}>
          {dailyQuestion.question}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          {dailyQuestion.options.map((opt, idx) => {
            const isCorrect = idx === dailyQuestion.correctIndex;
            const isSelected = dailyChoice === idx;
            let bg = 'var(--surface-alt)';
            let border = 'var(--border)';
            if (dailyDone || dailyChoice !== null) {
              if (isCorrect) {
                bg = 'rgba(42, 123, 76, 0.14)';
                border = 'var(--success)';
              } else if (isSelected) {
                bg = 'rgba(198, 40, 40, 0.14)';
                border = 'var(--danger)';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  if (dailyDone || dailyChoice !== null) return;
                  setDailyChoice(idx);
                  if (idx === dailyQuestion.correctIndex) {
                    onCompleteDailyChallenge(todayIso);
                  }
                }}
                style={{
                  padding: '9px 10px',
                  borderRadius: 11,
                  border: `1px solid ${border}`,
                  background: bg,
                  color: 'var(--text)',
                  fontSize: 12,
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: dailyDone ? 'default' : 'pointer',
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {(dailyDone || dailyChoice !== null) && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
            {dailyQuestion.explanation}
          </div>
        )}

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {dailyActivities.map((act) => (
            <div key={act.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700 }}>
                <CheckCircle2 size={15} color={act.completed ? 'var(--success)' : 'var(--text-muted)'} />
                {act.title}
              </span>
              <span style={{ fontWeight: 800, color: act.completed ? 'var(--success)' : 'var(--secondary)' }}>
                +{act.rewardXp} XP
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Dances */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Featured Dances</h2>
        <button
          type="button"
          onClick={() => onExploreRegion(null)}
          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
        >
          View all
        </button>
      </div>
      <div className="h-scroll" style={{ marginBottom: 10 }}>
        {REGIONS.map((region) => (
          <button key={region} type="button" className="chip" onClick={() => onExploreRegion(region)}>
            {region}
          </button>
        ))}
      </div>
      <div className="h-scroll" style={{ marginBottom: 22 }}>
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
            <div className="font-display" style={{ fontSize: 17, fontWeight: 800, marginBottom: 4 }}>
              {dance.name}
            </div>
            <p style={{ margin: '0 0 10px', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>
              {dance.tagline}
            </p>
            <div style={{ fontSize: 11, fontWeight: 700 }}>
              {dance.steps.length} lessons • {dance.difficulty}
            </div>
          </div>
        ))}
      </div>

      {/* Popular Folk Dance Videos (Playable In-App) */}
      <div style={{ marginBottom: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Popular Dance Videos</h2>
          <button
            type="button"
            onClick={onOpenVideos}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', fontSize: 12 }}
          >
            All Videos
          </button>
        </div>
        <div className="h-scroll">
          {POPULAR_FOLK_VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="card card-interactive"
              onClick={() => {
                onWatchVideo(vid.id);
                setActiveVideo(vid);
              }}
              style={{ minWidth: 244, maxWidth: 244, overflow: 'hidden', cursor: 'pointer' }}
            >
              <div
                style={{
                  height: 118,
                  background: `linear-gradient(135deg, ${vid.accentColor}, #1e1624)`,
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  color: '#ffffff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      background: 'rgba(255,255,255,0.2)',
                      padding: '3px 8px',
                      borderRadius: 999,
                    }}
                  >
                    {vid.danceName}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 800 }}>{vid.duration}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: '#ffffff',
                      color: vid.accentColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 6px 14px rgba(0,0,0,0.3)',
                    }}
                  >
                    <Play size={16} fill="currentColor" />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>Tap to Watch</span>
                </div>
              </div>
              <div style={{ padding: 12 }}>
                <div style={{ fontWeight: 800, fontSize: 13, lineHeight: 1.35, marginBottom: 4 }}>{vid.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {vid.instructor} • {vid.region}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cultural Photo Gallery */}
      <div style={{ marginBottom: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Folk Dance Image Gallery</h2>
          <button
            type="button"
            onClick={() => setPhotoIndex(0)}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', fontSize: 12 }}
          >
            View Photos
          </button>
        </div>
        <div className="h-scroll">
          {FOLK_PHOTO_GALLERY.map((photo, idx) => (
            <div
              key={photo.id}
              className="card card-interactive"
              onClick={() => setPhotoIndex(idx)}
              style={{ minWidth: 196, maxWidth: 196, overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ position: 'relative', height: 124, overflow: 'hidden' }}>
                <img
                  src={photo.imageSrc}
                  alt={photo.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 8,
                    left: 8,
                    fontSize: 10,
                    fontWeight: 800,
                    background: 'rgba(0,0,0,0.62)',
                    color: '#ffffff',
                    padding: '3px 8px',
                    borderRadius: 999,
                  }}
                >
                  {photo.danceName}
                </span>
                <button
                  type="button"
                  aria-label="Toggle image favourite"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavoritePhoto(photo.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    background: 'rgba(0,0,0,0.62)',
                    border: 'none',
                    borderRadius: 999,
                    width: 26,
                    height: 26,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: favoritePhotoIds.includes(photo.id) ? '#FF6B6B' : '#ffffff',
                    cursor: 'pointer',
                  }}
                >
                  <Heart size={13} fill={favoritePhotoIds.includes(photo.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div style={{ padding: 10 }}>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{photo.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{photo.region}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Personalized Recommendations */}
      <h2 style={{ margin: '0 0 10px', fontSize: 17, fontWeight: 800 }}>Recommended for You</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
        {recommendations.map((dance) => (
          <div
            key={dance.id}
            className="card card-interactive"
            onClick={() => onOpenDance(dance)}
            style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
          >
            <div
              className="icon-badge"
              style={{ background: `${dance.accentColor}20`, color: dance.accentColor, boxShadow: 'none' }}
            >
              <Sparkles size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 14 }}>
                Try {dance.name} ({dance.origin})
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {dance.steps[0]?.title} • {dance.defaultBpm} BPM
              </div>
            </div>
            <span className="chip" style={{ cursor: 'pointer' }}>
              Start
            </span>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <h2 style={{ margin: '0 0 10px', fontSize: 17, fontWeight: 800 }}>Recent Activities</h2>
      {practiceLogs.length === 0 ? (
        <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            className="icon-badge"
            style={{ background: 'var(--primary-soft)', color: 'var(--primary)', boxShadow: 'none' }}
          >
            <Music size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14 }}>Ready for your first folk session</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Complete a step or log a session to see your recent activity here.
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {practiceLogs.slice(0, 3).map((log) => (
            <div
              key={log.id}
              className="card"
              style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <div
                className="icon-badge"
                style={{ background: 'rgba(42, 123, 76, 0.14)', color: 'var(--success)', boxShadow: 'none' }}
              >
                <CheckCircle2 size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>
                  Practiced {log.danceName} • {log.minutes} min
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {log.notes || new Date(log.timestamp).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* In-App Video & Photo Modals */}
      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          isFavorite={favoriteVideoIds.includes(activeVideo.id)}
          onToggleFavorite={onToggleFavoriteVideo}
          onClose={() => setActiveVideo(null)}
          onOpenDanceLesson={onResumeLesson}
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
    </div>
  );
};

const QuickNavTile: React.FC<{
  icon: React.ReactNode;
  label: string;
  bg: string;
  onClick: () => void;
}> = ({ icon, label, bg, onClick }) => (
  <button
    type="button"
    className="card card-interactive"
    onClick={onClick}
    style={{
      padding: '12px 6px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      cursor: 'pointer',
    }}
  >
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 12,
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {icon}
    </div>
    <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text)' }}>{label}</span>
  </button>
);
