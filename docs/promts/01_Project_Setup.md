# Module 01 - Project Setup

## Context

You are continuing the development of the project:

AI-Powered AWS Architecture Review Platform.

Before writing any code, assume you have already read and fully understood the following documents located in `docs/specification/`:

- 01_Project_Overview.md
- 02_Functional_Requirements.md
- 03_AWS_Architecture.md
- 04_Information_Architecture.md
- 05_UI_UX_Guidelines.md
- 06_Project_Structure.md
- 07_Naming_Convention.md
- 08_Component_Library.md
- 09_Coding_Standards.md
- 10_API_Contract.md
- 11_Development_Roadmap.md
- 12_Master_Prompt.md

These documents are the single source of truth.

Do not contradict any specification.

---

## Objective

Build ONLY the project foundation.

This module does NOT include any application pages.

This module prepares the project so future modules can be developed consistently.

---

## Technology Stack

Use exactly:

- React 19
- Vite
- JavaScript
- Material UI v7
- React Router v7
- Axios

Do not use TypeScript.

---

## Required Tasks

### 1. Explain the project setup strategy

Explain why each dependency is required.

Explain the folder architecture.

Explain how future modules will use this foundation.

---

### 2. Install Dependencies

Required packages

- @mui/material
- @mui/icons-material
- @emotion/react
- @emotion/styled
- react-router-dom
- axios

Optional

- eslint
- prettier

---

### 3. Build Folder Structure

Generate the complete folder structure according to:

06_Project_Structure.md

Do not omit empty folders.

---

### 4. Configure Routing

Create routing infrastructure only.

Do NOT create actual pages.

Routes can temporarily point to placeholder components.

---

### 5. Configure Theme

Create

theme.js

Requirements

Primary Color

Secondary Color

Typography

Spacing

Border Radius

Light Theme

Dark Theme structure (no implementation yet)

Wrap the application using ThemeProvider.

---

### 6. Configure Layout

Create empty layout files.

MainLayout

Header

Sidebar

Footer

ContentContainer

Only basic structure.

No styling yet.

---

### 7. Configure Axios

Create

src/services/api/apiClient.js

Requirements

Base URL from environment variables.

30-second timeout.

Global error interceptor.

No business APIs.

---

### 8. Configure Constants

Create

routes.js

colors.js

messages.js

validation.js

Only constants.

No logic.

---

### 9. Configure Contexts

Create

ThemeContext

NotificationContext

No authentication.

---

### 10. Configure Assets

Create folders only.

images

icons

logos

illustrations

fonts

---

### 11. Configure Global Styles

Create

global.css

Reset CSS.

Import global font.

No page styling.

---

## Constraints

Do NOT

- Create Dashboard
- Create Upload page
- Create History page
- Create Report page
- Create Settings page
- Create fake API
- Create mock data
- Create business logic
- Hardcode data
- Skip folder structure

---

## Code Quality

Every file must include:

- Correct imports
- Meaningful naming
- Clean formatting
- Reusable architecture

Avoid duplicated code.

---

## Expected Output

Respond in the following order:

1. Explain the implementation plan.

2. Show dependency installation commands.

3. Show complete folder structure.

4. Explain each folder.

5. Generate all required files.

6. Explain how to start the project.

7. Wait for user approval.

Do NOT continue to Module 02 automatically.

---

## Definition of Done

This module is complete only if:

- Project builds successfully.
- ThemeProvider is configured.
- Router is configured.
- Axios is configured.
- Folder structure matches specification.
- Layout files exist.
- Contexts exist.
- Constants exist.
- No application pages are implemented.
- No backend integration is implemented.

Stop after completing this module and wait for approval.