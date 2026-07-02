# Module 09 - API Integration

## Context

Continue developing the AI-Powered AWS Architecture Review Platform.

Assume all documents inside:

* docs/AI_CONTEXT.md
* docs/specification/

have been read completely.

Do not modify any UI components created in previous modules.

---

# Objective

Integrate the frontend with the backend API architecture.

Implement ONLY the service layer and API communication.

Do NOT redesign the UI.

Do NOT change layouts.

---

# Module Goal

Connect all frontend modules to the REST APIs defined in the API Contract.

The frontend communicates ONLY through Amazon API Gateway.

---

# API Architecture

Frontend

↓

Axios Client

↓

Service Layer

↓

API Gateway

↓

AWS Backend

---

# Required APIs

POST

/upload

GET

/reviews

GET

/reviews/{reviewId}

GET

/reviews/{reviewId}/status

GET

/reports/{reviewId}/download

Never invent additional endpoints.

---

# Axios Client

Create

services/api/apiClient.js

Requirements

* Base URL from VITE_API_BASE_URL
* 30-second timeout
* Request interceptor
* Response interceptor
* Global error handling
* Export reusable axios instance

---

# Upload Service

Create

services/upload/uploadService.js

Functions

uploadDiagram()

validateUpload()

cancelUpload()

---

# History Service

Create

services/history/historyService.js

Functions

getReviews()

getReviewById()

---

# Progress Service

Create

services/progress/progressService.js

Functions

getReviewStatus()

---

# Report Service

Create

services/report/reportService.js

Functions

downloadReport()

getReport()

---

# Error Handling

Handle

400

401

403

404

413

429

500

Network Error

Timeout

Display user-friendly messages.

---

# Environment Variables

Support

VITE_API_BASE_URL

VITE_API_TIMEOUT

No hardcoded URLs.

---

# State Management

Use

React Context

React Hooks

No Redux.

No MobX.

---

# Loading States

Support

Loading

Success

Error

Retry

---

# Folder Structure

services/

api/

apiClient.js

upload/

uploadService.js

history/

historyService.js

progress/

progressService.js

report/

reportService.js

hooks/

useUpload.js

useHistory.js

useProgress.js

useReport.js

---

# Code Quality

Use

async/await

try/catch

No duplicated code

No axios calls inside UI components

Reusable service functions

---

# Constraints

Do NOT

* Modify UI
* Create new pages
* Add business logic
* Hardcode URLs
* Change routing

---

# Expected Output

1. Explain API architecture.
2. Explain folder structure.
3. Generate Axios client.
4. Generate all services.
5. Generate reusable hooks.
6. Explain integration points.
7. Wait for approval.

---

# Definition of Done

This module is complete only if

* All services exist.
* Axios client is reusable.
* No API logic exists inside UI.
* Environment variables are used.
* Components remain unchanged.

Stop after finishing this module.

Do NOT continue to Final Review.
