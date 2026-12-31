import React, { useEffect, useState } from 'react';
import { BarChart3, Compass, Film, Home, Music, Users } from 'lucide-react';
import { NotificationsModal } from './components/NotificationsModal';
import { SplashScreen } from './components/SplashScreen';
import { FOLK_DANCE_CATALOG } from './data/folkDanceCatalog';
import type { DanceRegion, FolkDance, ThemePreference } from './models/danceModels';
import { AuthPages } from './pages/AuthPages';
import { CommunityPage } from './pages/CommunityPage';
import { DanceDetailPage } from './pages/DanceDetailPage';
import { ExplorePage } from './pages/ExplorePage';
import { HomePage } from './pages/HomePage';
import { LessonPlayerPage } from './pages/LessonPlayerPage';
import { PracticeStudioPage } from './pages/PracticeStudioPage';
import { ProgressPage } from './pages/ProgressPage';
import { VideoLibraryPage } from './pages/VideoLibraryPage';
import { clearActiveSession, loadActiveSession, type AuthUser } from './state/authStore';
import {
  clearPersistedProgress,
  computeStreakDays,
  computeTotalPracticeMinutes,
  computeTotalXp,
  loadInitialState,
  persistState,
  prependUniqueId,
  toggleIdInList,
  type MoviraStateSnapshot,
} from './state/moviraStore';
import {
  addPostComment,
  createCommunityPost,
  loadCommunityPosts,
  saveCommunityPosts,
  togglePostLike,
  type CommunityPost,
} from './utils/communityStore';
import { getAchievementBadges } from './utils/dailyChallenges';
import {
  filterVisibleNotifications,
  loadNotificationPrefs,
  loadNotifications,
  saveNotificationPrefs,
  saveNotifications,
  type MoviraNotification,
  type NotificationPreferences,
} from './utils/notificationsStore';
import {
  loadOfflineState,
  saveOfflineState,
  type OfflineState,
} from './utils/offlineStore';
import {
  loadUserProfile,
  saveUserProfile,
  type UserProfile,
} from './utils/profileStore';
import {
  LOCALIZED_STRINGS,
  loadAppSettings,
  saveAppSettings,
  type AppSettings,
} from './utils/settingsStore';

type ActiveTab = 'home' | 'explore' | 'videos' | 'practice' | 'community' | 'progress';

type OverlayRoute =
  | { kind: 'none' }
  | { kind: 'detail'; danceId: string }
  | { kind: 'lesson'; danceId: string; stepIndex: number };

