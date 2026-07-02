/**
 * Validation Constants
 * Based on: docs/specification/10_API_Contract.md
 * Used in both upload validation and API contract enforcement.
 */

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB in bytes

export const SUPPORTED_FILE_TYPES = ['image/png', 'image/jpg', 'image/jpeg', 'application/pdf'];

export const SUPPORTED_FILE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.pdf'];

export const SUPPORTED_FILE_TYPES_LABEL = 'PNG, JPG, JPEG, PDF';

export const MAX_FILE_SIZE_LABEL = '10 MB';
