import { useState, useCallback, useEffect } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { getReportDetail, downloadReport } from '../../../services/report/reportService';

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
 * expected by ReportPage and its child components.
 *
 * If any field is missing from the API (backend still in progress), we provide
 * sensible empty defaults so the UI does not crash.
 */
const mapApiResponseToReport = (data, language) => {
  if (!data) return null;

  return {
    meta: {
      reviewId: data.reviewId || '',
      architectureName: data.architectureType || data.fileName || data.reviewId || '',
      fileName: data.fileName || '',
      fileType: data.fileType || '',
      fileSize: data.fileSize ? formatBytes(data.fileSize) : '',
      reviewDate: data.uploadDate || data.uploadTime || null,
      generatedDate: data.completedDate || data.completedTime || null,
      reportVersion: data.reportVersion || 'v1.0',
      status: data.status || '',
      overallScore: data.score ?? 0,
    },
    overallScore: data.score ?? 0,
    aiSummary: {
      overallAssessment: data.aiSummary?.overallAssessment || data.summary || '',
      strengths: data.aiSummary?.strengths || data.strengths || [],
      weaknesses: data.aiSummary?.weaknesses || data.weaknesses || [],
    },
    detectedServices: (data.detectedServices || []).map((svc, i) => ({
      id: svc.id || `svc-${i}`,
      name: svc.name || svc,
      category: svc.category || 'AWS Service',
      description: svc.description || '',
      count: svc.count || 1,
    })),
    pillars: mapPillars(data.wellArchitectedResult || {}),
    recommendations: (data.recommendations || []).map((rec, i) => ({
      id: rec.id || `rec-${i}`,
      title: rec.title || '',
      pillar: rec.pillar || '',
      priority: rec.priority || 'MEDIUM',
      description: rec.description || rec.issue || '',
      impact: rec.impact || rec.expectedImpact || '',
      effort: rec.effort || '',
      affects: rec.affects || [],
    })),
    risks: (data.risks || []).map((risk, i) => ({
      id: risk.id || `risk-${i}`,
      title: risk.title || '',
      level: risk.level || risk.severity || 'MEDIUM',
      description: risk.description || '',
    })),
    bestPractices: (data.bestPractices || []).map((bp, i) => ({
      id: bp.id || `bp-${i}`,
      title: bp.title || '',
      pillar: bp.pillar || '',
      description: bp.description || '',
      implemented: bp.implemented ?? false,
    })),
  };
};

const mapPillars = (wellArchitectedResult) => {
  const pillarKeys = [
    'operationalExcellence',
    'security',
    'reliability',
    'performanceEfficiency',
    'costOptimization',
    'sustainability',
  ];

  const pillarNames = {
    operationalExcellence: 'Operational Excellence',
    security: 'Security',
    reliability: 'Reliability',
    performanceEfficiency: 'Performance Efficiency',
    costOptimization: 'Cost Optimization',
    sustainability: 'Sustainability',
  };

  return pillarKeys.map((key) => {
    const pillar = wellArchitectedResult[key] || {};
    return {
      id: key,
      name: pillarNames[key],
      score: pillar.score ?? 0,
      status: pillar.status || 'NOT_ASSESSED',
      findings: pillar.findings || [],
      recommendations: pillar.recommendations || [],
    };
  });
};

const formatBytes = (bytes) => {
  if (!bytes || bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export default useReport;
