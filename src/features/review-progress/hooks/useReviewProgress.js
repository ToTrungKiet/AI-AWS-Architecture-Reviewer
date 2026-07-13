import { useState, useCallback, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import {
  WORKFLOW_STEPS,
  STEP_STATUS,
} from '../constants/workflowData';
import { useLanguage } from '../../../contexts/LanguageContext';
import { formatDuration } from '../../../utils/formatters';
import { getReviewStatus, getReviewById } from '../../../services/progress/progressService';

/**
 * Mapping from API currentStep / status string to WORKFLOW_STEPS index.
 * Covers both old pipeline steps and new status-based workflow stages.
 */
const STEP_ID_MAP = {
  // classic currentStep values
  upload: 0,
  uploaded: 0,
  s3_input: 1,
  s3input: 1,
  processing: 1,
  eventbridge: 2,
  step_functions: 3,
  stepfunctions: 3,
  extraction: 4,
  extracting: 4,
  cost_estimating: 4,
  costestimating: 4,
  bedrock_analysis: 5,
  bedrockanalysis: 5,
  bedrock: 5,
  analyzing: 5,
  analyzed: 5,
  pdf_gen: 6,
  pdfgen: 6,
  generating_report: 6,
  generatingreport: 6,
  s3_report: 7,
  s3report: 7,
  report_generated: 7,
  reportgenerated: 7,
  dynamodb: 8,
  sns: 9,
  completed: 10,
};

const POLL_INTERVAL_MS = 5000; // poll every 5 seconds


/**
 * useReviewProgress — central state for the Review Progress feature.
 * Reads reviewId from route params and polls GET /reviews/{reviewId}/status.
 */
const useReviewProgress = () => {
  const { reviewId } = useParams();
  const { currentLanguage } = useLanguage();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [apiError, setApiError] = useState(null);
  const [isNetworkError, setIsNetworkError] = useState(false);
  const [review, setReview] = useState(reviewId ? { reviewId } : {});
  const [progressPercent, setProgressPercent] = useState(0);

  const pollRef = useRef(null);
  const elapsedRef = useRef(null);

  // ─── Elapsed timer (client-side, updates every second) ────────────────────
  useEffect(() => {
    if (isCompleted || isFailed) {
      clearInterval(elapsedRef.current);
      return;
    }
    elapsedRef.current = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(elapsedRef.current);
  }, [isCompleted, isFailed]);

  // ─── Polling logic ────────────────────────────────────────────────────────
  const fetchStatus = useCallback(async () => {
    if (!reviewId || reviewId === ':reviewId') return;
    try {
      setApiError(null);
      setIsNetworkError(false);
      const data = await getReviewStatus(reviewId);

      // Update progress percent from API
      if (typeof data.progress === 'number') {
        setProgressPercent(data.progress);
      }

      // Update elapsed time from API if provided
      if (typeof data.elapsedTime === 'number') {
        setElapsedSeconds(data.elapsedTime);
      }

      // Map currentStep string to WORKFLOW_STEPS index; fallback to status string
      const stepKey = ((data.currentStep || data.status) || '').toLowerCase().replace(/-/g, '_');
      const mappedIndex = STEP_ID_MAP[stepKey];
      if (mappedIndex !== undefined) {
        setActiveIndex(mappedIndex);
      }

      // Update review metadata if API provides it
      if (data.reviewId || data.fileName) {
        setReview((prev) => ({ ...prev, ...data }));
      }

      // Handle terminal states
      const status = (data.status || '').toLowerCase();
      if (status === 'completed' || status === 'report_generated') {
        setIsCompleted(true);
        setProgressPercent(100);
        setActiveIndex(WORKFLOW_STEPS.length - 1);
        clearInterval(pollRef.current);
      } else if (status === 'failed') {
        setIsFailed(true);
        clearInterval(pollRef.current);
      } else if (status === 'uploaded') {
        setProgressPercent((prev) => prev > 0 ? prev : 10);
      }
    } catch (err) {
      // API unavailable — show error but keep UI intact
      setApiError(err.message || 'Unable to fetch review status.');
      setIsNetworkError(err.isNetworkError || false);
    }
  }, [reviewId]);

  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  const loadInitialMetadata = useCallback(async () => {
    if (!reviewId || reviewId === ':reviewId') return;
    try {
      const data = await getReviewById(reviewId);
      if (data) {
        const fullReview = {
          reviewId: data.reviewId,
          fileName: data.fileName || '',
          fileType: data.fileType || '',
          fileSize: data.fileSize ? formatBytes(data.fileSize) : '',
          uploadTime: data.uploadDate || data.uploadTime || null,
          architectureType: data.architectureType || '',
          status: (data.status || '').toUpperCase()
        };
        
        setReview((prev) => ({ ...prev, ...fullReview }));
        if (fullReview.status === 'UPLOADED') {
          setProgressPercent((prev) => prev > 0 ? prev : 10);
        }
      }
    } catch (err) {
      console.warn('Failed to load full review metadata:', err);
    }
  }, [reviewId]);

  // Start polling on mount, stop when completed/failed or unmounted
  useEffect(() => {
    if (!reviewId || reviewId === ':reviewId') {
      setIsFailed(true);
      setApiError('Invalid review ID. Please open a valid review from Review History.');
      return;
    }
    if (isCompleted || isFailed) return;

    loadInitialMetadata();
    fetchStatus(); // immediate first call

    pollRef.current = setInterval(() => {
      fetchStatus();
    }, POLL_INTERVAL_MS);

    return () => {
      clearInterval(pollRef.current);
    };
  }, [reviewId, fetchStatus, loadInitialMetadata, isCompleted, isFailed]);

  // ─── Derived step statuses ────────────────────────────────────────────────
  const stepStatuses = WORKFLOW_STEPS.map((_, index) => {
    if (isCompleted) return STEP_STATUS.COMPLETED;
    if (isFailed && index === activeIndex) return STEP_STATUS.FAILED;
    if (index < activeIndex) return STEP_STATUS.COMPLETED;
    if (index === activeIndex) return STEP_STATUS.RUNNING;
    return STEP_STATUS.WAITING;
  });

  const completedCount = stepStatuses.filter((s) => s === STEP_STATUS.COMPLETED).length;
  const totalSteps = WORKFLOW_STEPS.length;

  // Use API-provided progress if available, else derive from step index
  const derivedPercent = isCompleted
    ? 100
    : Math.round((completedCount / totalSteps) * 100);
  const displayPercent = progressPercent > 0 ? progressPercent : derivedPercent;

  const currentStep = isCompleted
    ? WORKFLOW_STEPS[totalSteps - 1]
    : WORKFLOW_STEPS[activeIndex];

  // ─── Actions ──────────────────────────────────────────────────────────────
  const handleRefresh = useCallback(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleCancel = useCallback(() => {
    clearInterval(pollRef.current);
    clearInterval(elapsedRef.current);
    setIsFailed(true);
  }, []);

  const formatElapsed = (seconds) => formatDuration(seconds, currentLanguage);

  return {
    steps: WORKFLOW_STEPS,
    stepStatuses,
    activeIndex,
    currentStep,
    progressPercent: displayPercent,
    isCompleted,
    isFailed,
    apiError,
    isNetworkError,
    review,
    elapsedTime: formatElapsed(elapsedSeconds),
    handleRefresh,
    handleCancel,
  };
};

export default useReviewProgress;
