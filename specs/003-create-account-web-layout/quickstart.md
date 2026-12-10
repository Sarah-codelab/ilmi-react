# Quickstart: Validate the Create an Account Web Layout

**Feature**: [spec.md](./spec.md) | **Contract**: [contracts/layout.md](./contracts/layout.md)

## Prerequisites

- `npm install` done; branch `003-create-account-web-layout`.
- Before changing code, take the **baseline** 375px screenshot of `/` (from `main` or the commit
  before the change) for V3.

## Run

```sh
npm run lint
npm run build
npm run test
npm run dev        # then open http://localhost:5173/
```

Headless Chrome renders narrow widths reliably only inside an iframe of the target width (see
`specs/002-create-account-screen/validation.md`); use that for 320 and 375px.

## Checks

| # | Check | How | Expected |
|---|---|---|---|
| V1 | Gates | lint, build, test | All pass; 98 existing tests pass with no test edits |
| V2 | No new dependencies or tokens | `git diff main -- package.json src/index.css` | No changes |
| V3 | Mobile unchanged (SC-001) | 375px screenshot after the change vs baseline | Identical; no card edge, radius or page background |
| V4 | Mobile at 320px and 767px | Open at 320 and 767px | Mobile layout, no sideways scroll |
| V5 | Card at 768px | Open at 768px; measure the card | Card 480px (±16) wide, centered (equal side gaps ±1px), rounded corners, border and shadow, tinted page background, 48px gap above |
| V6 | Wide screens (SC-002) | Open at 1280 and 1920px | Same card width, still centered, no stretching |
| V7 | No sideways scroll (SC-003) | At 320, 375, 768, 1280, 1920px check `document.documentElement.scrollWidth <= clientWidth` | True at all five widths |
| V8 | Behavior in card mode (SC-004) | At 1280px: phone empty, invalid, valid; switch to email; email invalid, valid; keyboard Tab through the screen | Same messages, focus and tab order as mobile; card grows taller for messages, width unchanged; focus outlines near the edge fully visible |
| V9 | Short window | 1280 × 600px | Page scrolls vertically; whole card reachable, nothing clipped |
| V10 | No hardcoded values (SC-005) | Search `src/screens` for `#[0-9a-fA-F]{3,8}`, `rgb(`, `[0-9]px`, `-[` outside comments | No matches |
| V11 | Provisional notes (SC-006) | Read README and `validation.md` | Both state the tablet and desktop layouts are provisional |
| V12 | Preview unaffected | Open `/?preview` | Component preview renders as before |

Record results in `specs/003-create-account-web-layout/validation.md`.
