# Todo Application – Frontend Development Plan

This documentation pack defines two separate frontend implementations for the Todo application:

- `web/`: Responsive ReactJS web application.
- `mobile/`: React Native mobile application using Expo.
- `shared/`: Product UX, visual identity, design tokens and cross-platform conventions.

Both clients consume the same versioned backend API: `/api/v1`. They have separate platform-specific components and navigation, but share product behaviour, naming, API contracts and design tokens.

The web application source lives at the repository root (not inside `web/`); see `WEB_SETUP.md` for setup instructions.

## Recommended stack

### Web
- React + TypeScript + Vite
- Tailwind CSS
- shadcn/ui components, built on Radix UI primitives
- Lucide React icons
- TanStack Query for server state
- Zustand for small client/UI state
- React Hook Form + Zod for forms
- dnd-kit for accessible drag-and-drop interactions
- Recharts for dashboard charts
- React Router for routing
- Vitest + React Testing Library + Playwright

### Mobile
- React Native + Expo + TypeScript
- Expo Router for file-based navigation
- React Native Paper for mobile UI components and theming
- React Native Reanimated + Gesture Handler for interactions
- `react-native-draggable-flatlist` for reorderable lists
- TanStack Query for server state
- Zustand for client/UI state
- React Hook Form + Zod for forms
- Expo SecureStore for secure token storage
- Jest + React Native Testing Library + Maestro (or an equivalent E2E tool)

Confirm current package compatibility with the selected Expo SDK and React Native version before installation. Do not force incompatible versions.

## Folder structure

```text
todo-frontend/
  README.md
  AGENTS.md
  IMPLEMENTATION_TRACKER.md
  shared/
    PRODUCT_UX.md
    DESIGN_SYSTEM.md
    DESIGN_TOKENS.md
    ACCESSIBILITY_AND_RESPONSIVE.md
    ASSET_AND_ICON_GUIDE.md
  web/
    README.md
    WEB_ARCHITECTURE.md
    WEB_COMPONENT_CATALOG.md
    phases/
      PHASE-01-WEB-FOUNDATION.md
      PHASE-02-WEB-DESIGN-SYSTEM.md
      PHASE-03-WEB-RESPONSIVE-SHELL.md
      PHASE-04-WEB-TODO-FEATURES.md
      PHASE-05-WEB-DRAG-DROP.md
      PHASE-06-WEB-API-STATE-FORMS.md
      PHASE-07-WEB-TESTING-ACCESSIBILITY.md
      PHASE-08-WEB-BUILD-RELEASE.md
  mobile/
    README.md
    MOBILE_ARCHITECTURE.md
    MOBILE_COMPONENT_CATALOG.md
    phases/
      PHASE-01-MOBILE-FOUNDATION.md
      PHASE-02-MOBILE-DESIGN-SYSTEM.md
      PHASE-03-MOBILE-NAVIGATION-SCREENS.md
      PHASE-04-MOBILE-TODO-FEATURES.md
      PHASE-05-MOBILE-DRAG-GESTURES.md
      PHASE-06-MOBILE-API-STATE-FORMS.md
      PHASE-07-MOBILE-TESTING-ACCESSIBILITY.md
      PHASE-08-MOBILE-BUILD-RELEASE.md
```

## Execution order

1. Complete shared product UX and design decisions.
2. Implement the web application in its phase order.
3. Implement the mobile application in its phase order.
4. Validate that both clients behave consistently against the same backend API.

The web and mobile implementations may proceed independently after shared design tokens and API contracts are stable.
