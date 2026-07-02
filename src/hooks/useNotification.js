/**
 * useNotification Hook
 * Convenience hook for accessing the NotificationContext.
 * Based on: docs/specification/06_Project_Structure.md
 */

import { useNotificationContext } from '../contexts/NotificationContext';

const useNotification = () => useNotificationContext();

export default useNotification;
