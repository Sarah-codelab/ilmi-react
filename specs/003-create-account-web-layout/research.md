# Research: Create an Account Web Layout (Tablet and Desktop)

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-12-10

No item in the Technical Context needed clarification. The decisions below settle the choices the
spec left to planning (spec › Assumptions). Owner constraints for this plan: existing stack, tokens
and shared components only; no new dependencies or tokens; plain Tailwind `md:` classes on the
existing screen; mobile unchanged; tests only where behavior needs protecting.

## R1. Where the layout change lives

- **Decision**: Change only `src/screens/create-account/CreateAccountScreen.tsx`. Add one outer
  page wrapper `<div>` around the existing root `<div>`, and add `md:` classes to both. No new
  component, no change to `App.tsx`, `index.css` or shared components.
- **Rationale**: One screen needs it; a shared `Card` or `PageShell` component would be an
  abstraction with a single use (Constitution V needs two). The wrapper is needed because the
  page background and the card are two separate boxes.
- **Alternatives considered**: Page background on `body` in `index.css` (affects `/?preview` and
  every future screen, and needs a media query in global CSS); a new shared `Card` component
  (single use, YAGNI); a layout component in `App.tsx` (moves screen styling away from the screen).

## R2. Mobile stays identical

- **Decision**: Every new class is `md:`-prefixed. The new wrapper has no unprefixed classes, so
  below 768px it is a plain block `<div>` with no box styling. The existing root keeps all of its
  unprefixed classes (`mx-auto flex min-h-dvh w-full flex-col gap-6 bg-surface-primary pb-6`).
- **Rationale**: A classless block wrapper adds no size, spacing or color, and the root's
  `min-h-dvh` and `w-full` behave the same inside it. Unprefixed classes describe the 375px Figma
  layout (Constitution IV), so leaving them untouched is the strongest guarantee for FR-001.
- **Alternatives considered**: Restructuring the root (risks a mobile diff); `max-md:` overrides
  (inverts the mobile-first convention).

## R3. Card width (about 480px)

- **Decision**: `md:max-w-120` on the card (replaces the current `md:max-w-sm`, 384px). With the
  4px spacing token, `120` × 4px = 480px. The card keeps `w-full` and `mx-auto`, so it is centered
  and never wider than 480px at any width up to 1920px and beyond.
- **Rationale**: Tailwind v4 derives numeric `max-w-*` sizes from `--spacing`, so this is a token
  value, not an arbitrary value or a new token (FR-008, Constitution VI).
- **Alternatives considered**: `max-w-md` (448px, further from the brief); `max-w-[480px]`
  (arbitrary value, forbidden); a new `--container-card` token (forbidden by the owner).

## R4. Page background

- **Decision**: `md:bg-overlay-action` on the wrapper. It is `rgb(2 43 75 / 0.1)` over the white
  `body`, a light blue-grey that reads as a page background against the white card
  (`bg-surface-primary`).
- **Rationale**: It is an existing token already used as a soft fill on this screen (the
  confirmation box), it differs clearly from the white card (FR-004), and no text sits directly on
  it, so it raises no contrast issue (FR-012). Provisional: the designer may pick another.
- **Alternatives considered**: `border-secondary` grey (a border color used as a fill reads oddly);
  `darkblue-100` (too dark and heavy behind a light card); `track-inactive` (very close to white,
  weak separation).

## R5. Card separation

- **Decision**: At `md:`, the card gets `md:rounded-md` (16px, `radius/radiusM`),
  `md:border md:border-border-secondary` and `md:shadow-segment`. No `overflow-hidden`.
- **Rationale**: Radius and a 1px border give a clean edge on any background; the existing soft
  shadow adds depth without a new token (FR-005). Nothing in the card paints a background up to its
  corners (`TopBar` has no fill), so clipping is not needed, and leaving overflow visible keeps
  focus outlines near the edge fully visible (spec › Edge cases).
- **Alternatives considered**: Shadow only (`shadow-segment` alone is very faint on a tinted
  background); `rounded-sm` 12px (16px fits a large card better); `overflow-hidden` (could clip
  focus rings).

## R6. Height, vertical position and scrolling

- **Decision**: The wrapper gets `md:min-h-dvh md:px-6 md:py-12`. The card gets `md:min-h-0` so it
  is only as tall as its content, sitting 48px below the top of the page. The page scrolls
  vertically in the normal way when the card is taller than the window.
- **Rationale**: Meets FR-006 (visible gap top and bottom) and FR-007 (normal vertical scroll, no
  clipped card) with no fixed heights. `md:px-6` keeps a side gap if a narrow tablet window is near
  the card width. Top-aligned rather than vertically centered, as the spec assumes, so error and
  confirmation messages grow the card downward without moving the top.
- **Alternatives considered**: Vertical centering with flex (the card jumps when its height
  changes, and centering a tall card in a short window needs extra rules); keeping `min-h-dvh` on
  the card (makes it a full-height panel, against FR-006).

## R7. Tests

- **Decision**: No new automated tests. The existing 98 tests (feature 001 and 002), which cover all
  screen behavior, must pass unchanged. Layout is checked in the browser (quickstart V3–V8).
- **Rationale**: The change is class names plus one wrapper `<div>` with no role or landmark; no
  logic or behavior changes. jsdom does not evaluate media queries, so a test could not check the
  `md:` layout anyway. Constitution III excludes purely visual details from automated tests; the
  owner asked for tests only where behavior needs protecting, and the existing suite already does
  that (FR-010).
- **Alternatives considered**: Class-name assertions (brittle, test implementation, prove nothing
  visual); visual regression tooling (new dependency, forbidden).

## R8. Browser checks

- **Decision**: Check widths 320, 375, 768, 1280 and 1920px in a real browser: compare a 375px
  screenshot before (from `main`) and after the change; measure the card's width and side gaps;
  confirm `scrollWidth <= clientWidth` at each width. As in feature 002, headless Chrome renders
  narrow layouts reliably only inside an iframe of the target width (feature 002 validation notes).
- **Rationale**: These map directly to SC-001–SC-003 and need no new tools.
- **Alternatives considered**: Manual eyeballing only (cannot prove SC-001's "0 differences").

## R9. Provisional marking

- **Decision**: Add a short "Provisional" note to the README's Create an account entry and record
  the checks and the provisional status in `specs/003-create-account-web-layout/validation.md`. Add
  a one-line code comment above the `md:` classes pointing to this feature.
- **Rationale**: FR-011 and Constitution VII require the marking in the plan or tasks and in the
  README or validation record; the code comment keeps the context visible to whoever edits the
  classes.
- **Alternatives considered**: A visible "provisional" badge in the UI (changes what users see; not
  asked for).
