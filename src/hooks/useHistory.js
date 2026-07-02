import { useState, useCallback, useEffect } from 'react';
import { getReviews, getReviewById } from '../services/history/historyService';

/**
 * useHistory
 * Hook for fetching and managing review history via API.
 */
const useHistory = (autoFetch = false) => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReviews = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getReviews();
      // Assuming response is an array of reviews
      setReviews(response || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch reviews.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchReviewById = useCallback(async (reviewId) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getReviewById(reviewId);
      return response;
    } catch (err) {
      setError(err.message || `Failed to fetch review ${reviewId}.`);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchReviews();
    }
  }, [autoFetch, fetchReviews]);

  return {
    reviews,
    isLoading,
    error,
    fetchReviews,
    fetchReviewById,
  };
};

export default useHistory;
