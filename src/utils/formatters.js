/**
 * Formatting utilities — language-aware date, time, and duration helpers.
 *
 * Usage:
 *   import { formatDate, formatDateTime, formatDuration } from '../../utils/formatters';
 *   const label = formatDate(isoString, currentLanguage);
 */

/**
 * Format an ISO date string to a short date.
 * English: "Jun 27, 2026"
 * Vietnamese: "27/06/2026"
 */
export const formatDate = (iso, language = 'en') => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';

  if (language === 'vi') {
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format an ISO date string to short date + time (used in dashboard recent reviews).
 * English: "Jun 25, 09:30 PM"
 * Vietnamese: "25/06, 21:30"
 */
export const formatDateTime = (iso, language = 'en') => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';

  if (language === 'vi') {
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year}, ${hours}:${minutes}`;
  }

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Format elapsed seconds into a human-readable duration string.
 * English: "1m 18s"
 * Vietnamese: "1 phút 18 giây"
 */
export const formatDuration = (seconds, language = 'en') => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;

  if (language === 'vi') {
    return `${m} phút ${String(s).padStart(2, '0')} giây`;
  }

  return `${m}m ${String(s).padStart(2, '0')}s`;
};

/**
 * Format a static duration string like "~3–5 minutes" or "4 min 12 sec"
 * into Vietnamese equivalents when needed.
 * Returns the original string for English.
 */
export const formatEstimatedDuration = (text, language = 'en') => {
  if (language !== 'vi') return text;
  return text
    .replace(/minutes?/gi, 'phút')
    .replace(/min\b/gi, 'phút')
    .replace(/seconds?/gi, 'giây')
    .replace(/sec\b/gi, 'giây');
};
