import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCheck,
  Clock,
  Film,
  Sparkles,
  X,
} from 'lucide-react';
import {
  filterVisibleNotifications,
  type MoviraNotification,
  type NotificationKind,
  type NotificationPreferences,
} from '../utils/notificationsStore';

interface NotificationsModalProps {
  notifications: MoviraNotification[];
  prefs: NotificationPreferences;
  onUpdatePrefs: (next: NotificationPreferences) => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigate: (target: 'home' | 'videos' | 'practice' | 'explore') => void;
  onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  notifications,
  prefs,
  onUpdatePrefs,
  onMarkRead,
  onMarkAllRead,
  onNavigate,
  onClose,
}) => {
  const [filter, setFilter] = useState<'all' | NotificationKind>('all');
  const [showSettings, setShowSettings] = useState(false);

  const visible = filterVisibleNotifications(notifications, prefs).filter(
    (n) => filter === 'all' || n.kind === filter,
  );

  const renderIcon = (kind: NotificationKind, color: string) => {
    switch (kind) {
      case 'learning_reminder':
        return <Clock size={16} color={color} />;
      case 'new_video':
        return <Film size={16} color={color} />;
      case 'daily_challenge':
        return <Sparkles size={16} color={color} />;
      case 'event':
        return <Calendar size={16} color={color} />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Movira Notifications"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(12, 9, 10, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 85,
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 440, maxHeight: '86dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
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
            <Bell size={18} color="var(--primary)" />
            <span style={{ fontWeight: 900, fontSize: 16 }}>Notifications</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className={`chip ${showSettings ? 'active' : ''}`}
              onClick={() => setShowSettings((s) => !s)}
            >
              Preferences
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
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
        </div>

        {/* Body */}
        <div style={{ padding: 14, overflowY: 'auto', flex: 1 }}>
          {showSettings ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 4 }}>
                Alert Preferences
              </div>
              {(
                [
                  { key: 'learningReminders', label: 'Learning Reminders (Daily Streak)' },
                  { key: 'newVideoAlerts', label: 'New Video Tutorial Alerts' },
                  { key: 'dailyChallengeAlerts', label: 'Daily Dance Challenge Alerts' },
                  { key: 'eventNotifications', label: 'Folk Festival & Event Notifications' },
                ] as { key: keyof NotificationPreferences; label: string }[]
              ).map((item) => (
                <label
                  key={item.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--surface-alt)',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={prefs[item.key]}
                    onChange={(e) =>
                      onUpdatePrefs({ ...prefs, [item.key]: e.target.checked })
                    }
                    style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
                  />
                </label>
              ))}
            </div>
          ) : (
            <>
              <div className="h-scroll" style={{ marginBottom: 10 }}>
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'learning_reminder', label: 'Reminders' },
                    { id: 'new_video', label: 'Videos' },
                    { id: 'daily_challenge', label: 'Challenges' },
                    { id: 'event', label: 'Events' },
                  ] as { id: 'all' | NotificationKind; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`chip ${filter === tab.id ? 'active' : ''}`}
                    onClick={() => setFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary)',
                    fontSize: 12,
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <CheckCheck size={14} /> Mark all read
                </button>
              </div>

              {visible.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 24, fontSize: 13, color: 'var(--text-muted)' }}>
                  No notifications in this category.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {visible.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        onMarkRead(item.id);
                        if (item.actionTarget) {
                          onClose();
                          onNavigate(item.actionTarget);
                        }
                      }}
                      style={{
                        padding: '12px 12px',
                        borderRadius: 14,
                        background: item.read ? 'var(--surface-alt)' : 'var(--primary-soft)',
                        border: `1px solid ${item.read ? 'var(--border)' : item.accentColor}`,
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        cursor: 'pointer',
                      }}
                    >
                      <div
                        className="icon-badge"
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: `${item.accentColor}22`,
                          boxShadow: 'none',
                        }}
                      >
                        {renderIcon(item.kind, item.accentColor)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontWeight: 800, fontSize: 13 }}>{item.title}</span>
                          {!item.read && (
                            <span
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                background: item.accentColor,
                                flexShrink: 0,
                              }}
                            />
                          )}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.4 }}>
                          {item.message}
                        </div>
                        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', marginTop: 5 }}>
                          {item.timeLabel}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
