/**
 * safeHelpers.js
 * Utility functions to safely handle undefined/null API data
 * and prevent runtime crashes from direct property access.
 */

/**
 * Safely call .toLowerCase() on a value.
 * Returns fallback if value is undefined, null, or not a string.
 *
 * @param {*} value
 * @param {string} fallback
 * @returns {string}
 */
export const safeLowerCase = (value, fallback = 'unknown') => {
  if (value === null || value === undefined) return fallback;
  return String(value).toLowerCase();
};

/**
 * Safely display a text value.
 * Returns fallback if value is undefined, null, or empty string.
 *
 * @param {*} value
 * @param {string} fallback
 * @returns {string}
 */
export const safeText = (value, fallback = 'N/A') => {
  if (value === null || value === undefined || value === '') return fallback;
  return String(value);
};

/**
 * Safely ensure a value is an array.
 * Returns empty array if value is not an array.
 *
 * @param {*} value
 * @returns {Array}
 */
export const safeArray = (value) => {
  return Array.isArray(value) ? value : [];
};

/**
 * Safely ensure a value is an object.
 * Returns empty object if value is null, undefined, or not an object.
 *
 * @param {*} value
 * @returns {Object}
 */
export const safeObject = (value) => {
  if (value === null || value === undefined || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }
  return value;
};

/**
 * Map a raw API status string to a display label.
 * Supports all backend workflow statuses.
 *
 * @param {string} status
 * @param {string} fallback
 * @returns {string}
 */
export const STATUS_LABEL_MAP = {
  // lowercase (API native format)
  uploaded: 'Uploaded',
  processing: 'Processing',
  extracting: 'Extracting Diagram',
  cost_estimating: 'Estimating Cost',
  analyzing: 'Analyzing Architecture',
  analyzed: 'Analyzed',
  generating_report: 'Generating Report',
  report_generated: 'Report Generated',
  completed: 'Completed',
  failed: 'Failed',
  unknown: 'Unknown',
  // uppercase (normalized from historyService)
  UPLOADED: 'Uploaded',
  PROCESSING: 'Processing',
  EXTRACTING: 'Extracting Diagram',
  COST_ESTIMATING: 'Estimating Cost',
  ANALYZING: 'Analyzing Architecture',
  ANALYZED: 'Analyzed',
  GENERATING_REPORT: 'Generating Report',
  REPORT_GENERATED: 'Report Generated',
  COMPLETED: 'Completed',
  FAILED: 'Failed',
  // legacy/alternate
  WAITING: 'Waiting',
  waiting: 'Waiting',
  UPLOADING: 'Uploading',
  uploading: 'Uploading',
};

export const getStatusLabel = (status, fallback = 'Unknown') => {
  if (!status) return fallback;
  return STATUS_LABEL_MAP[status] || STATUS_LABEL_MAP[String(status).toLowerCase()] || safeText(status, fallback);
};

/**
 * Determines if a status indicates a completed workflow.
 *
 * @param {string} status
 * @returns {boolean}
 */
export const isCompletedStatus = (status) => {
  const s = safeLowerCase(status);
  return s === 'completed' || s === 'report_generated';
};

/**
 * Determines if a status indicates an in-progress workflow.
 *
 * @param {string} status
 * @returns {boolean}
 */
export const isProcessingStatus = (status) => {
  const s = safeLowerCase(status);
  return ['uploaded', 'processing', 'extracting', 'cost_estimating',
    'analyzing', 'analyzed', 'generating_report',
    'analyzing', 'uploading', 'waiting'].includes(s);
};

/**
 * Determines if a status indicates a failed workflow.
 *
 * @param {string} status
 * @returns {boolean}
 */
export const isFailedStatus = (status) => {
  return safeLowerCase(status) === 'failed';
};

/**
 * Safely parse a number.
 * Returns fallback if value is not a finite number.
 *
 * @param {*} value
 * @param {number} fallback
 * @returns {number}
 */
export const safeNumber = (value, fallback = 0) => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
};

/**
 * Parses a string that might be JSON, or returns an object if it already is.
 * Returns an empty object on failure or if not a string/object.
 *
 * @param {*} value
 * @returns {Object}
 */
export const parseMaybeJson = (value) => {
  if (!value) return {};
  if (typeof value === 'object') return value;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return {};
    }
  }
  return {};
};
