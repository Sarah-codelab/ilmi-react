# Data Model: Design Tokens & Shared Components Foundation

This feature has no stored data. Its "entities" are design tokens, component variants and
component states. This file is the token catalog: every value below MUST appear in the
`@theme` block of `src/index.css`, and nothing outside it may be used for color, type,
spacing or radius.

## Design token

| Field | Description |
|---|---|
| `name` | CSS variable in `@theme` (e.g. `--color-text-primary`) |
| `utility` | Tailwind class it produces (e.g. `text-text-primary`, `bg-text-primary`) |
| `figmaSource` | Figma variable name, or `frame value` when Figma has no variable |
| `value` | Exact value copied from Figma |
| `status` | `figma` (confirmed) or `provisional` (derived, awaiting designer confirmation) |

**Validation rules**: values are identical to Figma (SC-001); each Figma variable used by the
frame appears exactly once; provisional tokens are labeled as such on the preview page.

### Colors — palette

| Token | Value | Figma source |
|---|---|---|
| `--color-white` | #FFFFFF | `White` |
| `--color-neutral-black` | #07172D | `color/neutral/black` |
| `--color-neutral-600` | #4B5362 | `color/neutral/600` |
| `--color-lavender-400` | #9D6AB9 | `color/lavender/400` |
| `--color-seablue-300` | #67D3EE | `color/seablue/300` |
| `--color-darkblue-100` | #C0CED8 | `color/dark blue/100` |
| `--color-darkblue-700` | #07172D | `color/dark blue/700` |
| `--color-green` | #249F58 | `Green` |
| `--color-transparent` | transparent | (utility support) |

### Colors — semantic

| Token | Value | Figma source |
|---|---|---|
| `--color-text-primary` | #07172D | `colors/text/textPrimary` |
| `--color-text-secondary` | #4B5362 | `colors/text/textSecondary` |
| `--color-text-action` | #022B4B | `colors/text/textActionPrimary` |
| `--color-icon-action` | #022B4B | `colors/icon/iconAction` |
| `--color-icon-secondary` | #9298A5 | `colors/icon/iconSecondary` |
| `--color-icon-inverted` | #FFFFFF | `colors/icon/iconPrimaryInverted` |
| `--color-surface-primary` | #FFFFFF | `colors/surface/surfacePrimary` |
| `--color-border-secondary` | #DADDE3 | `colors/border/borderSecondaryDefault` |
| `--color-button-text-social` | #121212 | `button-general-text` |
| `--color-overlay-action` | rgba(2,43,75,0.10) | frame value (icon button, segmented track) |
| `--color-track-inactive` | rgba(7,23,45,0.08) | frame value (StepProgress inactive) |
| `--color-border-outline` | rgba(7,23,45,0.25) | frame value (outline button border) |
| `--color-error` | #D92D20 | **provisional** (no error state in frame) |

### Typography

| Token | Value | Figma source |
|---|---|---|
| `--font-sans` | Arial, Helvetica, sans-serif | `body/*` (Arial) |
| `--font-heading` | "Readex Pro", Arial, sans-serif | Loew Next Arabic ExtraBold → **free fallback, swap point** |
| `--font-label` | "Inter", Arial, sans-serif | Inter Semi Bold (social buttons) |
| `--text-body-s` | 12px / 16px | `body/S/regular` |
| `--text-body-m` | 14px / 20px | `body/M/regular` |
| `--text-body-l` | 16px / 24px | `body/L/regular` |
| `--text-heading-l` | 24px / 1.1, −0.96px | "Join our community" |
| `--text-title-m` | 14px / 20px | top bar title, primary button label (uppercase in component) |
| `--text-label-m` | 14px / 1, −0.56px | segmented control labels |
| `--text-label-s` | 12px / 20px | text-link label (uppercase + underline in component) |
| `--text-label-social` | 14px / normal | Apple / Google labels (weight 600) |

### Spacing (Tailwind numeric scale, `--spacing: 4px`)

| Figma variable | Value | Utility step |
|---|---|---|
| `spacing/spacingNone` | 0 | `0` |
| `spacing/spacingXs`, `spacing/half` | 4 | `1` |
| `spacing/spacingS` | 8 | `2` |
| `spacing/spacingM` | 12 | `3` |
| `spacing/spacingL`, `spacing/3` | 16 | `4` |
| `spacing/spacing2Xl` | 24 | `6` |

Component sizes on the same grid: 6px → `1.5`, 20px → `5`, 24px → `6`, 40px → `10`,
56px → `14`.

### Radius

| Token | Value | Figma source |
|---|---|---|
| `--radius-xs` | 8px | `radius/xSmall` |
| `--radius-sm` | 12px | `radius/radiusS`, `radius/small` |
| `--radius-md` | 16px | `radius/radiusM` |
| `--radius-full` | 9999px | `radius/radiusFull` (200), pill radii 48/100 |

### Effects

| Token | Value | Figma source |
|---|---|---|
| `--shadow-segment` | 0 5px 5px rgba(2,43,75,0.06) | selected segment drop shadow |
| `--blur-glass` | 15px | icon button / segmented track backdrop blur |

## Component variant & state

| Component | Variants | States |
|---|---|---|
| Button | `primary`, `outline`, `text-link`; `fullWidth` on/off | default, hover*, pressed*, focus-visible, disabled*, loading* |
| IconButton | — | default, hover*, pressed*, focus-visible, disabled* |
| InputField | with/without start slot, end slot, required marker, helper, counter | default, focused, filled, error*, disabled* |
| SegmentedControl | 2+ options, with/without icons | selected / unselected per option, focus-visible |
| StepProgress | any `total` ≥ 1 | per segment: active (≤ current) / inactive |
| TopBar | left action, right action, both, none | — (inherits IconButton states) |

\* provisional styling (see research R5), confirmed with the designer on the preview page.

### State rules (tested logic)

- **Button**: `disabled` or `loading` → click handler never fires; `loading` sets
  `aria-busy="true"` and keeps the accessible name.
- **InputField**: `error` present → field gets `aria-invalid="true"`, error text replaces helper
  text and is linked with `aria-describedby`; `maxLength` + `showCounter` → counter shows
  `current/max` and updates as the user types; `disabled` → input not editable.
- **SegmentedControl**: exactly one option selected; if `value` is missing or unknown, the first
  option is selected; arrow keys move selection (radio-group pattern) and call `onChange`.
- **StepProgress**: `current` is clamped to `[1, total]`; `total` < 1 is treated as 1; segments
  1..current are active.
- **TopBar**: left/right actions render only when provided; the title stays centered either way.
