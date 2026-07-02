# Module 03 - Dashboard

## Context

Continue the development of the AI-Powered AWS Architecture Review Platform.

Assume that all documents inside:

- docs/AI_CONTEXT.md
- docs/specification/

have been completely read and must be treated as the source of truth.

Do not contradict any specification.

---

# Objective

Build ONLY the Dashboard module.

Do not build Upload, History, Report, or Settings.

Do not modify any previously completed module.

---

# Module Goal

Create a professional SaaS dashboard similar in quality to:

- AWS Console
- Stripe Dashboard
- Vercel Dashboard
- GitHub Dashboard

The UI should feel modern, clean, minimal, and enterprise-ready.

---

# Dashboard Layout

The page must be rendered inside MainLayout.

Structure

PageHeader

↓

Welcome Banner

↓

Statistics Cards

↓

Quick Actions

↓

Processing Jobs

↓

Recent Reviews

↓

Latest Reports

---

# Page Header

Create a reusable PageHeader component.

Display:

- Page title
- Subtitle
- Breadcrumb

Example

Dashboard

AI-Powered AWS Architecture Review Platform

Dashboard / Home

---

# Welcome Banner

Create a modern welcome section.

Display

Greeting

Project description

Primary Action Button

Secondary Action Button

Suggested actions

Upload Diagram

View History

Design

Rounded Card

Gradient background

Large spacing

Responsive

---

# Statistics Section

Create StatisticsGrid component.

Display four StatCards.

Cards

Total Reviews

Completed Reviews

Processing Reviews

Failed Reviews

Each card contains

Icon

Title

Value

Small description

Trend placeholder

Hover effect

Material UI Card

Rounded corners

Soft shadow

---

# Quick Actions

Create QuickActions component.

Display action cards.

Actions

Upload Diagram

Review History

Settings

Each action contains

Icon

Title

Short description

Button

Hover animation

---

# Processing Jobs

Create ProcessingJobs component.

Display active review tasks.

Columns

Review ID

Status

Progress

Started Time

Action

Use

Material UI Table

StatusBadge

LinearProgress

---

# Recent Reviews

Create RecentReviews component.

Display latest completed reviews.

Columns

Review ID

Architecture Name

Overall Score

Status

Date

Action

Use Material UI Table.

---

# Latest Reports

Display recently generated reports.

Each card shows

Architecture Name

Review Score

Generated Date

Download Button

View Button

---

# Empty State

Every section must support

Empty State

Use EmptyState component.

---

# Loading State

Support LoadingSkeleton component.

Dashboard should display skeletons while data is loading.

---

# Responsive Requirements

Desktop

4 statistics cards in one row.

Tablet

2 cards per row.

Mobile

1 card per row.

Sidebar should already work from previous module.

---

# Accessibility

Keyboard navigation.

ARIA labels.

Visible focus.

Proper heading hierarchy.

---

# Material UI Components

Prefer

Box

Grid

Stack

Card

Typography

Chip

Paper

Divider

Button

Table

Avatar

LinearProgress

Skeleton

IconButton

Avoid unnecessary custom CSS.

---

# Icons

Use Material UI Icons.

Examples

Dashboard

CloudUpload

History

Assessment

Settings

InsertChart

Task

Description

---

# Data

Do NOT call any APIs.

Use temporary static constants.

Do NOT create fake backend logic.

Keep the data isolated inside a constants file.

---

# Folder Structure

Create files only inside the Dashboard feature.

Example

features/

dashboard/

components/

StatisticsGrid.jsx

StatCard.jsx

QuickActions.jsx

RecentReviews.jsx

LatestReports.jsx

ProcessingJobs.jsx

constants/

dashboardData.js

pages/

DashboardPage.jsx

---

# Code Quality

Requirements

Functional Components

Reusable Components

React Hooks

No duplicated code

Meaningful naming

Material UI Theme

Responsive layout

No hardcoded colors

No inline business logic

---

# Expected Output

Respond in this order

1. Explain implementation strategy.

2. Explain folder structure.

3. Generate all components.

4. Generate DashboardPage.

5. Explain responsive behavior.

6. Explain future API integration points.

7. Wait for approval.

---

# Definition of Done

Dashboard is complete only if

- Builds successfully.
- Responsive on desktop, tablet, mobile.
- Uses reusable components.
- Uses MainLayout.
- Uses Material UI.
- No API integration.
- No duplicated code.
- Follows project specifications.

Stop after completing Dashboard.

Do not continue to Upload module.