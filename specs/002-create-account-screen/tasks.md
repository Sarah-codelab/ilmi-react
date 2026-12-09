---

description: "Task list for the Create an Account screen (Phone / Email)"
---

# Tasks: Create an Account Screen (Phone / Email)

**Input**: Design documents from `/specs/002-create-account-screen/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/create-account.md,
quickstart.md

**Tests**: Included. The spec (FR-016) and Constitution III require tests for validation and the
form flow. Visuals are checked against Figma, not tested.

**Organization**: Tasks are grouped by user story so each can be built and checked on its own.

**Figma**: file key `tNKfEg8qLvqUIf01XvA0Wb`, frame `2341:12062`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on unfinished tasks)
- **[Story]**: US1 (phone), US2 (email and switching), US3 (Figma match)

## Path Conventions

Screen code in `src/screens/create-account/`, shared UI in `src/components/` (plan.md › Project
Structure). Tests sit next to the code.

---

## Phase 1: Setup

**Purpose**: Make the icons shared so a screen can use them.

- [X] T001 Move src/preview/icons.tsx to src/components/icons.tsx with `git mv` (same exports; the `../assets/icons/` image paths stay valid from the new folder) and update the imports in every file under src/preview/sections/ (research R8)

**Checkpoint**: `npm run lint`, `npm run build`, `npm run test` pass; `/` still shows the preview. Commit: `refactor: move icons to shared components`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: InputField ref support, the static screen shell, and the app entry, used by every story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T002 [P] Add a test to src/components/ui/InputField.test.tsx that passes a `ref` (from `createRef<HTMLInputElement>()`) and asserts `ref.current` is the input and can be focused
- [X] T003 Widen `InputFieldProps` to extend `ComponentPropsWithRef<'input'>` (omit `size`) in src/components/ui/InputField.tsx so `ref` reaches the `<input>` through the existing props spread; make T002 pass (research R6)
- [X] T004 [P] Update the InputField section of specs/001-design-tokens-components/contracts/components.md to say it accepts `ref` (contracts/create-account.md › Shared component change)
- [X] T005 Create src/screens/create-account/CreateAccountScreen.tsx with the static layout from contracts/create-account.md › Screen (TopBar with inert back/close IconButtons, StepProgress 4/1, heading and subtitle, an empty `<form noValidate>` placeholder area, "or continue with", inert Apple/Google outline Buttons, "Already have an account?" and inert "Log in" text-link) using the spacing in research R9 and icons from src/components/icons.tsx
- [X] T006 Update src/App.tsx to render `CreateAccountScreen` by default and a `React.lazy` `PreviewPage` inside `Suspense` when `new URLSearchParams(window.location.search).has('preview')` (research R7)

**Checkpoint**: `/` shows the static screen; `/?preview` shows the preview; all gates pass. Commit: `feat: add create account screen shell and inputfield ref`.

---

## Phase 3: User Story 1 - Request a code with a phone number (Priority: P1) 🎯 MVP

**Goal**: Phone mode works end to end: validation, errors, focus, simulated send, confirmation.

**Independent Test**: On `/`, submit empty and invalid numbers (errors, focus), then
`0512345678` (loading, then confirmation naming `+966 51 234 5678`) — quickstart V1–V3, V6.

### Tests for User Story 1

> Write these first and confirm they fail.

- [X] T007 [P] [US1] Write table-driven tests in src/screens/create-account/validation.test.ts for `normalizePhone`, `validatePhone` and `formatPhoneForDisplay`, covering every example in data-model.md › PhoneNumber (PhoneNumber.raw → PhoneNumber.national, validation table) and the display format
- [X] T008 [P] [US1] Write behavior tests in src/screens/create-account/CreateAccountScreen.test.tsx with Vitest fake timers and `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })`: Phone selected by default; empty submit shows the `phone.required` message from data-model.md › Error messages and focuses the phone input; `412345678` shows `phone.invalid`; after a failed submit the error clears as soon as the value becomes valid; Enter submits; a valid submit shows the button busy, ignores a second submit, and after `SIMULATED_SEND_MS` shows the confirmation in a `status` region naming `+966 51 234 5678`; editing the value clears the confirmation

### Implementation for User Story 1

- [X] T009 [US1] Implement `SignUpMethod`, `FieldError`, `normalizePhone`, `validatePhone`, `formatPhoneForDisplay` and `errorMessages.phone` in src/screens/create-account/validation.ts per data-model.md › PhoneNumber (PhoneNumber.national normalization steps) and › Error messages; pure functions only; make T007 pass
- [X] T010 [US1] Implement `useCreateAccountForm` and `SIMULATED_SEND_MS` in src/screens/create-account/useCreateAccountForm.ts per contracts/create-account.md › Form hook, holding data-model.md › CreateAccountFormState (CreateAccountFormState.method, .values, .attempted, .status, .request) with the derived error rule; the phone path produces CodeRequest.value via `formatPhoneForDisplay`; follow data-model.md › State transitions for submit, edit and timer cleanup (clear the timeout on edit and unmount)
- [X] T011 [US1] Wire phone mode into src/screens/create-account/CreateAccountScreen.tsx: `onSubmit` calls `submit()` and focuses the phone input via `ref` when it returns false; Prefix field (read-only +966, flag and arrow slots, `w-34`) and Phone number field with `value`, `onChange`, `error`, `inputMode="tel"`, `autoComplete="tel-national"`; submit Button with `loading`; an always-present `role="status"` region showing the confirmation (provisional look, research R11); make T008 pass

**Checkpoint**: Phone flow works and its tests pass. Commit: `feat: phone sign-up with validation`.

---

## Phase 4: User Story 2 - Switch to email and request a code (Priority: P1)

**Goal**: Email/Phone switching works, keeps values, and email has its own validation and confirmation.

**Independent Test**: Select Email, submit empty, `name@`, then `name@example.com`; switch back
and forth and confirm values are kept and errors stay with their method — quickstart V4, V5.

### Tests for User Story 2

- [ ] T012 [P] [US2] Add table-driven tests to src/screens/create-account/validation.test.ts for `validateEmail` and `normalizeEmail`, covering every example in data-model.md › EmailAddress (EmailAddress.raw → EmailAddress.normalized, validation table)
- [ ] T013 [P] [US2] Add behavior tests to src/screens/create-account/CreateAccountScreen.test.tsx: selecting Email (click and ArrowLeft) shows one "Email address" field and hides the phone fields; values are kept per method when switching back and forth; a phone error is not shown in email mode; empty and `name@` submits show `email.required` / `email.invalid` and focus the email input; `name@example.com` leads to a confirmation naming the address; switching method clears a confirmation and cancels a pending send

### Implementation for User Story 2

- [ ] T014 [US2] Add `validateEmail`, `normalizeEmail` and `errorMessages.email` to src/screens/create-account/validation.ts per data-model.md › EmailAddress (EmailAddress.normalized) and › Error messages; make T012 pass
- [ ] T015 [US2] Extend src/screens/create-account/useCreateAccountForm.ts with `setMethod` and the email path per data-model.md › State transitions (keep CreateAccountFormState.values per method, show only the current method's error, cancel the timer and clear CreateAccountFormState.request on switch); email produces CodeRequest.value via `normalizeEmail`
- [ ] T016 [US2] Wire the SegmentedControl (Email / Phone with icons, label "Sign-up method") and the Email mode field (`aria-label` and placeholder "Email address", `type="email"`, `autoComplete="email"`, `ref` for focus) into src/screens/create-account/CreateAccountScreen.tsx (research R10); make T013 pass

**Checkpoint**: Both methods work; all tests pass. Commit: `feat: email sign-up and method switching`.

---

## Phase 5: User Story 3 - Screen matches the Figma design (Priority: P2)

**Goal**: The screen is visually identical to the Figma frame at 375px and fits all widths.

**Independent Test**: 375px screenshot side by side with Figma; no overflow from 320 to 1280px — quickstart V8, V9, V11.

- [ ] T017 [US3] Re-read Figma frame `2341:12062` with the Figma MCP (`get_design_context` with screenshot) and compare it with a 375px screenshot of `/` (headless Chrome renders below 504px only inside a 375px iframe); fix any difference in src/screens/create-account/CreateAccountScreen.tsx using existing tokens only
- [ ] T018 [P] [US3] Check 320, 768 and 1280px for horizontal overflow (quickstart V11) and fix in src/screens/create-account/CreateAccountScreen.tsx if needed
- [ ] T019 [P] [US3] Search src/screens for `#[0-9a-fA-F]{3,8}`, `rgb(`, `[0-9]px` and `-[` outside comments and prose (quickstart V9); replace any match with a token in src/screens/create-account/CreateAccountScreen.tsx

