---

description: "Task list for the design tokens and shared components foundation"
---

# Tasks: Design Tokens & Shared Components Foundation

**Input**: Design documents from `/specs/001-design-tokens-components/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/components.md,
quickstart.md

**Tests**: Included. The spec (FR-017) and Constitution Principle III require tests for logic and
form behavior only. Visual details are checked against Figma, not tested.

**Organization**: Tasks are grouped by user story so each story can be built and checked on its
own.

**Figma**: file key `tNKfEg8qLvqUIf01XvA0Wb`, frame `2341:12062`, content node `2341:12142`.
Component node IDs are listed in [contracts/components.md](./contracts/components.md). Read the
node with the Figma MCP (`get_design_context` + screenshot) before building each component
(Constitution VI).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on unfinished tasks)
- **[Story]**: Which user story the task belongs to (US1, US2, US3)

## Path Conventions

Single frontend project: `src/` at the repository root, with tests next to their component
(see plan.md › Project Structure).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Tooling and cleanup required by the constitution and research decisions.

- [X] T001 Add `"strict": true` to `compilerOptions` in tsconfig.app.json and tsconfig.node.json, then run `npm run build` and fix any type errors (research R11)
- [X] T002 Install dev dependencies `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` (pick a Vitest major that supports Vite 8), and add `"test": "vitest run"` and `"test:watch": "vitest"` scripts in package.json (research R10)
- [X] T003 Add a Vitest `test` block (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`) to vite.config.ts using `vitest/config` types, and create src/test/setup.ts importing `@testing-library/jest-dom/vitest`
- [X] T004 [P] Install `@fontsource-variable/readex-pro` and `@fontsource-variable/inter` and import both once at the top of src/main.tsx (research R6)
- [X] T005 [P] Create the `cn(...classes: Array<string | false | null | undefined>)` class-joining helper in src/lib/cn.ts (research R12)
- [X] T006 Remove the Vite template: delete src/App.css, src/assets/hero.png, src/assets/react.svg, src/assets/vite.svg; reduce src/index.css to `@import "tailwindcss";`; replace src/App.tsx with a component that renders `null` for now (research R13)

**Checkpoint**: `npm run lint`, `npm run build` and `npm run test` (no tests yet, passes with no files) succeed. Commit: `chore: strict mode, vitest, fonts, remove vite template`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Assets and the preview shell that every story uses.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Call Figma `get_design_context` on node `2341:12142` for fresh asset URLs and download each icon with `curl -L` into src/assets/icons/ as arrow-left.svg, close.svg, email.svg, phone.svg, arrow-down.svg, login.svg, apple.svg, google.svg, flag-sa.svg; keep each SVG's root width/height; never reference Figma URLs in code (research R9)
- [X] T008 [P] Create src/preview/PreviewSection.tsx: a titled `<section>` plus a `Sample` sub-component that renders a visible text label (e.g. "Button / outline / disabled") above its children and an optional "provisional" badge; layout utilities only at this stage
- [X] T009 Create src/preview/PreviewPage.tsx (page shell with `<main>`, page heading, a content column that is full width at 375px and centered with a max width at `md:`/`lg:`) and render it from src/App.tsx (depends on T008)

**Checkpoint**: The dev server shows an empty preview page with no console errors. Commit: `feat: add figma icon assets and preview page shell`.

---

## Phase 3: User Story 1 - Design values defined once from Figma (Priority: P1) 🎯 MVP

**Goal**: Every Figma color, text style, spacing step and radius exists as a named Tailwind
token, and nothing else is available.

**Independent Test**: Open the "Design tokens" section of the preview page and compare each
value with the Figma variables panel for frame `2341:12062` (quickstart V1); search for raw
values (quickstart V2).

### Implementation for User Story 1

