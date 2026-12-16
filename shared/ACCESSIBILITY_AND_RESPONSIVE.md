# Accessibility and Responsive Behaviour

## Web viewport coverage
The web application must support:
- Desktop monitors
- Laptops
- Tablets in portrait and landscape
- Mobile phones

## Responsive layout rules
- Desktop/laptop: persistent sidebar, top bar, multi-column dashboard where useful.
- Tablet: collapsible sidebar or navigation rail; reduce columns and preserve usable task controls.
- Mobile web: single-column content, compact header, accessible navigation, full-width forms and touch-friendly actions.
- Avoid fixed widths that cause horizontal scrolling.
- Use fluid containers, responsive grids and content wrapping.
- Test long task titles, large text settings and narrow viewport widths.

## Accessibility requirements
- Semantic HTML and correct heading hierarchy.
- Keyboard access to all web functions.
- Visible focus indicators.
- Labels and descriptions for inputs.
- Accessible names for icon-only buttons.
- Dialog focus management and escape behaviour.
- Sufficient contrast for text and interactive states.
- Do not communicate status by colour alone.
- Provide reduced-motion support.
- Drag-and-drop must have keyboard and non-drag alternatives.

## Mobile requirements
- Respect safe areas and notches.
- Touch targets should generally be at least 44x44 points.
- Support screen readers (VoiceOver and TalkBack).
- Handle keyboard overlap and form scrolling.
- Respect font scaling where practical.
- Use platform-appropriate back navigation.
- Do not rely on hover.
- Announce important state changes accessibly.

## Verification
Test with keyboard-only navigation, browser zoom, screen readers, device font scaling and representative small/large screens.
