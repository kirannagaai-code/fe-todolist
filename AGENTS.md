# Frontend AI Coding Agent Instructions

## Project objective
Build a polished, accessible Todo application in two separate clients:
1. Responsive React web application.
2. React Native + Expo mobile application.

Use the platform-specific documentation under `web/` and `mobile/`. Use `shared/` as the product and design source of truth.

## Before coding
- Read this file and the root README.
- Read relevant shared documents.
- Read the target platform architecture and selected phase.
- Inspect the repository and existing implementation.
- Report assumptions or conflicting requirements before making structural changes.

## General engineering rules
- TypeScript is the default for both clients.
- Keep components focused, reusable and typed.
- Separate UI, feature logic, API access and domain types.
- Use TanStack Query for remote/server state.
- Use Zustand only for client-side state that genuinely needs sharing.
- Do not duplicate API data in Zustand.
- Use React Hook Form and Zod for forms and validation.
- Centralize API client configuration, error mapping and authentication handling.
- Never hardcode secrets or production API URLs.
- Never trust client-side authorization; backend authorization remains authoritative.
- Handle loading, empty, error, success and disabled states for every data-driven screen.
- Use accessible labels, focus states, touch targets and keyboard/assistive-technology behaviour.

## Web-specific rules
- Use React, TypeScript and Vite.
- Use Tailwind CSS and shadcn/ui components based on Radix UI.
- Use dnd-kit for drag-and-drop.
- Build responsive layouts for desktop, laptop, tablet and mobile widths.
- Do not use hover as the only way to reveal an action.
- Ensure all drag-and-drop actions have a keyboard or non-drag alternative.

## Mobile-specific rules
- Use React Native, Expo and TypeScript.
- Use Expo Router unless an explicit project decision changes it.
- Use React Native Paper for the initial component foundation.
- Use Reanimated and Gesture Handler for gestures/animations.
- Use `react-native-draggable-flatlist` for reorderable lists where appropriate.
- Store refresh credentials securely using Expo SecureStore; do not use AsyncStorage for secrets.
- Respect safe areas, platform navigation conventions, keyboard behaviour and offline/error states.

## Design system
- Follow `shared/DESIGN_SYSTEM.md` and `shared/DESIGN_TOKENS.md`.
- Use semantic tokens, not arbitrary one-off colours.
- Keep web and mobile visually related but use platform-appropriate interaction patterns.
- Do not introduce another component library without documenting the reason and checking bundle/runtime impact.

## Workflow for each phase
1. Inspect current code.
2. Present a concise plan and files to change.
3. Implement only the requested phase.
4. Add or update tests.
5. Run type checks, lint, unit tests and relevant E2E tests.
6. Fix failures rather than suppressing them.
7. Update documentation and `IMPLEMENTATION_TRACKER.md`.
8. Report actual commands and results; never claim unrun tests passed.

## Definition of done
A feature is complete only when responsive/platform behaviour, accessibility, loading/error/empty states, API integration, tests and documentation are addressed.