**Checkpoint**: Screen matches Figma at 375px. Commit: `fix: align create account screen with figma` (only if changes were needed).

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T020 Run the keyboard and screen-reader checks (quickstart V10): tab order through the whole screen, focus moves to the invalid field, errors linked to fields, confirmation in a live region; fix in src/screens/create-account/CreateAccountScreen.tsx
- [ ] T021 [P] Update README.md: `/` is the Create an account screen, the preview is at `/?preview`, screens live in `src/screens/`, and the provisional email-mode and confirmation looks await the designer
- [ ] T022 Run `npm run lint`, `npm run build`, `npm run test` and quickstart V1–V12; record results in specs/002-create-account-screen/validation.md

**Checkpoint**: All gates pass. Commit: `docs: validation results for create account screen`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: none.
- **Foundational (Phase 2)**: after Setup (the shell uses the shared icons). Blocks all stories.
- **US1 (Phase 3)**: after Foundational.
- **US2 (Phase 4)**: after US1, because it extends the same validation module, hook and screen file.
  Its tests (T012, T013) can be written once US1's files exist.
- **US3 (Phase 5)**: after US1 and US2 (it reviews the finished screen).
- **Polish (Phase 6)**: after US3.

### Within Each Story

- Tests before implementation.
- validation.ts → useCreateAccountForm.ts → CreateAccountScreen.tsx.
- T002 before T003; T005 before T006.

