# Implementation Plan: Create an Account Web Layout (Tablet and Desktop)

**Branch**: `003-create-account-web-layout` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-create-account-web-layout/spec.md`

## Summary

From 768px up, show the existing Create an account screen inside a centered white card, max 480px
wide, with a 16px radius, border and soft shadow, on a light tinted page background, 48px below the
top of the page. Below 768px nothing changes. The whole change is `md:` Tailwind classes plus one
classless wrapper `<div>` in `CreateAccountScreen.tsx`, using existing tokens only. No new
dependencies, tokens, components or tests; the existing tests protect behavior and the layout is
checked in the browser. The wider layout is marked provisional (Constitution VII).

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19

**Primary Dependencies**: Vite, Tailwind CSS v4 (`@tailwindcss/vite`); no additions

**Storage**: N/A

**Testing**: Vitest + Testing Library (existing suite, no new tests); browser checks per
[quickstart.md](./quickstart.md)

**Target Platform**: Modern evergreen browsers; widths 320px to 1920px+

**Project Type**: Single-page web app (frontend only)

**Performance Goals**: No measurable bundle change (CSS class additions only)

**Constraints**: Mobile (<768px) pixel-identical to today; existing tokens and shared components
only; no new tokens, dependencies or hardcoded values; plain `md:` classes on the existing screen

**Scale/Scope**: One screen file (`src/screens/create-account/CreateAccountScreen.tsx`), README,
validation record

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Status |
|---|---|---|
| I. Type-Safe | No new types or logic; `npm run build` must pass | Pass |
| II. Component-Driven | Composes existing shared components; no inline re-implementation; screen file stays a function component (~150 lines) | Pass |
| III. Tested Logic & Forms | No logic or form change; existing form tests must pass unchanged; visual layout is not unit-tested (explicitly allowed) | Pass |
| IV. Accessible & Mobile-First | Unprefixed (375px) classes untouched; larger layout added with `md:`; no new landmarks; focus outlines not clipped; 320px still works | Pass |
| V. Simplicity | No new dependency or abstraction (wrapper div, not a new `Card` component, R1) | Pass |
| VI. Figma Source of Truth | Figma frame `2341:12062` governs mobile and stays matched; no frame exists for wider widths; only token-based classes, no arbitrary values | Pass |
| VII. Web App Across Widths | Tablet and desktop layout delivered; built from existing tokens and components only; marked provisional in plan, README, validation and a code comment; 375px protected by screenshot comparison | Pass |
| Workflow gates | Feature branch; Conventional Commits; lint, build, test; 375px Figma check; tablet/desktop checks with provisional listing | Pass |

**Post-design re-check (after Phase 1)**: Pass. The design (contracts/layout.md) adds only `md:`
classes mapped to `--spacing`, `--color-overlay-action`, `--color-border-secondary`, `--radius-md`
and `--shadow-segment`; no violations, so Complexity Tracking is empty.

## Project Structure

### Documentation (this feature)

```text
specs/003-create-account-web-layout/
├── plan.md              # This file
├── research.md          # Phase 0: layout decisions R1–R9
├── data-model.md        # Phase 1: LayoutMode (no data changes)
├── quickstart.md        # Phase 1: browser and gate checks V1–V12
├── contracts/
│   └── layout.md        # Phase 1: DOM structure and md: classes
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
src/
└── screens/
    └── create-account/
        └── CreateAccountScreen.tsx   # CHANGED: page wrapper + md: card classes
README.md                             # CHANGED: provisional note for tablet/desktop
specs/003-create-account-web-layout/
└── validation.md                     # NEW (implementation): check results
```

Unchanged: `src/App.tsx`, `src/index.css`, `src/components/**`, all existing tests.

**Structure Decision**: Keep the screen in its existing folder from feature 002 and change it in
place; per the owner, plain responsive classes on the existing screen, no new files under `src/`.

## Complexity Tracking

No violations.
