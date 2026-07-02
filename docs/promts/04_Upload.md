# Module 04 - Upload Diagram

## Context

Continue developing the AI-Powered AWS Architecture Review Platform.

Assume all documents inside:

- docs/AI_CONTEXT.md
- docs/specification/

have already been read.

These documents are the single source of truth.

---

# Objective

Build ONLY the Upload Diagram module.

Do NOT modify Dashboard.

Do NOT build History.

Do NOT build Report.

Do NOT integrate backend APIs.

---

# Module Goal

Create a modern upload experience similar to:

- Google Drive
- Dropbox
- AWS Console Upload
- GitHub Release Upload

The interface should feel clean, professional and intuitive.

---

# Layout

MainLayout

↓

PageHeader

↓

Upload Card

↓

Drag & Drop Zone

↓

Selected File Preview

↓

Upload Validation

↓

Upload Progress

↓

Upload Actions

---

# Page Header

Display

Title

Subtitle

Breadcrumb

Example

Upload Diagram

Upload an AWS architecture diagram for AI-powered review.

Dashboard / Upload

---

# Upload Card

Create a centered card.

Style

Large

Rounded

Soft Shadow

Padding 32px

Responsive

Contains

Drop Zone

Validation

Buttons

---

# Drag & Drop Zone

Create UploadDropZone component.

Features

Drag files

Drop files

Browse button

Drag animation

Highlight on hover

Dashed border

Upload icon

Instruction text

Supported formats

Maximum size

---

# Supported Formats

Allow

PNG

JPG

JPEG

PDF

SVG (optional)

Reject everything else.

---

# File Size

Maximum

10 MB

Show validation error if exceeded.

---

# Selected File Preview

Create FilePreview component.

Display

File Icon

File Name

File Extension

File Size

Upload Status

Remove Button

Replace Button

---

# Validation Messages

Display messages for

Unsupported format

File too large

No file selected

Upload cancelled

Unknown error

Use Material UI Alert component.

---

# Upload Progress

Create UploadProgress component.

Display

Linear Progress

Percentage

Current Status

Estimated Time Placeholder

States

Waiting

Uploading

Completed

Failed

Cancelled

---

# Upload Buttons

Primary Button

Upload

Secondary Button

Clear

Disabled when no file selected.

Loading state supported.

---

# Empty State

When no file is selected

Display upload illustration

Instruction text

Browse button

---

# Success State

Display

Green icon

Success message

Uploaded filename

Continue button

Static only.

---

# Error State

Display

Error icon

Retry button

Remove button

Friendly error message

---

# Responsive Behavior

Desktop

Centered upload card

Tablet

Full width with padding

Mobile

Stack all controls vertically

Buttons become full width

---

# Accessibility

Keyboard support

Tab navigation

ARIA labels

Visible focus

Screen reader friendly

---

# Material UI Components

Use

Card

Paper

Stack

Box

Typography

Button

Alert

Chip

LinearProgress

Divider

IconButton

Tooltip

Avoid custom CSS unless necessary.

---

# Icons

Use Material UI Icons

CloudUpload

InsertDriveFile

Delete

Refresh

CheckCircle

Warning

Error

---

# Data

Do NOT call APIs.

Store temporary upload state using React useState.

No Axios.

No backend.

---

# Folder Structure

features/

upload/

components/

UploadCard.jsx

UploadDropZone.jsx

FilePreview.jsx

UploadProgress.jsx

UploadValidation.jsx

UploadActions.jsx

constants/

uploadConfig.js

pages/

UploadPage.jsx

---

# Code Quality

Functional Components

Reusable Components

React Hooks

Single Responsibility Principle

Material UI Theme

Responsive

No duplicated code

No hardcoded colors

No business logic inside UI

---

# Future API Integration

Design the module so it can later connect to:

POST /upload

without changing component structure.

---

# Expected Output

1. Explain implementation strategy.

2. Explain folder structure.

3. Generate all upload components.

4. Generate UploadPage.

5. Explain responsive behavior.

6. Explain future API integration.

7. Wait for approval.

---

# Definition of Done

The Upload module is complete only if

- Project builds successfully.
- Drag & Drop UI works.
- File Preview works.
- Validation works.
- Progress UI works.
- Responsive layout works.
- No API integration exists.
- Components are reusable.
- Follows all project specifications.

Stop after finishing this module.

Do NOT continue to Review Progress.