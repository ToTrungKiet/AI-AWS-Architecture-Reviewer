# AI Project Context

Project Name

AI-Powered AWS Architecture Review Platform

Version

1.0

---

# Project Purpose

This project is a modern web application that automatically reviews AWS architecture diagrams using Amazon Bedrock based on the AWS Well-Architected Framework.

Users upload an architecture diagram.

The backend analyzes the diagram.

The frontend displays the review progress and generated reports.

This project focuses on frontend development only.

---

# Technology Stack

Frontend

- React 19
- Vite
- JavaScript (ES2023)
- Material UI v7
- React Router v7
- Axios

Architecture

- Feature-Based Architecture
- Clean Architecture
- Component-Based Design

Backend

AWS Serverless

---

# AWS Architecture

User

↓

CloudFront

↓

S3 Static Website

↓

API Gateway

↓

Lambda Upload Service

↓

S3 Input Bucket

↓

EventBridge

↓

Step Functions

↓

Lambda Diagram Extractor

↓

Amazon Bedrock

↓

Lambda PDF Generator

├── DynamoDB

├── S3 Report Bucket

└── SNS Email

Frontend communicates ONLY with API Gateway.

---

# Website Pages

Dashboard

Upload Diagram

Review Progress

Review History

Report Detail

Settings

404

---

# Layout

Header

Sidebar

Main Content

Footer

Every page uses MainLayout.

---

# Shared Components

Button

Card

Table

Modal

Input

StatusBadge

ProgressBar

LoadingSkeleton

EmptyState

ErrorState

SearchBar

PageHeader

StatCard

ConfirmDialog

---

# Folder Structure

src/

assets/

components/

constants/

contexts/

features/

hooks/

layouts/

pages/

routes/

services/

styles/

utils/

---

# Feature Modules

dashboard

upload

history

report

settings

Each feature owns its own components, hooks and services.

---

# Coding Standards

Functional Components

React Hooks

Composition

Reusable Components

Single Responsibility Principle

Material UI

No duplicated code

No hardcoded values

No Class Components

---

# Naming Rules

Component

PascalCase

Folder

lowercase

Variable

camelCase

Constant

UPPER_SNAKE_CASE

Hook

useSomething

Service

somethingService

---

# API Rules

Frontend never calls Axios directly.

All API requests go through

services/

Current APIs

POST /upload

GET /reviews

GET /reviews/{reviewId}

GET /reviews/{reviewId}/status

GET /reports/{reviewId}/download

---

# UI Principles

Modern SaaS Dashboard

Inspired by

AWS Console

GitHub

Stripe

Vercel

Requirements

Responsive

Accessible

Professional

Minimal

Consistent

---

# AI Development Workflow

Always complete one module at a time.

Never generate the entire application.

Never modify previous modules unless requested.

Reuse components.

Follow all specification documents.

Explain architecture decisions.

Wait for approval before continuing.

---

# Current Development Phase

The project has completed all documentation.

Current task is to implement frontend modules according to Development Roadmap.

Development Order

1. Project Setup

2. Application Layout

3. Dashboard

4. Upload Diagram

5. Review Progress

6. Review History

7. Report Detail

8. Settings

9. API Integration

10. Final Review

---

# Definition of Done

A module is complete only if

- Build succeeds.
- ESLint passes.
- Folder structure follows specification.
- Components are reusable.
- Responsive layout works.
- Naming conventions are respected.
- Coding standards are respected.

Always stop after finishing the requested module.

Wait for approval before continuing.