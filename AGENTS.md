# Wild Nest - Development Guidelines

## Project Overview

Wild Nest is a modern cabin booking platform built with Next.js.
The goal is to create a production-quality booking website with clean architecture, reusable components, and excellent user experience.

---

# Tech Stack

- Next.js (App Router)
- React
- JavaScript (No TypeScript)
- ESLint
- React Compiler enabled
- CSS Modules for styling
- Server Components by default
- Server Actions for data mutations

---

# Next.js Rules

## Components

- Use Server Components by default.
- Use Client Components only when required.
- Add `"use client"` only for:
  - State management
  - Event handlers
  - Browser APIs
  - Client-only libraries

Prefer:

```jsx
Server Component
        ↓
Client Component (only when needed)
```
