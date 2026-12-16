# Web Phase 07 – Testing, Accessibility and Performance

## Goal
Verify responsive behaviour, feature correctness, accessibility and performance.

## Tasks
1. Unit-test shared components and utilities.
2. Integration-test feature forms and task interactions.
3. Add Playwright E2E flows: sign-in, create, update, complete, filter and delete/restore.
4. Test viewport sizes for desktop, laptop, tablet and mobile.
5. Test keyboard-only navigation and focus management.
6. Audit semantic HTML, labels, contrast and screen-reader announcements.
7. Test drag-and-drop keyboard and non-drag alternatives.
8. Add loading skeletons and prevent layout shifts.
9. Review bundle size and lazy-load route-level code where useful.
10. Check reduced-motion behaviour.
11. Test network failures and expired sessions.

## Acceptance criteria
- Critical user journeys pass E2E tests.
- No critical accessibility issue remains.
- No horizontal overflow at target viewports.
- No unhandled promise rejections or console errors in tested flows.
- Performance bottlenecks are documented and addressed where material.
