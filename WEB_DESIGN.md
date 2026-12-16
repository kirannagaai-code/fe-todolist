# Web Design System (Phase 02)

Design system implemented in `src/styles/design-tokens.css` + `src/components/ui/`,
following `shared/DESIGN_TOKENS.md` and `shared/DESIGN_SYSTEM.md`.

## Token mapping

Semantic CSS variables (`:root` light, `.dark` dark) are exposed to Tailwind v4
through `@theme inline`, producing utilities such as `bg-primary`, `text-muted-foreground`,
`border-border`, `bg-priority-urgent/15`, `rounded-pill`, `shadow-card`,
`duration-fast` / `duration-standard` / `duration-emphasized`.

| Token | Light | Dark | Notes |
|---|---|---|---|
| background | `#F7F8FC` | `#0E1018` | app background |
| card / popover | `#FFFFFF` | `#151827` | surfaces |
| primary | `#6257E8` | `#7C72F0` | brand; dark value brightened for contrast |
| primary-strong | `#4940C8` | `#9A93F5` | hover emphasis (darker in light, lighter in dark) |
| secondary / muted | `#F0F2F8` | `#1D2130` | neutral surfaces |
| accent | `#EEEAFE` | `#262444` | selected surfaces |
| text / foreground | `#202338` | `#F2F4FB` | main text |
| muted-foreground | `#68708A` | `#9AA2BF` | supporting text |
| border / input | `#E2E5EF` | `#2A2F42` | |
| success / warning / destructive / info | spec values | contrast-tuned | status colours |
| priority-low…urgent | spec values | contrast-tuned | always paired with text labels |

Dark values are intentionally **not** inversions of the light palette (per
`DESIGN_TOKENS.md` guidance); status/priority colours are lightened on dark so
badge text on tinted backgrounds stays readable.

Theme switching: `useThemeStore` (Zustand) toggles `document.documentElement`
`data-theme` and the `.dark` class; Tailwind dark variant is
`@custom-variant dark (&:is(.dark *))`. Preference persists in `localStorage`.

## Component variants (`src/components/ui/`)

All components are source-managed (shadcn/ui pattern) on Radix primitives.
`cn()` from `src/lib/utils/cn.ts` merges classes.

- **Button** — variants `default | secondary | destructive | outline | ghost | link`;
  sizes `default | sm | lg | icon`; optional `loading` + `loadingText`
  (spinner, `aria-busy`, disabled). Default type is `button` (forms opt in with `type="submit"`).
- **Badge** — variants `default | secondary | outline | success | warning | danger |
  info | priorityLow | priorityMedium | priorityHigh | priorityUrgent`; pill radius.
- **Input / Textarea** — single style, `disabled` + `placeholder` + focus ring states.
- **Checkbox / Switch** — Radix; checked/unchecked/indeterminate (checkbox),
  pressed/disabled, visible focus ring.
- **Select** — trigger with chevron; placeholder until a value is set; portal content
  with label/items/separator; keyboard operable (Radix listbox behaviour).
- **Dialog** — overlay + centred card; `DialogTitle`/`DialogDescription` required for
  a11y; closes on Escape/overlay click; focus-trapped (Radix).
- **DropdownMenu** — trigger-as-child; content with label/item/separator;
  `align`/`side` position props.
- **Tabs** — list/trigger/content; active trigger gets `bg-background` + shadow.
- **Card** — card/header/title/description/content/footer; `shadow-card` elevation.
- **Skeleton** — pulse placeholder, `bg-muted`.
- **Avatar** — image + initials fallback (`bg-primary-soft text-primary`).
- **Separator** — horizontal/vertical, decorative by default.
- **Tooltip** — `TooltipProvider delayDuration=200`; informational hints only,
  never the sole access path to an action.
- **Toaster** — `sonner`, theme follows `useThemeStore`, `richColors`, bottom-right.

## Icon conventions

Lucide React: default size 16 (`size-4`), 20/24 for emphasis; `aria-hidden="true"`
on decorative icons, paired with a text label or `aria-label` when icon-only.

## Development showcase

`/dev/showcase` (dev builds only) renders every primitive with its main variants,
a theme toggle and a toast trigger: `npm run dev` then open
`http://localhost:5173/dev/showcase`.

## Known limitations

- Feature/domain components (TodoCard, filters, etc.) land in Phase 04.
- Bundle is not yet code-split; Phase 07 addresses it.
- shadcn CLI was not used; components were hand-written to the same API so the
  project stays free of generated-config drift.
