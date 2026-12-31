import React from 'react';
import {
  Bell,
  Globe,
  Monitor,
  Moon,
  Settings,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import type { ThemePreference } from '../models/danceModels';
import type { NotificationPreferences } from '../utils/notificationsStore';
import {
  LANGUAGE_OPTIONS,
  type AppLanguage,
  type AppSettings,
  type PrivacySettings,
} from '../utils/settingsStore';

interface SettingsModalProps {
  themePreference: ThemePreference;
  appSettings: AppSettings;
  notifPrefs: NotificationPreferences;
  onChangeTheme: (pref: ThemePreference) => void;
  onUpdateSettings: (next: AppSettings) => void;
  onUpdateNotifPrefs: (next: NotificationPreferences) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  themePreference,
  appSettings,
  notifPrefs,
  onChangeTheme,
  onUpdateSettings,
  onUpdateNotifPrefs,
  onClose,
}) => {
  const togglePrivacy = (key: keyof PrivacySettings, value: boolean) => {
    onUpdateSettings({
      ...appSettings,
      privacy: {
        ...appSettings.privacy,
        [key]: value,
      },
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Movira Settings"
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
            <Settings size={18} color="var(--primary)" />
            <span style={{ fontWeight: 900, fontSize: 16 }}>App Settings</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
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

        <div style={{ padding: 16, overflowY: 'auto', flex: 1 }}>
          {/* 1. Theme Mode (Dark / Light / System) */}
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sun size={15} color="var(--secondary)" /> Appearance (Dark & Light Mode)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 18 }}>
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

          {/* 2. Language Selection */}
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Globe size={15} color="var(--tertiary)" /> Language Selection
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
            {LANGUAGE_OPTIONS.map((lang) => {
              const active = appSettings.language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  className={`chip ${active ? 'active' : ''}`}
                  style={{ justifyContent: 'space-between', padding: '9px 12px' }}
                  onClick={() =>
                    onUpdateSettings({ ...appSettings, language: lang.code as AppLanguage })
                  }
                >
                  <span>{lang.nativeLabel}</span>
                  <span style={{ fontSize: 10, opacity: 0.8 }}>{lang.label}</span>
                </button>
              );
            })}
          </div>

          {/* 3. Notification Preferences */}
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Bell size={15} color="var(--primary)" /> Notification Preferences
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
            {(
              [
                { key: 'learningReminders', label: 'Daily Learning Reminders' },
                { key: 'newVideoAlerts', label: 'New Video Tutorial Alerts' },
                { key: 'dailyChallengeAlerts', label: 'Daily Dance Challenge Alerts' },
                { key: 'eventNotifications', label: 'Festival & Event Notifications' },
              ] as { key: keyof NotificationPreferences; label: string }[]
            ).map((item) => (
              <ToggleRow
                key={item.key}
                label={item.label}
                checked={notifPrefs[item.key]}
                onChange={(checked) =>
                  onUpdateNotifPrefs({ ...notifPrefs, [item.key]: checked })
                }
              />
            ))}
          </div>

          {/* 4. Privacy Settings */}
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Shield size={15} color="var(--success)" /> Privacy Settings
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <ToggleRow
              label="Show Profile in Folk Community"
              checked={appSettings.privacy.publicCommunityProfile}
              onChange={(v) => togglePrivacy('publicCommunityProfile', v)}
            />
            <ToggleRow
              label="Auto-Share Unlocked Badges"
              checked={appSettings.privacy.shareAchievementsAuto}
              onChange={(v) => togglePrivacy('shareAchievementsAuto', v)}
            />
            <ToggleRow
              label="Save Smart Search History Locally"
              checked={appSettings.privacy.saveSearchHistory}
              onChange={(v) => togglePrivacy('saveSearchHistory', v)}
            />
            <ToggleRow
              label="Anonymous Practice Analytics Opt-In"
              checked={appSettings.privacy.offlineAnalyticsOptIn}
              onChange={(v) => togglePrivacy('offlineAnalyticsOptIn', v)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const ToggleRow: React.FC<{
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, checked, onChange }) => (
  <label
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
    <span>{label}</span>
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
    />
  </label>
);
