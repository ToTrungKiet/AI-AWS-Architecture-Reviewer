/**
 * User-Facing Message Constants
 * All UI strings are centralized here.
 * Never hardcode messages directly in components.
 */

export const MESSAGES = {
  // Upload
  UPLOAD_SUCCESS: 'Architecture diagram uploaded successfully.',
  UPLOAD_FAILED: 'Upload failed. Please try again.',
  UPLOAD_INVALID_FILE: 'Invalid file type. Please upload PNG, JPG, JPEG, or PDF.',
  UPLOAD_FILE_TOO_LARGE: 'File size exceeds 10 MB limit.',
  UPLOAD_IN_PROGRESS: 'Uploading your diagram...',

  // Review
  REVIEW_LOADING: 'Loading review details...',
  REVIEW_NOT_FOUND: 'Review not found.',
  REVIEW_PROCESSING: 'Your architecture is being analyzed...',
  REVIEW_COMPLETED: 'Review completed successfully.',
  REVIEW_FAILED: 'Review analysis failed. Please try again.',

  // History
  HISTORY_LOADING: 'Loading review history...',
  HISTORY_EMPTY: 'No reviews found. Upload your first architecture diagram to get started.',

  // Report
  REPORT_LOADING: 'Loading report...',
  REPORT_NOT_FOUND: 'Report not found.',
  REPORT_DOWNLOAD_START: 'Downloading PDF report...',
  REPORT_DOWNLOAD_FAILED: 'Failed to download report. Please try again.',

  // Network / API errors
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  API_TIMEOUT: 'Request timed out. Please try again.',
  SERVER_ERROR: 'An unexpected server error occurred. Please try again later.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',

  // Generic
  LOADING: 'Loading...',
  RETRY: 'Retry',
  CONFIRM_DELETE: 'Are you sure you want to delete this review? This action cannot be undone.',
  DELETE_SUCCESS: 'Review deleted successfully.',
  DELETE_FAILED: 'Failed to delete review. Please try again.',
};
