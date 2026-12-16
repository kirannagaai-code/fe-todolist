# Mobile Architecture

## Stack decisions
- React Native + Expo + TypeScript.
- Expo Router for file-based navigation.
- React Native Paper for components and Material Design 3 theming.
- React Native Reanimated and Gesture Handler for gestures/animations.
- `react-native-draggable-flatlist` for reorderable lists where compatible.
- TanStack Query for API/server state.
- Zustand for small client-side state.
- React Hook Form + Zod for forms.
- Expo SecureStore for sensitive token storage.
- Jest + React Native Testing Library; Maestro or equivalent for E2E.

## Suggested structure
```text
app/
  (auth)/
  (tabs)/
  todos/
  _layout.tsx
src/
  components/
    ui/
    shared/
  features/
    auth/
    dashboard/
    todos/
    categories/
    settings/
  lib/
    api/
    query/
    storage/
  hooks/
  theme/
  types/
assets/
```

## Navigation
Use tabs for primary destinations such as Home, Tasks, Calendar/Upcoming (if included), and Settings. Use stack routes for todo details and create/edit forms. Keep navigation labels clear.

## Secure session
Use Expo SecureStore for refresh credentials. Do not store credentials in AsyncStorage. Access token may be held in memory; refresh through the backend contract. Handle logout, expiry and revoked sessions.

## Mobile-specific considerations
- Safe area insets.
- Keyboard avoiding and scroll behaviour.
- Android hardware back.
- iOS swipe-back.
- Haptics only where they add meaningful feedback.
- Offline/network failure messaging.
- Avoid excessive animations and battery use.
