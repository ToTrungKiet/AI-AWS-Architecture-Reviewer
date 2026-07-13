# AI AWS Architecture Reviewer

**AI AWS Architecture Reviewer** is a serverless web application that allows users to upload AWS architecture diagrams and receive AI-powered architecture review results based on the **AWS Well-Architected Framework**.

The system uses AWS serverless services to upload diagrams, store metadata, trigger an automated AI processing workflow, analyze the architecture using Amazon Bedrock, estimate basic AWS service costs, generate PDF reports, and display the final results on the frontend.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Main Features](#main-features)
- [System Architecture](#system-architecture)
- [Architecture Workflow](#architecture-workflow)
- [AWS Services Used](#aws-services-used)
- [Technology Stack](#technology-stack)
- [Frontend Pages](#frontend-pages)
- [Backend API Endpoints](#backend-api-endpoints)
- [AI Processing Layer](#ai-processing-layer)
- [PDF Report Generation](#pdf-report-generation)
- [Monitoring and Alerting](#monitoring-and-alerting)
- [Security Design](#security-design)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Run Locally](#run-locally)
- [Build and Deploy Frontend](#build-and-deploy-frontend)
- [Testing](#testing)
- [Current Project Status](#current-project-status)
- [Future Improvements](#future-improvements)
- [Team](#team)

---

## Project Overview

The goal of this project is to build an AI-powered AWS architecture review platform. Users can upload an AWS architecture diagram through a React web application. The uploaded diagram is stored in Amazon S3, while review metadata is stored in Amazon DynamoDB.

After the file is uploaded, an event-driven workflow is triggered. The workflow extracts diagram information, sends it to Amazon Bedrock for AI analysis, estimates service costs, generates a final architecture review, creates a PDF report, and allows users to view or download the report from the frontend.

The review is based on the six pillars of the AWS Well-Architected Framework:

```text
Security
Reliability
Performance Efficiency
Cost Optimization
Operational Excellence
Sustainability
```

---

## Main Features

- Upload AWS architecture diagrams from the frontend.
- Store uploaded diagrams in Amazon S3 Input Bucket.
- Store review metadata and processing status in Amazon DynamoDB.
- Trigger AI workflow automatically after file upload.
- Analyze architecture diagrams using Amazon Bedrock.
- Detect AWS services, connections, and architecture information from diagrams.
- Estimate monthly cost based on detected AWS services.
- Generate AI review results based on AWS Well-Architected Framework.
- Generate PDF reports using Lambda PDF Generator.
- Store generated reports in Amazon S3 Report Bucket.
- Display review history, progress, and report details on the frontend.
- Download generated PDF reports from the frontend.
- Monitor system errors using Amazon CloudWatch.
- Send system error alerts using Amazon SNS.

---

## System Architecture

```text
User
→ Amazon CloudFront
→ Amazon S3 React Frontend
→ Amazon API Gateway
→ Lambda Upload Service
→ Amazon S3 Input Bucket
→ Amazon EventBridge
→ AWS Step Functions
→ Lambda AI Analyzer
→ Amazon Bedrock
→ Lambda Cost Tool
→ Amazon Bedrock Final Review
→ Lambda PDF Generator
→ Amazon S3 Report Bucket
→ Amazon DynamoDB
→ Frontend Report Display / PDF Download
```

Monitoring flow:

```text
AWS Service Error
→ Amazon CloudWatch Logs / Metrics
→ CloudWatch Alarm
→ Amazon SNS Topic
→ Email Alert
```

---

## Architecture Workflow

### 1. Frontend Access

Users access the React application through Amazon CloudFront. The frontend application is hosted as a static website using Amazon S3.

```text
User
→ CloudFront
→ S3 React App
```

### 2. Diagram Upload

Users upload an AWS architecture diagram through the Upload page. The frontend sends the file to API Gateway.

```text
React Frontend
→ API Gateway
→ Lambda Upload Service
```

### 3. File Storage and Metadata

The Lambda Upload Service validates the uploaded file, stores it in Amazon S3 Input Bucket, creates a unique review ID, and saves metadata in DynamoDB.

```text
Lambda Upload Service
→ S3 Input Bucket
→ DynamoDB
```

Example S3 key pattern:

```text
uploads/{reviewId}/{fileName}
```

Example review ID:

```text
REV-C6A0D048
```

### 4. Event-Driven AI Workflow

After the file is uploaded to S3, EventBridge detects the object-created event and triggers Step Functions.

```text
S3 Object Created Event
→ EventBridge Rule
→ Step Functions Review Workflow
```

### 5. AI Diagram Analysis

Lambda AI Analyzer reads the uploaded diagram from S3 and sends it to Amazon Bedrock. Bedrock analyzes the diagram and extracts architecture information.

Detected information includes:

```text
Detected AWS Services
Architecture Type
Connections
Text Notes
Architecture JSON
```

### 6. Cost Estimation

Lambda Cost Tool receives the extracted architecture JSON and estimates service costs based on detected AWS services and demo-level usage assumptions.

Cost result includes:

```text
Service Name
Usage Assumption
Estimated Monthly Cost
Cost Optimization Hint
```

### 7. Final AI Review

Amazon Bedrock receives the architecture data and cost estimation result, then generates the final review based on AWS Well-Architected Framework.

The final review includes:

```text
Architecture Summary
Overall Score
Pillar Scores
Risks
Best Practices
Recommendations
Cost Assessment
Limitations
```

### 8. PDF Report Generation

Lambda PDF Generator creates a PDF report from the final AI review result and stores it in Amazon S3 Report Bucket.

```text
Final Review Result
→ Lambda PDF Generator
→ S3 Report Bucket
→ DynamoDB Update
```

### 9. Frontend Display and Download

The frontend retrieves review data from the backend and displays the results in Review History, Review Progress, and Report Detail pages. Users can also download the generated PDF report.

```text
Frontend
→ API Gateway
→ DynamoDB / S3 Presigned URL
→ PDF Download
```

---

## AWS Services Used

| AWS Service | Purpose |
|---|---|
| Amazon S3 | Host React frontend, store uploaded diagrams, and store generated reports |
| Amazon CloudFront | Distribute the frontend application globally |
| Amazon API Gateway | Provide REST API endpoints for frontend-backend communication |
| AWS Lambda | Handle upload, AI analysis, cost estimation, and PDF generation |
| Amazon DynamoDB | Store review metadata, status, and analysis results |
| Amazon EventBridge | Detect S3 upload events and trigger the workflow |
| AWS Step Functions | Orchestrate the AI processing workflow |
| Amazon Bedrock | Analyze architecture diagrams and generate AI review results |
| Amazon CloudWatch | Store logs, monitor metrics, and create alarms |
| Amazon SNS | Send system error alert emails from CloudWatch alarms |
| AWS IAM | Control permissions using least privilege access |

---

## Technology Stack

### Frontend

```text
React
Vite
JavaScript
Material UI
React Router
Axios
```

### Backend

```text
AWS Lambda
Amazon API Gateway
Amazon S3
Amazon DynamoDB
Amazon EventBridge
AWS Step Functions
Amazon Bedrock
Amazon CloudWatch
Amazon SNS
```

### Development Tools

```text
Antigravity IDE
Visual Studio Code
AWS CLI
Git
GitHub
```

---

## Frontend Pages

| Page | Description |
|---|---|
| Dashboard | Displays project overview and review statistics |
| Upload Diagram | Allows users to upload AWS architecture diagrams |
| Review Progress | Shows real-time processing status of a review |
| Review History | Displays previous architecture review records |
| Report Detail | Shows detailed AI review result and PDF download button |
| Settings | Displays application settings and project information |

---

## Backend API Endpoints

Base URL should be configured through environment variables.

```text
POST /upload
GET /reviews
GET /reviews/{reviewId}
GET /reviews/{reviewId}/status
```

### POST `/upload`

Uploads an architecture diagram.

Request:

```text
multipart/form-data
file: architecture diagram image
```

Response example:

```json
{
  "reviewId": "REV-C6A0D048",
  "fileName": "architecture-1.png",
  "status": "uploaded",
  "message": "File uploaded successfully"
}
```

### GET `/reviews`

Returns the list of review records.

Response example:

```json
[
  {
    "reviewId": "REV-C6A0D048",
    "fileName": "architecture-1.png",
    "status": "completed",
    "uploadDate": "2026-07-12T10:00:00Z"
  }
]
```

### GET `/reviews/{reviewId}`

Returns detailed review result.

Response example:

```json
{
  "reviewId": "REV-C6A0D048",
  "status": "completed",
  "score": 85,
  "architectureType": "Serverless Architecture",
  "detectedServices": [],
  "finalReview": {},
  "costResult": {},
  "pdfDownloadUrl": "https://example-presigned-url"
}
```

### GET `/reviews/{reviewId}/status`

Returns the current processing status of a review.

Response example:

```json
{
  "reviewId": "REV-C6A0D048",
  "status": "processing"
}
```

---

## Review Status Lifecycle

Normal flow:

```text
uploaded
→ processing
→ analyzing
→ analyzed
→ generating_report
→ completed
```

Error flow:

```text
uploaded
→ processing
→ failed
```

---

## DynamoDB Data Model

Table name:

```text
AIArchitectureReviews
```

Partition key:

```text
reviewId
```

Main attributes:

```text
reviewId
fileName
fileType
fileSize
s3InputBucket
s3InputKey
status
architectureType
uploadDate
updatedAt
detectedServices
costResult
finalReview
score
pdfReportS3Key
htmlReportS3Key
reportFiles
errorMessage
```

---

## AI Processing Layer

The AI Processing Layer is responsible for analyzing uploaded AWS architecture diagrams and producing structured review results.

Main components:

```text
EventBridge
Step Functions
Lambda AI Analyzer
Amazon Bedrock
Lambda Cost Tool
Lambda PDF Generator
DynamoDB
S3 Report Bucket
```

Processing flow:

```text
S3 Input Bucket
→ EventBridge
→ Step Functions
→ Lambda AI Analyzer
→ Amazon Bedrock
→ Lambda Cost Tool
→ Amazon Bedrock Final Review
→ Lambda PDF Generator
→ S3 Report Bucket
→ DynamoDB
```

### Lambda AI Analyzer

Responsibilities:

- Read uploaded diagram from S3.
- Detect file type based on actual file content.
- Send image or parsed diagram data to Amazon Bedrock.
- Extract AWS services, connections, and architecture information.
- Return structured architecture JSON.
- Update processing status in DynamoDB when needed.

### Lambda Cost Tool

Responsibilities:

- Receive detected AWS services.
- Estimate monthly costs using demo-level assumptions.
- Return cost breakdown and optimization hints.

### Amazon Bedrock Final Review

Responsibilities:

- Analyze architecture data.
- Evaluate based on AWS Well-Architected Framework.
- Generate overall score, risks, recommendations, and pillar-based review.

### Lambda PDF Generator

Responsibilities:

- Receive final review result.
- Generate PDF report.
- Store PDF in S3 Report Bucket.
- Update DynamoDB with report information.
- Provide PDF download support through presigned URL.

---

## PDF Report Generation

The generated PDF report contains:

```text
Review ID
Architecture Summary
Detected AWS Services
Cost Estimation
Well-Architected Assessment
Overall Score
Risks
Recommendations
Limitations
```

PDF generation flow:

```text
Final AI Review Result
→ Lambda PDF Generator
→ S3 Report Bucket
→ DynamoDB Update
→ Frontend Download PDF
```

---

## Monitoring and Alerting

Amazon CloudWatch is used to monitor logs, metrics, and alarms for the system.

Monitored components:

```text
Step Functions
Lambda Functions
API Gateway
DynamoDB
EventBridge
```

Amazon SNS is used only for system monitoring alerts. It is not used to send emails when a review is completed.

Monitoring alert flow:

```text
CloudWatch Alarm
→ Amazon SNS Topic
→ Email Alert
```

Example alarms:

```text
Architecture-review-workflow-Failed-Alarm
Architecture-review-workflow-TimedOut-Alarm
Architecture-review-workflow-Aborted-Alarm
Lambda-Errors-Alarm
API-Gateway-5XX-Alarm
DynamoDB-ThrottledRequests-Alarm
EventBridge-FailedInvocations-Alarm
```

---

## Security Design

The project follows the principle of least privilege access.

Security practices:

- Use IAM roles for Lambda functions.
- Grant each Lambda only the permissions required for its task.
- Use S3 bucket policies carefully.
- Use CloudFront to distribute frontend content.
- Configure CORS for allowed frontend origins only.
- Do not expose AWS credentials in frontend code.
- Do not commit `.env` files or access keys to GitHub.
- Use presigned URLs for secure temporary PDF download.
- Monitor errors and suspicious behavior using CloudWatch.

---

## Project Structure

Example frontend structure:

```text
ai-aws-architecture-reviewer/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── features/
│   │   ├── dashboard/
│   │   ├── upload/
│   │   ├── history/
│   │   ├── report/
│   │   ├── progress/
│   │   └── settings/
│   ├── hooks/
│   ├── layouts/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

Example backend structure:

```text
backend/
├── lambda-upload-service/
├── lambda-ai-analyzer/
├── lambda-cost-tool/
├── lambda-pdf-generator/
├── step-functions/
├── policies/
└── README.md
```

---

## Environment Variables

Create a `.env` file for frontend configuration.

Example:

```env
VITE_API_BASE_URL=https://your-api-gateway-url
```

Do not commit the real `.env` file to GitHub.

Create a `.env.example` file instead:

```env
VITE_API_BASE_URL=
```

Example Lambda environment variables:

```text
INPUT_BUCKET=your-s3-input-bucket
REPORT_BUCKET=your-s3-report-bucket
TABLE_NAME=AIArchitectureReviews
MAX_FILE_SIZE_MB=5
ALLOWED_ORIGINS=http://localhost:5173,https://your-cloudfront-domain
```

---

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-aws-architecture-reviewer.git
cd ai-aws-architecture-reviewer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create environment file

```bash
cp .env.example .env
```

Update the API endpoint in `.env`:

```env
VITE_API_BASE_URL=https://your-api-gateway-url
```

### 4. Start development server

```bash
npm run dev
```

Local development URL:

```text
http://localhost:5173
```

---

## Build and Deploy Frontend

### 1. Build React application

```bash
npm run build
```

### 2. Upload build files to S3

```bash
aws s3 sync dist s3://your-frontend-s3-bucket --delete
```

### 3. Create CloudFront invalidation

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

Deployment flow:

```text
React Build
→ S3 Frontend Bucket
→ CloudFront Invalidation
→ Updated Website
```

---

## Testing

### Test upload API

```bash
curl -X POST "https://your-api-gateway-url/upload" \
  -F "file=@architecture-example.png"
```

### Test get review list

```bash
curl "https://your-api-gateway-url/reviews"
```

### Test get review detail

```bash
curl "https://your-api-gateway-url/reviews/REV-C6A0D048"
```

### Test get review status

```bash
curl "https://your-api-gateway-url/reviews/REV-C6A0D048/status"
```

---

## Current Project Status

Completed:

- React frontend application.
- Frontend deployment to Amazon S3 and CloudFront.
- API Gateway routes.
- Lambda Upload Service.
- S3 Input Bucket.
- DynamoDB Review Table.
- Review APIs.
- EventBridge trigger.
- Step Functions Review Workflow.
- Lambda AI Analyzer.
- Amazon Bedrock integration.
- Lambda Cost Tool.
- Lambda PDF Generator.
- S3 Report Bucket.
- PDF download feature.
- Frontend integration with real backend data.
- CloudWatch monitoring.
- SNS alert notification for system errors.

---

## Future Improvements

Possible improvements:

- Improve Bedrock prompts for more accurate architecture reviews.
- Support more diagram formats such as draw.io XML.
- Add authentication and user-based review history.
- Add dashboard analytics.
- Add advanced cost estimation using more detailed usage input.
- Add report sharing feature.
- Improve PDF report design.
- Add automated infrastructure deployment using AWS CDK or Terraform.
- Add CI/CD pipeline for frontend and backend deployment.
- Add unit tests and integration tests.

---

## Important Notes

- Amazon SNS is used only for monitoring alerts.
- SNS is not used to send an email when each review is completed.
- The system allows users to download generated PDF reports from the frontend.
- AWS credentials must never be committed to GitHub.
- API Gateway URL, bucket names, and account-specific values should be configured through environment variables or deployment configuration.

---

## Team

```text
Tier S Team
```

Project:

```text
AI AWS Architecture Reviewer
```

---

## License

This project is used for internship, learning, and demonstration purposes.

```text
For educational use only.
``` 