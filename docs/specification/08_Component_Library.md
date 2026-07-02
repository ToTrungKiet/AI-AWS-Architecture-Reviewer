# 08_Component_Library.md

# Component Library Specification

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines the reusable React components used throughout the frontend.

Objectives:

- Ensure UI consistency
- Maximize component reusability
- Reduce duplicated code
- Improve maintainability
- Establish a unified design system

All components should be built using Material UI.

---

# 2. Component Categories

The application uses two categories of components.

Shared Components

Reusable across the entire application.

Feature Components

Used only within a specific feature.

---

# 3. Shared Component Structure

src/components/

Button/

Card/

Table/

Modal/

Input/

Select/

SearchBar/

PageHeader/

StatusBadge/

ProgressBar/

EmptyState/

ErrorState/

LoadingSkeleton/

ConfirmDialog/

FilePreview/

StatCard/

---

# 4. Button Component

Purpose

Reusable button component.

Variants

Primary

Secondary

Outlined

Text

Danger

Sizes

Small

Medium

Large

States

Normal

Hover

Disabled

Loading

Props

label

variant

size

icon

loading

disabled

onClick

---

# 5. Card Component

Purpose

Display grouped information.

Used In

Dashboard

Report

History

Settings

Styles

Rounded

Soft Shadow

Hover Effect

Padding 24px

---

# 6. StatCard Component

Purpose

Display dashboard statistics.

Fields

Title

Value

Icon

Color

Trend (Optional)

Examples

Total Reviews

Completed Reviews

Processing Reviews

Failed Reviews

---

# 7. PageHeader Component

Purpose

Display page title and actions.

Contains

Title

Subtitle

Breadcrumb

Action Button

Used In

Every page.

---

# 8. SearchBar Component

Purpose

Search within tables.

Features

Debounce

Clear Button

Search Icon

Placeholder

---

# 9. Table Component

Purpose

Reusable data table.

Features

Pagination

Sorting

Filtering

Responsive

Empty State

Loading State

Used In

History

Reports

---

# 10. StatusBadge Component

Purpose

Display current review status.

Statuses

Waiting

Uploading

Extracting

Analyzing

Generating

Completed

Failed

Colors

Gray

Blue

Orange

Purple

Green

Red

---

# 11. ProgressBar Component

Purpose

Display workflow progress.

Variants

Linear

Circular

Animated

Used In

Upload

Processing

---

# 12. LoadingSkeleton Component

Purpose

Display loading placeholders.

Used In

Dashboard

History

Report

Upload

Settings

---

# 13. EmptyState Component

Purpose

Display when no data exists.

Contains

Illustration

Title

Description

Action Button

---

# 14. ErrorState Component

Purpose

Display user-friendly errors.

Contains

Illustration

Message

Retry Button

---

# 15. ConfirmDialog Component

Purpose

Confirmation dialog.

Actions

Delete

Cancel Upload

Reset

Logout (Future)

---

# 16. FilePreview Component

Purpose

Preview uploaded file.

Displays

File Name

File Size

File Type

Remove Button

---

# 17. Upload Components

Location

features/upload/components/

Components

UploadDropZone

UploadCard

UploadProgress

UploadSuccess

UploadError

ValidationMessage

---

# 18. Dashboard Components

Location

features/dashboard/components/

Components

StatisticsGrid

StatCard

RecentReviews

ProcessingJobs

LatestReports

QuickActions

---

# 19. History Components

Location

features/history/components/

Components

HistoryTable

HistoryFilter

HistorySearch

HistoryPagination

HistoryToolbar

---

# 20. Report Components

Location

features/report/components/

Components

ScoreCard

ArchitectureSummary

AwsServiceList

PillarCard

RecommendationList

DownloadSection

---

# 21. Settings Components

Location

features/settings/components/

Components

ThemeSwitch

AboutCard

VersionCard

PreferenceSection

---

# 22. Layout Components

Location

src/layouts/

Components

Header

Sidebar

MainLayout

Footer

ContentContainer

These components define the overall page structure.

---

# 23. Material UI Usage

Preferred Components

Button

Card

Paper

Box

Grid

Stack

Typography

TextField

Table

Chip

Avatar

Drawer

AppBar

Toolbar

IconButton

Dialog

Snackbar

LinearProgress

CircularProgress

Avoid building custom versions of these unless necessary.

---

# 24. Component Design Principles

Every component should:

- Have a single responsibility
- Be reusable
- Accept props instead of hardcoded values
- Avoid duplicated logic
- Follow Material UI best practices
- Support responsive layouts
- Be easy to test

---

# 25. Summary

The Component Library defines the reusable building blocks of the frontend.

All pages should be assembled from these shared and feature-specific components.

New components should only be created when existing components cannot satisfy the required functionality.

End of Document