- [X] T010 [US1] Add the `@theme` block to src/index.css with `--color-*: initial;` and all color tokens from data-model.md › Colors — palette and Colors — semantic (Design token.name, Design token.value, Design token.figmaSource), including the provisional `--color-error` (Design token.status = provisional)
- [X] T011 [US1] Add font and text-style tokens to the `@theme` block in src/index.css from data-model.md › Typography (Design token.name, Design token.value), using Tailwind v4 `--text-*--line-height` / `--letter-spacing` / `--font-weight` sub-properties; `--font-heading` is the single swap point for the licensed font (research R6, R7)
- [X] T012 [US1] Add spacing base (`--spacing: 4px`), `--radius-*: initial;` with the radius tokens, `--shadow-segment` and `--blur-glass` to the `@theme` block in src/index.css from data-model.md › Spacing, Radius, Effects (Design token.value); add an `@layer base` rule setting body to `font-sans text-body-l text-text-primary bg-surface-primary` via `@apply`
- [X] T013 [P] [US1] Create src/preview/tokenList.ts listing each token's name, Figma source and status per data-model.md (Design token.name, Design token.figmaSource, Design token.status), with no values (values are read at runtime to avoid duplicating them)
- [X] T014 [US1] Create src/preview/TokenCatalog.tsx that renders color swatches, text-style samples, spacing bars and radius boxes from tokenList.ts, showing each value read with `getComputedStyle(document.documentElement).getPropertyValue(name)` and a "provisional" badge where status is provisional (depends on T013)
- [X] T015 [US1] Add `TokenCatalog` as the "Design tokens" section of src/preview/PreviewPage.tsx and apply token typography and colors to PreviewPage.tsx and PreviewSection.tsx (e.g. `font-heading text-heading-l text-text-action` for the page heading)
- [X] T016 [US1] Run quickstart V1 and V2: compare every token with `get_variable_defs` on node `2341:12062`, and search src/preview for `#[0-9a-fA-F]{3,8}`, `rgb(`, `[0-9]px`, `-[`; fix any mismatch in src/index.css

**Checkpoint**: Token catalog matches Figma; no raw design values outside the `@theme` block. Commit: `feat: add figma design tokens to tailwind theme`.

---

## Phase 4: User Story 2 - Reusable building-block components (Priority: P1)

**Goal**: Six typed, accessible components matching Figma, with their variants and states.

**Independent Test**: `npm run test` passes for all component logic (quickstart V7), and each
component rendered at 375px matches its Figma node (quickstart V4).

### Tests for User Story 2

> Write these first and confirm they fail before implementing the component.

- [X] T017 [P] [US2] Write unit tests for `getSegments(total, current)` in src/components/ui/getSegments.test.ts covering normal values, `current` below 1 and above `total`, and `total` below 1, per data-model.md › State rules › StepProgress
- [X] T018 [P] [US2] Write tests in src/components/ui/Button.test.tsx: click fires by default; no click when `disabled`; no click and `aria-busy="true"` with accessible name kept when `loading`; default `type="button"`, per data-model.md › State rules › Button
- [X] T019 [P] [US2] Write tests in src/components/ui/InputField.test.tsx: label is the accessible name; `error` sets `aria-invalid`, replaces helper text and is linked via `aria-describedby`; counter shows and updates `n/max` while typing with `showCounter` + `maxLength`; `disabled` blocks typing; required marker shown, per data-model.md › State rules › InputField
- [X] T020 [P] [US2] Write tests in src/components/ui/SegmentedControl.test.tsx: `radiogroup` with one `aria-checked` radio; first option selected when `value` is missing or unknown; click and arrow keys change selection and call `onChange`, per data-model.md › State rules › SegmentedControl
- [X] T021 [P] [US2] Write tests in src/components/ui/TopBar.test.tsx: title rendered as a heading; left/right actions rendered only when provided, per data-model.md › State rules › TopBar

### Implementation for User Story 2

