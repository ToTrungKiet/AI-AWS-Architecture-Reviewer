/**
 * Score Calculator Utilities
 * Pure functions for computing and interpreting AWS Well-Architected scores.
 * Based on: docs/specification/10_API_Contract.md
 */

/**
 * Get a color token based on a score value
 * @param {number} score - 0 to 100
 * @returns {'success' | 'warning' | 'error'} MUI color name
 */
export const getScoreColor = (score) => {
  if (score >= 80) return 'success';
  if (score >= 60) return 'warning';
  return 'error';
};

/**
 * Get a text label for a score range
 * @param {number} score - 0 to 100
 * @returns {string}
 */
export const getScoreLabel = (score) => {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Good';
  if (score >= 60) return 'Fair';
  if (score >= 40) return 'Poor';
  return 'Critical';
};

/**
 * Calculate the average score across an array of pillar scores
 * @param {Array<{ score: number }>} pillars
 * @returns {number} rounded average
 */
export const calculateAverageScore = (pillars) => {
  if (!pillars || pillars.length === 0) return 0;
  const total = pillars.reduce((sum, pillar) => sum + (pillar.score || 0), 0);
  return Math.round(total / pillars.length);
};
