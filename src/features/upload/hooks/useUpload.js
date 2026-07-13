import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ACCEPTED_MIME_TYPES,
  MAX_FILE_SIZE_BYTES,
  UPLOAD_STATUS,
  VALIDATION_MESSAGES,
} from '../constants/uploadConfig';
import { uploadDiagram } from '../../../services/upload/uploadService';
import { buildProgressRoute } from '../../../constants/routes';

/**
 * useUpload — central state machine for the Upload Diagram feature.
 * Calls the real POST /upload API endpoint.
 * On success, navigates to /progress/:reviewId.
 */
const useUpload = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const [status, setStatus] = useState(UPLOAD_STATUS.IDLE);
  const [progress, setProgress] = useState(0);
  const [apiError, setApiError] = useState(null);
  const [isNetworkError, setIsNetworkError] = useState(false);
  const abortControllerRef = useRef(null);

  // ─── Validation ──────────────────────────────────────────────────────────────

  const validateFile = useCallback((f) => {
    if (!ACCEPTED_MIME_TYPES.includes(f.type)) {
      return VALIDATION_MESSAGES.INVALID_TYPE;
    }
    if (f.size > MAX_FILE_SIZE_BYTES) {
      return VALIDATION_MESSAGES.FILE_TOO_LARGE;
    }
    return '';
  }, []);

  // ─── File Selection ───────────────────────────────────────────────────────────

  const selectFile = useCallback((f) => {
    const error = validateFile(f);
    if (error) {
      setValidationError(error);
      setFile(null);
      setStatus(UPLOAD_STATUS.IDLE);
      return;
    }
    setValidationError(null);
    setApiError(null);
    setIsNetworkError(false);
    setFile(f);
    setStatus(UPLOAD_STATUS.READY);
    setProgress(0);
  }, [validateFile]);

  const clearFile = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setFile(null);
    setValidationError('');
    setApiError(null);
    setStatus(UPLOAD_STATUS.IDLE);
    setProgress(0);
  }, []);

  // ─── Real API Upload ──────────────────────────────────────────────────────────

  const startUpload = useCallback(async () => {
    if (!file || status === UPLOAD_STATUS.UPLOADING) return;

    setStatus(UPLOAD_STATUS.UPLOADING);
    setProgress(0);
    setApiError(null);

    // Create a new AbortController for this upload
    abortControllerRef.current = new AbortController();

    try {
      const response = await uploadDiagram(
        file,
        (progressEvent) => {
          if (progressEvent.total) {
            const pct = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setProgress(pct);
          }
        },
        abortControllerRef.current.signal
      );

      setProgress(100);
      setStatus(UPLOAD_STATUS.COMPLETED);

      // Navigate to Review Progress page with the real reviewId
      const reviewId = response?.reviewId || response?.data?.reviewId || response?.id;
      if (reviewId) {
        navigate(buildProgressRoute(reviewId));
      } else {
        throw new Error('No reviewId received from server.');
      }
    } catch (err) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') {
        setStatus(UPLOAD_STATUS.IDLE);
        setProgress(0);
      } else {
        setStatus(UPLOAD_STATUS.FAILED);
        setApiError(err.message || VALIDATION_MESSAGES.UPLOAD_FAILED);
        setIsNetworkError(err.isNetworkError || false);
      }
    }
  }, [file, status, navigate]);

  const retryUpload = useCallback(() => {
    if (!file) return;
    setStatus(UPLOAD_STATUS.READY);
    setProgress(0);
    setApiError(null);
  }, [file]);

  // ─── Derived helpers ──────────────────────────────────────────────────────────

  const isUploading = status === UPLOAD_STATUS.UPLOADING;
  const isCompleted = status === UPLOAD_STATUS.COMPLETED;
  const isFailed = status === UPLOAD_STATUS.FAILED;
  const isReady = status === UPLOAD_STATUS.READY;
  const canUpload = isReady && !isUploading;

  return {
    file,
    validationError,
    apiError,
    isNetworkError,
    status,
    progress,
    isUploading,
    isCompleted,
    isFailed,
    isReady,
    canUpload,
    selectFile,
    clearFile,
    startUpload,
    retryUpload,
  };
};

export default useUpload;
