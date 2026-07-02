# Module 08 - Settings

## Context

Continue developing the AI-Powered AWS Architecture Review Platform.

Assume all documents inside:

* docs/AI_CONTEXT.md
* docs/specification/

have been read completely.

These documents are the single source of truth.

Do not contradict any project specification.

---

# Objective

Build ONLY the Settings module.

Do NOT modify previous modules.

Do NOT integrate backend APIs.

All settings are frontend-only placeholders.

---

# Module Goal

Create a clean and professional Settings page similar to:

* AWS Console
* GitHub Settings
* Vercel Settings
* Stripe Dashboard

The page should organize settings into logical sections and be easy to extend in the future.

---

# Layout

MainLayout

↓

PageHeader

↓

Appearance

↓

Preferences

↓

Notifications

↓

Application Information

↓

Developer Information

↓

Danger Zone

---

# Page Header

Display

Title

Subtitle

Breadcrumb

Example

Settings

Manage application preferences and appearance.

Dashboard / Settings

---

# Appearance Section

Create AppearanceSettings component.

Display

Theme Mode

Current Theme

Theme Preview

Options

Light

Dark

System (Placeholder)

Use

Material UI Switch

Material UI Radio Group

Material UI Card

---

# Preferences Section

Create PreferencesSettings component.

Display

Default Landing Page

Items Per Page

Date Format

Time Format

Language (Placeholder)

Timezone (Placeholder)

Use

Select

Autocomplete

TextField

Switch

---

# Notification Section

Create NotificationSettings component.

Display switches

Email Notifications

Review Completion Notification

Error Notification

Weekly Summary (Placeholder)

System Notification

UI only.

No backend.

---

# Application Information

Create ApplicationInfo component.

Display

Application Name

Version

Frontend Version

React Version

Material UI Version

Build Date (Placeholder)

Environment

Development / Production

---

# Developer Information

Create DeveloperInfo component.

Display

Project Name

Technology Stack

Architecture Pattern

Repository Placeholder

Documentation Placeholder

Supervisor Placeholder

Student Placeholder

This information should come from constants.

---

# About Project

Create AboutProject component.

Display

Project Description

Purpose

AWS Services Used

Amazon Bedrock

AWS Well-Architected Framework

Version

License Placeholder

---

# System Status

Create SystemStatus component.

Display

Frontend Status

Backend Status (Placeholder)

API Status (Placeholder)

Database Status (Placeholder)

Overall Status

Use

StatusBadge

Alert

Chip

---

# Danger Zone

Create DangerZone component.

Display

Reset Preferences

Clear Local Cache

Restore Default Settings

Buttons only.

Show confirmation dialog.

No actual logic.

---

# Confirmation Dialog

Reuse ConfirmDialog component.

Actions

Reset Preferences

Clear Cache

Restore Defaults

---

# Empty State

Not required.

---

# Loading State

Support LoadingSkeleton for every settings card.

---

# Responsive Layout

Desktop

Two-column card layout.

Tablet

Single-column cards.

Mobile

Stack every section vertically.

Buttons become full width.

---

# Accessibility

Keyboard navigation

Visible focus

ARIA labels

Proper heading hierarchy

Screen reader support

---

# Material UI Components

Use

Card

Paper

Stack

Grid

Typography

Divider

Button

Switch

RadioGroup

FormControlLabel

Select

MenuItem

Autocomplete

Alert

Chip

Dialog

Box

---

# Icons

Settings

Palette

Notifications

Info

Code

Storage

Refresh

Delete

Restore

DarkMode

LightMode

Language

Public

Build

CheckCircle

Warning

---

# Data

Use constants only.

No API calls.

No Axios.

No backend.

No authentication.

---

# Folder Structure

features/

settings/

components/

AppearanceSettings.jsx

PreferencesSettings.jsx

NotificationSettings.jsx

ApplicationInfo.jsx

DeveloperInfo.jsx

AboutProject.jsx

SystemStatus.jsx

DangerZone.jsx

constants/

settingsData.js

pages/

SettingsPage.jsx

---

# Future API Integration

The structure should allow future integration for

GET /user/preferences

PUT /user/preferences

without changing the UI architecture.

---

# Code Quality

Functional Components

Reusable Components

React Hooks

Material UI Theme

Responsive

No duplicated code

No inline business logic

Single Responsibility Principle

---

# Expected Output

1. Explain implementation strategy.

2. Explain folder structure.

3. Generate all components.

4. Generate SettingsPage.

5. Explain responsive behavior.

6. Explain future API integration.

7. Wait for approval.

---

# Definition of Done

The Settings module is complete only if

* All sections are reusable.
* Responsive layout works.
* No backend integration exists.
* Uses Material UI.
* Follows project standards.
* No duplicated code.

Stop after finishing this module.

Do NOT continue to API Integration.
