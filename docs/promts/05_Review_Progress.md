# Module 05 - Review Progress

## Context

Continue developing the AI-Powered AWS Architecture Review Platform.

Assume all documents inside:

- docs/AI_CONTEXT.md
- docs/specification/

have been read completely.

Do not violate any project specification.

---

# Objective

Build ONLY the Review Progress module.

Do NOT modify Dashboard.

Do NOT modify Upload.

Do NOT build Review History.

Do NOT build Report Detail.

Do NOT integrate backend APIs.

---

# Module Goal

Create an enterprise-grade progress tracking page that visualizes the AWS backend workflow.

The page should clearly communicate each processing stage to the user.

Inspired by:

- AWS Console
- GitHub Actions
- Azure DevOps Pipeline
- Vercel Deployment

---

# Layout

MainLayout

↓

PageHeader

↓

Current Status Card

↓

Workflow Timeline

↓

Progress Card

↓

Architecture Information

↓

Estimated Completion

↓

Action Buttons

---

# Page Header

Display

Title

Subtitle

Breadcrumb

Example

Review Progress

Track the processing status of your AWS architecture review.

Dashboard / Review Progress

---

# Current Status Card

Display

Current Status

Current Step

Status Icon

Status Description

Example

Analyzing Architecture

Amazon Bedrock is reviewing your architecture.

Use Material UI Card.

---

# Workflow Timeline

Create WorkflowTimeline component.

The timeline must represent the actual AWS architecture.

Steps

1.

Upload Completed

↓

2.

Stored in S3 Input Bucket

↓

3.

EventBridge Triggered

↓

4.

Step Functions Started

↓

5.

Diagram Extraction

↓

6.

Amazon Bedrock Analysis

↓

7.

Generate PDF Report

↓

8.

Store Report in S3

↓

9.

Save Metadata to DynamoDB

↓

10.

Send SNS Notification

↓

11.

Completed

Each step displays

Status Icon

Title

Description

Timestamp Placeholder

Current State

---

# Step States

Support

Waiting

Running

Completed

Failed

Cancelled

Each state should have

Different icon

Different color

Different badge

---

# Progress Card

Create ReviewProgressCard component.

Display

Overall Progress

Percentage

Current Stage

Elapsed Time

Estimated Remaining Time

Linear Progress

Circular Progress

---

# Architecture Information

Display

Review ID

Architecture Name

Upload Time

File Type

File Size

Review Status

Use Material UI Card.

---

# Estimated Completion

Display

Estimated Finish Time

Current Duration

Average Processing Time

These values are placeholders.

---

# Action Buttons

Display

Cancel Review

Refresh Status

Back to Dashboard

Buttons should not perform API calls.

---

# Success State

Display

Success Icon

Completed Message

View Report Button

Download Report Button

Static only.

---

# Failure State

Display

Failed Step

Failure Message

Retry Button

Contact Support Placeholder

---

# Empty State

If no review exists

Display

Illustration

Title

Description

Go to Upload Button

---

# Loading State

Use

LoadingSkeleton

Display skeletons for all cards.

---

# Timeline Animation

Current step

Pulse animation

Completed step

Check animation

Waiting step

Gray indicator

---

# Responsive Layout

Desktop

Timeline displayed vertically with details.

Tablet

Compact timeline.

Mobile

Stacked cards.

Timeline optimized for narrow screens.

---

# Accessibility

Keyboard navigation

ARIA labels

Visible focus

Screen reader friendly

Proper heading hierarchy

---

# Material UI Components

Use

Stepper

Step

StepLabel

Timeline

TimelineItem

TimelineSeparator

TimelineConnector

TimelineDot

TimelineContent

Card

Chip

LinearProgress

CircularProgress

Button

Stack

Box

Typography

Alert

Paper

---

# Icons

CloudUpload

Storage

Event

AccountTree

AutoAwesome

PictureAsPdf

Database

Email

CheckCircle

Error

Schedule

Refresh

Cancel

---

# Data

Use temporary constants only.

No Axios.

No backend integration.

No polling.

No API requests.

---

# Folder Structure

features/

review-progress/

components/

WorkflowTimeline.jsx

TimelineStep.jsx

CurrentStatusCard.jsx

ReviewProgressCard.jsx

ArchitectureInfoCard.jsx

EstimatedCompletion.jsx

ReviewActions.jsx

constants/

workflowData.js

pages/

ReviewProgressPage.jsx

---

# Future API Integration

Design the page so it can later connect to

GET /reviews/{reviewId}/status

without changing the UI structure.

---

# Code Quality

Functional Components

Reusable Components

React Hooks

Material UI Theme

Responsive

No duplicated code

No business logic inside UI

Single Responsibility Principle

---

# Expected Output

1. Explain implementation strategy.

2. Explain folder structure.

3. Generate all components.

4. Generate ReviewProgressPage.

5. Explain responsive behavior.

6. Explain future API integration.

7. Wait for approval.

---

# Definition of Done

The Review Progress module is complete only if

- Timeline is reusable.
- Progress components are reusable.
- Responsive layout works.
- No API integration exists.
- Workflow matches AWS architecture.
- Uses Material UI.
- Follows project specifications.

Stop after finishing this module.

Do NOT continue to Review History.