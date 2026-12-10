# ilmi-react

Web app for ilmi, built with Vite, React 19, TypeScript (strict) and Tailwind CSS v4.
Figma is the source of truth for design (see `.specify/memory/constitution.md`).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server. `/` shows the Create an account screen; `/?preview` shows the component preview. |
| `npm run test` | Run the logic and form tests once (Vitest + React Testing Library). |
| `npm run test:watch` | Run tests in watch mode. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Type-check in strict mode and build for production. |
| `npm run preview` | Serve the production build locally. |

## Design tokens

All design values (colors, fonts, text styles, spacing, radius, shadow, blur) live in the
`@theme` block of [`src/index.css`](src/index.css), copied from the Figma file
"UI-ilmi-app (EXT) Final 1 (Copy)". Tailwind's default color palette and radius scale are
removed, so only these tokens can be used.

- Colors: `bg-seablue-300`, `text-text-primary`, `border-border-secondary`, ...
- Text styles: `text-body-s|m|l`, `text-heading-l`, `text-title-m`, `text-label-m|s|social`
- Fonts: `font-sans` (Arial), `font-heading`, `font-label` (Inter)
- Spacing: Tailwind's numeric scale on a 4px grid (Figma 16px = `p-4`)
- Radius: `rounded-xs` 8, `rounded-sm` 12, `rounded-md` 16, `rounded-full`

Never put raw colors, pixel values or arbitrary-value classes (`bg-[#...]`, `p-[13px]`) in
components. If Figma has a value that is missing, add it to `@theme` first. The full catalog
with Figma names is in `specs/001-design-tokens-components/data-model.md`, and the preview
page shows every token with its live value.

### Swapping the heading font

Figma uses Loew Next Arabic ExtraBold, which is licensed. Until it is available, the free
**Readex Pro** is used as a stand-in. To switch:

1. Add the licensed font files (for example in `src/assets/fonts/`) with an `@font-face` rule.
2. Change the one line `--font-heading: ...;` in `src/index.css`.
3. Remove the `@fontsource-variable/readex-pro` import from `src/main.tsx` and uninstall it.

Every heading, title and button label uses `font-heading`, so nothing else needs editing.

## Shared components

`src/components/ui/` exports `Button`, `IconButton`, `InputField`, `SegmentedControl`,
`StepProgress` and `TopBar` from `src/components/ui/index.ts`. Props are documented in
`specs/001-design-tokens-components/contracts/components.md`. Icons are SVG files exported
from Figma in `src/assets/icons/`, wrapped as React components in `src/components/icons.tsx`. `InputField` accepts `ref` (React 19 ref-as-prop) so screens can focus a field.

## Screens

Each screen lives in `src/screens/<screen>/` with its own logic and tests, and is built only from the shared components and tokens.

- **Create an account** (`src/screens/create-account/`, Figma frame `2341:12062`): sign-up step 1 of 4. Phone (default, Saudi +966) or Email, switched with the segmented control.
  - `validation.ts`: format-only rules as pure functions (phone: 9 digits starting with 5, with `0`, `+966` or `00966` accepted; email: one `@` and a dotted domain).
  - `useCreateAccountForm.ts`: validate on submit, then live; focus the invalid field; simulated 1-second send, then a confirmation. Nothing is sent: there is no backend yet.
  - Back, close, Apple, Google and Log in are placeholders until routing and authentication exist.
  - Tablet and desktop (768px and wider): the screen shows in a centered 480px card with rounded corners, a border and a soft shadow on a tinted page background. **Provisional**: Figma has no frame for these widths, so this layout uses only existing tokens and waits for the designer to confirm it or supply a frame. Below 768px the screen is unchanged and matches Figma.
  - Spec and validation results: `specs/002-create-account-screen/`.
  - Web layout spec and validation results: `specs/003-create-account-web-layout/`.

There is no router yet: `src/App.tsx` shows the screen, or the lazily loaded preview when the URL has `?preview`.

## Waiting for designer confirmation

These are derived from existing tokens because the Figma frame does not show them. They are
marked "provisional" on the preview page:

- Hover and pressed states (slightly darker) for all buttons and segments
- Disabled state (40% opacity) and loading state (spinner)
- Error state and the `--color-error` red (`#D92D20`)
- The heading font stand-in (see above)
- Create an account: the Email mode field (one field, placeholder "Email address") and the
  confirmation box are not in the Figma frame
- Create an account: the tablet and desktop layout (768px and wider): card width, the tinted page
  background, the border plus shadow, and the card sitting near the top of the page
- Some Figma border and fill colors are below the 3:1 contrast guideline for UI elements;
  see `specs/001-design-tokens-components/validation.md`

## Project workflow

Features follow Spec Kit: `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` →
`/speckit-implement`. Specs live in `specs/`.
