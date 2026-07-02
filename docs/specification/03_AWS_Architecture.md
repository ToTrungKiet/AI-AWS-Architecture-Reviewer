# 03_AWS_Architecture.md

# AWS Architecture Specification

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document describes the AWS cloud architecture used in the AI-Powered AWS Architecture Review Platform.

It explains every AWS service, its responsibility, the data flow, security considerations, and architectural decisions.

The frontend application must understand this architecture but must never implement backend logic.

---

# 2. Architecture Overview

The platform follows a serverless event-driven architecture.

Business Flow

User

↓

Amazon CloudFront

↓

Amazon S3 Static Website (React SPA)

↓

Amazon API Gateway

↓

AWS Lambda Upload Service

↓

Amazon S3 Input Bucket

↓

Amazon EventBridge

↓

AWS Step Functions

↓

AWS Lambda Diagram Extractor

↓

Amazon Bedrock

↓

AWS Lambda PDF Generator

├── Amazon DynamoDB

├── Amazon S3 Report Bucket

└── Amazon SNS

---

# 3. Architecture Principles

The system is designed according to the following principles:

* Fully Serverless
* Event Driven
* Low Cost
* Highly Scalable
* Loose Coupling
* Fault Tolerant
* AWS Well-Architected Framework

---

# 4. AWS Service Responsibilities

## Amazon CloudFront

Purpose

Deliver the React application globally with low latency.

Responsibilities

* Cache static assets
* HTTPS
* CDN
* Improve performance

Type

Global Service

---

## Amazon S3 Static Website

Purpose

Store frontend files.

Stored Files

* HTML
* CSS
* JavaScript
* Images
* Icons

Type

Regional Service

---

## Amazon API Gateway

Purpose

Expose REST APIs.

Responsibilities

Receive upload requests.

Validate request.

Invoke Lambda Upload Service.

Type

Regional Service

---

## AWS Lambda Upload Service

Purpose

Receive uploaded diagrams.

Responsibilities

Validate upload request.

Validate file type.

Validate file size.

Store object into Amazon S3 Input Bucket.

Return upload result.

---

## Amazon S3 Input Bucket

Purpose

Store uploaded architecture diagrams.

Responsibilities

Temporary storage.

Trigger Object Created Event.

Encryption

SSE-S3

---

## Amazon EventBridge

Purpose

Detect Object Created events.

Responsibilities

Start review workflow.

Loose coupling.

Event routing.

---

## AWS Step Functions

Purpose

Orchestrate the AI review workflow.

Responsibilities

Workflow orchestration.

Retry logic.

Error handling.

State management.

Sequential execution.

---

## AWS Lambda Diagram Extractor

Purpose

Extract AWS services and connections.

Responsibilities

Read uploaded diagram.

Identify AWS services.

Extract architecture information.

Prepare prompt for Amazon Bedrock.

---

## Amazon Bedrock

Purpose

Analyze architecture.

Responsibilities

Review according to AWS Well-Architected Framework.

Generate recommendations.

Evaluate best practices.

Return structured review.

Type

Regional Service

---

## AWS Lambda PDF Generator

Purpose

Generate review report.

Responsibilities

Receive AI response.

Generate PDF.

Store review history.

Save PDF.

Publish notification.

---

## Amazon DynamoDB

Purpose

Store review metadata.

Example Data

Review ID

Status

Score

Upload Date

Report URL

File Name

---

## Amazon S3 Report Bucket

Purpose

Store generated PDF reports.

Encryption

SSE-S3

Lifecycle Policy

Recommended.

---

## Amazon SNS

Purpose

Notify user.

Current Channel

Email Notification.

Future Channels

SMS

Mobile Push

---

## Amazon CloudWatch

Purpose

Monitoring.

Responsibilities

Logs.

Metrics.

Alarms.

Lambda Monitoring.

API Monitoring.

Workflow Monitoring.

---

## AWS IAM

Purpose

Identity and Access Management.

Principle

Least Privilege.

Responsibilities

Role-based permissions.

Restrict service access.

Secure AWS resources.

---

# 5. Data Flow

Step 1

User accesses website.

↓

CloudFront delivers React application.

↓

React loads.

↓

User uploads architecture diagram.

↓

API Gateway receives request.

↓

Lambda Upload validates upload.

↓

Diagram stored into Amazon S3 Input Bucket.

↓

EventBridge detects upload event.

↓

Step Functions starts workflow.

↓

Diagram Extractor analyzes diagram.

↓

Amazon Bedrock reviews architecture.

↓

Lambda PDF Generator creates report.

↓

Review metadata stored in DynamoDB.

↓

PDF stored in Amazon S3 Report Bucket.

↓

Amazon SNS sends notification.

↓

User downloads report.

---

# 6. Frontend Integration

The React frontend communicates only with:

API Gateway

The frontend never communicates directly with:

Amazon Bedrock

Lambda

Step Functions

EventBridge

Amazon SNS

DynamoDB

CloudWatch

IAM

These services remain private.

---

# 7. Error Handling

Possible Errors

Upload Failed

Invalid File

API Timeout

Lambda Failure

Bedrock Failure

PDF Generation Failure

Notification Failure

Frontend Responsibilities

Display loading.

Display retry.

Display user-friendly messages.

Never expose AWS internal errors.

---

# 8. Security

Security Principles

HTTPS only.

Least Privilege IAM.

Encrypted S3 Buckets.

Private backend resources.

Input validation.

Secure API Gateway.

No AWS credentials inside frontend.

---

# 9. Scalability

The architecture automatically scales because it uses serverless services.

Scalable Services

CloudFront

API Gateway

Lambda

EventBridge

Step Functions

Amazon Bedrock

Amazon SNS

Amazon DynamoDB

Amazon S3

No manual server management is required.

---

# 10. High Availability

The system uses managed AWS services.

Benefits

High availability.

Automatic failover.

Multi-AZ managed infrastructure.

No server maintenance.

---

# 11. Region and Global Services

Global Services

Amazon CloudFront

Regional Services

Amazon S3

Amazon API Gateway

AWS Lambda

Amazon EventBridge

AWS Step Functions

Amazon Bedrock

Amazon DynamoDB

Amazon SNS

Amazon CloudWatch

---

# 12. AWS Well-Architected Framework Alignment

Operational Excellence

Serverless operations.

Monitoring.

Logging.

Security

IAM.

HTTPS.

Encryption.

Reliability

Step Functions Retry.

Managed Services.

Performance Efficiency

CloudFront CDN.

Lambda.

EventBridge.

Cost Optimization

Serverless.

Pay-as-you-go.

No EC2.

Sustainability

Managed services.

Automatic scaling.

Reduced idle resources.

---

# 13. Future Improvements

User Authentication.

Amazon Cognito.

Review Dashboard Analytics.

Architecture Comparison.

Version History.

AI Chat Assistant.

Multi-language Support.

---

# 14. Summary

This project adopts a modern serverless architecture built entirely on AWS managed services.

The architecture minimizes operational overhead while maximizing scalability, availability, security, and cost efficiency.

The frontend is responsible only for interacting with the backend through Amazon API Gateway and visualizing data returned by backend services.

End of Document
