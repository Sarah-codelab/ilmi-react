# Research: Design Tokens & Shared Components Foundation

**Feature**: `001-design-tokens-components` | **Date**: 2026-12-09

Sources: Figma frame `2341:12062` / content node `2341:12142` (variables, design context,
screenshot), the current repository, and the technical choices given by the project owner.

## R1. Where and how design tokens live

- **Decision**: All tokens are CSS custom properties in a single `@theme` block in
  `src/index.css` (Tailwind CSS v4). Tailwind's default color palette and radius scale are reset
  (`--color-*: initial;`, `--radius-*: initial;`) so only Figma-derived values exist as
  utilities. The 4px spacing base (`--spacing: 4px`) is kept.
- **Rationale**: Tailwind v4 generates utilities directly from `@theme` variables, so a token
  is defined once and used as a class (`bg-seablue-300`, `rounded-sm`, `text-body-m`).
  Resetting the default palette makes off-design colors impossible to use by accident, which
  enforces Constitution Principle VI mechanically.
- **Alternatives considered**: a JS `tailwind.config` (v3 style; not idiomatic in v4); a
  separate `tokens.css` file (owner asked for `src/index.css`); keeping Tailwind's default
  palette (allows hardcoded-looking values like `text-sky-500`).

## R2. Spacing scale mapping

- **Decision**: Keep Tailwind's numeric scale on a 4px base and document the mapping from
  Figma names: `spacingNone`=0, `spacingXs`/`half`=1 (4px), `spacingS`=2 (8px),
  `spacingM`=3 (12px), `spacingL`/`3`=4 (16px), `spacing2Xl`=6 (24px). Component sizes on the
  same grid use the scale too: 40px = `10`, 56px = `14`, 6px bar = `1.5`, 20px = `5`, 24px = `6`.
- **Rationale**: Every Figma spacing value is a multiple of 4px, so the scale reproduces them
  exactly with no arbitrary values. Named aliases such as `--spacing-xs` were rejected because
  Tailwind v4 also uses `xs`/`sm` names in other namespaces (e.g. `max-w-xs`), which would be
  ambiguous.
- **Alternatives considered**: named spacing tokens (`p-xs`); arbitrary values (`p-[16px]`,
  banned by the constitution).

## R3. Corner radius mapping

- **Decision**: `--radius-xs: 8px` (Figma `radius/xSmall`), `--radius-sm: 12px`
  (`radius/radiusS`, `radius/small`), `--radius-md: 16px` (`radius/radiusM`),
  `--radius-full: 9999px` (`radius/radiusFull` = 200, and the 48px/100px pill radii).
- **Rationale**: Figma's `radiusS` cannot map to `rounded-s`, which is a Tailwind logical-side
  utility (start corners). A size ladder (`xs`/`sm`/`md`/`full`) avoids the clash.