export const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(() => loadActiveSession());
  const [isGuest, setIsGuest] = useState(false);
  const [state, setState] = useState<MoviraStateSnapshot>(() => loadInitialState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [exploreRegion, setExploreRegion] = useState<DanceRegion | null>(null);
  const [overlay, setOverlay] = useState<OverlayRoute>({ kind: 'none' });
  const [notifications, setNotifications] = useState<MoviraNotification[]>(() => loadNotifications());
  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferences>(() => loadNotificationPrefs());
  const [showNotifsModal, setShowNotifsModal] = useState(false);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() => loadCommunityPosts());
  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    loadUserProfile(user?.name, user?.email),
  );
  const [offlineState, setOfflineState] = useState<OfflineState>(() => loadOfflineState());
  const [appSettings, setAppSettings] = useState<AppSettings>(() => loadAppSettings());

  useEffect(() => {
    saveOfflineState(offlineState);
  }, [offlineState]);

  useEffect(() => {
    saveAppSettings(appSettings);
  }, [appSettings]);

  const strings = LOCALIZED_STRINGS[appSettings.language];

  useEffect(() => {
    persistState(state);
  }, [state]);

  useEffect(() => {
    saveNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    saveNotificationPrefs(notifPrefs);
  }, [notifPrefs]);

  useEffect(() => {
    saveCommunityPosts(communityPosts);
  }, [communityPosts]);

  const unreadCount = filterVisibleNotifications(notifications, notifPrefs).filter(
    (n) => !n.read,
  ).length;

  useEffect(() => {
    const applyTheme = () => {
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark =
        state.themePreference === 'dark' || (state.themePreference === 'system' && prefersDark);
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    };
    applyTheme();
  }, [state.themePreference]);

  const continueDance =
    FOLK_DANCE_CATALOG.find((d) => d.id === state.lastDanceId) ?? FOLK_DANCE_CATALOG[0];
  const totalMinutes = computeTotalPracticeMinutes(state.practiceLogs);
  const totalXp = computeTotalXp(
    state.completedStepIds.length,
    totalMinutes,
    state.quizBestScore,
    state.completedDailyDates.length,
  );
  const streakDays = computeStreakDays(state.practiceLogs);

  const openDance = (dance: FolkDance) => {
    setState((prev) => ({
      ...prev,
      lastDanceId: dance.id,
      enrolledDanceIds: prependUniqueId(prev.enrolledDanceIds, dance.id, 17),
    }));
    setOverlay({ kind: 'detail', danceId: dance.id });
  };

  const resumeLesson = (dance: FolkDance) => {
    const nextIdx = dance.steps.findIndex((s) => !state.completedStepIds.includes(s.id));
    setState((prev) => ({
      ...prev,
      lastDanceId: dance.id,
      enrolledDanceIds: prependUniqueId(prev.enrolledDanceIds, dance.id, 17),
    }));
    setOverlay({ kind: 'lesson', danceId: dance.id, stepIndex: nextIdx >= 0 ? nextIdx : 0 });
  };

  const recordWatchedVideo = (videoId: string) => {
    setState((prev) => ({
      ...prev,
      recentlyWatchedVideoIds: prependUniqueId(prev.recentlyWatchedVideoIds, videoId, 10),
    }));
  };

  const toggleBookmark = (danceId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedDanceIds: toggleIdInList(prev.bookmarkedDanceIds, danceId),
    }));
  };

  const toggleFavoriteVideo = (videoId: string) => {
    setState((prev) => ({
      ...prev,
      favoriteVideoIds: toggleIdInList(prev.favoriteVideoIds, videoId),
    }));
  };

  const toggleFavoritePhoto = (photoId: string) => {
    setState((prev) => ({
      ...prev,
      favoritePhotoIds: toggleIdInList(prev.favoritePhotoIds, photoId),
    }));
  };

  const toggleFavoriteStep = (stepId: string) => {
    setState((prev) => ({
      ...prev,
      favoriteStepIds: toggleIdInList(prev.favoriteStepIds, stepId),
    }));
  };

  const toggleStepMastered = (stepId: string, danceId: string) => {
    setState((prev) => {
      const exists = prev.completedStepIds.includes(stepId);
      return {
        ...prev,
        lastDanceId: danceId,
        completedStepIds: exists
          ? prev.completedStepIds.filter((id) => id !== stepId)
          : [...prev.completedStepIds, stepId],
      };
    });
  };

  const logPractice = (danceId: string, danceName: string, minutes: number, notes: string) => {
    setState((prev) => ({
      ...prev,
      lastDanceId: danceId,
      practiceLogs: [
        {
          id: `${Date.now()}`,
          danceId,
          danceName,
          minutes,
          notes: notes.trim(),
          timestamp: new Date().toISOString(),
        },
        ...prev.practiceLogs,
      ],
    }));
  };

  const toggleDownloadDance = (danceId: string) => {
    setOfflineState((prev) => ({
      ...prev,
      downloadedDanceIds: toggleIdInList(prev.downloadedDanceIds, danceId),
    }));
  };

  const toggleDownloadVideo = (videoId: string) => {
    setOfflineState((prev) => ({
      ...prev,
      downloadedVideoIds: toggleIdInList(prev.downloadedVideoIds, videoId),
    }));
  };

  const handleCompleteDailyChallenge = (isoDate: string) => {
    setState((prev) => ({
      ...prev,
      completedDailyDates: prependUniqueId(prev.completedDailyDates, isoDate, 365),
    }));
  };

  const handleReset = () => {
    clearPersistedProgress();
    setState((prev) => ({
      ...prev,
      completedStepIds: [],
      completedDailyDates: [],
      enrolledDanceIds: ['bharathanatyam', 'bhangra'],
      recentlyWatchedVideoIds: [],
      bookmarkedDanceIds: [],
      favoriteVideoIds: [],
      favoritePhotoIds: [],
      favoriteStepIds: [],
      practiceLogs: [],
      lastDanceId: null,
      quizBestScore: 0,
    }));
  };

  const renderContent = () => {
    if (overlay.kind === 'lesson') {
      const dance = FOLK_DANCE_CATALOG.find((d) => d.id === overlay.danceId) ?? FOLK_DANCE_CATALOG[0];
      return (
        <LessonPlayerPage
          dance={dance}
          initialStepIndex={overlay.stepIndex}
          completedStepIds={state.completedStepIds}
          favoriteStepIds={state.favoriteStepIds}
          onBack={() => setOverlay({ kind: 'detail', danceId: dance.id })}
          onToggleMastered={(stepId) => toggleStepMastered(stepId, dance.id)}
          onToggleFavoriteStep={toggleFavoriteStep}
        />
      );
    }

    if (overlay.kind === 'detail') {
      const dance = FOLK_DANCE_CATALOG.find((d) => d.id === overlay.danceId) ?? FOLK_DANCE_CATALOG[0];
      return (
        <DanceDetailPage
          dance={dance}
          completedStepIds={state.completedStepIds}
          favoriteStepIds={state.favoriteStepIds}
          favoriteVideoIds={state.favoriteVideoIds}
          isBookmarked={state.bookmarkedDanceIds.includes(dance.id)}
          isDownloadedOffline={offlineState.downloadedDanceIds.includes(dance.id)}
          onBack={() => setOverlay({ kind: 'none' })}
          onToggleBookmark={() => toggleBookmark(dance.id)}
          onToggleDownloadOffline={() => toggleDownloadDance(dance.id)}
          onToggleFavoriteStep={toggleFavoriteStep}
          onToggleFavoriteVideo={toggleFavoriteVideo}
          onWatchVideo={recordWatchedVideo}
          onStartLesson={(stepIndex) =>
            setOverlay({ kind: 'lesson', danceId: dance.id, stepIndex })
          }
          onLogPractice={(minutes, notes) => logPractice(dance.id, dance.name, minutes, notes)}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            academySubtitle={strings.academySubtitle}
            completedStepIds={state.completedStepIds}
            completedDailyDates={state.completedDailyDates}
            favoriteVideoIds={state.favoriteVideoIds}
            favoritePhotoIds={state.favoritePhotoIds}
            practiceLogs={state.practiceLogs}
            totalXp={totalXp}
            streakDays={streakDays}
            unreadNotifications={unreadCount}
            totalPracticeMinutes={totalMinutes}
            quizBestScore={state.quizBestScore}
            continueDance={continueDance}
            onOpenDance={openDance}
            onResumeLesson={resumeLesson}
            onCompleteDailyChallenge={handleCompleteDailyChallenge}
            onOpenNotifications={() => setShowNotifsModal(true)}
            onWatchVideo={recordWatchedVideo}
            onToggleFavoriteVideo={toggleFavoriteVideo}
            onToggleFavoritePhoto={toggleFavoritePhoto}
            onExploreRegion={(region) => {
              setExploreRegion(region);
              setActiveTab('explore');
            }}
            onOpenPractice={() => setActiveTab('practice')}
            onOpenVideos={() => setActiveTab('videos')}
            onOpenCommunity={() => setActiveTab('community')}
            onOpenProgress={() => setActiveTab('progress')}
          />
        );
      case 'explore':
        return (
          <ExplorePage
            completedStepIds={state.completedStepIds}
            bookmarkedDanceIds={state.bookmarkedDanceIds}
            initialRegion={exploreRegion}
            onToggleBookmark={toggleBookmark}
            onOpenDance={openDance}
            onWatchVideo={recordWatchedVideo}
            onOpenLesson={(dance, stepIndex) => {
              setState((prev) => ({
                ...prev,
                lastDanceId: dance.id,
                enrolledDanceIds: prependUniqueId(prev.enrolledDanceIds, dance.id, 17),
              }));
              setOverlay({ kind: 'lesson', danceId: dance.id, stepIndex });
            }}
          />
        );
      case 'videos':
        return (
          <VideoLibraryPage
            favoriteVideoIds={state.favoriteVideoIds}
            downloadedVideoIds={offlineState.downloadedVideoIds}
            offlineMode={offlineState.offlineModeEnabled}
            onToggleFavoriteVideo={toggleFavoriteVideo}
            onToggleDownloadVideo={toggleDownloadVideo}
            onWatchVideo={recordWatchedVideo}
            onOpenDanceLesson={resumeLesson}
          />
        );
      case 'practice':
        return (
          <PracticeStudioPage
            quizBestScore={state.quizBestScore}
            onRecordQuizScore={(score) =>
              setState((prev) => ({
                ...prev,
                quizBestScore: Math.max(prev.quizBestScore, score),
              }))
            }
            onLogPractice={logPractice}
          />
        );
      case 'community': {
        const unlockedBadges = getAchievementBadges({
          completedStepIds: state.completedStepIds,
          completedDailyDates: state.completedDailyDates,
          totalPracticeMinutes: totalMinutes,
          quizBestScore: state.quizBestScore,
        }).filter((b) => b.unlocked);
        return (
          <CommunityPage
            user={user}
            posts={communityPosts}
            unlockedBadges={unlockedBadges}
            onCreatePost={(params) =>
              setCommunityPosts((prev) => createCommunityPost(prev, params))
            }
            onToggleLike={(postId) =>
              setCommunityPosts((prev) => togglePostLike(prev, postId))
            }
            onAddComment={(postId, authorName, text) =>
              setCommunityPosts((prev) => addPostComment(prev, postId, authorName, text))
            }
          />
        );
      }
      case 'progress':
        return (
          <ProgressPage
            user={user}
            userProfile={userProfile}
            offlineState={offlineState}
            appSettings={appSettings}
            notifPrefs={notifPrefs}
            completedStepIds={state.completedStepIds}
            completedDailyDates={state.completedDailyDates}
            enrolledDanceIds={state.enrolledDanceIds}
            recentlyWatchedVideoIds={state.recentlyWatchedVideoIds}
            bookmarkedDanceIds={state.bookmarkedDanceIds}
            favoriteVideoIds={state.favoriteVideoIds}
            favoritePhotoIds={state.favoritePhotoIds}
            favoriteStepIds={state.favoriteStepIds}
            practiceLogs={state.practiceLogs}
            totalXp={totalXp}
            streakDays={streakDays}
            totalPracticeMinutes={totalMinutes}
            quizBestScore={state.quizBestScore}
            themePreference={state.themePreference}
            onSaveProfile={(next) => setUserProfile(saveUserProfile(next))}
            onUpdateSettings={setAppSettings}
            onUpdateNotifPrefs={setNotifPrefs}
            onToggleOfflineMode={() =>
              setOfflineState((prev) => ({
                ...prev,
                offlineModeEnabled: !prev.offlineModeEnabled,
              }))
            }
            onToggleDownloadDance={toggleDownloadDance}
            onToggleDownloadVideo={toggleDownloadVideo}
            onChangeTheme={(pref: ThemePreference) =>
              setState((prev) => ({ ...prev, themePreference: pref }))
            }
            onOpenDance={openDance}
            onOpenLesson={(dance, stepIndex) => {
              setState((prev) => ({
                ...prev,
                lastDanceId: dance.id,
                enrolledDanceIds: prependUniqueId(prev.enrolledDanceIds, dance.id, 17),
              }));
              setOverlay({ kind: 'lesson', danceId: dance.id, stepIndex });
            }}
            onWatchVideo={recordWatchedVideo}
            onToggleBookmark={toggleBookmark}
            onToggleFavoriteVideo={toggleFavoriteVideo}
            onToggleFavoritePhoto={toggleFavoritePhoto}
            onToggleFavoriteStep={toggleFavoriteStep}
            onResetProgress={handleReset}
            onSignOut={() => {
              clearActiveSession();
              setUser(null);
              setIsGuest(false);
            }}
          />
        );
    }
  };

  const isAuthenticatedOrGuest = Boolean(user) || isGuest;

  return (
    <div className="app-shell">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      {!isAuthenticatedOrGuest ? (
        <AuthPages
          onAuthenticated={(authedUser) => {
            setUser(authedUser);
            setUserProfile((prev) =>
              saveUserProfile({
                ...prev,
                name: authedUser.name,
                email: authedUser.email,
              }),
            );
            setIsGuest(false);
          }}
          onContinueAsGuest={() => setIsGuest(true)}
        />
      ) : (
        <>
          {renderContent()}

          {overlay.kind === 'none' && (
            <nav className="bottom-nav" aria-label="Primary navigation">
              <button
                type="button"
                className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => setActiveTab('home')}
              >
                <span className="nav-pill">
                  <Home size={19} />
                </span>
                {strings.homeTab}
              </button>
              <button
                type="button"
                className={`nav-item ${activeTab === 'explore' ? 'active' : ''}`}
                onClick={() => setActiveTab('explore')}
              >
                <span className="nav-pill">
                  <Compass size={19} />
                </span>
                {strings.exploreTab}
              </button>
              <button
                type="button"
                className={`nav-item ${activeTab === 'videos' ? 'active' : ''}`}
                onClick={() => setActiveTab('videos')}
              >
                <span className="nav-pill">
                  <Film size={19} />
                </span>
                {strings.videosTab}
              </button>
              <button
                type="button"
                className={`nav-item ${activeTab === 'practice' ? 'active' : ''}`}
                onClick={() => setActiveTab('practice')}
              >
                <span className="nav-pill">
                  <Music size={19} />
                </span>
                {strings.practiceTab}
              </button>
              <button
                type="button"
                className={`nav-item ${activeTab === 'community' ? 'active' : ''}`}
                onClick={() => setActiveTab('community')}
              >
                <span className="nav-pill">
                  <Users size={19} />
                </span>
                {strings.communityTab}
              </button>
              <button
                type="button"
                className={`nav-item ${activeTab === 'progress' ? 'active' : ''}`}
                onClick={() => setActiveTab('progress')}
              >
                <span className="nav-pill">
                  <BarChart3 size={19} />
                </span>
                {strings.learningTab}
              </button>
            </nav>
          )}
        </>
      )}
      {showNotifsModal && (
        <NotificationsModal
          notifications={notifications}
          prefs={notifPrefs}
          onUpdatePrefs={setNotifPrefs}
          onMarkRead={(id) =>
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
          }
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onNavigate={(target) => {
            setOverlay({ kind: 'none' });
            setActiveTab(target);
          }}
          onClose={() => setShowNotifsModal(false)}
        />
      )}
    </div>
  );
};