- [X] T022 [P] [US2] Implement IconButton in src/components/ui/IconButton.tsx per contracts/components.md › IconButton (Figma `2341:12168`, `2341:12176`), with focus-visible ring and provisional hover/pressed/disabled styles from research R5
- [X] T023 [P] [US2] Implement Button with `primary`, `outline` and `text-link` variants, icons, `fullWidth` and `loading` (built-in `animate-spin` ring) in src/components/ui/Button.tsx per contracts/components.md › Button (Figma `2341:12253`, `2341:12261`, `2341:12268`) and data-model.md › Component variant & state › Button; make T018 pass
- [X] T024 [P] [US2] Implement the pure `getSegments(total, current): boolean[]` helper in src/components/ui/getSegments.ts (renamed from the planned stepProgress.ts, which clashed with StepProgress.tsx on case-insensitive file systems); make T017 pass
- [X] T025 [US2] Implement StepProgress with `role="progressbar"` and `aria-valuetext="Step n of total"` in src/components/ui/StepProgress.tsx per contracts/components.md › StepProgress (Figma `2341:12179`), using `getSegments` (depends on T024)
- [X] T026 [US2] Implement TopBar as `<header>` with `<h1>` title, single-line ellipsis and `size-10` placeholders that keep the title centered in src/components/ui/TopBar.tsx per contracts/components.md › TopBar (Figma `2341:12167`); make T021 pass (depends on T022)
- [X] T027 [P] [US2] Implement InputField with border label, start/end slots, helper, error (`--color-error`), counter, required marker, and controlled/uncontrolled use in src/components/ui/InputField.tsx per contracts/components.md › InputField (Figma `2341:12205`, `2341:12223`), using `useId` for label and description IDs; make T019 pass
- [X] T028 [P] [US2] Implement the generic `SegmentedControl<T>` with radio-group semantics, roving focus and arrow-key selection in src/components/ui/SegmentedControl.tsx per contracts/components.md › SegmentedControl (Figma `2341:12191`); make T020 pass
- [X] T029 [US2] Create the barrel export for all six components and their prop types in src/components/ui/index.ts
- [X] T030 [US2] Run `npm run test`, `npm run lint` and `npm run build`; search src/components for `#[0-9a-fA-F]{3,8}`, `rgb(`, `[0-9]px`, `-[` and replace any match with a token

**Checkpoint**: All component tests pass; no raw values. Commit after each finished component (e.g. `feat(ui): add Button component`), per the constitution workflow.

---

## Phase 5: User Story 3 - Preview page to compare with Figma (Priority: P2)

**Goal**: One page shows every component in every variant and state, labeled, for side-by-side
review with Figma.

**Independent Test**: At 375px, every component from contracts/components.md appears in each
variant and state from data-model.md › Component variant & state, each labeled, and interactive
samples respond live (quickstart V3, V4).

### Implementation for User Story 3

- [ ] T031 [P] [US3] Create src/preview/sections/ButtonSamples.tsx showing primary, outline (with Apple and Google icons) and text-link (with login icon), each in default, disabled and loading, plus full-width vs content-width; mark hover/pressed as "try it" and disabled/loading as provisional
- [ ] T032 [P] [US3] Create src/preview/sections/IconButtonSamples.tsx showing back and close IconButtons in default and disabled (provisional)
- [ ] T033 [P] [US3] Create src/preview/sections/InputFieldSamples.tsx showing the Prefix field (flag start slot, arrow end slot, read-only), Phone number, with helper text, with counter, required, error (provisional) and disabled (provisional); samples are live
- [ ] T034 [P] [US3] Create src/preview/sections/SegmentedControlSamples.tsx showing the Email/Phone control (with icons) live, plus a three-option text-only example
- [ ] T035 [P] [US3] Create src/preview/sections/StepProgressSamples.tsx showing 4 steps at current 1–4 and an out-of-range example (current 0 and 9)
- [ ] T036 [P] [US3] Create src/preview/sections/TopBarSamples.tsx showing "Create an account" with both actions, left only, right only, none, and a very long title
- [ ] T037 [P] [US3] Create src/preview/sections/CompositionSample.tsx assembling the visible parts of the "Create an account" frame (TopBar, StepProgress, SegmentedControl, Prefix + Phone InputFields, primary Button, Apple/Google outline Buttons, Log in text-link) from the components only, labeled as a sample, not a screen (SC-007)
- [ ] T038 [US3] Add all section components to src/preview/PreviewPage.tsx in a single column at 375px and a two-column grid at `lg:`, keeping PreviewPage.tsx under 200 lines (depends on T031–T037)
- [ ] T039 [US3] Compare the preview at 375px with `get_screenshot` of node `2341:12062` and of each component node (quickstart V4); fix differences in the component files, not with overrides

**Checkpoint**: Preview page complete and matches Figma at 375px. Commit: `feat: add component preview page`.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsiveness and final validation across all stories.

