# UI Contract: Shared Components

Public props of each shared component in `src/components/ui/`. Screens MUST use components only
through these props. Every component also accepts `className` for layout-only adjustments
(margin, width, grid placement), never for overriding design tokens.

Figma references are nodes in frame `2341:12062`.

## Button — `src/components/ui/Button.tsx`

Figma: primary `2341:12253`, outline `2341:12261` / `2341:12265`, text-link `2341:12268`.

```ts
type ButtonVariant = 'primary' | 'outline' | 'text-link'

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant        // default 'primary'
  children: React.ReactNode      // label text
  leadingIcon?: React.ReactNode  // e.g. Apple logo, login icon
  trailingIcon?: React.ReactNode
  fullWidth?: boolean            // default false
  loading?: boolean              // default false; blocks clicks, sets aria-busy
  type?: 'button' | 'submit' | 'reset' // default 'button'
}
```

| Variant | Look (from Figma) |
|---|---|
| primary | `bg-seablue-300`, label `text-title-m font-heading uppercase text-text-primary`, min height 56, `rounded-sm`, px 24 |
| outline | 1px `border-border-outline`, height 56, `rounded-sm`, gap 16, label `text-label-social font-label` |
| text-link | no background, min height 40, gap 8, label `text-label-s font-heading uppercase underline text-text-action`, icon 18 |

## IconButton — `src/components/ui/IconButton.tsx`

Figma: `2341:12168` (back), `2341:12176` (close).

```ts
interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: React.ReactNode   // 20–24px icon
  label: string           // required accessible name (aria-label), e.g. "Go back"
}
```

Look: 40 × 40, `rounded-full`, `bg-overlay-action`, `backdrop-blur-glass`, padding 8.

## InputField — `src/components/ui/InputField.tsx`

Figma: `2341:12205` (Prefix, with start slot and dropdown), `2341:12223` (Phone number).

```ts
interface InputFieldProps extends Omit<React.ComponentPropsWithRef<'input'>, 'size'> {
  label?: string              // shown on the top border; also the accessible label
  startSlot?: React.ReactNode // e.g. flag icon
  endSlot?: React.ReactNode   // e.g. dropdown arrow, clear button
  helperText?: string
  error?: string              // replaces helperText, sets aria-invalid
  showCounter?: boolean       // requires maxLength; shows "n/max"
  required?: boolean          // shows the asterisk marker
}
```

Look: `bg-surface-primary`, 1px `border-border-secondary`, `rounded-sm`, padding 16, height 56,
text `text-body-l text-text-primary`; label `text-body-s text-text-secondary` on a
`bg-surface-primary` chip, offset 12 from the left and centered on the top border; helper row
below with gap 4. When no `label` is given, an `aria-label` MUST be passed.

Controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) use are both supported.
`ref` is passed to the `<input>` (added in feature 002 so screens can focus a field with an error).
A selector look (Prefix) is an `InputField` with `readOnly` + `endSlot` arrow, or the screen
wraps it in its own picker later.

## SegmentedControl — `src/components/ui/SegmentedControl.tsx`

Figma: `2341:12191`.

```ts
interface SegmentedOption<T extends string> {
  value: T
  label: string
  icon?: React.ReactNode
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  value?: T                         // controlled; falls back to first option
  defaultValue?: T                  // uncontrolled
  onChange?: (value: T) => void
  label: string                     // accessible group name, e.g. "Sign-up method"
  className?: string
}
```

Look: track `bg-overlay-action backdrop-blur-glass rounded-md p-1`; segment height 56,
`rounded-sm`, gap 8, label `text-label-m font-heading text-text-action`; selected segment
`bg-surface-primary shadow-segment`. Semantics: `role="radiogroup"` with `role="radio"` +
`aria-checked` per segment; arrow keys move selection.

## StepProgress — `src/components/ui/StepProgress.tsx`

Figma: `2341:12179`.

```ts
interface StepProgressProps {
  total: number     // number of steps (≥ 1)
  current: number   // 1-based; clamped to [1, total]
  label?: string    // accessible name, default "Progress"
  className?: string
}
```

Look: row of equal segments, gap 4, height 6, `rounded-full`; active `bg-lavender-400`,
inactive `bg-track-inactive`. Semantics: `role="progressbar"` with `aria-valuemin=1`,
`aria-valuemax={total}`, `aria-valuenow={current}`, `aria-valuetext="Step 1 of 4"`.

Pure helper exported for tests: `getSegments(total, current): boolean[]` in
`src/components/ui/getSegments.ts`.

## TopBar — `src/components/ui/TopBar.tsx`

Figma: `2341:12167` ("Bars / Top Bar / Normal / Links").

```ts
interface TopBarProps {
  title: string
  leftAction?: React.ReactNode   // usually <IconButton icon={arrowLeft} label="Go back" />
  rightAction?: React.ReactNode  // usually <IconButton icon={close} label="Close" />
  className?: string
}
```

Look: full width, height 56, px 16, py 8; flex row with a 40 × 40 (`size-10`) slot on each side,
filled by an empty placeholder when an action is missing, so the title stays centered; title `text-title-m font-heading uppercase
text-text-action`, single line with ellipsis. Rendered as `<header>` with the title in an `<h1>`.
