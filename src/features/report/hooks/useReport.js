import { useState, useCallback, useEffect } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { getReportDetail, downloadReport } from '../../../services/report/reportService';
import { safeArray, safeObject } from '../../../utils/safeHelpers';

/**
 * useReport — fetches report details from GET /reviews/{reviewId}.
 * Falls back to showing an error state if the API is unavailable.
 * Does NOT silently fall back to mock data.
 *
 * @param {string} reviewId — from URL params
 */
const useReport = (reviewId) => {
  const { currentLanguage } = useLanguage();
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isNetworkError, setIsNetworkError] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  const fetchReport = useCallback(async (id) => {
    if (!id) return;
    setIsLoading(true);
    setIsError(false);
    setErrorMessage(null);
    setIsNetworkError(false);
    try {
      const raw = await getReportDetail(id);
      // Map the API flat response into the structured shape expected by the UI components
      setReport(mapApiResponseToReport(raw, currentLanguage));
    } catch (err) {
      setIsError(true);
      setErrorMessage(err.message || 'Failed to load report.');
      setIsNetworkError(err.isNetworkError || false);
      setReport(null);
    } finally {
      setIsLoading(false);
    }
  }, [currentLanguage]);

  useEffect(() => {
    if (reviewId) {
      fetchReport(reviewId);
    }
  }, [reviewId, fetchReport]);

  const handleDownload = useCallback(async (id) => {
    if (!id) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadReport(id);
    } catch (err) {
      setDownloadError(err.message || 'Failed to download report.');
    } finally {
      setIsDownloading(false);
    }
  }, []);

  return {
    report,
    isLoading,
    isError,
    errorMessage,
    isNetworkError,
    isDownloading,
    downloadError,
    handleDownload,
    refetch: () => fetchReport(reviewId),
  };
};

/**
 * mapApiResponseToReport
 * Maps the flat GET /reviews/{reviewId} API response to the nested structure
 */
const mapApiResponseToReport = (review, language) => {
  if (!review) return null;

  const finalReview = safeObject(review?.finalReview);
  const wellArchitectedResult = safeObject(review?.wellArchitectedResult);
  const costResult = safeObject(review?.costResult);
  const reportFiles = safeObject(review?.reportFiles);

  const detectedServices = safeArray(review?.detectedServices);
  const bestPractices = safeArray(review?.bestPractices);
  const risks = safeArray(review?.risks || finalReview?.key_risks);
  const recommendations = safeArray(review?.recommendations || finalReview?.priority_recommendations);

  let pillarReviews = safeArray(
    finalReview?.well_architected_assessment?.pillar_reviews ||
    wellArchitectedResult?.finalReview?.pillar_reviews
  );

  if (pillarReviews.length === 0 && wellArchitectedResult?.analysisReview?.pillar_scores) {
    const pScores = safeObject(wellArchitectedResult.analysisReview.pillar_scores);
    pillarReviews = Object.entries(pScores).map(([pillar, score]) => ({
      pillar,
      score
    }));
  }

  // Normalize spelling
  pillarReviews = pillarReviews.map(p => {
    let name = p.pillar || p.name || 'Unnamed Pillar';
    if (name === 'Operational Excellent') name = 'Operational Excellence';
    return { ...p, pillar: name, name };
  });

  const costBreakdown = safeArray(costResult?.breakdown);
  const costAiReview = safeObject(costResult?.costAiReview);

  const strengths = safeArray(wellArchitectedResult?.analysisReview?.strengths);
  const assumptions = safeArray(wellArchitectedResult?.analysisReview?.assumptions);
  const findings = safeArray(wellArchitectedResult?.analysisReview?.findings);
  const pillarScores = safeArray(wellArchitectedResult?.analysisReview?.pillar_scores);

  const overallScore =
    review?.score ??
    wellArchitectedResult?.overallScore ??
    finalReview?.well_architected_assessment?.overall_score ??
    0;

  return {
    meta: {
      reviewId: review.reviewId || '',
      architectureName: review.architectureType || '',
      fileName: review.fileName || '',
      fileSize: review.fileSize || 0,
      fileType: review.fileType || '',
      reviewDate: review.uploadDate || review.updatedAt || null,
      generatedDate: review.completedDate || review.updatedAt || null,
      reportVersion: 'v1.0',
      status: review.status || '',
      s3InputBucket: review.s3InputBucket || '',
      s3InputKey: review.s3InputKey || '',
      reportBucket: review.reportBucket || '',
      diagramImageUrl: review.diagramUrl || review.s3InputPresignedUrl || review.imageUrl || review.inputImageUrl || review.uploadedFileUrl || review.fileUrl || (review.s3InputBucket && review.s3InputKey ? `https://${review.s3InputBucket}.s3.amazonaws.com/${review.s3InputKey}` : null),
    },
    overallScore,
    aiSummary: {
      executive_summary: finalReview.executive_summary || '',
      architecture_summary: finalReview.architecture_summary || '',
      conclusion: finalReview.conclusion || '',
      overall_comment: wellArchitectedResult?.finalReview?.overall_comment || '',
    },
    detectedServices,
    bestPractices,
    risks,
    recommendations,
    pillars: pillarReviews,
    costEstimate: {
      estimatedMonthlyCost: costResult.estimatedMonthlyCost,
      currency: costResult.currency,
      pricingMethod: costResult.pricingMethod,
      importantNote: costResult.importantNote,
      breakdown: costBreakdown,
      costAiReview,
    },
    findingsList: {
      strengths,
      assumptions,
      findings,
      pillarScores,
    },
    reportFiles: {
      htmlReportS3Key: review.htmlReportS3Key || reportFiles.htmlReportS3Key || '',
      pdfReportS3Key: review.pdfReportS3Key || reportFiles.pdfReportS3Key || '',
      jsonReportS3Key: reportFiles.jsonReportS3Key || '',
      htmlReportS3Uri: reportFiles.htmlReportS3Uri || '',
      pdfReportS3Uri: reportFiles.pdfReportS3Uri || '',
      jsonReportS3Uri: reportFiles.jsonReportS3Uri || '',
      pdfStatus: reportFiles.pdfStatus || '',
      reportUrl: review.pdfDownloadUrl || review.pdfReportUrl || review.reportUrl || review.downloadUrl || '',
    },
  };
};

export default useReport;
