# Validation: Create an Account Screen (Phone / Email)

**Date**: 2026-12-09 | **Branch**: `002-create-account-screen`

Results of the checks in [quickstart.md](./quickstart.md).

## Gates

| Gate | Result |
|---|---|
| `npm run lint` | Pass, 0 problems |
| `npm run build` (strict type check + build) | Pass. Main JS 247.5 KB (78.4 KB gzip); preview split into its own 19.3 KB (4.5 KB gzip) chunk, loaded only at `/?preview` |
| `npm run test` | Pass, 7 files, 98 tests: 32 from feature 001 plus 66 new (48 validation, 17 screen flow, 1 InputField ref) |
| New dependencies | None |

## Quickstart checks

| # | Check | Result | Notes |
|---|---|---|---|
| V1 | Default state | Pass | `/` renders the screen (h1 "Create an account"); Phone selected; +966 prefix; empty field; step 1 of 4. Covered by screen tests. |
| V2 | Valid phone | Pass | `0512345678` + Enter: ~1 s loading, then "We've sent a verification code to +966 51 234 5678." (screen test with fake timers). |
| V3 | Phone errors | Pass | Required and invalid messages, focus moves to the field, error clears as soon as the value is valid (screen tests). |
| V4 | Switch to email | Pass | Click and arrow keys; one email field; values kept per method; other method's error hidden (screen tests). |
| V5 | Email errors and success | Pass | Required, invalid, then confirmation with the trimmed address (screen tests). |
| V6 | Double submit | Pass | A second click or Enter while sending is ignored; confirmation arrives on the first submit's schedule (screen test). |
| V7 | data-model.md examples | Pass | Every valid/invalid phone and email example is a table-driven unit test (48 tests). |
| V8 | Figma match at 375px | Pass | Figma frame `2341:12062` re-read via the Figma MCP. Every measured element sits at the same top position and height as in Figma (status bar excluded): top bar 0/56, progress 66/6, heading 98/26, subtitle 136/48, switch 216/64, fields 304/56, button 384/56, "or continue with" 512/20, social buttons 556/56, "Already have an account?" 636/20, Log in 656/40. Known differences: heading font stand-in; subtitle wraps naturally instead of Figma's forced break. |
| V9 | No hardcoded values | Pass | No hex/rgb colors, pixel values or arbitrary-value classes in `src/screens`. |
| V10 | Keyboard and screen reader | Pass | Tab order follows the visual order in both modes (back, close, switch, prefix, phone, confirm, Apple, Google, Log in; email mode: switch → email address → confirm). Only the selected segment is a tab stop; arrow keys switch. Focus moves to the invalid field after the error renders; errors are linked with `aria-describedby` and `aria-invalid`; the confirmation is in an always-present `role="status"` region. Landmarks: one banner (top bar, h1), one main (h2 "Join our community"), a form named "Create an account". |
| V11 | Responsive | Pass | No horizontal overflow at 320, 375, 768 or 1280px; centered 384px column from `md:`. |
| V12 | Preview still available | Pass | `/?preview` renders the component preview (h1 "ilmi UI preview"). |

## Notes

- Email mode in headless screenshots first showed the old switch highlight: headless Chrome
  froze the 150 ms CSS transition. With transitions disabled the highlight is correct; the
  state (`aria-checked`) and classes were correct in both runs.
- The read-only Prefix field is a tab stop and is announced as "Prefix, +966, read only".
  Country selection is out of scope; it can be removed from the tab order when a real picker
  replaces it.
- The confirmation text (`text-primary` on the `overlay-action` tint) is above 12:1 contrast.

## Open items for the designer

- Email mode layout (single field, placeholder "Email address"): not in the Figma frame.
- Confirmation box look and wording: not in the Figma frame.
- Error state and red (`#D92D20`), shared with feature 001.
- Heading font stand-in (Readex Pro for Loew Next Arabic).
