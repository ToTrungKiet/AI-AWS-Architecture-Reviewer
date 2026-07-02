/**
 * Download PDF Utility
 * Triggers a browser file download from a Blob or URL.
 * Based on: docs/specification/10_API_Contract.md — GET /reports/{reviewId}/download
 */

/**
 * Download a PDF blob as a file
 * @param {Blob} blob - The PDF binary data
 * @param {string} filename - The filename for the download (e.g., "REV001.pdf")
 */
export const downloadPdf = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename || 'report.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
};

/**
 * Build a PDF filename for a given review
 * @param {string} reviewId
 * @returns {string}
 */
export const buildReportFilename = (reviewId) => `architecture-review-${reviewId}.pdf`;
