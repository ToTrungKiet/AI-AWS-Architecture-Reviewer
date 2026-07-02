# 04_Information_Architecture.md

# Information Architecture Specification

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines the overall information architecture of the frontend application.

It specifies all pages, navigation, hierarchy, user flows, and reusable layouts.

The goal is to ensure a consistent user experience and provide a clear blueprint for frontend development.

---

# 2. Site Map

```
Application

│

├── Dashboard

├── Upload Diagram

├── Review Progress

├── Review History

├── Report Detail

└── Settings
```

---

# 3. Navigation Structure

The application contains two navigation areas.

Primary Navigation

* Sidebar

Secondary Navigation

* Header

---

# 4. Sidebar Menu

The sidebar should remain visible on desktop.

On tablet and mobile it should collapse automatically.

Menu Items

Dashboard

Upload Diagram

Review History

Settings

The currently active page must be highlighted.

---

# 5. Header

The header is displayed on every page.

Header Components

Logo

Project Name

Notification Button

Theme Toggle

User Avatar

Mobile Menu Button

---

# 6. Dashboard Page

Purpose

Provide an overview of the platform.

Sections

Welcome Banner

Statistics Cards

Recent Reviews

Processing Reviews

Quick Actions

Latest Reports

Footer

---

# 7. Upload Diagram Page

Sections

Page Title

Upload Instructions

Drag & Drop Area

Browse File Button

Selected File Card

Upload Progress

Upload Result

---

# 8. Review Progress Page

Sections

Current Status

Progress Bar

Workflow Timeline

Estimated Remaining Time

Processing Animation

---

# 9. Review History Page

Sections

Search Bar

Filter Panel

Review Table

Pagination

Actions

View Report

Download PDF

Delete

---

# 10. Report Detail Page

Sections

Overall Score

Architecture Summary

AWS Services Detected

Six Well-Architected Pillars

Recommendations

Download Button

Review Information

---

# 11. Settings Page

Sections

Appearance

Theme

About Project

Version Information

Future Features

---

# 12. Page Hierarchy

Dashboard

↓

Upload Diagram

↓

Review Progress

↓

Report Detail

↓

Review History

Settings can be accessed anytime.

---

# 13. User Flow

User opens website

↓

Dashboard

↓

Upload Diagram

↓

Upload Success

↓

Processing

↓

Completed

↓

Report Detail

↓

Download PDF

↓

Back to History

---

# 14. Layout Structure

Every page follows the same layout.

```
Header

↓

Sidebar

↓

Main Content

↓

Footer
```

---

# 15. Breadcrumb

Dashboard

Dashboard / Upload

Dashboard / History

Dashboard / Report

Dashboard / Settings

---

# 16. Responsive Behavior

Desktop

Sidebar Expanded

Tablet

Sidebar Collapsed

Mobile

Drawer Navigation

Header remains fixed.

---

# 17. Empty States

Dashboard

No Reviews

History

No Data

Report

No Report

Upload

No File Selected

---

# 18. Loading States

Dashboard Loading

Upload Loading

History Loading

Report Loading

Use Skeleton Components.

---

# 19. Error States

404

500

Upload Failed

Network Error

Retry State

Every error page should contain:

Illustration

Description

Retry Button

---

# 20. Future Navigation

Authentication

Profile

Notifications

Analytics

Administration

These pages are outside the current project scope.

---

# 21. Summary

The information architecture defines a simple, intuitive and scalable navigation model suitable for an enterprise SaaS application.

All pages must follow the same navigation and layout principles to ensure consistency and maintainability.

End of Document
