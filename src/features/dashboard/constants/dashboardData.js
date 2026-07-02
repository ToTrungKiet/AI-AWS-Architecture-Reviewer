export const STATISTICS_DATA = [
  {
    id: 'total',
    title: 'Total Reviews',
    value: '1,284',
    trend: '+12%',
    trendDirection: 'up',
    color: 'primary.main',
  },
  {
    id: 'completed',
    title: 'Completed',
    value: '1,156',
    trend: '+18%',
    trendDirection: 'up',
    color: 'success.main',
  },
  {
    id: 'processing',
    title: 'Processing',
    value: '84',
    trend: '-5%',
    trendDirection: 'down',
    color: 'info.main',
  },
  {
    id: 'failed',
    title: 'Failed',
    value: '44',
    trend: '-2%',
    trendDirection: 'down',
    color: 'error.main',
  },
];

export const RECENT_REVIEWS = [
  {
    id: 'REV-2048',
    name: 'E-commerce Microservices',
    date: '2026-06-25T14:30:00Z',
    status: 'completed',
    score: 92,
  },
  {
    id: 'REV-2047',
    name: 'Data Lake Architecture',
    date: '2026-06-25T11:15:00Z',
    status: 'completed',
    score: 78,
  },
  {
    id: 'REV-2045',
    name: 'Legacy Migration Plan',
    date: '2026-06-24T09:45:00Z',
    status: 'failed',
    score: 0,
  },
  {
    id: 'REV-2042',
    name: 'Serverless Backend API',
    date: '2026-06-23T16:20:00Z',
    status: 'completed',
    score: 88,
  },
];

export const PROCESSING_JOBS = [
  {
    id: 'REV-2049',
    name: 'Global CDN Setup',
    startedAt: '2026-06-26T14:15:00Z',
    status: 'processing',
    progress: 65,
  },
  {
    id: 'REV-2050',
    name: 'IoT Ingestion Pipeline',
    startedAt: '2026-06-26T14:30:00Z',
    status: 'pending',
    progress: 10,
  },
];

export const SYSTEM_STATUS = [
  { name: 'API Gateway', status: 'operational' },
  { name: 'Lambda', status: 'operational' },
  { name: 'Bedrock', status: 'degraded' },
  { name: 'DynamoDB', status: 'operational' },
  { name: 'S3', status: 'operational' },
];

export const LATEST_REPORTS = [
  {
    id: 'REP-1024',
    name: 'E-commerce Microservices Report',
    score: 92,
    date: '2026-06-25',
  },
  {
    id: 'REP-1023',
    name: 'Serverless Backend API Report',
    score: 88,
    date: '2026-06-23',
  },
];
