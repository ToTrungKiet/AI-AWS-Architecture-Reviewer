import apiClient from '../api/apiClient';

/**
 * uploadDiagram
 * Calls POST /upload with multipart/form-data.
 * Supports onUploadProgress callback and AbortController signal.
 *
 * @param {File} file
 * @param {Function} [onProgress] - (progressEvent) => void
 * @param {AbortSignal} [signal]
 * @returns {Promise<{ reviewId, status, fileName, fileType, fileSize, uploadDate, message }>}
 */
export const uploadDiagram = async (file, onProgress, signal) => {
  const formData = new FormData();
  formData.append('file', file);

  return apiClient.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: onProgress,
    signal,
  });
};

/**
 * validateUpload
 * Client-side validation before sending to API.
 */
export const validateUpload = (file) => {
  const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf'];
  const maxSize = 10 * 1024 * 1024; // 10 MB

  if (!allowedTypes.includes(file.type)) {
    return 'Invalid file type. Only PNG, JPG, and PDF are supported.';
  }

  if (file.size > maxSize) {
    return 'File is too large. Maximum size is 10 MB.';
  }

  return null; // Valid
};

/**
 * cancelUpload
 * Placeholder kept for compatibility. Actual cancellation uses AbortController in the hook.
 */
export const cancelUpload = () => {
  // Placeholder kept for compatibility. Actual cancellation uses AbortController in the hook.
};
