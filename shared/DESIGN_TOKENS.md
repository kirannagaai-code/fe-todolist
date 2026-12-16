# Shared Design Tokens

These are starting tokens, not a final brand identity. Review them in a design prototype and adjust before implementation.

## Starter palette
| Token | Light value | Intended use |
|---|---|---|
| brand | #6257E8 | Primary actions and highlights |
| brandStrong | #4940C8 | Hover/pressed emphasis |
| brandSoft | #EEEAFE | Selected surfaces |
| background | #F7F8FC | App background |
| surface | #FFFFFF | Cards and panels |
| surfaceMuted | #F0F2F8 | Secondary surfaces |
| textPrimary | #202338 | Main text |
| textSecondary | #68708A | Supporting text |
| border | #E2E5EF | Dividers and outlines |
| success | #16865B | Completed/success |
| warning | #B7791F | Due soon/warning |
| danger | #D64545 | Overdue/destructive |
| info | #2878C7 | Informational |
| priorityLow | #399B83 | Low priority |
| priorityMedium | #D69A2B | Medium priority |
| priorityHigh | #E47735 | High priority |
| priorityUrgent | #D64555 | Urgent priority |

## Dark theme guidance
Define dark values separately. Do not simply invert light colours. Maintain contrast for text, borders, disabled states, overlays and status badges.

## Typography
Suggested family: platform system fonts initially. Use a consistent scale:
- display: 32/40
- h1: 28/36
- h2: 24/32
- h3: 20/28
- body: 16/24
- bodySmall: 14/20
- caption: 12/16

Use weights 400, 500, 600 and 700 only where needed.

## Spacing
Use a 4px base scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.

## Radius
- small: 6px
- medium: 10px
- large: 16px
- pill: 999px

## Motion
- fast: 120ms
- standard: 200ms
- emphasized: 280ms

Respect reduced-motion preferences on web and platform accessibility settings on mobile.

## Web breakpoints
Use content-driven layouts and these initial breakpoints:
- small: 0–639px
- medium: 640–767px
- tablet: 768–1023px
- desktop: 1024–1279px
- wide: 1280px and above

Validate real layouts rather than relying only on breakpoint labels.

## Implementation rule
Store the canonical values here, then map them into:
- Web CSS variables and Tailwind theme.
- React Native Paper MD3 theme.

Avoid duplicating inconsistent values in feature files.
