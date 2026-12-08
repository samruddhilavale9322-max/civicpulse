# CivicPulse

A civic issue reporting and management platform built for rapid citizen reporting, transparent status tracking, and municipal resolution workflows.

## Tech Stack

- **Frontend:** React, TypeScript (strict mode), Vite
- **Styling & Icons:** Tailwind CSS, Lucide React, shadcn/ui (planned)
- **Routing:** React Router
- **Backend & Maps (planned):** Firebase Authentication, Cloud Firestore, Firebase Storage, Google Maps JavaScript API
- **Testing & Linting (planned/configured):** ESLint, Vitest (planned)

## Folder Structure

```text
src/
  assets/          Static assets
  components/
    layout/        Application shell, headers, navigation
    ui/            Reusable UI primitives (shadcn/ui)
    dashboard/     Analytics and management dashboard components
    complaints/    Issue reporting forms, cards, and detail views
  pages/           Route-level page components
  routes/          Router definitions and route guards
  hooks/           Custom React hooks
  services/        Firebase, Maps, and external API integrations
  lib/             Shared client configuration and helpers
  types/           TypeScript interfaces and domain models
  utils/           Pure utility and formatting functions
  styles/          Global stylesheets and Tailwind CSS entry
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run linting:
   ```bash
   npm run lint
   ```
4. Build for production:
   ```bash
   npm run build
   ```
