/**
 * Application Route Constants
 * All frontend route paths are defined here.
 * Never hardcode route strings in components.
 */

export const ROUTES = {
  DASHBOARD: '/',
  UPLOAD: '/upload',
  PROGRESS: '/progress/:reviewId',
  HISTORY: '/history',
  REPORT: '/report/:reviewId',
  SETTINGS: '/settings',
  NOT_FOUND: '*',
};

/**
 * Helper to build dynamic routes with params
 * @param {string} reviewId
 * @returns {string}
 */
export const buildReportRoute = (reviewId) => `/report/${reviewId}`;
export const buildProgressRoute = (reviewId) => `/progress/${reviewId}`;
