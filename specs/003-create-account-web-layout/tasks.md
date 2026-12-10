---

description: "Task list for the Create an Account web layout (tablet and desktop)"
---

# Tasks: Create an Account Web Layout (Tablet and Desktop)

**Input**: Design documents from `/specs/003-create-account-web-layout/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/layout.md, quickstart.md

**Tests**: No new automated tests (owner's instruction and research R7). The existing suite protects
behavior and must pass unchanged; the layout is checked in the browser (quickstart.md).

**Organization**: Tasks are grouped by user story so each can be built and checked on its own.

**Figma**: mobile frame `2341:12062` (file key `tNKfEg8qLvqUIf01XvA0Wb`); no frame for tablet or
desktop, so that layout is provisional (Constitution VII).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on unfinished tasks)
- **[Story]**: US1 (card layout), US2 (mobile unchanged), US3 (provisional notes)

## Path Conventions

The only source file changed is `src/screens/create-account/CreateAccountScreen.tsx` (plan.md ›
Project Structure). No other file under `src/` changes.

---

## Phase 1: Setup

**Purpose**: Capture the mobile baseline before any code changes, so US2 can prove nothing moved.

- [X] T001 Take the baseline 375px screenshot of `/` from the current code (before T002), using a 375px iframe in headless Chrome as described in quickstart.md › Run; keep it outside the repo (scratch folder) and note its path for T004

**Checkpoint**: Baseline screenshot saved. No commit.

---

## Phase 2: Foundational (Blocking Prerequisites)

None. The screen, tokens and shared components already exist (feature 002).

---

## Phase 3: User Story 1 - Sign up comfortably on a tablet or desktop (Priority: P1) 🎯 MVP

**Goal**: From 768px up, the screen sits in a centered 480px card on a tinted page background.

**Independent Test**: At 768, 1280 and 1920px the card is 480px wide, centered, rounded, bordered
and shadowed on a tinted page; phone and email sign-up work as on mobile (quickstart V5–V9).

### Implementation for User Story 1

- [X] T002 [US1] In src/screens/create-account/CreateAccountScreen.tsx, wrap the existing root `<div>` in a new classless-on-mobile page wrapper `<div>` and apply the exact `md:` classes from contracts/layout.md › Structure (wrapper: page background, min height, padding; card: replace `md:max-w-sm` with `md:max-w-120`, add `md:min-h-0`, radius, border, shadow), implementing data-model.md › LayoutMode.Card; leave every unprefixed class on the root unchanged (contracts/layout.md › Guarantees 1); add a one-line comment above the wrapper saying the `md:` layout is provisional until the designer confirms it (Guarantees 5)
- [X] T003 [US1] Run quickstart V5–V9 in the browser at 768, 1280, 1920 and 1280 × 600px (card width and centering, separation, page background, no stretching, behavior and keyboard order in card mode, vertical scroll in a short window); fix any failure in src/screens/create-account/CreateAccountScreen.tsx using existing tokens only

**Checkpoint**: Card layout works at all wider widths. Commit: `feat: tablet and desktop card layout for create account screen`.

---

## Phase 4: User Story 2 - Mobile stays exactly as designed (Priority: P1)

**Goal**: Below 768px the screen is pixel-identical to before and still matches Figma.

**Independent Test**: 375px screenshot identical to the T001 baseline; mobile layout at 320 and
767px with no sideways scroll (quickstart V3, V4).

### Implementation for User Story 2

- [X] T004 [US2] Take a 375px screenshot of `/` after T002 and compare it with the T001 baseline (quickstart V3); then check 320 and 767px (V4), confirming data-model.md › LayoutMode.Mobile applies below 768px; if anything differs, fix src/screens/create-account/CreateAccountScreen.tsx so the only changes are `md:`-prefixed
- [X] T005 [US2] Run `npm run test` and confirm all existing tests pass with no edits to any test file (quickstart V1; protects FR-010)

**Checkpoint**: Mobile unchanged, behavior protected. Commit only if T004 needed a fix: `fix: keep create account mobile layout unchanged`.

---

## Phase 5: User Story 3 - The provisional status is visible to the team (Priority: P2)

**Goal**: README and validation notes mark the tablet and desktop layouts as provisional.

**Independent Test**: Both documents contain an explicit provisional note (quickstart V11).

### Implementation for User Story 3

- [X] T006 [P] [US3] Update the Create an account entry under "Screens" in README.md: from 768px the screen shows in a centered card on a tinted page background; this tablet and desktop layout is provisional (no Figma frame) until the designer confirms it or supplies a frame; also add it to the README's list of provisional items

**Checkpoint**: README updated (validation notes follow in T008). Commit with Phase 6.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T007 Run quickstart V2 (no changes to package.json or src/index.css versus `main`), V7 (no sideways scroll at 320, 375, 768, 1280, 1920px), V10 (no hardcoded values in src/screens) and V12 (`/?preview` unaffected); fix in src/screens/create-account/CreateAccountScreen.tsx if needed
- [X] T008 Run `npm run lint`, `npm run build`, `npm run test` and record quickstart V1–V12 results in specs/003-create-account-web-layout/validation.md, including a "Provisional" section listing the tablet and desktop layout choices awaiting the designer (page background, border plus shadow, top-aligned card; research R4–R6)

**Checkpoint**: All gates pass. Commit: `docs: validation results for create account web layout`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: none; MUST run before T002 (the baseline must show the old code).
- **Foundational (Phase 2)**: none.
- **US1 (Phase 3)**: after Setup.
- **US2 (Phase 4)**: after T002 (it verifies that change at mobile widths).
- **US3 (Phase 5)**: T006 can start any time after the plan; it only touches README.md.
- **Polish (Phase 6)**: after US1, US2 and US3.

### User Story Dependencies

- US1 and US2 share one file and one change (T002); US2 is the regression check of that change.
- US3 is independent (documentation).

### Within Each User Story

- T001 → T002 → T003; T002 → T004 → T005; T007 → T008.

### Parallel Opportunities

- T006 (README.md) alongside T002–T005 (screen file and checks).
- T003 (wide widths) and T004 (mobile widths) are both read-only checks after T002 and can run
  together; any fixes they need go into the same file, so apply them one at a time.

---

## Parallel Example: User Story 1

```bash
Task: "T002 Add the page wrapper and md: card classes in src/screens/create-account/CreateAccountScreen.tsx"
Task: "T006 Add the provisional tablet/desktop note to README.md"
```

---

## Implementation Strategy

### MVP First (User Story 1 + User Story 2)

1. T001 baseline.
2. T002 card layout, T003 wide checks.
3. T004–T005: prove mobile is unchanged. US1 is not shippable without US2's check.
4. Commit.

### Incremental Delivery

1. US1 + US2 → card layout on tablet and desktop, mobile intact.
2. US3 → provisional note in README.
3. Polish → full checks and validation record.

---

## Notes

- No new dependencies, tokens, components or tests (owner's constraints, research R7).
- Only `md:`-prefixed classes change; unprefixed classes on the screen root stay exactly as they are.
- No arbitrary-value classes, hex, rgb or px in src/screens.
- Commit after each finished unit, using Conventional Commits.
