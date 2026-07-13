/**
 * History Module — Mock Data
 * 15 diverse review records for realistic UI testing.
 * Future API: replace MOCK_REVIEWS with GET /reviews response.
 */

export const HISTORY_STATUS = {
  COMPLETED: 'COMPLETED',
  REPORT_GENERATED: 'REPORT_GENERATED',
  FAILED: 'FAILED',
  ANALYZING: 'ANALYZING',
  ANALYZED: 'ANALYZED',
  EXTRACTING: 'EXTRACTING',
  COST_ESTIMATING: 'COST_ESTIMATING',
  GENERATING_REPORT: 'GENERATING_REPORT',
  PROCESSING: 'PROCESSING',
  WAITING: 'WAITING',
  UPLOADING: 'UPLOADING',
  UPLOADED: 'UPLOADED',
};

export const SCORE_GRADES = {
  EXCELLENT: { label: 'Excellent', key: 'excellent', min: 90, color: 'success' },
  GOOD:      { label: 'Good',      key: 'good',      min: 75, color: 'info' },
  FAIR:      { label: 'Fair',      key: 'fair',      min: 50, color: 'warning' },
  POOR:      { label: 'Poor',      key: 'poor',      min: 0,  color: 'error' },
};

export const getScoreGrade = (score) => {
  if (score >= 90) return SCORE_GRADES.EXCELLENT;
  if (score >= 75) return SCORE_GRADES.GOOD;
  if (score >= 50) return SCORE_GRADES.FAIR;
  return SCORE_GRADES.POOR;
};

export const MOCK_REVIEWS = [
  {
    id: 'REV-2048',
    architectureName: 'E-commerce Microservices',
    fileName: 'ecommerce-arch-v3.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 92,
    uploadTime: '2026-06-25T14:30:00Z',
    completedTime: '2026-06-25T14:35:12Z',
  },
  {
    id: 'REV-2047',
    architectureName: 'Data Lake Architecture',
    fileName: 'data-lake-diagram.pdf',
    fileType: 'PDF',
    status: 'COMPLETED',
    score: 78,
    uploadTime: '2026-06-25T11:15:00Z',
    completedTime: '2026-06-25T11:19:44Z',
  },
  {
    id: 'REV-2046',
    architectureName: 'Serverless Backend API',
    fileName: 'serverless-api-arch.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 88,
    uploadTime: '2026-06-24T16:20:00Z',
    completedTime: '2026-06-24T16:25:01Z',
  },
  {
    id: 'REV-2045',
    architectureName: 'Legacy Migration Plan',
    fileName: 'legacy-migration.svg',
    fileType: 'SVG',
    status: 'FAILED',
    score: 0,
    uploadTime: '2026-06-24T09:45:00Z',
    completedTime: null,
  },
  {
    id: 'REV-2044',
    architectureName: 'Multi-Region DR Setup',
    fileName: 'multi-region-dr.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 95,
    uploadTime: '2026-06-23T13:10:00Z',
    completedTime: '2026-06-23T13:15:33Z',
  },
  {
    id: 'REV-2043',
    architectureName: 'IoT Data Pipeline',
    fileName: 'iot-pipeline-v2.pdf',
    fileType: 'PDF',
    status: 'COMPLETED',
    score: 61,
    uploadTime: '2026-06-22T10:05:00Z',
    completedTime: '2026-06-22T10:09:57Z',
  },
  {
    id: 'REV-2042',
    architectureName: 'ML Model Training Cluster',
    fileName: 'ml-cluster-arch.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 84,
    uploadTime: '2026-06-21T15:30:00Z',
    completedTime: '2026-06-21T15:35:18Z',
  },
  {
    id: 'REV-2041',
    architectureName: 'Cost Optimization Review',
    fileName: 'cost-opt-v1.jpg',
    fileType: 'JPG',
    status: 'COMPLETED',
    score: 72,
    uploadTime: '2026-06-20T09:00:00Z',
    completedTime: '2026-06-20T09:04:41Z',
  },
  {
    id: 'REV-2040',
    architectureName: 'Security Hardening Audit',
    fileName: 'security-arch.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 91,
    uploadTime: '2026-06-19T14:45:00Z',
    completedTime: '2026-06-19T14:50:22Z',
  },
  {
    id: 'REV-2039',
    architectureName: 'Global CDN Setup',
    fileName: 'cdn-global-arch.svg',
    fileType: 'SVG',
    status: 'ANALYZING',
    score: 0,
    uploadTime: '2026-06-27T12:00:00Z',
    completedTime: null,
  },
  {
    id: 'REV-2038',
    architectureName: 'Dev Environment Blueprint',
    fileName: 'dev-env-v2.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 55,
    uploadTime: '2026-06-18T08:30:00Z',
    completedTime: '2026-06-18T08:34:50Z',
  },
  {
    id: 'REV-2037',
    architectureName: 'EKS Container Platform',
    fileName: 'eks-platform.pdf',
    fileType: 'PDF',
    status: 'FAILED',
    score: 0,
    uploadTime: '2026-06-17T11:20:00Z',
    completedTime: null,
  },
  {
    id: 'REV-2036',
    architectureName: 'Real-time Analytics',
    fileName: 'realtime-analytics.png',
    fileType: 'PNG',
    status: 'COMPLETED',
    score: 79,
    uploadTime: '2026-06-16T14:10:00Z',
    completedTime: '2026-06-16T14:15:03Z',
  },
  {
    id: 'REV-2035',
    architectureName: 'B2B Integration Hub',
    fileName: 'b2b-integration.jpg',
    fileType: 'JPG',
    status: 'WAITING',
    score: 0,
    uploadTime: '2026-06-27T14:00:00Z',
    completedTime: null,
  },
  {
    id: 'REV-2034',
    architectureName: 'Compliance Baseline',
    fileName: 'compliance-v1.pdf',
    fileType: 'PDF',
    status: 'COMPLETED',
    score: 68,
    uploadTime: '2026-06-15T09:45:00Z',
    completedTime: '2026-06-15T09:50:11Z',
  },
];

export const FILTER_STATUSES = [
  'All',
  'COMPLETED',
  'REPORT_GENERATED',
  'ANALYZING',
  'ANALYZED',
  'EXTRACTING',
  'COST_ESTIMATING',
  'GENERATING_REPORT',
  'PROCESSING',
  'UPLOADED',
  'UPLOADING',
  'WAITING',
  'FAILED',
];

export const SORT_OPTIONS = [
  { value: 'uploadTime_desc', label: 'Newest First' },
  { value: 'uploadTime_asc', label: 'Oldest First' },
  { value: 'score_desc', label: 'Highest Score' },
  { value: 'score_asc', label: 'Lowest Score' },
];
