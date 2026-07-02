/**
 * File Validator Utilities
 * Validates uploaded files against the API contract specification.
 * Based on: docs/specification/10_API_Contract.md
 *
 * Supported: PNG, JPG, JPEG, PDF — Max size: 10 MB
 */

import {
  MAX_FILE_SIZE,
  SUPPORTED_FILE_TYPES,
  SUPPORTED_FILE_TYPES_LABEL,
  MAX_FILE_SIZE_LABEL,
} from '../constants/validation';
import { MESSAGES } from '../constants/messages';

/**
 * Validate a file against type and size constraints
 * @param {File} file - The file to validate
 * @returns {{ isValid: boolean, error: string | null }}
 */
export const validateFile = (file) => {
  if (!file) {
    return { isValid: false, error: 'No file selected.' };
  }

  if (!SUPPORTED_FILE_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: `${MESSAGES.UPLOAD_INVALID_FILE} Supported formats: ${SUPPORTED_FILE_TYPES_LABEL}.`,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: `${MESSAGES.UPLOAD_FILE_TOO_LARGE} Maximum size is ${MAX_FILE_SIZE_LABEL}.`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Format a file size in bytes to a human-readable string
 * @param {number} bytes
 * @returns {string} e.g. "4.2 MB"
 */
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));
  const size = (bytes / Math.pow(1024, index)).toFixed(index > 0 ? 1 : 0);
  return `${size} ${units[index]}`;
};
