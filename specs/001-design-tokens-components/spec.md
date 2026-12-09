# Feature Specification: Design Tokens & Shared Components Foundation

**Feature Branch**: `001-design-tokens-components`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Foundation for the ilmi-react web app: design tokens and shared
components, built from the Figma file (my copy):
https://www.figma.com/design/tNKfEg8qLvqUIf01XvA0Wb/UI-ilmi-app--EXT--Final-1--Copy-?node-id=2341-12062
What is needed: 1. Design tokens: read colors, fonts, spacing and corner radius from Figma and
put them in the Tailwind theme, so later screens never use hardcoded values. 2. Shared
components, each with its variants and states: Button (primary, outline, text-link), IconButton,
InputField (with a label on the border and optional start/end slots), SegmentedControl,
StepProgress, TopBar. 3. A simple preview page that shows every component, so I can compare it
with Figma. Not in scope: full screens, routing, backend. The first screen to build later is
'Create an account' (Phone/Email), which will reuse these components."

**Design reference**: Figma file `UI-ilmi-app (EXT) Final 1 (Copy)`, frame `2341:12062`
("Create an account", 375 × 750).

## User Scenarios & Testing *(mandatory)*

The "users" of this feature are the people building and reviewing ilmi screens: the developer
who assembles screens from shared parts, and the designer/reviewer who checks that the result
matches Figma. End users of the app benefit indirectly through a consistent interface.

### User Story 1 - Design values defined once from Figma (Priority: P1)

As a developer, I can style any element using named design values (colors, font styles,
spacing steps, corner radii) taken directly from the Figma design, so that I never type a raw
color code or pixel value into a screen and a design change is made in one place.

**Why this priority**: Every component and every future screen depends on these values. Without
them, nothing else can be built in a way that satisfies the project's "no hardcoded design
values" rule.

**Independent Test**: Open the design-value catalog and compare each named value against the
Figma variables panel for the reference frame; every Figma variable used by the frame has a
matching named value with the same result.

**Acceptance Scenarios**:

1. **Given** the Figma file's color variables (e.g. `colors/text/textPrimary` #07172D,
   `color/seablue/300` #67D3EE, `color/lavender/400` #9D6AB9,
   `colors/border/borderSecondaryDefault` #DADDE3), **When** a developer looks up the
   project's color tokens, **Then** each one exists under a recognizable name with the same value.
2. **Given** the Figma spacing scale (0, 4, 8, 12, 16, 24) and radius scale (8, 12, 16, full),
   **When** a developer applies spacing or rounding, **Then** these exact steps are available by
   name.
3. **Given** the Figma text styles (body S 12/16, body M 14/20, body L 16/24, plus the heading,
   title and button-label styles visible in the frame), **When** a developer sets text,
   **Then** each style is available by name with its font family, size, weight and line height.
4. **Given** a component or screen file, **When** it is reviewed, **Then** it contains no raw
   color codes, pixel spacing, font sizes or radius values.

---

### User Story 2 - Reusable building-block components (Priority: P1)

As a developer, I can compose a screen like "Create an account" entirely from ready-made
components (Button, IconButton, InputField, SegmentedControl, StepProgress, TopBar), each
offering the variants and states shown in Figma, so screens are faster to build and look
consistent.

**Why this priority**: These components are the direct input to the first real screen. They
are equal in priority to the tokens but depend on them.

**Independent Test**: Using only these components and tokens, a developer can reproduce the
visible parts of the "Create an account" frame (top bar, step progress, Email/Phone switch,
prefix + phone number fields, primary button, social-login outline buttons, "Log in" text link)
without writing any new styled element.

**Acceptance Scenarios**:

1. **Button** — **Given** a label and optional leading/trailing icon, **When** rendered as
   *primary*, *outline* or *text-link*, **Then** it matches the corresponding Figma button
   (filled sea-blue "CONFIRM AND SEND A CODE"; bordered "Apple"/"Google"; underlined
   "LOG IN" with icon), and supports default, hover, pressed/active, focused, disabled and
   loading states; it can be full-width or fit its content.
2. **IconButton** — **Given** an icon and an accessible name, **When** rendered, **Then** it
   appears as the 40 × 40 circular button used for "back" and "close" in the top bar, with
   default, hover, pressed, focused and disabled states.
