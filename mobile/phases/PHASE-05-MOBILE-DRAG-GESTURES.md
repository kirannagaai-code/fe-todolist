# Mobile Phase 05 – Drag-and-Drop and Gestures

## Goal
Provide touch-friendly reordering of tasks and subtasks.

## Recommended packages
- `react-native-gesture-handler`
- `react-native-reanimated`
- `react-native-draggable-flatlist`

Check Expo SDK compatibility and installation instructions before adding native dependencies.

## Tasks
1. Confirm backend supports persistent ordering; coordinate API field/endpoint before implementation.
2. Use draggable flat list for supported reorderable task lists.
3. Add clear drag handle and active drag visual state.
4. Keep scrolling, tapping and swipe interactions from conflicting.
5. Add haptic feedback only if useful and supported.
6. Persist order through backend mutation.
7. Roll back optimistic reorder if request fails.
8. Provide accessible alternative actions such as Move up/Move down.
9. Test on physical Android and iOS devices, not simulators alone.

## Acceptance criteria
- Dragging works without blocking normal list scrolling.
- Reorder persists after refresh when backend support exists.
- Failed persistence restores previous order and reports the error.
- Alternative reorder actions exist.
- No gesture conflict prevents task buttons from working.
