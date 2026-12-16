# Shared Design System

## Objective
Create one product visual language that is implemented separately on web and mobile.

## Recommended open-source foundations
### Web
- Tailwind CSS for utility styling and design tokens.
- shadcn/ui for customizable React components.
- Radix UI primitives for accessible interaction foundations.
- Lucide icons for consistent iconography.

shadcn/ui is a component collection and workflow, not a conventional installed component library. Components are added to the codebase and can be customized. Review generated code and keep local components consistent.

### Mobile
- React Native Paper as the initial React Native component library.
- Expo for native app development/build workflow.
- React Native Reanimated and Gesture Handler for interaction primitives.

React Native Paper follows Material Design conventions. Customize its theme to align with the Todo product rather than mixing multiple mobile component systems.

## Design principles
1. Consistency: common semantic tokens across platforms.
2. Accessibility: contrast, readable type, focus/pressed states and screen-reader labels.
3. Responsiveness: content adapts without horizontal overflow.
4. Reusability: components have clear variants and documented props.
5. Predictability: common actions behave consistently.
6. Colour with meaning: semantic colour roles, not random decoration.
7. Platform fit: web and mobile may use different layouts for the same task.

## Token categories
- Brand colours
- Neutral/background/surface colours
- Text and border colours
- Status colours: success, warning, danger, info
- Priority colours: low, medium, high, urgent
- Typography scale
- Spacing scale
- Radius scale
- Elevation/shadows
- Breakpoints (web)
- Motion durations and easing
- Component sizes and touch targets

## Component catalogue
Buttons, icon buttons, inputs, textareas, selects, checkboxes, radio controls, switches, date picker, dialog/modal, drawer/sheet, dropdown menu, tooltip, toast/snackbar, badges, avatars, cards, tabs, navigation, breadcrumbs (web), task item/card, priority badge, status badge, category chip, subtask list, empty state, loading skeleton, pagination, filter panel, search field and confirmation dialog.

## Colour system
Create semantic tokens such as:
- `brand`
- `brandForeground`
- `background`
- `surface`
- `surfaceMuted`
- `textPrimary`
- `textSecondary`
- `border`
- `success`
- `warning`
- `danger`
- `info`
- `priorityLow`
- `priorityMedium`
- `priorityHigh`
- `priorityUrgent`

Define light and dark themes. Check text/background contrast. Do not use raw hex values inside feature components; use tokens.

## Theming
- Web: CSS variables consumed by Tailwind and shadcn/ui theme configuration.
- Mobile: React Native Paper MD3 theme with matching semantic values.
- Keep source token values in `shared/DESIGN_TOKENS.md`; implement platform mappings in each platform.

## Governance
Before adding a component:
1. Check whether an existing component can support the use case.
2. Prefer a variant over a duplicate component.
3. Document variants, states and accessibility behaviour.
4. Add visual and interaction tests for complex components.