3. **InputField** — **Given** a label, **When** rendered, **Then** the label sits on the top
   border of the field (as in "Prefix"); the field supports an optional start slot (e.g. a flag
   icon) and end slot (e.g. a dropdown arrow), placeholder text, an optional required marker,
   optional helper text, and an optional character counter; and it shows distinct default,
   focused, filled, error (with message), and disabled states.
4. **SegmentedControl** — **Given** two or more options each with a label and optional icon
   (e.g. "Email" / "Phone"), **When** the user selects one, **Then** the selected option is
   highlighted as in Figma (raised white segment on a grey track), exactly one option is
   selected at a time, and the change is reported to the screen using it.
5. **StepProgress** — **Given** a total number of steps and the current step, **When**
   rendered, **Then** it shows one bar segment per step, with completed/current segments in the
   active (lavender) color and remaining segments in the inactive color, as in the 4-segment
   bar under the top bar.
6. **TopBar** — **Given** a title and optional left and right actions, **When** rendered,
   **Then** it shows the centered uppercase title with a back IconButton on the left and an
   optional close IconButton on the right, matching the Figma "Bars / Top Bar" layout; either
   action may be omitted without shifting the title off-center.

---

### User Story 3 - Preview page to compare with Figma (Priority: P2)

As the designer or developer reviewing the work, I can open one page that shows every
component in every variant and state, plus the design-value catalog, so I can compare it side
by side with Figma and approve it.

**Why this priority**: It is the review and sign-off tool for Stories 1 and 2, but the
components are usable without it.

**Independent Test**: Open the preview page at 375px width and confirm that every component
listed in Story 2 appears in each variant and state, labeled, and that colors, type styles,
spacing and radii are shown as swatches/samples.

**Acceptance Scenarios**:

1. **Given** the app is running, **When** the reviewer opens it, **Then** the preview page is
   shown with a section per component and a section for design values.
2. **Given** a component section, **When** the reviewer views it, **Then** each variant and
   state is displayed with a visible text label naming it (e.g. "Button / outline / disabled").
3. **Given** interactive components (InputField, SegmentedControl), **When** the reviewer types
   or selects, **Then** the component responds live so its states can be tried by hand.
4. **Given** a viewport of 375px, **When** the page is viewed, **Then** nothing overflows
   horizontally; at tablet and desktop widths the page remains readable.

---

### Edge Cases

- A Button label too long for its width wraps or truncates without breaking the button's
  height or overlapping its icons.
- A TopBar title longer than the space between the two icon buttons is truncated with an
  ellipsis and stays centered.
- An InputField with an error and helper text shows the error message in place of the helper
  text, never both overlapping.
- An InputField label that is wider than the field's start padding still sits on the border
  without being clipped.
- A disabled Button or IconButton cannot be activated by mouse, touch or keyboard.
- A loading Button cannot be activated again until loading ends, and keeps its width.
- StepProgress given a current step below 1 or above the total shows the nearest valid value
  rather than breaking.
- A SegmentedControl with a single option, or with none selected initially, still renders
  sensibly (first option selected by default).
- A Figma value that is used in the frame but has no Figma variable (e.g. a one-off color) is
  added as a named token rather than written inline.

## Requirements *(mandatory)*

### Functional Requirements

**Design tokens**

- **FR-001**: The project MUST define named design tokens for every color, text style, spacing
  step and corner radius used in the reference Figma frame, with values copied from Figma.
- **FR-002**: Token names MUST be traceable to the Figma variable names (e.g. Figma
  `colors/text/textPrimary` → a token clearly recognizable as "text primary").
- **FR-003**: Text-style tokens MUST include font family, size, weight and line height; the
  required font families MUST load so text renders in the Figma typeface.
- **FR-004**: Components and screens MUST use only these tokens for color, typography, spacing
  and radius; no raw design values may appear in them.

**Shared components**

- **FR-005**: The project MUST provide a Button component with *primary*, *outline* and
  *text-link* variants; optional leading and trailing icons; full-width and content-width
  sizing; and default, hover, pressed, focused, disabled and loading states.
- **FR-006**: The project MUST provide an IconButton component (circular, icon-only) with
  default, hover, pressed, focused and disabled states, which always carries an accessible name.
