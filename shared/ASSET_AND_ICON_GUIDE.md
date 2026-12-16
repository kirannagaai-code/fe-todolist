# Asset and Icon Guide

## Icons
Use Lucide consistently:
- Web: `lucide-react`
- Mobile: `lucide-react-native` if compatible with the selected RN setup, otherwise use an agreed icon package with equivalent names.

Use icons with visible labels where meaning may be unclear. Icon-only controls require accessible labels.

## Illustrations
Use original or properly licensed open-source illustrations. Do not copy proprietary product illustrations or brand assets.

## Image handling
- Prefer local optimized assets for fixed illustrations.
- Use remote image URLs only when needed.
- Provide fallback states and accessibility text.
- Avoid large decorative images that reduce task-list usability.

## Assets folder convention
Each platform may keep its own assets:
- `web/public/assets/`
- `mobile/assets/`

Shared source illustrations may be stored in a root `assets/` folder if the project later needs them. Confirm licensing before use.
