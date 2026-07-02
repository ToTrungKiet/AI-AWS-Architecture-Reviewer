/**
 * Workflow Data — Review Progress Module
 * Reflects the real AWS backend pipeline from docs/AI_CONTEXT.md.
 * Step titles and descriptions are i18n keys resolved at render time
 * so Vietnamese / English can both display naturally.
 */

export const STEP_STATUS = {
  WAITING: 'waiting',
  RUNNING: 'running',
  COMPLETED: 'completed',
  FAILED: 'failed',
};

/**
 * AWS backend pipeline steps — order matches the architecture in AI_CONTEXT.md.
 * titleKey / descKey are used by WorkflowTimeline to call t(key) for translation.
 * title / description are English fallbacks (never shown directly in UI).
 */
export const WORKFLOW_STEPS = [
  {
    id: 'upload',
    titleKey: 'progress.stepUploadCompleted',
    descKey: 'progress.stepUploadCompletedDesc',
    title: 'Upload Completed',
    description: 'Architecture diagram received and validated by the frontend.',
    serviceName: 'Client',
  },
  {
    id: 's3-input',
    titleKey: 'progress.stepS3Input',
    descKey: 'progress.stepS3InputDesc',
    title: 'Stored in S3 Input Bucket',
    description: 'Diagram uploaded to the S3 input bucket awaiting processing.',
    serviceName: 'Amazon S3',
  },
  {
    id: 'eventbridge',
    titleKey: 'progress.stepEventBridge',
    descKey: 'progress.stepEventBridgeDesc',
    title: 'EventBridge Triggered',
    description: 'S3 event rule fired, routing the job to the processing pipeline.',
    serviceName: 'Amazon EventBridge',
  },
  {
    id: 'step-functions',
    titleKey: 'progress.stepStepFunctions',
    descKey: 'progress.stepStepFunctionsDesc',
    title: 'Step Functions Started',
    description: 'AWS Step Functions state machine initiated to orchestrate the workflow.',
    serviceName: 'AWS Step Functions',
  },
  {
    id: 'extraction',
    titleKey: 'progress.stepExtraction',
    descKey: 'progress.stepExtractionDesc',
    title: 'Diagram Extraction',
    description: 'Lambda extracts all AWS services and connections from the diagram.',
    serviceName: 'AWS Lambda',
  },
  {
    id: 'bedrock',
    titleKey: 'progress.stepBedrock',
    descKey: 'progress.stepBedrockDesc',
    title: 'Amazon Bedrock Analysis',
    description: 'AI reviews your architecture against the AWS Well-Architected Framework.',
    serviceName: 'Amazon Bedrock',
  },
  {
    id: 'pdf-gen',
    titleKey: 'progress.stepPdfGen',
    descKey: 'progress.stepPdfGenDesc',
    title: 'Generate PDF Report',
    description: 'Lambda generates a detailed PDF report with scores and recommendations.',
    serviceName: 'AWS Lambda',
  },
  {
    id: 's3-report',
    titleKey: 'progress.stepS3Report',
    descKey: 'progress.stepS3ReportDesc',
    title: 'Store Report in S3',
    description: 'PDF report stored in the S3 report bucket, ready for download.',
    serviceName: 'Amazon S3',
  },
  {
    id: 'dynamodb',
    titleKey: 'progress.stepDynamoDB',
    descKey: 'progress.stepDynamoDBDesc',
    title: 'Save Metadata to DynamoDB',
    description: 'Review metadata, scores and status persisted to DynamoDB.',
    serviceName: 'Amazon DynamoDB',
  },
  {
    id: 'sns',
    titleKey: 'progress.stepSns',
    descKey: 'progress.stepSnsDesc',
    title: 'Send SNS Notification',
    description: 'Email notification sent to the user via Amazon SNS.',
    serviceName: 'Amazon SNS',
  },
  {
    id: 'completed',
    titleKey: 'status.completed',
    descKey: 'progress.stepCompletedDesc',
    title: 'Review Completed',
    description: 'Architecture review is fully complete and report is available.',
    serviceName: 'System',
  },
];

// For demo: how many steps are already completed on page load
export const DEMO_ACTIVE_STEP_INDEX = 5; // currently at Bedrock Analysis
