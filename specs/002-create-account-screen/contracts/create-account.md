# Contract: Create an Account Screen

## Validation module — `src/screens/create-account/validation.ts`

Pure functions, no React or DOM. Rules and examples: [data-model.md](../data-model.md).

```ts
export type SignUpMethod = 'phone' | 'email'
export type FieldError = 'required' | 'invalid'

export function normalizePhone(raw: string): string | null      // 9 national digits or null
export function validatePhone(raw: string): FieldError | null
export function formatPhoneForDisplay(national: string): string // "+966 51 234 5678"
export function validateEmail(raw: string): FieldError | null
export function normalizeEmail(raw: string): string              // trimmed

export const errorMessages: Record<SignUpMethod, Record<FieldError, string>>
```

## Form hook — `src/screens/create-account/useCreateAccountForm.ts`

```ts
export const SIMULATED_SEND_MS = 1000

export interface CodeRequest { method: SignUpMethod; value: string }

export function useCreateAccountForm(): {
  method: SignUpMethod
  setMethod: (method: SignUpMethod) => void      // keeps values; cancels submit; clears request
  value: string                                  // value of the current method
  setValue: (value: string) => void              // edits current method; cancels submit; clears request
  error: string | null                           // message for the current method, or null
  status: 'idle' | 'submitting' | 'success'
  request: CodeRequest | null
  submit: () => boolean                          // false when invalid (caller focuses the field)
}
```

## Screen — `src/screens/create-account/CreateAccountScreen.tsx`

```ts
export function CreateAccountScreen(): JSX.Element   // no props in this feature
```

Composition (Figma `2341:12062`, all from `src/components/ui`):

| Element | Component and key props |
|---|---|
| Header | `TopBar title="Create an account"`, `leftAction` = `IconButton label="Go back"`, `rightAction` = `IconButton label="Close"` (inert) |
| Progress | `StepProgress total={4} current={1} label="Sign-up progress"` |
| Heading | `h2` "Join our community", subtitle `p` (tokens `font-heading text-heading-l text-text-action`, `text-body-l text-neutral-600`) |
| Method | `SegmentedControl label="Sign-up method"` options Email / Phone with icons |
| Phone mode | `InputField label="Prefix" readOnly defaultValue="+966"` (flag start slot, arrow end slot, `w-34`) + `InputField aria-label="Phone number" placeholder="Phone number" inputMode="tel" autoComplete="tel-national"` |
| Email mode | `InputField aria-label="Email address" placeholder="Email address" type="email" autoComplete="email"` |
| Submit | `Button type="submit" fullWidth loading={status==='submitting'}` "Confirm and send a code" |
| Confirmation | `role="status"` region; text when `status==='success'` (provisional look, research R11) |
| Alternatives | "or continue with", `Button variant="outline"` Apple / Google (inert) |
| Log in | "Already have an account?", `Button variant="text-link"` "Log in" (inert) |

The form uses `<form noValidate onSubmit>`, so Enter in a field submits (FR-014).

## Shared component change — `InputField`

`InputFieldProps` extends `ComponentPropsWithRef<'input'>` (was `InputHTMLAttributes`) so
screens can pass `ref` to focus the input (React 19 ref-as-prop; no `forwardRef`). Behavior is
otherwise unchanged. The 001 contract (`specs/001-design-tokens-components/contracts/components.md`)
is updated to match.

## Shared icons — `src/components/icons.tsx`

Moved from `src/preview/icons.tsx`; same exports (`ArrowLeftIcon`, `CloseIcon`, `EmailIcon`,
`PhoneIcon`, `ArrowDownIcon`, `LoginIcon`, `AppleIcon`, `GoogleIcon`, `FlagSaIcon`).

## App entry — `src/App.tsx`

Renders `CreateAccountScreen`; renders the lazily loaded `PreviewPage` when
`new URLSearchParams(location.search).has('preview')`.
