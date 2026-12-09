# Research: Create an Account Screen (Phone / Email)

**Feature**: `002-create-account-screen` | **Date**: 2026-12-09

Owner's constraints for this plan: existing stack and shared components only; no new
dependencies unless truly needed; validation rules as plain, testable functions; phone and email
checked for format only; no backend, no routing.

## R1. Where validation lives

- **Decision**: Pure functions in `src/screens/create-account/validation.ts`:
  `normalizePhone`, `validatePhone`, `validateEmail`, `formatPhoneForDisplay`, plus an
  `errorMessages` map. No React and no DOM in this file.
- **Rationale**: Owner asked for plain, testable rules. Pure functions are unit-tested directly
  with a table of inputs, separately from the UI.
- **Alternatives considered**: a form library (react-hook-form, Formik) or a schema library
  (zod, yup). Rejected: new dependencies for two fields; Constitution V.

## R2. Phone format rule

- **Decision**: Remove spaces, dashes, dots and brackets. Then strip one prefix in this order:
  `+966`, `00966`, or a single leading `0` (only when 10 digits remain). The rest must match
  9 digits starting with `5` (`/^5\d{8}$/`). The normalized value is the 9 digits; it is shown as
  `+966 5X XXX XXXX`.
- **Rationale**: Matches the spec (FR-007) and Saudi mobile numbering (05X XXX XXXX locally,
  +966 5X XXX XXXX internationally). Format only, as the owner asked; no carrier or existence
  check.
- **Alternatives considered**: `libphonenumber-js` (a dependency; overkill for one country).
  Accepting `966…` without `+` or `00` (ambiguous; not in the spec).

## R3. Email format rule

- **Decision**: Trim, then match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`: one `@`, something before it,
  a domain with at least one dot, no spaces.
- **Rationale**: Simple, readable, and matches FR-008. Full RFC 5322 validation is unnecessary
  for a format hint; the real check is the code sent by email later.
- **Alternatives considered**: the browser's `type="email"` validation (its UI cannot be styled
  to the design and differs across browsers; the form uses `noValidate` and the field keeps
  `type="email"` only for the mobile keyboard).

## R4. Form state and submit flow

- **Decision**: A small custom hook `useCreateAccountForm` in
  `src/screens/create-account/useCreateAccountForm.ts`, built on `useState`/`useRef`. It holds the
  method, a value per method, which methods have had a submit attempt, the status
  (`idle` | `submitting` | `success`) and the submitted request. Submit is a `<form onSubmit>`
  so Enter works. The simulated send is a `setTimeout` of `SIMULATED_SEND_MS = 1000`, cleared on
  method switch, edit and unmount.
- **Rationale**: Keeps the screen component presentational (Constitution II) and the logic
  testable through the screen with fake timers. No reducer library needed.
- **Alternatives considered**: `useReducer` (fine too, but more ceremony for 5 fields of
  state); a fake API module with a Promise (no backend exists; a timer is enough and easier to
  control in tests).

## R5. Re-validation timing

- **Decision**: Validate on submit. After a submit attempt for a method, re-validate that
  method's value on every change, so the error disappears as soon as the value is valid
  (FR-009). Errors are derived from the value plus the "attempted" flag, not stored, so they
  can never go stale. Switching method shows only that method's errors (FR-006).
- **Rationale**: The common "validate on submit, then live" pattern avoids shouting errors while
  the user is still typing the first time.

## R6. Focus on error and announcements

- **Decision**:
  - On an invalid submit, focus the invalid input (FR-011). This needs a `ref` to the input
    inside `InputField`. React 19 passes `ref` as a normal prop, and `InputField` already spreads
    the remaining props onto `<input>`, so only its prop type changes: `InputFieldProps` extends
    `ComponentPropsWithRef<'input'>` instead of `InputHTMLAttributes`. Covered by a new
    InputField test.
  - Errors are already linked with `aria-describedby` and `aria-invalid` (feature 001), so moving
    focus makes screen readers read the error.
  - The confirmation is rendered in a `role="status"` region (polite live region) that is
    always present, so its text is announced when it appears (FR-013).
- **Alternatives considered**: `document.getElementById` focus (works, but bypasses React);
  `role="alert"` on each error (would announce every keystroke while re-validating).

## R7. Default view without routing

- **Decision**: `App.tsx` renders `CreateAccountScreen` by default. The component preview stays
  available when the URL has `?preview` (a single `URLSearchParams` check, not a router), and is
  loaded with `React.lazy` so it is not in the main bundle.
- **Rationale**: Spec assumption: the screen becomes the default view and the preview remains
  for developers. Routing is out of scope, and a query-string check adds no dependency.
- **Alternatives considered**: removing the preview (loses the review tool from 001); a router
  (out of scope).

## R8. Icons

- **Decision**: Move `src/preview/icons.tsx` to `src/components/icons.tsx` and import it from
  both the preview and the screen. No change to the SVG files.
- **Rationale**: A screen must not depend on the preview folder; the icons are shared UI.

## R9. Layout with existing tokens

- **Decision**: Reuse the layout proven by the preview's composition sample (feature 001,
  checked against Figma at 375px): full width on mobile, `md:max-w-sm` centered column above
  that; TopBar + StepProgress block with gap 2; heading block gap 3; content `px-4 pt-2`; upper
  form group gap 6; 72px (`gap-18`) between form and alternatives, which comes from the Figma
  frame's fixed 480px content height. Prefix field `w-34` (136px; Figma 135px, 4px grid).
- **Rationale**: Every value already exists as a token or on the 4px scale; no new values.

## R10. Email mode layout (not in the Figma frame)

- **Decision**: In Email mode, one full-width InputField with placeholder "Email address",
  `aria-label="Email address"`, `type="email"`, `autoComplete="email"`, in the same position as
  the phone row. Flagged for designer confirmation.
- **Rationale**: The frame only shows Phone mode. Mirroring the phone field (no border label,
  placeholder only) keeps the layout stable when switching.

## R11. Confirmation look (not in the Figma frame)

- **Decision**: A block below the button: `rounded-sm bg-overlay-action p-4 text-body-m
  text-text-primary`, text "We've sent a verification code to {value}." (simulated). Marked
  provisional for the designer.
- **Rationale**: Uses existing tokens only. The green token (#249F58) is 3.4:1 on white, below
  4.5:1 for text, so it is not used for the message text.

## R12. Testing

- **Decision**: `validation.test.ts` (table-driven unit tests for every valid and invalid input
  listed in the spec) and `CreateAccountScreen.test.tsx` (behavior: default phone mode, switching
  keeps values, errors and focus on submit, live re-validation, Enter submits, loading blocks
  double submit, confirmation text, switching clears confirmation). Vitest fake timers with
  `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })`. Plus one InputField test for ref
  forwarding.
- **Rationale**: Constitution III: logic and forms are tested; visuals are checked against Figma.
