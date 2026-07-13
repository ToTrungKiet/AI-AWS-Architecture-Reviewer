import { useState, useEffect, useCallback } from 'react';
import { getReviews } from '../../../services/history/historyService';

/**
 * useDashboard — fetches review data from GET /reviews for the Dashboard.
 * Computes stats and recent reviews from the API response.
 */
const useDashboard = () => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isNetworkError, setIsNetworkError] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setIsNetworkError(false);
    try {
      const data = await getReviews();
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.');
      setIsNetworkError(err.isNetworkError || false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = {
    total: reviews.length,
    completed: reviews.filter((r) => r.status === 'COMPLETED' || r.status === 'REPORT_GENERATED').length,
    processing: reviews.filter((r) => [
      'ANALYZING', 'ANALYZED', 'UPLOADING', 'UPLOADED', 'PROCESSING',
      'EXTRACTING', 'COST_ESTIMATING', 'GENERATING_REPORT', 'WAITING',
    ].includes(r.status)).length,
    failed: reviews.filter((r) => r.status === 'FAILED').length,
  };

  // Recent: take the 5 most recent by uploadTime
  const recentReviews = [...reviews]
    .sort((a, b) => new Date(b.uploadTime || 0) - new Date(a.uploadTime || 0))
    .slice(0, 5)
    .map((r) => ({
      id: r.id || r.reviewId,
      name: r.architectureName || r.fileName || r.id || 'Unnamed',
      date: r.uploadTime,
      status: (r.status || 'unknown').toLowerCase(),
      score: r.score ?? 0,
      reviewId: r.reviewId || r.id,
    }));

  return { stats, recentReviews, isLoading, error, isNetworkError, refresh: load };
};

export default useDashboard;
