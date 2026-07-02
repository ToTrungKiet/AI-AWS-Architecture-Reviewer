/**
 * Settings Module — Static Data
 * Contains read-only metadata for Application, Developer, and About sections.
 */

export const APPLICATION_INFO = {
  name: 'AI AWS Architecture Reviewer',
  version: '1.0.0-beta',
  frontendVersion: 'v1.2.4',
  reactVersion: '^19.0.0',
  muiVersion: '^7.0.0',
  environment: 'Development',
  buildDate: '2026-06-25 14:30:00 UTC',
  architecturePattern: 'Serverless Event-Driven',
  implementationTeam: 'Tier S Team AWS',
};

export const ABOUT_PROJECT = {
  description: 'An AI-powered platform that automatically analyzes AWS architecture diagrams and provides actionable recommendations based on the AWS Well-Architected Framework.',
  purpose: 'To accelerate cloud architecture reviews and ensure best practices are followed during the design phase.',
  servicesUsed: ['Amazon Bedrock', 'AWS Step Functions', 'AWS Lambda', 'Amazon EventBridge', 'Amazon DynamoDB', 'Amazon S3', 'Amazon SNS'],
  bedrockRole: 'Extracts entities from diagrams and evaluates them against architectural best practices using foundation models.',
  wellArchitectedRole: 'Provides the evaluation criteria (the 6 pillars) used to grade the architecture and generate recommendations.',
  version: '1.0.0',
  license: 'MIT License',
};

export const SYSTEM_STATUS = [
  { service: 'Frontend Application', status: 'OPERATIONAL' },
  { service: 'API Gateway', status: 'OPERATIONAL' },
  { service: 'AWS Lambda Extractor', status: 'OPERATIONAL' },
  { service: 'Amazon Bedrock API', status: 'DEGRADED' },
  { service: 'Amazon DynamoDB', status: 'OPERATIONAL' },
  { service: 'Amazon S3 Storage', status: 'OPERATIONAL' },
];

export const TIMEZONE_OPTIONS = [
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { value: 'America/New_York', label: 'Eastern Time (US & Canada)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (US & Canada)' },
  { value: 'Europe/London', label: 'London' },
  { value: 'Asia/Tokyo', label: 'Tokyo' },
];

export const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English (US)' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'ja', label: 'Japanese' },
];

export const LANDING_PAGE_OPTIONS = [
  { value: '/dashboard', label: 'Dashboard' },
  { value: '/upload', label: 'Upload Diagram' },
  { value: '/history', label: 'Review History' },
];

export const DATE_FORMAT_OPTIONS = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (12/31/2026)' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (31/12/2026)' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (2026-12-31)' },
];

export const TIME_FORMAT_OPTIONS = [
  { value: '12h', label: '12-hour (02:30 PM)' },
  { value: '24h', label: '24-hour (14:30)' },
];
