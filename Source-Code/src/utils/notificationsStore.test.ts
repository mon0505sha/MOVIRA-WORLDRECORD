import { describe, expect, it } from 'vitest';
import {
  DEFAULT_NOTIFICATION_PREFS,
  INITIAL_NOTIFICATIONS,
  filterVisibleNotifications,
} from './notificationsStore';

describe('Movira Notifications Store', () => {
  it('includes learning reminders, new video alerts, daily challenges, and event notifications', () => {
    expect(INITIAL_NOTIFICATIONS.some((n) => n.kind === 'learning_reminder')).toBe(true);
    expect(INITIAL_NOTIFICATIONS.some((n) => n.kind === 'new_video')).toBe(true);
    expect(INITIAL_NOTIFICATIONS.some((n) => n.kind === 'daily_challenge')).toBe(true);
    expect(INITIAL_NOTIFICATIONS.some((n) => n.kind === 'event')).toBe(true);
  });

  it('filters notifications according to user preferences', () => {
    const prefs = { ...DEFAULT_NOTIFICATION_PREFS, eventNotifications: false };
    const visible = filterVisibleNotifications(INITIAL_NOTIFICATIONS, prefs);
    expect(visible.some((n) => n.kind === 'event')).toBe(false);
    expect(visible.some((n) => n.kind === 'learning_reminder')).toBe(true);
  });
});