- [ ] T040 Run the keyboard check (quickstart V5) on the preview page and fix focus order, focus visibility or key handling in the affected files under src/components/ui/
- [ ] T041 Run the contrast check (quickstart V8) and record results, including any Figma color below the threshold for the designer, in specs/001-design-tokens-components/validation.md
- [ ] T042 [P] Run the responsive check at 320px, 768px and 1280px (quickstart V6) and fix overflow in src/preview/ or src/components/ui/
- [ ] T043 [P] Run the font swap check (quickstart V9) by temporarily changing `--font-heading` in src/index.css, then revert it
- [ ] T044 [P] Replace the Vite template text in README.md with project scripts (`dev`, `test`, `lint`, `build`), where tokens live (`src/index.css` `@theme`), how to swap the heading font, and the provisional states awaiting designer confirmation
- [ ] T045 Run `npm run lint`, `npm run build` and `npm run test` and complete all quickstart checks V1–V9, recording outcomes in specs/001-design-tokens-components/validation.md

**Checkpoint**: All gates pass. Commit: `docs: add validation results and readme`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup (template removed, App.tsx in place). Blocks all stories.
- **US1 (Phase 3)**: Depends on Foundational.
- **US2 (Phase 4)**: Depends on US1, because components use the tokens (it cannot be styled without them). Component tests T017–T021 can be written as soon as Foundational is done.
- **US3 (Phase 5)**: Depends on US2 (it displays the components) and US1 (token catalog).
- **Polish (Phase 6)**: Depends on US1–US3.

### User Story Dependencies

- **US1 (P1)**: Independent after Foundational; delivers the token catalog on its own.
- **US2 (P1)**: Needs US1 tokens; independently testable through its unit tests.
- **US3 (P2)**: Needs US1 and US2; it is the review surface for both.

### Within Each Story

- T010 → T011 → T012 edit the same file in sequence.
- Tests T017–T021 before their components.
- IconButton (T022) before TopBar (T026); `getSegments` (T024) before StepProgress (T025).
- All components before the barrel (T029) and the preview sections (T031–T037).

### Parallel Opportunities

- Setup: T004 and T005 alongside T002/T003.
- Foundational: T008 alongside T007.
- US1: T013 alongside T010–T012.
- US2: all five test files (T017–T021) together; then T022, T023, T024, T027, T028 together.
- US3: all seven section files (T031–T037) together.
- Polish: T042, T043, T044 together.

---

## Parallel Example: User Story 2

```bash
# Tests together:
Task: "Write getSegments unit tests in src/components/ui/getSegments.test.ts"
Task: "Write Button tests in src/components/ui/Button.test.tsx"
Task: "Write InputField tests in src/components/ui/InputField.test.tsx"
Task: "Write SegmentedControl tests in src/components/ui/SegmentedControl.test.tsx"
Task: "Write TopBar tests in src/components/ui/TopBar.test.tsx"

# Independent components together:
Task: "Implement IconButton in src/components/ui/IconButton.tsx"
Task: "Implement Button in src/components/ui/Button.tsx"
Task: "Implement getSegments in src/components/ui/getSegments.ts"
Task: "Implement InputField in src/components/ui/InputField.tsx"
Task: "Implement SegmentedControl in src/components/ui/SegmentedControl.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Create ButtonSamples in src/preview/sections/ButtonSamples.tsx"
Task: "Create InputFieldSamples in src/preview/sections/InputFieldSamples.tsx"
Task: "Create CompositionSample in src/preview/sections/CompositionSample.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Phase 1 Setup → Phase 2 Foundational.
2. Phase 3 US1: tokens and token catalog.
3. **Stop and validate**: compare the catalog with Figma (V1, V2), then commit.

### Incremental Delivery

1. Setup + Foundational → preview shell.
2. US1 → tokens reviewed against Figma.
3. US2 → components, committing after each one.
4. US3 → full preview page, reviewed side by side with Figma.
5. Polish → accessibility, responsive, docs, validation record.

---

## Notes

- [P] tasks touch different files and do not depend on unfinished tasks.
- Commit after each finished unit (constitution workflow), using Conventional Commits.
- No raw colors, pixel values, font sizes, radii or arbitrary-value utilities outside the `@theme` block in src/index.css.
- Plan deviation: preview samples are split into src/preview/sections/*.tsx to keep PreviewPage.tsx under 200 lines (Constitution II); plan.md's tree lists only PreviewPage, PreviewSection and TokenCatalog.
- Hover and pressed states cannot be forced statically; the preview labels them "try it" on live samples.
