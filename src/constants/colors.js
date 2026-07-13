/**
 * Application Color Palette Constants
 * Based on: docs/specification/05_UI_UX_Guidelines.md
 * All color values are sourced from the design specification.
 */

export const COLORS = {
  // Brand
  PRIMARY: '#B08C36',       // Antique Gold — buttons, highlights, active menu
  SECONDARY: '#5C1128',     // Deep Burgundy — header, sidebar, titles

  // Background
  BACKGROUND: '#1A110D',    // Application background
  SURFACE: '#251A17',       // Cards, tables, forms

  // Status
  SUCCESS: '#22C55E',       // Completed status
  WARNING: '#D4AF37',       // Gold accent for warnings / highlights
  ERROR: '#EF4444',         // Failed / validation errors
  INFO: '#697D95',          // Silver-blue info accent

  // Text
  TEXT_PRIMARY: '#111827',
  TEXT_SECONDARY: '#6B7280',
  TEXT_DISABLED: '#9CA3AF',

  // Dark Mode
  DARK_BACKGROUND: '#0E1115',
  DARK_SURFACE: '#181E24',
  DARK_TEXT: '#F8FAFC',

  // Border
  BORDER: '#D1D5DB',
  BORDER_LIGHT: '#E5E7EB',
};

/**
 * Status badge color map — used in StatusBadge component
 */
export const STATUS_COLORS = {
  WAITING: 'default',
  UPLOADING: 'info',
  EXTRACTING: 'warning',
  ANALYZING: 'primary',
  GENERATING: 'secondary',
  COMPLETED: 'success',
  FAILED: 'error',
};
