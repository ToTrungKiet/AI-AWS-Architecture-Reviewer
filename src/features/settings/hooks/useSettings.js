import { useState, useCallback } from 'react';

const DEFAULT_SETTINGS = {
  appearance: {
    themeMode: 'system', // 'light', 'dark', 'system'
  },
  preferences: {
    landingPage: '/dashboard',
    itemsPerPage: 10,
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    language: 'en',
    timezone: 'UTC',
  },
  notifications: {
    email: true,
    reviewCompleted: true,
    uploadFailed: true,
    weeklySummary: false,
    system: true,
  }
};

/**
 * useSettings — manages the UI state for the Settings module.
 *
 * Future API integration:
 *   Replace the initial state with data fetched from GET /user/preferences.
 *   Add a save function that calls PUT /user/preferences when settings change.
 */
const useSettings = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  
  // State for Danger Zone confirmation dialog
  const [confirmDialog, setConfirmDialog] = useState({ open: false, action: null });

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const handleAppearanceChange = useCallback((key, value) => {
    setSettings(prev => ({
      ...prev,
      appearance: { ...prev.appearance, [key]: value }
    }));
  }, []);

  const handlePreferenceChange = useCallback((key, value) => {
    setSettings(prev => ({
      ...prev,
      preferences: { ...prev.preferences, [key]: value }
    }));
  }, []);

  const handleNotificationChange = useCallback((key, value) => {
    setSettings(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value }
    }));
  }, []);

  // ─── Danger Zone Actions ──────────────────────────────────────────────────

  const requestDangerAction = useCallback((action) => {
    setConfirmDialog({ open: true, action });
  }, []);

  const cancelDangerAction = useCallback(() => {
    setConfirmDialog({ open: false, action: null });
  }, []);

  const executeDangerAction = useCallback(() => {
    const { action } = confirmDialog;
    if (action === 'RESET_PREFERENCES') {
      setSettings(prev => ({ ...prev, preferences: DEFAULT_SETTINGS.preferences }));
    } else if (action === 'CLEAR_CACHE') {
      // Mock clearing cache
    } else if (action === 'RESTORE_DEFAULTS') {
      setSettings(DEFAULT_SETTINGS);
    }
    setConfirmDialog({ open: false, action: null });
  }, [confirmDialog]);

  return {
    settings,
    confirmDialog,
    handleAppearanceChange,
    handlePreferenceChange,
    handleNotificationChange,
    requestDangerAction,
    cancelDangerAction,
    executeDangerAction,
  };
};

export default useSettings;
