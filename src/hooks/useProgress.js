import { useState, useCallback } from 'react';
import { getReviewStatus } from '../services/progress/progressService';

/**
 * useProgress
 * Hook for polling and tracking review analysis progress via API.
 */
const useProgress = () => {
  const [statusData, setStatusData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkStatus = useCallback(async (reviewId) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getReviewStatus(reviewId);
      setStatusData(response);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to check status.');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    statusData,
    isLoading,
    error,
    checkStatus,
  };
};

export default useProgress;
