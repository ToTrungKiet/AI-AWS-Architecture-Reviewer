/**
 * Date Formatter Utilities
 * Pure functions for formatting dates and times.
 * Based on: docs/specification/06_Project_Structure.md
 */

/**
 * Format an ISO date string to a human-readable date
 * @param {string} isoString - ISO 8601 date string
 * @returns {string} e.g. "Jun 20, 2026"
 */
export const formatDate = (isoString) => {
  if (!isoString) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return '—';
  }
};

/**
 * Format an ISO date string to date + time
 * @param {string} isoString
 * @returns {string} e.g. "Jun 20, 2026, 10:30 AM"
 */
export const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return '—';
  }
};

/**
 * Format a date relative to now (e.g. "2 hours ago")
 * @param {string} isoString
 * @returns {string}
 */
export const formatRelativeTime = (isoString) => {
  if (!isoString) return '—';
  try {
    const diff = Date.now() - new Date(isoString).getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 7) return formatDate(isoString);
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  } catch {
    return '—';
  }
};