- **FR-007**: The project MUST provide an InputField component with a label on the top border;
  optional start and end slots; placeholder; optional required marker, helper text and
  character counter; and default, focused, filled, error and disabled states.
- **FR-008**: InputField MUST support both free-text entry and a selector look (value plus
  dropdown arrow, as in the "Prefix" field) via its slots, without a separate component.
- **FR-009**: The project MUST provide a SegmentedControl component that takes a list of
  options (label plus optional icon), shows exactly one as selected, and reports changes.
- **FR-010**: The project MUST provide a StepProgress component that takes the total number of
  steps and the current step and renders one segment per step in active/inactive colors.
- **FR-011**: The project MUST provide a TopBar component with a centered title and optional
  left and right actions (IconButtons), matching the Figma top bar.
- **FR-012**: Every interactive component MUST be fully operable by keyboard, show a visible
  focus indicator, and expose its role, name and state to assistive technology (e.g. selected
  segment, disabled button, field error).
- **FR-013**: Every component MUST render correctly at 375px width first and adapt to larger
  widths without horizontal overflow.

**Preview page**

- **FR-014**: The app MUST show a preview page that displays every component in every variant
  and state listed in FR-005 to FR-011, each with a visible label.
- **FR-015**: The preview page MUST display the design tokens: color swatches with names and
  values, text-style samples, and spacing and radius samples.
- **FR-016**: Interactive components on the preview page MUST be live (typing, selecting,
  focusing works).

**Quality**

- **FR-017**: Behavior with logic MUST have automated tests: InputField states (error, helper,
  counter, disabled), SegmentedControl selection and change reporting, StepProgress segment
  calculation including out-of-range values, Button disabled/loading blocking activation, and
  TopBar optional actions. Purely visual details are checked against Figma, not by tests.

### Key Entities

- **Design token**: A named design value (color, text style, spacing step, or radius) with
  its Figma source name and value.
- **Component variant**: A named visual style of a component (e.g. Button *outline*).
- **Component state**: A named interaction or validation condition of a component (e.g.
  *focused*, *disabled*, *error*, *loading*).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the Figma variables used by the reference frame have a matching token
  with an identical value.
- **SC-002**: A review of all component files finds zero raw color codes, pixel spacing, font
  sizes or radius values.
- **SC-003**: All 6 components are shown on the preview page in 100% of the variants and
  states listed in the requirements, each labeled.
- **SC-004**: When the preview page at 375px is placed side by side with the Figma frame, the
  reviewer finds no visible difference in color, type style, spacing or corner radius for any
  component (sign-off by the reviewer).
- **SC-005**: Every interactive component on the preview page can be reached and operated using
  only the keyboard, with a visible focus indicator on each.
- **SC-006**: Text and interactive elements meet a contrast ratio of at least 4.5:1 (or 3:1 for
  large text and UI boundaries), or any Figma color that falls short is flagged to the designer.
- **SC-007**: The visible parts of the "Create an account" frame can be assembled from these
  components without creating any new styled element (validated when that screen is built).

## Assumptions

- The Figma file linked above is the source of truth; the "Create an account" frame
  (`2341:12062`) is the primary reference, and other frames in the file may be consulted for
  component states not shown there (hover, error, disabled).
- Where Figma does not show a state (e.g. hover, pressed, loading), the state is derived from
  the existing tokens (e.g. a darker or lighter step of the same color) and confirmed during
  review.
- The heading and button-label typeface visible in the frame (bold rounded sans-serif) is taken
  from the Figma text styles during planning; body text uses Arial, as defined in the Figma
  variables. If a font cannot be licensed or loaded for the web, the closest available
  alternative is proposed to the designer.
- The preview page is the app's default view for now, since routing is out of scope; it will be
  moved behind a route or removed when real screens are added.
- The phone status bar (9:41, signal, battery) in the Figma frame is a device mock-up and is not
  built.
- Social sign-in buttons (Apple, Google) are covered by the Button *outline* variant with an
  icon; the brand icons themselves are used as image assets.
- Icons are taken from the Figma file as image assets; no icon library is added.
- Out of scope: full screens (including "Create an account"), routing, backend, form submission,
  and real phone/email validation logic.
- No git branch was created automatically (no branch hook is configured); the developer creates
  the `001-design-tokens-components` branch before implementation, per the project workflow.
