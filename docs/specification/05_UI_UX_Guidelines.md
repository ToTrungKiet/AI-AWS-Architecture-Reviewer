# 05_UI_UX_Guidelines.md

# UI/UX Design Guidelines

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines all UI and UX standards for the frontend application.

The goal is to ensure:

* Visual consistency
* Modern SaaS appearance
* Responsive experience
* Reusable design patterns
* Professional user experience

All pages and components must follow this guideline.

---

# 2. Design Philosophy

The platform should resemble a modern enterprise SaaS product.

Design Keywords

* Professional
* Minimal
* Clean
* Modern
* AWS Inspired
* Enterprise
* Scalable
* Consistent

Avoid:

* Overly colorful UI
* Excessive animations
* Student-project appearance
* Cluttered layouts

---

# 3. Design Inspiration

Reference Products

* AWS Management Console
* Vercel Dashboard
* Stripe Dashboard
* GitHub
* Notion
* Linear

The UI should feel like a cloud management platform.

---

# 4. Color Palette

## Primary Color

AWS Orange

HEX

#FF9900

Usage

Primary Buttons

Highlights

Links

Active Menu

---

## Secondary Color

AWS Navy

HEX

#232F3E

Usage

Header

Sidebar

Titles

Icons

---

## Background

HEX

#F8FAFC

Usage

Application Background

---

## Card Background

HEX

#FFFFFF

Usage

Cards

Tables

Forms

---

## Success

HEX

#22C55E

Usage

Success Messages

Completed Status

---

## Warning

HEX

#F59E0B

Usage

Warnings

Pending Status

---

## Error

HEX

#EF4444

Usage

Validation Errors

Failed Status

---

## Text

Primary

#0F172A

Secondary

#64748B

Disabled

#94A3B8

---

# 5. Typography

Font Family

Inter

Fallback

sans-serif

---

## Heading Sizes

H1

32px

Dashboard Titles

---

H2

24px

Section Titles

---

H3

20px

Card Titles

---

Body

16px

---

Caption

14px

---

Small Text

12px

---

# 6. Layout System

Use a 12-column grid system.

Maximum Width

1440px

Content Width

1200px

Page Padding

24px

Section Spacing

32px

Card Spacing

24px

---

# 7. Spacing System

Use 8px increments only.

Valid Values

8

16

24

32

40

48

64

Never use random spacing values.

---

# 8. Border Radius

Buttons

12px

Cards

16px

Inputs

12px

Dialogs

20px

---

# 9. Shadows

Use soft shadows.

Card Shadow

Light only.

Avoid strong shadows.

No neon effects.

---

# 10. Header Design

Height

72px

Contents

Logo

Project Name

Notification Button

Theme Toggle

User Avatar

Behavior

Sticky

Always visible

---

# 11. Sidebar Design

Width

280px

Collapsed Width

80px

Background

AWS Navy

Menu Items

Dashboard

Upload Diagram

Review History

Settings

Behavior

Collapsible

Responsive

---

# 12. Dashboard Design

Sections

Welcome Banner

Statistics Cards

Recent Reviews

Processing Reviews

Quick Actions

Latest Reports

---

Statistics Cards

Total Reviews

Processing Reviews

Completed Reviews

Failed Reviews

Cards should contain:

Icon

Value

Label

Trend

---

# 13. Upload Page Design

Main Element

Drag & Drop Zone

Features

File Preview

Upload Progress

Validation

Success State

Error State

Drop Zone Height

300px

Border

Dashed

---

# 14. History Page Design

Use Data Table.

Features

Search

Filter

Sort

Pagination

Actions

View

Download

Delete

Table must support responsive layout.

---

# 15. Report Detail Design

Sections

Overall Score

Architecture Summary

AWS Services

Well-Architected Pillars

Recommendations

Download Button

Use cards to separate sections.

---

# 16. Buttons

Primary

AWS Orange

Contained

---

Secondary

Outlined

---

Danger

Red

---

Button Heights

40px

48px

Large

56px

---

# 17. Forms

Input Height

48px

Border Radius

12px

Validation Messages

Below Input

Red Text

---

# 18. Tables

Header Background

Light Gray

Row Hover

Enabled

Pagination

Required

Responsive

Required

---

# 19. Status Badges

Completed

Green

---

Processing

Blue

---

Pending

Orange

---

Failed

Red

---

# 20. Icons

Use Material UI Icons only.

Do not mix icon libraries.

Examples

Dashboard

Upload

History

Settings

Notifications

Download

Cloud

Report

---

# 21. Animations

Library

Framer Motion

Use For

Page Transition

Sidebar Animation

Loading States

Hover Effects

Avoid excessive animation.

Duration

200ms–300ms

---

# 22. Loading States

Use Skeleton Components.

Never display blank screens.

Dashboard

History

Report

Upload

All must have loading placeholders.

---

# 23. Empty States

Provide:

Illustration

Message

Action Button

Examples

No Reports

No Reviews

No Notifications

No Uploads

---

# 24. Error States

Provide

Error Icon

Description

Retry Button

Examples

Upload Failed

Network Error

API Error

Unexpected Error

---

# 25. Responsive Design

Desktop

> =1200px

Sidebar Expanded

---

Tablet

768px–1199px

Sidebar Collapsed

---

Mobile

<768px

Drawer Navigation

Cards Stack Vertically

---

# 26. Accessibility

Keyboard Navigation

Visible Focus State

ARIA Labels

Color Contrast WCAG AA

---

# 27. Dark Mode

Supported

Primary Background

#0F172A

Cards

#1E293B

Text

#F8FAFC

The theme switch should work globally.

---

# 28. Design Consistency Rules

Every page must:

Use the same spacing system.

Use the same typography scale.

Use the same button styles.

Use the same card styles.

Use the same color palette.

Use the same animation duration.

---

# 29. UX Principles

Reduce clicks.

Provide immediate feedback.

Always show system status.

Keep navigation simple.

Avoid unnecessary modals.

Use progressive disclosure.

---

# 30. Summary

This design system establishes a consistent, scalable and enterprise-grade UI framework.

All React components and pages must strictly follow these guidelines.

End of Document
