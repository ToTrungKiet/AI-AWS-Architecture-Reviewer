import apiClient from '../api/apiClient';

/**
 * getReviews
 * Calls GET /reviews and returns normalized list of review objects.
 * API returns: { items: [...] }
 */
export const getReviews = async () => {
  const response = await apiClient.get('/reviews');
  // Normalize: API returns { items: [] }, we want a flat array
  const items = response?.items ?? response ?? [];
  return items.map(normalizeReview);
};

/**
 * getReviewById
 * Calls GET /reviews/{reviewId}
 */
export const getReviewById = async (reviewId) => {
  const response = await apiClient.get(`/reviews/${reviewId}`);
  return normalizeReview(response);
};

/**
 * normalizeReview
 * Maps API response fields to the internal shape used by the UI.
 * API field    -> UI field
 * reviewId     -> id + reviewId
 * fileName     -> fileName + architectureName (display name)
 * status       -> status (uppercased for compatibility with StatusBadge)
 * score        -> score
 * uploadDate   -> uploadTime
 * completedDate-> completedTime
 */
const normalizeReview = (item) => {
  if (!item) return null;
  return {
    id: item.reviewId,
    reviewId: item.reviewId,
    architectureName: item.architectureType || item.fileName || item.reviewId,
    fileName: item.fileName || '',
    fileType: item.fileType || '',
    fileSize: item.fileSize ? formatBytes(item.fileSize) : '',
    status: (item.status || '').toUpperCase(),
    score: item.score ?? 0,
    uploadTime: item.uploadDate || item.uploadTime || null,
    completedTime: item.completedDate || item.completedTime || null,
    architectureType: item.architectureType || '',
    detectedServices: item.detectedServices || [],
    wellArchitectedResult: item.wellArchitectedResult || {},
    recommendations: item.recommendations || [],
    risks: item.risks || [],
  };
};

const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};
