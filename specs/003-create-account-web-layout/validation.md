# Validation: Create an Account Web Layout (Tablet and Desktop)

**Date**: 2026-12-10 | **Branch**: `003-create-account-web-layout`

Results of the checks in [quickstart.md](./quickstart.md). Browser checks ran in headless Chrome
driven over the DevTools protocol with device-metrics emulation at each width (no iframe needed),
against the Vite dev server.

## Gates

| Gate | Result |
|---|---|
| `npm run lint` | Pass, 0 problems |
| `npm run build` (strict type check + build) | Pass. Main JS 247.6 KB (78.4 KB gzip), +0.2 KB versus feature 002 (class names only) |
| `npm run test` | Pass, 7 files, 98 tests; no test file edited |
| New dependencies or tokens | None (`package.json`, `package-lock.json`, `src/index.css` unchanged versus `main`) |

## Quickstart checks

| # | Check | Result | Notes |
|---|---|---|---|
| V1 | Gates | Pass | See above. |
| V2 | No new dependencies or tokens | Pass | `git diff main` on package files and `src/index.css` is empty. Only `CreateAccountScreen.tsx` changed in `src/`. |
| V3 | Mobile unchanged (SC-001) | Pass | Full-page 375px screenshot taken before the change (T001) and after it are byte-identical (same SHA-1). |
| V4 | Mobile at 320 and 767px | Pass | Content fills the width, no radius, border, shadow or page background; no sideways scroll. |
| V5 | Card at 768px | Pass | Card 480px wide, 144px gap left and right, 48px from the top; 16px radius, 1px `border-secondary` border, `segment` shadow, white on an `overlay-action` page background. |
| V6 | Wide screens (SC-002) | Pass | 1280px: card 480px, gaps 400/400. 1920px: card 480px, gaps 720/720. No stretching. |
| V7 | No sideways scroll (SC-003) | Pass | `scrollWidth` equals the viewport width at 320, 375, 767, 768, 1280 and 1920px. |
| V8 | Behavior in card mode (SC-004) | Pass | At 1280px: tab order Go back → Close → Phone segment → Prefix → Phone number → Confirm → Apple → Google → Log in (same as mobile). Empty submit: "Enter your phone number", focus on the field. `412345678`: invalid message. `0512345678`: confirmation "+966 51 234 5678". Email: single field; `name@` shows "Enter a valid email address" with focus; `name@example.com` confirms. Card stays 480px wide throughout and grows in height. Card `overflow` is `visible`, so focus outlines are not clipped. One banner, one main, one form. |
| V9 | Short window | Pass | 1280 × 600: document height 818px (48 + 722 card + 48), page scrolls vertically, whole card reachable. |
| V10 | No hardcoded values (SC-005) | Pass | No hex, `rgb(`, `px` or arbitrary-value classes in `src/screens`. `md:max-w-120` is 120 × the 4px spacing token. |
| V11 | Provisional notes (SC-006) | Pass | README (Screens entry and "Waiting for designer confirmation") and this file. A code comment above the wrapper also marks it. |
| V12 | Preview unaffected | Pass | `/?preview` renders "ilmi UI preview" with no card wrapper. |

## Provisional (awaiting designer confirmation)

Figma has no tablet or desktop frame. These choices use only existing tokens
([research.md](./research.md) R3–R6) and will be replaced by a Figma frame when one exists:

- Card from 768px up, max 480px wide (`md:max-w-120`).
- Page background `overlay-action` (light blue-grey).
- Card edge: `radius-md` (16px) plus `border-secondary` border plus `segment` shadow.
- Card placed 48px below the top of the page (not vertically centered), 48px gap at the bottom.

## Notes

- Screenshots were taken with `prefers-reduced-motion: reduce` emulated so transitions do not
  affect captures.
- At 768px and wider the whole screen, including the top bar, is inside the card.
