# 06_Project_Structure.md

# Project Structure Specification

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines the frontend project structure.

The objectives are:

* Maintain scalability
* Improve readability
* Encourage code reusability
* Reduce code duplication
* Support future feature expansion

The project follows a Feature-Based Architecture.

---

# 2. Project Root Structure

```text
ai-aws-architecture-reviewer/

├── docs/
├── public/
├── src/
├── .gitignore
├── eslint.config.js
├── package.json
├── vite.config.js
└── README.md
```

---

# 3. Source Folder Structure

```text
src/

├── assets/
├── components/
├── constants/
├── contexts/
├── features/
├── hooks/
├── layouts/
├── pages/
├── routes/
├── services/
├── styles/
├── utils/
├── App.jsx
├── main.jsx
```

---

# 4. Assets

Purpose

Store static resources.

Structure

```text
assets/

images/

icons/

logos/

illustrations/

fonts/
```

Do NOT place business logic inside assets.

---

# 5. Components

Purpose

Reusable UI components.

Examples

```text
components/

Button/

Card/

Table/

Modal/

Input/

Badge/

Loader/

EmptyState/

ErrorState/

ProgressBar/

PageHeader/
```

Rules

Components must be reusable.

Components must never contain page-specific business logic.

---

# 6. Constants

Purpose

Store constant values.

Examples

```text
constants/

api.js

routes.js

colors.js

theme.js

messages.js

validation.js
```

---

# 7. Contexts

Purpose

Global application state.

Examples

```text
contexts/

ThemeContext.jsx

NotificationContext.jsx

AuthContext.jsx (Future)
```

Avoid storing page-specific state here.

---

# 8. Features

Each feature owns its business logic.

Structure

```text
features/

dashboard/

upload/

history/

report/

settings/
```

Each feature contains:

```text
dashboard/

components/

hooks/

services/

pages/
```

---

# 9. Hooks

Purpose

Reusable custom React hooks.

Examples

```text
hooks/

useUpload.js

useTheme.js

useNotification.js

usePagination.js

useDebounce.js
```

Rules

One responsibility per hook.

---

# 10. Layouts

Purpose

Common application layouts.

Examples

```text
layouts/

MainLayout.jsx

DashboardLayout.jsx

AuthLayout.jsx (Future)
```

Responsibilities

Header

Sidebar

Footer

Main Content Container

---

# 11. Pages

Purpose

Top-level route components.

Structure

```text
pages/

Dashboard/

Upload/

History/

Report/

Settings/

NotFound/
```

Pages coordinate components.

Pages should not contain complex business logic.

---

# 12. Routes

Purpose

Manage application routing.

Structure

```text
routes/

AppRoutes.jsx

ProtectedRoute.jsx (Future)
```

Only routing logic belongs here.

---

# 13. Services

Purpose

Communicate with backend APIs.

Structure

```text
services/

api/

uploadService.js

historyService.js

reportService.js
```

Rules

Never place UI logic inside services.

Services should return data only.

---

# 14. Styles

Purpose

Global styling.

Structure

```text
styles/

global.css

variables.css

theme.js
```

Prefer Material UI Theme over custom CSS.

---

# 15. Utils

Purpose

Utility functions.

Examples

```text
utils/

dateFormatter.js

fileValidator.js

downloadPdf.js

scoreCalculator.js
```

Utilities must be pure functions.

---

# 16. Feature Structure

Each feature follows the same structure.

Example

```text
features/

upload/

components/

hooks/

services/

utils/

index.js
```

This ensures consistency.

---

# 17. Dashboard Structure

```text
features/

dashboard/

components/

StatisticsCards.jsx

QuickActions.jsx

RecentReviews.jsx

LatestReports.jsx

ProcessingJobs.jsx
```

---

# 18. Upload Structure

```text
features/

upload/

components/

DropZone.jsx

UploadCard.jsx

UploadProgress.jsx

FilePreview.jsx

ValidationMessage.jsx
```

---

# 19. History Structure

```text
features/

history/

components/

HistoryTable.jsx

HistoryFilter.jsx

HistorySearch.jsx

HistoryPagination.jsx
```

---

# 20. Report Structure

```text
features/

report/

components/

ScoreCard.jsx

PillarCard.jsx

RecommendationList.jsx

ReportSummary.jsx

DownloadButton.jsx
```

---

# 21. Settings Structure

```text
features/

settings/

components/

ThemeSwitch.jsx

AboutCard.jsx

VersionCard.jsx
```

---

# 22. Import Rules

Correct

```javascript
import Button from "../../components/Button";
```

Incorrect

Deep nested imports across unrelated features.

Each feature should communicate through shared services or reusable components.

---

# 23. File Responsibilities

Component

Render UI only.

Hook

Handle reusable logic.

Service

Handle API requests.

Page

Compose components.

Layout

Provide page structure.

Utility

Provide helper functions.

---

# 24. Future Expansion

The architecture supports adding new features without modifying existing modules.

Possible future features

Authentication

Analytics

Notification Center

Admin Dashboard

Architecture Comparison

AI Chat Assistant

---

# 25. Summary

The project adopts a Feature-Based Architecture to improve maintainability, scalability, and consistency.

Every feature should remain independent, reusable, and easy to extend.

This structure serves as the foundation for all future frontend development.

End of Document
