/**
 * API Configuration Constants
 * Based on: docs/specification/10_API_Contract.md
 * Base URL is always loaded from environment variables.
 */

export const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 30000;

export const API_ENDPOINTS = {
  UPLOAD: '/upload',
  REVIEWS: '/reviews',
  REVIEW_DETAIL: (reviewId) => `/reviews/${reviewId}`,
  REVIEW_STATUS: (reviewId) => `/reviews/${reviewId}/status`,
  REPORT_DOWNLOAD: (reviewId) => `/reports/${reviewId}/download`,
};
