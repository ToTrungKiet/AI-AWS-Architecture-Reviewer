import { useState, useCallback, useEffect } from 'react';
import { getReport, downloadReport } from '../services/report/reportService';

/**
 * useReport
 * Hook for fetching report details and handling PDF downloads via API.
 */
const useReport = (reviewId = null) => {
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReport = useCallback(async (id) => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await getReport(id);
      setReport(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch report.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDownload = useCallback(async (id) => {
    if (!id) return;
    setIsDownloading(true);
    setError(null);
    try {
      await downloadReport(id);
    } catch (err) {
      setError(err.message || 'Failed to download report.');
    } finally {
      setIsDownloading(false);
    }
  }, []);

  useEffect(() => {
    if (reviewId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchReport(reviewId);
    }
  }, [reviewId, fetchReport]);

  return {
    report,
    isLoading,
    isDownloading,
    error,
    fetchReport,
    handleDownload,
  };
};

export default useReport;
