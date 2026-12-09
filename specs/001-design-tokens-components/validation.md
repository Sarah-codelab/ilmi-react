# Validation: Design Tokens & Shared Components Foundation

**Date**: 2026-12-09 | **Branch**: `001-design-tokens-components`

Results of the checks in [quickstart.md](./quickstart.md).

## Gates

| Gate | Result |
|---|---|
| `npm run lint` | Pass, 0 problems |
| `npm run build` (strict type check + build) | Pass. JS 259.9 KB (79.9 KB gzip), CSS 29.1 KB (6.1 KB gzip) |
| `npm run test` | Pass, 5 files, 32 tests |
| Bundle budget (≤ 50 KB gzip added) | Pass: +11.3 KB gzip JS compared with the Vite template build (68.6 KB) |

## Quickstart checks

| # | Check | Result | Notes |
|---|---|---|---|
| V1 | Tokens match Figma | Pass | All 33 Figma variables used by frame `2341:12062` have a token with the same value. Confirmed by the project owner on 2026-12-09 ("Tokens look right"). |
| V2 | No hardcoded values | Pass | No hex/rgb colors, pixel values or arbitrary-value classes in `src/components` or `src/preview`; the only `px` matches are in prose (e.g. "at 375px"). |
| V3 | All variants and states shown | Pass | Every variant and state from data-model.md is on the preview page and labeled. Hover and pressed are shown as live "try it" samples. |
| V4 | Visual match at 375px | Pass (pending designer sign-off) | Screenshot at 375px compared with the Figma screenshot: layout, colors, radii and spacing match. Known differences: heading font stand-in; subtitle line break (Figma forces one after "access"); Prefix field 136px instead of 135px (4px grid). |
| V5 | Keyboard | Pass | Automated tab-through of the preview page: 41 of 41 tabbable elements reached in order; 5 disabled controls skipped; arrow keys move SegmentedControl selection and focus; Enter/Space activate buttons. Every interactive component has a `focus-visible` outline (or `focus-within` ring for InputField) in `text-action` #022B4B. |
| V6 | Responsive | Pass | No horizontal overflow at 320, 375, 768 or 1280px (no element extends past the viewport). Two-column layout from `lg:`; the sample screen is framed at a fixed phone width on `md:` and up. |
| V7 | Logic tests | Pass | 32 tests: Button disabled/loading blocking, InputField error/helper/counter/disabled/required, SegmentedControl selection and keys, getSegments clamping, TopBar optional actions. |
| V8 | Contrast | Pass for text; 6 UI colors flagged | See below. |
| V9 | Font swap point | Pass | Changing only `--font-heading` in `src/index.css` changed the built CSS; `.font-heading` reads `var(--font-heading)` and no other file names the font. Reverted afterwards. |

## V8: Contrast results (WCAG 2.1)

Text must reach 4.5:1; UI component boundaries and meaningful graphics 3:1. Translucent colors
were composited over white.

| Pair | Ratio | Needed | Result |
|---|---|---|---|
| Body text: text-primary on white | 17.96 | 4.5 | Pass |
| Labels, helper text: text-secondary on white | 7.74 | 4.5 | Pass |
| Titles, links, segment labels: text-action on white | 14.49 | 4.5 | Pass |
| Primary button label: text-primary on seablue-300 | 10.37 | 4.5 | Pass |
| Social button label: button-text-social on white | 18.73 | 4.5 | Pass |
| Error text: error on white | 4.83 | 4.5 | Pass |
| Unselected segment label: text-action on overlay track | 11.97 | 4.5 | Pass |
| Focus ring: text-action on white | 14.49 | 3 | Pass |
| Focus ring: text-action on seablue-300 | 8.37 | 3 | Pass |
| Active step: lavender-400 on white | 4.04 | 3 | Pass |
| Dropdown arrow: icon-secondary on white | 2.89 | 3 | **Flag** |
| Input border: border-secondary on white | 1.36 | 3 | **Flag** |
| Outline button border: border-outline on white | 1.73 | 3 | **Flag** |
| Inactive step: track-inactive on white | 1.18 | 3 | **Flag** |
| Primary button fill: seablue-300 on white | 1.73 | 3 | **Flag** |
| Segmented track: overlay-action on white | 1.21 | 3 | **Flag** |

**For the designer**: the six flagged values are Figma colors, kept as designed (Constitution VI:
Figma wins). Mitigations in place: buttons and inputs are identified by their text or label, the
step bar exposes "Step n of total" to screen readers, and the focus ring passes everywhere. The
input border (1.36:1) and the dropdown arrow (2.89:1) are the ones most worth darkening.

## Open items for the designer

- Confirm or replace the provisional states: hover, pressed, disabled, loading, error and the
  `--color-error` red #D92D20.
- Supply the licensed Loew Next Arabic font (Readex Pro is the stand-in).
- Placeholder text uses `text-primary`, as in Figma, so empty and filled fields look alike.
- The six low-contrast UI colors above.