- **Alternatives considered**: keeping Tailwind defaults (values don't match Figma).

## R4. Colors

- **Decision**: Two layers of color tokens in `@theme`:
  1. **Palette** (Figma `color/...` variables): `neutral-black` #07172D, `neutral-600` #4B5362,
     `lavender-400` #9D6AB9, `seablue-300` #67D3EE, `darkblue-100` #C0CED8,
     `darkblue-700` #07172D, `green` #249F58, `white` #FFFFFF.
  2. **Semantic** (Figma `colors/...` variables and unnamed values used in the frame):
     `text-primary` #07172D, `text-secondary` #4B5362, `text-action` #022B4B,
     `icon-action` #022B4B, `icon-secondary` #9298A5, `icon-inverted` #FFFFFF,
     `surface-primary` #FFFFFF, `border-secondary` #DADDE3, `button-text-social` #121212,
     and three translucent values used without a Figma variable: `overlay-action`
     rgba(2,43,75,0.10) (icon-button and segmented-control track), `track-inactive`
     rgba(7,23,45,0.08) (StepProgress inactive), `border-outline` rgba(7,23,45,0.25)
     (outline button border).
- **Rationale**: Semantic tokens let components say what a color is for; the palette keeps
  the link to Figma names (FR-002). Unnamed values are still turned into tokens, as the spec's
  edge cases require.
- **Note**: Utility names repeat the namespace (e.g. `text-text-primary`). This is accepted to
  keep names identical to Figma; it is documented in `data-model.md`.

## R5. States not shown in the frame (hover, pressed, disabled, loading, error)

- **Decision**: Derive them from existing tokens and flag them as **provisional** on the
  preview page until the designer confirms:
  - hover: `brightness-95` (filled) or `bg-overlay-action` (outline, text-link, icon);
  - pressed: `brightness-90` (filled) or a stronger overlay (outline, text-link, icon);
  - disabled: `opacity-40`, `cursor-not-allowed`, not focusable when `disabled`;
  - loading: built-in `animate-spin` ring in the label color, label hidden visually but kept
    for screen readers, width preserved;
  - focus: `focus-visible` 2px ring in `text-action` (#022B4B) with 2px offset;
  - error: new provisional token `--color-error: #D92D20` for border, helper icon and message.
- **Rationale**: The constitution forbids hardcoded values, so derived states must still come
  from tokens or Tailwind's built-in filters/opacity. The `#022B4B` focus ring keeps more than
  3:1 contrast on white and on sea-blue, unlike a sea-blue ring (about 1.7:1 on white).
- **Alternatives considered**: searching other Figma frames for these states (can still be done
  during implementation if they exist; the tokens make it a one-line swap).

## R6. Fonts

- **Decision**:
  - Body: `--font-sans: Arial, Helvetica, sans-serif` (Figma `body/*` styles use Arial; no
    download needed).
  - Heading / title / button label (Figma: **Loew Next Arabic ExtraBold**, commercial):
    `--font-heading: "Readex Pro", Arial, sans-serif` with weight 700, as a free fallback
    set in this one token. Swapping in the licensed font later means adding its files and
    changing this one line.
  - Social button labels (Figma: **Inter SemiBold**): `--font-label: "Inter", Arial,
    sans-serif`.
  - Both web fonts are self-hosted with `@fontsource-variable/readex-pro` and
    `@fontsource-variable/inter`, imported once in `src/main.tsx`.
- **Rationale**: Readex Pro is a free (OFL) geometric sans close in shape to Loew Next and also
  covers Arabic, which the app is likely to need (Saudi +966 prefix). Self-hosting avoids a
  third-party request to Google Fonts and works offline in development. Each package adds only
  font files and CSS (~30–50 KB per subset actually used).
- **Alternatives considered**: Google Fonts `<link>` (no dependency, but an external request
  and privacy concern); Outfit or Plus Jakarta Sans (Latin-only); Tajawal (Arabic support but
  a less geometric Latin design).

## R7. Text styles

- **Decision**: Tailwind v4 `--text-*` tokens with line height, letter spacing and weight:

  | Token | Size / line height | Other | Figma usage |
  |---|---|---|---|
  | `body-s` | 12 / 16 | Arial 400 | `body/S/regular`, input label |
  | `body-m` | 14 / 20 | Arial 400 | `body/M/regular`, "or continue with" |
  | `body-l` | 16 / 24 | Arial 400 | `body/L/regular`, input text, subtitle |
  | `heading-l` | 24 / 1.1 | heading font, tracking −0.96px | "Join our community" |
  | `title-m` | 14 / 20 | heading font, uppercase | top bar title, primary button |
  | `label-m` | 14 / 1 | heading font, tracking −0.56px | segmented control labels |
  | `label-s` | 12 / 20 | heading font, uppercase, underline | "LOG IN" text link |
  | `label-social` | 14 / normal | Inter 600 | Apple / Google buttons |

- **Rationale**: One token per distinct Figma text use keeps components free of raw sizes.

## R8. Other visual tokens

- **Decision**: `--shadow-segment: 0 5px 5px rgba(2,43,75,0.06)` (selected segment) and
  `--blur-glass: 15px` (icon buttons and segmented track use `backdrop-blur-[15px]` in Figma).
- **Rationale**: These are the only remaining raw values in the design context.

## R9. Icons and logos

- **Decision**: Export each icon from Figma as an SVG file into `src/assets/icons/` (arrow-left,
  close, email, phone, arrow-down, login, apple, google, flag-sa). Components receive icons as
  React nodes (e.g. `<img src={arrowLeft} alt="" />`) through `icon`/`startSlot`/`endSlot`
  props. No icon library is added.
- **Rationale**: The owner chose exported image files; passing icons as nodes keeps components
  independent of any specific icon.
- **Note**: Figma asset URLs from `get_design_context` expire after 7 days; the implementation
  step must fetch fresh URLs and download the files with `curl -L`, never reference Figma URLs at
  runtime.

## R10. Testing setup

- **Decision**: Add dev dependencies `vitest`, `jsdom`, `@testing-library/react`,
  `@testing-library/user-event` and `@testing-library/jest-dom`. Configure Vitest inside
  `vite.config.ts` (`test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' }`) and add
  `"test": "vitest run"` (plus `"test:watch": "vitest"`) to `package.json`. Tests sit next to
  the component (`Button.test.tsx`). Scope follows Constitution Principle III: logic and form
  behavior only.
- **Rationale**: Vitest reuses the Vite config and transforms, so there is no second build
  setup. Use a Vitest major that supports the installed Vite 8.
- **Alternatives considered**: Jest (needs separate TypeScript/ESM transform setup);
  Playwright component tests (heavier than needed for logic tests).

## R11. TypeScript strict mode

- **Decision**: Add `"strict": true` to `tsconfig.app.json` and `tsconfig.node.json`.
- **Rationale**: Required by Constitution Principle I. The current code is the Vite template and
  will be replaced, so enabling it now costs nothing.

## R12. Variant handling and class composition

- **Decision**: Variants are plain typed lookup objects (`Record<Variant, string>`) of Tailwind
  classes inside each component; a 3-line local `cn(...classes)` helper in `src/lib/cn.ts` joins
  class strings. No `clsx`, `class-variance-authority` or `tailwind-merge`.
- **Rationale**: Constitution Principle V (minimal dependencies). Six components with 1–3
  variants each do not justify a variant library.

## R13. Preview page as default view

- **Decision**: `src/App.tsx` renders `<PreviewPage />` directly. The Vite template content
  (`App.css`, `hero.png`, `react.svg`, `vite.svg`, template `:root` styles in `index.css`) is
  removed.
- **Rationale**: Owner's choice; routing is out of scope. When the first screen is built, the
  preview moves behind a route or a dev-only flag.
