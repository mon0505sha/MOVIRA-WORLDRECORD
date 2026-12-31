export type NotificationKind =
  | 'learning_reminder'
  | 'new_video'
  | 'daily_challenge'
  | 'event';

export interface MoviraNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  timeLabel: string;
  read: boolean;
  actionTarget?: 'home' | 'videos' | 'practice' | 'explore';
  accentColor: string;
}

export interface NotificationPreferences {
  learningReminders: boolean;
  newVideoAlerts: boolean;
  dailyChallengeAlerts: boolean;
  eventNotifications: boolean;
}

const NOTIF_ITEMS_KEY = 'movira_notifications_items';
const NOTIF_PREFS_KEY = 'movira_notifications_prefs';

export const DEFAULT_NOTIFICATION_PREFS: NotificationPreferences = {
  learningReminders: true,
  newVideoAlerts: true,
  dailyChallengeAlerts: true,
  eventNotifications: true,
};

export const INITIAL_NOTIFICATIONS: MoviraNotification[] = [
  {
    id: 'notif_daily_1',
    kind: 'daily_challenge',
    title: 'Today’s Daily Dance Question is Live!',
    message: 'Answer today’s folk dance trivia on Home to earn +30 XP and unlock your Daily Challenger badge.',
    timeLabel: 'Just now',
    read: false,
    actionTarget: 'home',
    accentColor: '#D96B27',
  },
  {
    id: 'notif_video_1',
    kind: 'new_video',
    title: 'New Video: Karagattam Balance & Turns',
    message: 'Watch Madurai Folk Troupe’s step-by-step Karagattam tutorial directly inside the Video Library.',
    timeLabel: '1h ago',
    read: false,
    actionTarget: 'videos',
    accentColor: '#C84B31',
  },
  {
    id: 'notif_reminder_1',
    kind: 'learning_reminder',
    title: 'Learning Reminder: Keep Your Streak Alive',
    message: 'Spend 10 minutes practicing Bharathanatyam Tatta Adavu or Bhangra Chaal at 0.75x tempo today.',
    timeLabel: '3h ago',
    read: false,
    actionTarget: 'practice',
    accentColor: '#A61C3C',
  },
  {
    id: 'notif_event_1',
    kind: 'event',
    title: 'Festival Spotlight: Thai Pongal & Margazhi Arts',
    message: 'Celebrate South Indian harvest traditions—explore Kummi, Kolattam, Oyilattam, and Mayilattam in Cultural Library.',
    timeLabel: 'Today',
    read: false,
    actionTarget: 'explore',
    accentColor: '#00796B',
  },
  {
    id: 'notif_event_2',
    kind: 'event',
    title: 'Global Folk Event: Navratri Garba Circle',
    message: 'Warm up with 104 BPM Garba Chalti in Practice Studio and master Tran Taali claps.',
    timeLabel: 'Yesterday',
    read: true,
    actionTarget: 'practice',
    accentColor: '#B83B2E',
  },
];

export function loadNotifications(): MoviraNotification[] {
  if (typeof window === 'undefined' || !window.localStorage) return INITIAL_NOTIFICATIONS;
  try {
    const raw = window.localStorage.getItem(NOTIF_ITEMS_KEY);
    return raw ? (JSON.parse(raw) as MoviraNotification[]) : INITIAL_NOTIFICATIONS;
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveNotifications(items: MoviraNotification[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(NOTIF_ITEMS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadNotificationPrefs(): NotificationPreferences {
  if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_NOTIFICATION_PREFS;
  try {
    const raw = window.localStorage.getItem(NOTIF_PREFS_KEY);
    return raw
      ? { ...DEFAULT_NOTIFICATION_PREFS, ...(JSON.parse(raw) as Partial<NotificationPreferences>) }
      : DEFAULT_NOTIFICATION_PREFS;
  } catch {
    return DEFAULT_NOTIFICATION_PREFS;
  }
}

export function saveNotificationPrefs(prefs: NotificationPreferences): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(NOTIF_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function filterVisibleNotifications(
  items: MoviraNotification[],
  prefs: NotificationPreferences,
): MoviraNotification[] {
  return items.filter((item) => {
    switch (item.kind) {
      case 'learning_reminder':
        return prefs.learningReminders;
      case 'new_video':
        return prefs.newVideoAlerts;
      case 'daily_challenge':
        return prefs.dailyChallengeAlerts;
      case 'event':
        return prefs.eventNotifications;
    }
  });
}
