# 01_Project_Overview.md

# AI-Powered AWS Architecture Review Platform

Version: 1.0

Author: To Trung Kiet

---

# 1. Project Introduction

## 1.1 Background

Cloud computing has become the standard platform for deploying modern software systems. As organizations increasingly adopt Amazon Web Services (AWS), ensuring that cloud architectures follow best practices becomes essential.

AWS provides the Well-Architected Framework to help evaluate cloud workloads based on six pillars:

* Operational Excellence
* Security
* Reliability
* Performance Efficiency
* Cost Optimization
* Sustainability

However, manually reviewing architecture diagrams is time-consuming and requires AWS expertise.

This project proposes an AI-powered platform capable of automatically reviewing AWS Architecture Diagrams and generating professional review reports.

---

# 2. Project Objective

Develop a modern web application that allows users to:

* Upload AWS Architecture Diagrams.
* Analyze architectures using Amazon Bedrock.
* Evaluate architectures according to the AWS Well-Architected Framework.
* Generate downloadable PDF reports.
* Store review history.
* Notify users when analysis is complete.

---

# 3. Project Scope

The frontend application is responsible for:

* User interaction
* File upload
* Review progress visualization
* Report management
* Review history
* Dashboard analytics

The frontend does NOT perform:

* AI processing
* PDF generation
* Image recognition
* Business logic processing

These responsibilities belong to AWS backend services.

---

# 4. Target Users

Primary users:

* AWS learners
* University students
* Cloud engineers
* Solution architects
* IT lecturers

---

# 5. Business Workflow

Step 1

User opens the website.

↓

Step 2

CloudFront serves the React application hosted on Amazon S3.

↓

Step 3

User uploads an AWS Architecture Diagram.

↓

Step 4

API Gateway receives the upload request.

↓

Step 5

Lambda Upload Service validates the request.

↓

Step 6

The uploaded file is stored in Amazon S3 Input Bucket.

↓

Step 7

Amazon EventBridge detects the Object Created event.

↓

Step 8

AWS Step Functions orchestrate the review workflow.

↓

Step 9

Lambda Diagram Extractor extracts AWS services and connections.

↓

Step 10

Amazon Bedrock analyzes the architecture according to the AWS Well-Architected Framework.

↓

Step 11

Lambda PDF Generator generates the review report.

↓

Step 12

The report is stored in Amazon S3 Report Bucket.

↓

Step 13

Review metadata is stored in Amazon DynamoDB.

↓

Step 14

Amazon SNS sends an email notification.

↓

Step 15

User downloads the PDF report.

---

# 6. Frontend Responsibilities

The React application must provide:

* Modern dashboard
* Upload interface
* Progress tracking
* Review history
* Report viewer
* Download report
* User settings

---

# 7. Main Features

The frontend contains the following modules:

### Dashboard

Display platform overview and recent activities.

---

### Upload Diagram

Allow users to upload architecture diagrams.

---

### Review Progress

Display current processing status.

---

### Review History

Display all previous reviews.

---

### Report Detail

Display detailed review results.

---

### Download Report

Allow downloading generated PDF reports.

---

### Notification Center

Display system notifications.

---

### User Profile

Manage user information.

---

### Settings

Application preferences.

---

# 8. Non-Functional Requirements

The application must be:

* Responsive
* Fast
* Accessible
* Easy to maintain
* Modular
* Reusable
* Secure
* Scalable

---

# 9. Technology Stack

Frontend

* React 19
* Vite
* JavaScript
* Material UI
* React Router
* Axios

Backend

* Amazon API Gateway
* AWS Lambda
* Amazon S3
* EventBridge
* Step Functions
* Amazon Bedrock
* DynamoDB
* Amazon SNS

---

# 10. Design Philosophy

The interface should resemble a commercial SaaS product.

Design keywords:

* Minimal
* Professional
* Elegant
* Modern
* AWS-inspired
* Enterprise
* Clean

Users should immediately recognize the application as a cloud management platform rather than a student assignment.

---

# 11. Development Principle

The project must be developed incrementally.

Each module should:

* be independently developed,
* be independently tested,
* be reusable,
* follow the same coding standards.

The AI assistant should NEVER generate the entire project at once.

Instead, it must complete one module, wait for approval, then continue to the next module.

End of Document
