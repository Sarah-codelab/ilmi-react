# Implementation Plan: Design Tokens & Shared Components Foundation

**Branch**: `001-design-tokens-components` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-design-tokens-components/spec.md`

**Design source**: Figma `UI-ilmi-app (EXT) Final 1 (Copy)`, frame `2341:12062`
("Create an account"), content node `2341:12142`.

## Summary

Set up the visual foundation of ilmi-react from Figma. All Figma colors, text styles, spacing
and radii become Tailwind CSS v4 theme tokens in the `@theme` block of `src/index.css`. Tailwind's
default palette and radius scale are reset, so only design values can be used. On top of the
tokens, six shared components are built in `src/components/ui/`: Button (primary, outline,
text-link), IconButton, InputField, SegmentedControl, StepProgress and TopBar, each with typed
props, variants, states and accessible semantics. A preview page, which is the app's default
view, shows every token and every component variant and state for side-by-side comparison with
Figma. The same change turns on TypeScript strict mode and adds Vitest with React Testing Library
for logic and form tests.

## Technical Context

**Language/Version**: TypeScript ~6.0 (strict mode enabled by this feature), React 19.3

**Primary Dependencies**: Vite 8, Tailwind CSS 4.3 (`@tailwindcss/vite`); new:
`@fontsource-variable/readex-pro`, `@fontsource-variable/inter` (self-hosted fonts)

**Dev Dependencies (new)**: `vitest`, `jsdom`, `@testing-library/react`,
`@testing-library/user-event`, `@testing-library/jest-dom`

**Storage**: N/A

**Testing**: Vitest (jsdom environment) + React Testing Library; `npm run test`. Scope is logic
and form behavior only (Constitution III).

**Target Platform**: Modern evergreen browsers, mobile-first (375px baseline, usable from 320px),
scaling to tablet (`md:`) and desktop (`lg:`)

**Project Type**: Single-page web application (frontend only)

**Performance Goals**: Preview page interactive in under 2s on a mid-range phone; foundation adds
no more than about 50 KB gzipped JS (excluding font files, loaded once)

**Constraints**: No hardcoded design values in components (tokens only); WCAG 2.1 AA; no routing,
backend or full screens; no icon or variant libraries

**Scale/Scope**: About 40 tokens, 6 components, 1 preview page, about 5 test files

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Requirement | Plan compliance | Status |
|---|---|---|---|
| I. Type-Safe by Default | `.ts`/`.tsx` only, `strict`, no unexplained `any`, typed props | `"strict": true` added to both tsconfigs; every component has an exported props interface ([contracts](./contracts/components.md)); generics on SegmentedControl | ✅ Pass |
| II. Component-Driven UI | Small function components; primitives before screens; screens reuse them | Exactly this feature: six primitives built before any screen; each in its own file, below 200 lines; pure logic (`getSegments`) split out | ✅ Pass |
| III. Tested Logic & Forms | Tests for logic and forms; visual details checked against Figma | Vitest + RTL added with a `test` script; tests cover Button blocking, InputField states/counter, SegmentedControl selection, StepProgress clamping, TopBar actions; visuals checked on the preview page | ✅ Pass |
| IV. Accessible & Mobile-First | WCAG AA, keyboard, 375px first | Radio-group and progressbar semantics, required `label` on IconButton, `aria-invalid`/`aria-describedby` on InputField, `focus-visible` ring in #022B4B; unprefixed classes = 375px | ✅ Pass |
| V. Simplicity & Minimal Dependencies | Tailwind only; dependencies justified | No CSS-in-JS, icon, variant or class-merge library; local `cn` helper. Two font packages justified in [research R6](./research.md); test tooling required by III | ✅ Pass |
| VI. Figma as Source of Truth | Read Figma via MCP; tokens in `@theme`; no hardcoded values | Figma read via MCP (variables + design context); every token traced to a Figma variable or frame value in [data-model.md](./data-model.md); default palette reset; quickstart V2 searches for raw values | ✅ Pass |
| Stack & Constraints | Vite, React 19, TS strict, Tailwind v4, ESLint clean, no secrets | Unchanged stack; `lint` + `build` + `test` are the gates | ✅ Pass |
| Workflow | Feature branch, Conventional Commits, commit per finished unit, Figma check at 375px | On `001-design-tokens-components`; commit after tokens, after each component, and after the preview page | ✅ Pass |

**Post-design re-check (after Phase 1)**: still passes. Open points that are not violations:
- Provisional states (hover, pressed, disabled, loading, error) and the provisional
  `--color-error` token are derived from tokens. They are labeled on the preview page for
  designer confirmation (research R5).
- The heading font is a free stand-in (Readex Pro) for the licensed Loew Next Arabic, set in
  one token (research R6).

## Project Structure

### Documentation (this feature)

```text
specs/001-design-tokens-components/
├── plan.md              # This file
├── research.md          # Phase 0: decisions R1–R13
├── data-model.md        # Phase 1: token catalog, variants, state rules
├── quickstart.md        # Phase 1: run and validation guide
├── contracts/
│   └── components.md    # Phase 1: component props contract
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 (/speckit-tasks; not created here)
```

### Source Code (repository root)

```text
src/
├── index.css                  # @import "tailwindcss"; @theme tokens; minimal base styles
├── main.tsx                   # imports index.css and the two @fontsource-variable fonts
├── App.tsx                    # renders <PreviewPage /> (default view)
├── lib/
│   └── cn.ts                  # joins class names (no dependency)
├── assets/
│   └── icons/                 # SVGs exported from Figma: arrow-left, close, email, phone,
│                              #   arrow-down, login, apple, google, flag-sa
├── components/
│   └── ui/
│       ├── Button.tsx
│       ├── Button.test.tsx
│       ├── IconButton.tsx
│       ├── InputField.tsx
│       ├── InputField.test.tsx
│       ├── SegmentedControl.tsx
│       ├── SegmentedControl.test.tsx
│       ├── StepProgress.tsx
│       ├── stepProgress.ts            # getSegments(total, current) pure helper
│       ├── stepProgress.test.ts
│       ├── TopBar.tsx
│       ├── TopBar.test.tsx
│       └── index.ts                   # barrel export
├── preview/
│   ├── PreviewPage.tsx                # page shell, sections, 375px-first layout
│   ├── PreviewSection.tsx             # titled section + labeled sample wrapper
│   └── TokenCatalog.tsx               # color swatches, type samples, spacing, radius
└── test/
    └── setup.ts                       # @testing-library/jest-dom/vitest

