# 10_API_Contract.md

# API Contract Specification

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines the API contract between the React frontend and the AWS backend.

Objectives

* Standardize communication
* Define request and response formats
* Reduce frontend/backend inconsistencies
* Provide a clear contract for AI-assisted development

The frontend communicates only with Amazon API Gateway.

---

# 2. Base URL

Development

```text
http://localhost:3000/api
```

Production

```text
https://your-api-gateway-url.amazonaws.com/prod
```

All URLs should be configured using environment variables.

Example

```text
VITE_API_BASE_URL
```

---

# 3. Authentication

Current Version

No authentication is required.

Future Version

JWT Authentication

Amazon Cognito

Authorization Header

Bearer Token

---

# 4. API List

| Method | Endpoint                     | Description                     |
| ------ | ---------------------------- | ------------------------------- |
| POST   | /upload                      | Upload AWS architecture diagram |
| GET    | /reviews                     | Get review history              |
| GET    | /reviews/{reviewId}          | Get review detail               |
| GET    | /reviews/{reviewId}/status   | Get processing status           |
| GET    | /reports/{reviewId}/download | Download PDF report             |

---

# 5. Upload Diagram

Endpoint

POST

```text
/upload
```

Request

Content-Type

multipart/form-data

Body

file

Response

```json
{
  "reviewId": "REV001",
  "status": "UPLOADED",
  "message": "Upload successful"
}
```

Status Codes

200

400

413

500

Frontend

Redirect user to Review Progress page.

---

# 6. Review History

Endpoint

GET

```text
/reviews
```

Response

```json
[
  {
    "reviewId": "REV001",
    "fileName": "architecture.png",
    "status": "COMPLETED",
    "score": 91,
    "createdAt": "2026-06-20T10:30:00Z"
  }
]
```

Frontend

Display data inside History Table.

---

# 7. Review Detail

Endpoint

GET

```text
/reviews/{reviewId}
```

Response

```json
{
  "reviewId": "REV001",
  "score": 91,
  "summary": "...",
  "pillars": [],
  "recommendations": [],
  "reportUrl": "/reports/REV001.pdf"
}
```

Frontend

Display Report Detail page.

---

# 8. Review Status

Endpoint

GET

```text
/reviews/{reviewId}/status
```

Response

```json
{
  "status": "ANALYZING",
  "progress": 65
}
```

Possible Status Values

WAITING

UPLOADING

EXTRACTING

ANALYZING

GENERATING

COMPLETED

FAILED

Frontend

Update Progress Bar and Timeline.

---

# 9. Download Report

Endpoint

GET

```text
/reports/{reviewId}/download
```

Response

Binary PDF File

Frontend

Trigger browser download.

---

# 10. Standard Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

---

# 11. Standard Error Response

```json
{
  "success": false,
  "message": "Invalid request",
  "errorCode": "INVALID_FILE"
}
```

---

# 12. HTTP Status Codes

| Code | Meaning               |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Created               |
| 400  | Bad Request           |
| 401  | Unauthorized (Future) |
| 403  | Forbidden (Future)    |
| 404  | Not Found             |
| 413  | File Too Large        |
| 429  | Too Many Requests     |
| 500  | Internal Server Error |

---

# 13. File Validation

Supported Formats

PNG

JPG

JPEG

PDF

Maximum Size

10 MB

Validation occurs in both frontend and backend.

---

# 14. Timeout

Frontend Timeout

30 seconds

If timeout occurs

Display Retry Button.

---

# 15. Error Handling

Upload Failed

Invalid File

API Timeout

Network Error

Server Error

Unexpected Error

Frontend should always display user-friendly messages.

---

# 16. API Service Mapping

| Service         | API                              |
| --------------- | -------------------------------- |
| uploadService   | POST /upload                     |
| historyService  | GET /reviews                     |
| reportService   | GET /reviews/{reviewId}          |
| progressService | GET /reviews/{reviewId}/status   |
| downloadService | GET /reports/{reviewId}/download |

---

# 17. Environment Variables

```text
VITE_API_BASE_URL=
VITE_API_TIMEOUT=30000
```

---

# 18. Security

Use HTTPS.

Never expose AWS credentials.

Validate all input.

Do not trust frontend validation alone.

Use CORS configuration on API Gateway.

---

# 19. Future APIs

Authentication

User Profile

Notifications

Dashboard Analytics

AI Chat

Architecture Comparison

---

# 20. Summary

This API Contract defines the communication standard between the frontend and backend.

All frontend services must strictly follow these endpoint definitions.

End of Document
