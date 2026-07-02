/**
 * Upload Module Constants
 * All configuration for the upload feature is isolated here.
 * Future API integration: replace SIMULATED_UPLOAD_DURATION with real Axios call.
 */

export const ACCEPTED_FORMATS = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'application/pdf': ['.pdf'],
  'image/svg+xml': ['.svg'],
};

export const ACCEPTED_MIME_TYPES = Object.keys(ACCEPTED_FORMATS);

export const ACCEPTED_EXTENSIONS = Object.values(ACCEPTED_FORMATS).flat();

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_FILE_SIZE_LABEL = '10 MB';

export const UPLOAD_STATUS = {
  IDLE: 'idle',
  READY: 'ready',
  UPLOADING: 'uploading',
  COMPLETED: 'completed',
  FAILED: 'failed',
};

export const SIMULATED_UPLOAD_DURATION_MS = 3000;

export const VALIDATION_MESSAGES = {
  INVALID_TYPE: `Unsupported file format. Accepted formats: ${ACCEPTED_EXTENSIONS.join(', ')}.`,
  FILE_TOO_LARGE: `File size exceeds the maximum limit of ${MAX_FILE_SIZE_LABEL}.`,
  NO_FILE: 'No file selected. Please drag & drop or browse for a file.',
  UPLOAD_FAILED: 'Upload failed. Please check your connection and try again.',
};