### Parallel Opportunities

- Phase 2: T002 and T004 together; T005 alongside T002–T004.
- US1: T007 and T008 together.
- US2: T012 and T013 together.
- US3: T018 and T019 together.
- Polish: T021 alongside T020.

---

## Parallel Example: User Story 1

```bash
Task: "Write phone validation tests in src/screens/create-account/validation.test.ts"
Task: "Write phone flow behavior tests in src/screens/create-account/CreateAccountScreen.test.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "Add email validation tests to src/screens/create-account/validation.test.ts"
Task: "Add switching and email flow tests to src/screens/create-account/CreateAccountScreen.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Phase 1 → Phase 2 (shell and app entry).
2. Phase 3: phone flow.
3. **Stop and validate**: quickstart V1–V3, V6, then commit.

### Incremental Delivery

1. Setup + Foundational → static screen at `/`, preview at `/?preview`.
2. US1 → phone sign-up works.
3. US2 → email and switching.
4. US3 → Figma match and responsive check.
5. Polish → keyboard, README, validation record.

---

## Notes

- No new dependencies (owner's constraint and Constitution V).
- Validation rules stay pure functions in validation.ts; format checks only.
- No backend calls and no routing; back, close, Apple, Google and Log in stay inert.
- No raw colors, pixel values or arbitrary-value classes in src/screens.
- Commit after each finished unit, using Conventional Commits.
