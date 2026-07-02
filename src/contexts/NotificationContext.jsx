/**
 * NotificationContext
 * Manages global toast/snackbar notifications.
 * Provides show/hide functions accessible to all components.
 * Based on: docs/specification/06_Project_Structure.md
 */

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

// ─── Types ────────────────────────────────────────────────────────────────────

const DEFAULT_DURATION = 4000;

const DEFAULT_STATE = {
  open: false,
  message: '',
  severity: 'info', // 'success' | 'error' | 'warning' | 'info'
  duration: DEFAULT_DURATION,
};

// ─── Context ──────────────────────────────────────────────────────────────────

const NotificationContext = createContext({
  showNotification: () => {},
  showSuccess: () => {},
  showError: () => {},
  showWarning: () => {},
  showInfo: () => {},
  hideNotification: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(DEFAULT_STATE);

  const showNotification = useCallback(({ message, severity = 'info', duration = DEFAULT_DURATION }) => {
    setNotification({ open: true, message, severity, duration });
  }, []);

  const showSuccess = useCallback((message) => {
    showNotification({ message, severity: 'success' });
  }, [showNotification]);

  const showError = useCallback((message) => {
    showNotification({ message, severity: 'error' });
  }, [showNotification]);

  const showWarning = useCallback((message) => {
    showNotification({ message, severity: 'warning' });
  }, [showNotification]);

  const showInfo = useCallback((message) => {
    showNotification({ message, severity: 'info' });
  }, [showNotification]);

  const hideNotification = useCallback(() => {
    setNotification((prev) => ({ ...prev, open: false }));
  }, []);

  const contextValue = useMemo(
    () => ({
      showNotification,
      showSuccess,
      showError,
      showWarning,
      showInfo,
      hideNotification,
    }),
    [showNotification, showSuccess, showError, showWarning, showInfo, hideNotification]
  );

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      <Snackbar
        open={notification.open}
        autoHideDuration={notification.duration}
        onClose={hideNotification}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={hideNotification}
          severity={notification.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: 2 }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </NotificationContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

// eslint-disable-next-line react-refresh/only-export-components
export const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotificationContext must be used within a NotificationProvider');
  }
  return context;
};

 
export default NotificationContext;
