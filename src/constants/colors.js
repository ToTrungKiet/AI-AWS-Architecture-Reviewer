/**
 * Application Color Palette Constants
 * Based on: docs/specification/05_UI_UX_Guidelines.md
 * All color values are sourced from the design specification.
 */

export const COLORS = {
  // Brand
  PRIMARY: '#FF9900',       // AWS Orange — buttons, highlights, active menu
  SECONDARY: '#232F3E',     // AWS Navy — header, sidebar, titles

  // Background
  BACKGROUND: '#F8FAFC',    // Application background
  SURFACE: '#FFFFFF',       // Cards, tables, forms

  // Status
  SUCCESS: '#22C55E',       // Completed status
  WARNING: '#F59E0B',       // Pending status
  ERROR: '#EF4444',         // Failed / validation errors
  INFO: '#3B82F6',          // Processing / info

  // Text
  TEXT_PRIMARY: '#0F172A',
  TEXT_SECONDARY: '#64748B',
  TEXT_DISABLED: '#94A3B8',

  // Dark Mode
  DARK_BACKGROUND: '#0F172A',
  DARK_SURFACE: '#1E293B',
  DARK_TEXT: '#F8FAFC',

  // Border
  BORDER: '#E2E8F0',
  BORDER_LIGHT: '#F1F5F9',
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
