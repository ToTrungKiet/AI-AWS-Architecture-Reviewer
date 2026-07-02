# 09_Coding_Standards.md

# Frontend Coding Standards

Version: 1.0

Project:
AI-Powered AWS Architecture Review Platform

---

# 1. Purpose

This document defines the coding standards for the React frontend.

Objectives

* Maintain clean code
* Improve readability
* Increase maintainability
* Reduce bugs
* Ensure consistency across the project

All developers and AI assistants must follow these standards.

---

# 2. General Principles

Follow the principles below:

* Keep code simple.
* Write readable code.
* Avoid unnecessary complexity.
* Prefer composition over inheritance.
* Keep components reusable.
* Follow Single Responsibility Principle (SRP).

---

# 3. JavaScript Standards

Use:

* ES2023+
* const by default
* let only when reassignment is required

Never use:

* var

Example

Correct

const uploadFile = () => {};

Incorrect

var uploadFile = function(){};

---

# 4. React Standards

Use:

* Functional Components
* React Hooks
* Composition
* Props
* Custom Hooks

Do NOT use:

* Class Components

---

# 5. Component Standards

Each component should have one responsibility.

Maximum recommended size

200 lines

If larger,

split into smaller components.

---

# 6. State Management

Local State

useState

Shared State

Context API

Avoid unnecessary global state.

---

# 7. Side Effects

Always use

useEffect

for

* API calls
* Timers
* Event listeners
* Cleanup

Never create side effects during rendering.

---

# 8. API Requests

All API calls must be handled inside services.

Example

services/

uploadService.js

historyService.js

reportService.js

Components should never call Axios directly.

---

# 9. Error Handling

Always

try/catch

Display user-friendly messages.

Log technical errors only in development.

Never expose backend details.

---

# 10. Async Programming

Always use

async/await

Avoid

then()

unless required.

---

# 11. Material UI

Use Material UI components whenever possible.

Avoid rebuilding existing Material UI components.

Use Theme Provider.

---

# 12. Styling

Priority

Material UI Theme

↓

sx prop

↓

CSS Modules

↓

Global CSS (minimum)

Avoid inline style objects unless dynamic.

---

# 13. Responsive Design

Desktop First

Breakpoints

xs

sm

md

lg

xl

Use Material UI Grid and Stack.

---

# 14. Accessibility

Every interactive component should support

Keyboard Navigation

Focus

ARIA Labels

Readable contrast

---

# 15. Performance

Use

React.memo

when appropriate.

Use

useMemo

only for expensive calculations.

Use

useCallback

only when necessary.

Avoid premature optimization.

---

# 16. Forms

Validate

before submitting.

Display clear validation messages.

Disable submit button while processing.

---

# 17. File Upload

Validate

File Type

File Size

Display progress.

Allow cancel.

Handle upload errors gracefully.

---

# 18. Routing

Use React Router.

Pages only.

Avoid deeply nested routes.

Handle unknown routes using

NotFoundPage.

---

# 19. Logging

Development

console.log()

Allowed

Production

No console.log()

Use proper logging if required.

---

# 20. Comments

Write self-explanatory code.

Use comments only when necessary.

Avoid redundant comments.

---

# 21. Imports

Import order

1. React

2. Third-party libraries

3. Contexts

4. Hooks

5. Services

6. Components

7. Utilities

8. Assets

9. Styles

Unused imports are prohibited.

---

# 22. Folder Responsibility

pages

Routing only.

features

Business features.

components

Reusable UI.

services

API communication.

utils

Helper functions.

hooks

Reusable logic.

contexts

Global state.

layouts

Application layout.

---

# 23. Security

Never expose:

AWS Keys

Secrets

Access Tokens

Private URLs

Always validate user input.

Never trust frontend validation alone.

---

# 24. Code Quality

Avoid duplicated code.

Prefer reusable components.

Prefer reusable hooks.

Keep functions short.

Avoid magic numbers.

Use constants.

---

# 25. Git Workflow

Branch naming

feature/dashboard

feature/upload

feature/history

feature/report

Commit Convention

feat:

fix:

refactor:

style:

docs:

test:

chore:

---

# 26. Testing Readiness

Components should be designed for easy testing.

Avoid tightly coupled code.

Keep business logic separated from UI.

---

# 27. AI Development Rules

When generating code, the AI assistant must:

* Never generate the entire application at once.
* Complete one module at a time.
* Wait for approval before continuing.
* Reuse existing components whenever possible.
* Follow the project structure.
* Follow naming conventions.
* Follow UI guidelines.
* Avoid placeholder implementations unless explicitly requested.
* Explain important architectural decisions.

---

# 28. Definition of Done

A module is considered complete when:

* Code builds successfully.
* ESLint passes.
* Responsive layout works.
* No duplicated components.
* Reusable structure is maintained.
* Naming conventions are followed.
* UI matches the design guidelines.

---

# 29. Summary

These coding standards establish a consistent development workflow for the AI-Powered AWS Architecture Review Platform.

All contributors and AI assistants must follow these standards to ensure maintainable, scalable, and production-quality frontend code.

End of Document
