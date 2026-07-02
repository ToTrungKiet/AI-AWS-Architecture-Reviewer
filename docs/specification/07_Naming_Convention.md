# 07_Naming_Convention.md

# Naming Convention Specification

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines the naming conventions used throughout the frontend project.

The objectives are:

* Maintain consistency
* Improve readability
* Reduce ambiguity
* Simplify maintenance
* Ensure AI-generated code follows the same standard

All developers and AI assistants must follow these conventions.

---

# 2. General Principles

* Use English only.
* Use meaningful names.
* Avoid abbreviations unless they are industry standards.
* Names should clearly describe their purpose.
* Keep names concise but descriptive.

Correct

UploadProgress

ReviewHistory

DashboardLayout

Incorrect

Test

Temp

Data1

Comp

MyComponent

---

# 3. File Naming

Use PascalCase for React components.

Examples

Dashboard.jsx

UploadCard.jsx

HistoryTable.jsx

ReportSummary.jsx

ThemeSwitch.jsx

Use camelCase for utility files.

Examples

dateFormatter.js

fileValidator.js

downloadReport.js

apiClient.js

---

# 4. Folder Naming

Folders must use lowercase.

Examples

dashboard

upload

history

report

settings

components

hooks

services

utils

Avoid spaces.

Avoid uppercase folder names.

---

# 5. Component Naming

Use PascalCase.

Examples

StatisticsCard

UploadDropZone

RecentReviews

ProcessingTimeline

RecommendationCard

Component names should describe UI responsibility.

---

# 6. Page Naming

Pages should end with "Page".

Examples

DashboardPage

UploadPage

HistoryPage

ReportPage

SettingsPage

NotFoundPage

---

# 7. Layout Naming

Examples

MainLayout

DashboardLayout

AuthLayout

Layouts define page structure only.

---

# 8. Hook Naming

All custom hooks must begin with "use".

Examples

useUpload

useTheme

useNotification

useHistory

usePagination

Never create hooks without the "use" prefix.

---

# 9. Context Naming

Examples

ThemeContext

NotificationContext

AuthContext

Each context must export a Provider component.

---

# 10. Service Naming

Services communicate with backend APIs.

Examples

uploadService

historyService

reportService

apiClient

Service files should contain API calls only.

---

# 11. Utility Naming

Examples

formatDate

validateFile

calculateScore

downloadPdf

Utilities should describe a single action.

---

# 12. Constant Naming

Constant variables use UPPER_SNAKE_CASE.

Examples

MAX_FILE_SIZE

SUPPORTED_FILE_TYPES

API_TIMEOUT

DEFAULT_THEME

SUCCESS_MESSAGE

---

# 13. Variable Naming

Use camelCase.

Examples

selectedFile

reviewHistory

overallScore

uploadProgress

processingStatus

Avoid single-character names except for loop variables.

---

# 14. Boolean Naming

Boolean variables should begin with:

is

has

can

should

Examples

isLoading

isCompleted

hasError

canUpload

shouldRetry

Incorrect

loading

complete

error

---

# 15. Function Naming

Functions should begin with a verb.

Examples

handleUpload

fetchHistory

downloadReport

validateInput

formatDate

renderStatistics

---

# 16. Event Handler Naming

All event handlers begin with "handle".

Examples

handleClick

handleUpload

handleDelete

handleDownload

handleSearch

handleFilter

---

# 17. API Naming

API functions should clearly indicate the HTTP action.

Examples

getReviewHistory

getReviewDetail

uploadDiagram

deleteReview

downloadReport

---

# 18. CSS Class Naming

Prefer Material UI components.

If custom CSS is required, use kebab-case.

Examples

dashboard-card

statistics-grid

upload-container

review-table

Avoid generic names.

Incorrect

box

container

item

---

# 19. Route Naming

Use lowercase.

Examples

/

/dashboard

/upload

/history

/report/:id

/settings

---

# 20. Icon Naming

Examples

UploadIcon

HistoryIcon

DownloadIcon

NotificationIcon

ThemeIcon

Icons should match Material UI naming conventions.

---

# 21. Image Naming

Examples

logo.png

dashboard-banner.png

empty-history.png

upload-illustration.png

Avoid spaces in filenames.

---

# 22. Environment Variables

Use UPPER_SNAKE_CASE.

Examples

VITE_API_BASE_URL

VITE_APP_NAME

VITE_APP_VERSION

Never hardcode URLs.

---

# 23. Git Branch Naming

Examples

feature/dashboard

feature/upload

feature/history

feature/report

bugfix/upload-error

hotfix/api-timeout

---

# 24. Commit Message Convention

Use Conventional Commits.

Examples

feat: create dashboard layout

feat: add upload component

fix: resolve upload validation issue

refactor: simplify report service

style: improve spacing

docs: update project specification

---

# 25. Import Order

Imports should follow this order:

1. React
2. Third-party libraries
3. Contexts
4. Hooks
5. Services
6. Components
7. Utilities
8. Assets
9. Styles

Example

React

↓

Material UI

↓

React Router

↓

Contexts

↓

Hooks

↓

Services

↓

Components

↓

Utils

↓

CSS

---

# 26. Export Convention

Prefer named exports.

Default export is allowed only for page components.

Shared utilities should use named exports.

---

# 27. Summary

Following these naming conventions ensures that the codebase remains clean, predictable, and easy to maintain.

All AI-generated code must strictly follow these rules without exception.

End of Document
