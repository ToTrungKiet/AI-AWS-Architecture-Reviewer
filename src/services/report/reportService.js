import apiClient from '../api/apiClient';

/**
 * getReportDetail
 * Calls GET /reviews/{reviewId} and returns the full report data.
 */
export const getReportDetail = async (reviewId) => {
  return apiClient.get(`/reviews/${reviewId}`);
};

/**
 * downloadReport
 * Calls GET /reports/{reviewId}/download.
 * API returns { reviewId, downloadUrl } — opens the URL in a new tab.
 * Falls back to blob download if downloadUrl is not present.
 */
export const downloadReport = async (reviewId) => {
  const response = await apiClient.get(`/reports/${reviewId}/download`);

  if (response?.downloadUrl) {
    // Open the pre-signed S3 URL in a new tab
    window.open(response.downloadUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  // Fallback: treat response as blob content
  const url = window.URL.createObjectURL(new Blob([response]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `Architecture_Review_${reviewId}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.parentNode.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Keep old export name for backward compat
export const getReport = getReportDetail;
