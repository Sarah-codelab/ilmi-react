# Implementation Plan: Create an Account Screen (Phone / Email)

**Branch**: `002-create-account-screen` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-create-account-screen/spec.md`

**Design source**: Figma `UI-ilmi-app (EXT) Final 1 (Copy)`, frame `2341:12062`.

## Summary

Build step 1 of sign-up, "Create an account", as the app's default view, composed only from the
shared components and tokens of feature 001. Phone (default) and Email modes switch with the
SegmentedControl and keep their values. Validation is format-only and written as plain functions
(`validation.ts`) with table-driven unit tests. A small hook manages the form: validate on submit,
then live; focus the invalid field; a simulated 1-second send with the Button's loading state;
then an announced confirmation. No backend, no routing, no new dependencies. The component
preview stays available at `?preview`.

## Technical Context

**Language/Version**: TypeScript ~6.0 (strict), React 19.3

**Primary Dependencies**: Existing only: Vite 8, Tailwind CSS 4.3, shared components in
`src/components/ui`. No new runtime or dev dependencies.

**Storage**: N/A (in-memory state only)

**Testing**: Vitest + React Testing Library + user-event (already installed); fake timers for the
simulated send.

**Target Platform**: Modern browsers, mobile-first at 375px, usable from 320px to desktop.

**Project Type**: Single-page web application (frontend only)

**Performance Goals**: Screen interactive in under 2s on a mid-range phone; the preview is
lazy-loaded so it does not add to the main bundle.

**Constraints**: No hardcoded design values; WCAG 2.1 AA; format-only validation; no backend,
no routing, no new dependencies.

**Scale/Scope**: 1 screen, 1 hook, 1 validation module, ~2 test files plus 1 added InputField test.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Plan compliance | Status |
|---|---|---|
| I. Type-Safe by Default | Typed validation API, hook return type and `SignUpMethod` union; no `any` | ✅ Pass |
| II. Component-Driven UI | Screen composes only shared components; logic in a hook and pure functions; each file well under 200 lines; icons moved to a shared location | ✅ Pass |
| III. Tested Logic & Forms | Table-driven tests for validation; behavior tests for the form flow; InputField ref test; visuals checked against Figma | ✅ Pass |
| IV. Accessible & Mobile-First | Focus to invalid field, `aria-invalid` + `aria-describedby` errors, `role="status"` confirmation, keyboard-operable switch, 375px-first layout | ✅ Pass |
| V. Simplicity & Minimal Dependencies | No form, schema, phone or router library; one query-string check instead of routing | ✅ Pass |
| VI. Figma as Source of Truth | Figma frame read via MCP in feature 001 and re-read before building; existing tokens only; two states not in Figma (email mode, confirmation) flagged provisional | ✅ Pass |
| Workflow | Feature branch; commit after each finished unit (validation, shared changes, hook + screen, app entry) | ✅ Pass |

**Post-design re-check**: still passes. The one shared-component change (InputField accepts
`ref`) is a type-only widening with a new test and an updated 001 contract; not a violation.

## Project Structure

### Documentation (this feature)

```text
specs/002-create-account-screen/
├── plan.md
├── research.md          # R1–R12
├── data-model.md        # rules, examples, state and transitions
├── quickstart.md        # V1–V12
├── contracts/
│   └── create-account.md
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks (not created here)
```

### Source Code (repository root)

```text
src/
├── App.tsx                                # CreateAccountScreen by default; lazy PreviewPage at ?preview
├── components/
│   ├── icons.tsx                          # moved from src/preview/icons.tsx
│   └── ui/
│       ├── InputField.tsx                 # props widened to accept ref
│       └── InputField.test.tsx            # + ref test
├── screens/
│   └── create-account/
│       ├── validation.ts                  # pure rules (R1–R3)
│       ├── validation.test.ts
│       ├── useCreateAccountForm.ts        # state, submit flow, simulated send (R4–R5)
│       ├── CreateAccountScreen.tsx        # layout from shared components (R9)
│       └── CreateAccountScreen.test.tsx   # behavior tests (R12)
└── preview/
    ├── (icons.tsx removed; sections import ../components/icons)
    └── ...
```

**Structure Decision**: Screens live in `src/screens/<screen>/`, next to their logic and tests,
separate from shared UI in `src/components/`. This is the first screen and sets the pattern for
the next ones.

## Implementation Order (for /speckit-tasks)

1. **Validation** (pure functions + table tests), from data-model.md.
2. **Shared changes**: move icons; widen InputField props to accept `ref` + test; update the 001
   contract.
3. **Form hook + screen**, tests first (behavior with fake timers).
4. **App entry**: screen as default view; lazy preview at `?preview`.
5. **Validation**: Figma side-by-side at 375px (re-read frame via Figma MCP), keyboard,
   responsive, raw-value scan; quickstart V1–V12.

Commit after each step.

## Complexity Tracking

No constitution violations; nothing to justify.
