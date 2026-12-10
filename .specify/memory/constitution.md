

# ilmi-react Constitution

## Core Principles

### I. Type-Safe by Default

- All application code MUST be written in TypeScript (`.ts` / `.tsx`); new JavaScript
  source files are not permitted under `src/`.
- The TypeScript compiler MUST run in `strict` mode, and `npm run build` (`tsc -b`) MUST pass
  with zero errors before a change is merged.
- `any` MUST NOT be used except at untyped third-party boundaries, and each such use MUST carry
  a comment explaining why; prefer `unknown` plus narrowing.
- Props, hook return values, and external data shapes (API responses, storage) MUST have
  explicit types.

**Rationale**: Type errors caught at build time are the cheapest bugs to fix, and explicit types
document component contracts for every contributor.

### II. Component-Driven UI

- UI MUST be composed of small, single-purpose function components; class components MUST NOT
  be introduced.
- Components MUST be presentational where possible: data fetching and side effects live in
  custom hooks (`useXxx`) or a dedicated service layer, not inline in render logic.
- A component file SHOULD stay under ~200 lines; exceeding that requires splitting or a
  justification in review.
- The Rules of Hooks MUST be followed, enforced by `eslint-plugin-react-hooks`.
- Shared components MUST be reusable without depending on page-specific state.
- Reusable building blocks (for example `Button`, `InputField`, `TopBar`, `StepProgress`) MUST
  be built, with their variants and states, before the full screens that use them. A screen
  MUST compose existing shared components rather than re-implement an equivalent element
  inline.

**Rationale**: Small, isolated components are easier to test, review, and reuse, and keep
React 19 rendering behavior predictable. Building primitives first keeps every screen visually
consistent and makes later screens faster to assemble.

### III. Tested Logic & Forms

- Business logic in hooks, utilities, and services (validation, data transformation, state
  transitions, API calls) MUST have unit tests.
- Every form MUST have behavior-level tests covering validation rules, error messages, and
  successful submission, written from the user's perspective rather than implementation details.
- Bug fixes in logic or forms MUST include a regression test that fails without the fix.
- Purely visual details (layout, spacing, colors, typography, static markup) do NOT require
  automated tests; they are verified against the Figma design during review.
- Tests MUST run with a single command and pass before merge.

**Rationale**: Testing effort goes where defects are costly and hard to spot by eye: logic and
user input. Visual fidelity is checked more effectively against the design than with brittle
snapshot tests.

### IV. Accessible & Mobile-First

- UI MUST meet WCAG 2.1 Level AA: semantic HTML elements first, labelled form controls,
  visible focus states, full keyboard operability, and text contrast of at least 4.5:1.
- Images MUST have meaningful `alt` text (or `alt=""` when decorative).
- The Figma screens are 375px wide; every screen MUST be built and verified at 375px first.
  Unprefixed Tailwind classes describe the 375px layout, and larger layouts are added with
  responsive prefixes (`md:` for tablet, `lg:` and above for desktop).
- Screens MUST remain usable down to 320px and scale up to tablet and desktop without
  horizontal scrolling or broken layout.
- The app MUST NOT rely on color alone to convey state or meaning.

**Rationale**: Accessibility and responsive layout are product requirements, not polish, and are
far cheaper to build in than to retrofit. Matching the 375px Figma frame first keeps the
primary experience pixel-faithful to the design.

### V. Simplicity & Minimal Dependencies

- Start with the simplest solution that satisfies the spec (YAGNI); abstractions MUST be
  justified by at least two concrete current uses.
- Styling MUST use Tailwind CSS utility classes; additional CSS frameworks or CSS-in-JS
  libraries MUST NOT be added. Custom CSS is limited to global base styles and theme tokens.
- Each new runtime dependency MUST be justified in the plan (need, bundle-size impact,
  maintenance status) and approved in review.
- Global state libraries MUST NOT be introduced until local state, props, and React context are
  shown to be insufficient.

**Rationale**: Every dependency and abstraction is a long-term maintenance cost; a small surface
keeps the app fast to build, load, and understand.

### VI. Figma as Design Source of Truth

- Figma is the single source of truth for visual design. Where code and Figma disagree, Figma
  wins unless a documented deviation is approved in review.
- Before building or changing any screen or shared component, the corresponding Figma frame
  MUST be read through the Figma MCP server (design context, and a screenshot for visual
  reference), and the plan or task MUST reference the Figma node it implements.
- Figma colors, font families and sizes, spacing, and corner radius MUST be defined once as
  Tailwind theme tokens (in the `@theme` block of the global stylesheet) and used through
  token-based utility classes.
