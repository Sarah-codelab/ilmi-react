# Quickstart & Validation: Design Tokens & Shared Components Foundation

## Prerequisites

- Node.js LTS and npm
- On branch `001-design-tokens-components`
- `npm install` run after dependencies are added (Vitest, Testing Library, jsdom, fonts)

## Run

```bash
npm run dev       # opens the preview page (default view)
npm run test      # logic and form tests
npm run lint      # zero errors expected
npm run build     # strict type check + production build, zero errors expected
```

## Validation scenarios

| # | Scenario | Steps | Expected |
|---|---|---|---|
| V1 | Tokens match Figma (SC-001) | Open the "Design tokens" section of the preview page; compare with the Figma variables panel for frame `2341:12062` | Every Figma variable in [data-model.md](./data-model.md) is shown with the same value; provisional tokens are labeled |
| V2 | No hardcoded values (SC-002) | Search `src/components` and `src/preview` for `#[0-9a-fA-F]{3,8}`, `rgb(`, `[0-9]px`, and `-[` (arbitrary values) | No matches (except `src/index.css` `@theme`) |
| V3 | All variants and states shown (SC-003) | Scroll the preview page | Each component in [contracts/components.md](./contracts/components.md) appears in every variant/state from [data-model.md](./data-model.md), each with a text label |
| V4 | Visual match at 375px (SC-004) | Browser devtools, 375px width; place beside the Figma screenshot | Top bar, step progress, segmented control, inputs and buttons match in color, type, spacing and radius |
| V5 | Keyboard (SC-005) | Use only Tab, Shift+Tab, Enter, Space, arrow keys | Every interactive element is reachable, shows a visible focus ring, and operates; arrow keys switch segments |
| V6 | Responsive (FR-013) | Resize to 320px, 768px, 1280px | No horizontal scroll; layout remains readable |
| V7 | Logic tests (FR-017) | `npm run test` | All tests pass: Button disabled/loading, InputField error/helper/counter/disabled, SegmentedControl selection, StepProgress clamping, TopBar optional actions |
| V8 | Contrast (SC-006) | Check text/background pairs in devtools' contrast checker | ≥ 4.5:1 for text (3:1 for large text and UI boundaries); any failure listed for the designer |
| V9 | Font swap point | Change `--font-heading` in `src/index.css` to another font | All headings, titles and button labels change; nothing else needs editing |