Removed (Vite template): src/App.css, src/assets/hero.png, src/assets/react.svg,
src/assets/vite.svg, template :root/#root/h1/h2/code styles in src/index.css.

Config changes: tsconfig.app.json and tsconfig.node.json ("strict": true);
vite.config.ts (Vitest `test` block: jsdom, setupFiles); package.json ("test", "test:watch"
scripts and the new dependencies).
```

**Structure Decision**: Single frontend project. Shared primitives live in
`src/components/ui/`, separate from the future `src/screens/` (out of scope here), so screens can
only use components through the barrel export. The preview lives in `src/preview/` so it can
later be moved behind a route or removed without touching the components. Tests sit next to
their component.

## Implementation Order (for /speckit-tasks)

Commit after each numbered step (constitution workflow):

1. **Setup**: strict mode, Vitest/RTL, fonts, `cn`, remove template content.
2. **Tokens** (US1): `@theme` block from [data-model.md](./data-model.md); `TokenCatalog`.
3. **Icons**: fetch fresh `get_design_context` asset URLs and download the SVGs (Figma URLs
   expire after 7 days).
4. **Components** (US2), in dependency order: IconButton → Button → StepProgress → TopBar →
   InputField → SegmentedControl, each with its tests where logic applies.
5. **Preview page** (US3): every variant and state labeled; provisional states marked.
6. **Validation**: run quickstart V1–V9; Figma side-by-side at 375px.

## Complexity Tracking

No constitution violations; nothing to justify.