- Components MUST NOT contain hardcoded design values: no hex/RGB colors, raw pixel spacing,
  font sizes, or radius values, and no arbitrary-value utilities such as `bg-[#123456]` or
  `p-[13px]` for values that belong to the design system. A value missing from the theme MUST
  be added as a token first.

**Rationale**: One source of truth prevents design drift, and centralizing design values in
tokens means a Figma change is applied in one place instead of across every component.

### VII. Web App Across Screen Widths

- ilmi is a web app. Every screen MUST have a deliberate layout for tablet (`md:`) and desktop
  (`lg:` and above) widths in addition to the 375px mobile layout; stretching or merely
  centering the mobile layout is acceptable only when it is the intended design for that width.
- When Figma has a frame for a given width, that frame MUST be read through the Figma MCP
  server and the layout at that width MUST match it (Principle VI applies in full).
- When Figma has no frame for a wider width, the layout MAY be designed in code, but it MUST be
  built only from existing theme tokens and shared components, with no new hardcoded design
  values and no new tokens invented for it. Such a layout MUST be marked "provisional" (in the
  plan or tasks, and in the README or validation record) until the designer confirms it or
  supplies a frame, at which point the frame replaces it.
- Wider layouts MUST NOT change or break the 375px mobile layout: it MUST keep working and keep
  matching its Figma frame after any responsive change.

**Rationale**: Users reach ilmi from phones, tablets, and desktops, so every width is part of
the product. Building unfinished widths only from existing tokens and components keeps them
consistent with the design system, the "provisional" label makes open design decisions visible,
and protecting the 375px layout keeps the designed experience intact.

## Technology Stack & Constraints

- **Build tooling**: Vite with `@vitejs/plugin-react`. Scripts in `package.json` (`dev`,
  `build`, `lint`, `preview`) are the canonical entry points.
- **Framework**: React 19 with function components and hooks.
- **Language**: TypeScript in strict mode, ES2023 target, bundler module resolution.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`. Design tokens derived from Figma live
  in the `@theme` block of the global stylesheet (`src/index.css`).
- **Design source**: Figma, accessed through the Figma MCP server.
- **Linting**: ESLint with `typescript-eslint`, `eslint-plugin-react-hooks`, and
  `eslint-plugin-react-refresh`; `npm run lint` MUST pass with zero errors.
- **Security**: Secrets and API keys MUST NOT be committed; client-exposed configuration MUST
  use `VITE_`-prefixed environment variables and contain no secrets.
  `dangerouslySetInnerHTML` MUST NOT be used with unsanitized input.
- **Performance**: Route-level or heavy components SHOULD be lazy-loaded; a feature that adds
  more than 50 KB (gzipped) to the production bundle MUST justify it in its plan.

## Development Workflow & Quality Gates

- Features follow the Spec Kit flow: `/speckit-specify` → `/speckit-clarify` (as needed) →
  `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`. Each plan MUST include a
  Constitution Check against the principles above.
- Work happens on a feature branch; direct commits to `main` are not permitted for feature work.
- Commits MUST follow Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`,
  `chore:`).
- A commit MUST be made as soon as each feature (or each shared component or screen within a
  feature) is finished and passes lint and build; finished work MUST NOT be left uncommitted or
  batched with unrelated changes.
- Before merge, all gates MUST pass: `npm run lint`, `npm run build`, and the test suite.
- Screens and shared components MUST be visually checked against their Figma frame at 375px
  before they are considered finished.
- Screens MUST also be checked at tablet and desktop widths before they are considered
  finished: against the Figma frame where one exists, otherwise for use of existing tokens and
  shared components only, with each provisional layout listed as awaiting designer
  confirmation.
- Every pull request MUST be reviewed, and the reviewer MUST confirm compliance with this
  constitution; any deviation MUST be recorded in the plan's Complexity Tracking table with a
  justification.

## Governance

- This constitution supersedes all other development practices for ilmi-react. Where a
  guidance file or habit conflicts with it, the constitution wins.
- **Amendments**: Proposed via a pull request that edits `.specify/memory/constitution.md`
  (using `/speckit-constitution`), states the rationale, and describes any migration needed for
  existing code. Amendments take effect once the pull request is approved and merged.
- **Versioning**: The constitution follows semantic versioning:
  - MAJOR: removal or backward-incompatible redefinition of a principle or governance rule.
  - MINOR: a new principle or section, or materially expanded guidance.
  - PATCH: clarifications, wording, or typo fixes with no change in meaning.
- **Compliance review**: Every plan's Constitution Check and every pull request review MUST
  verify adherence. Unjustified complexity or violations block merge. The constitution SHOULD
  be reviewed for relevance at least once per quarter.

**Version**: 1.2.0 | **Ratified**: 2026-12-09 | **Last Amended**: 2026-12-10
