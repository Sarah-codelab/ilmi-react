# Feature Specification: Create an Account Web Layout (Tablet and Desktop)

**Feature Branch**: `003-create-account-web-layout`

**Created**: 2026-12-10

**Status**: Draft

**Input**: User description: "Web layout for the 'Create an account' screen (the existing screen in
src/screens). Figma has no desktop frame, so the wider layouts are provisional until the designer
confirms them. 1. Mobile (375px and up to tablet): unchanged, it must keep matching the Figma frame
exactly. 2. Tablet and desktop (md: and up): the form sits in a wider centered card, about 480px
wide, on a page background taken from the existing tokens. The card has a clear separation from the
background (corner radius and border or shadow from existing tokens). 3. Use only existing tokens
and shared components. No new hardcoded values and no new tokens. 4. Nothing scrolls sideways at
320, 375, 768, 1280 and 1920px. On very wide screens the card stays centered and does not stretch.
5. Mark the tablet and desktop layouts as provisional in the validation notes and the README. Out of
scope: a second column, images, routing, new screens."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sign up comfortably on a tablet or desktop (Priority: P1)

A visitor opens the Create an account screen on a tablet or a desktop browser. Instead of a narrow
mobile column on a plain page, they see the whole screen (top bar, step progress, heading, sign-up
method switch, fields, confirm button, social buttons and "Log in" link) inside a centered card
about 480px wide that stands out clearly from a tinted page background. Everything works exactly as
it does on mobile.

**Why this priority**: This is the feature itself. Without it, the screen looks like a phone page
stranded in a large window, which the constitution (Principle VII) no longer allows for a web app.

**Independent Test**: Open the screen at 768px and at 1280px wide. The content sits in one centered
card of about 480px on a page background, the card has visible rounded corners and an edge (border
or shadow), and phone and email sign-up still work end to end.

**Acceptance Scenarios**:

1. **Given** a window 768px wide, **When** the screen loads, **Then** the content appears inside a
   single card about 480px wide, centered horizontally, on a page background that differs from the
   card surface.
2. **Given** a window 1280px or 1920px wide, **When** the screen loads, **Then** the card keeps the
   same width as at 768px and stays centered; it does not stretch to fill the window.
3. **Given** the card layout, **When** the visitor looks at its edges, **Then** the card has rounded
   corners and a border or shadow that separates it from the background.
4. **Given** the card layout, **When** the visitor submits a phone number or email, triggers an
   error, or switches method, **Then** the behavior matches the mobile screen and the card grows in
   height to fit any message without clipping it.
5. **Given** the card layout, **When** the visitor uses only the keyboard, **Then** tab order and
   visible focus are the same as on mobile.

---

### User Story 2 - Mobile stays exactly as designed (Priority: P1)

A visitor on a phone (375px up to just below tablet width) sees the screen exactly as it is today:
full width, no card, no page background, matching the Figma frame.

**Why this priority**: The 375px layout is the only one the designer has signed off. Breaking it to
add the wider layout would be a regression (constitution Principles IV and VII).

**Independent Test**: Compare a 375px screenshot of the screen before and after the change; they
are identical, and every element still sits at the positions recorded in the previous validation
against Figma frame `2341:12062`.

**Acceptance Scenarios**:

1. **Given** a window 375px wide, **When** the screen loads, **Then** it looks identical to the
   current screen and to the Figma frame, with no card edge, rounded corners or page background
   visible.
2. **Given** a window 320px wide, **When** the screen loads, **Then** it uses the mobile layout and
   nothing scrolls sideways.
3. **Given** a window between 376px and 767px wide, **When** the screen loads, **Then** it uses the
   mobile layout.

---

### User Story 3 - The provisional status is visible to the team (Priority: P2)

A teammate or the designer reading the project notes can see that the tablet and desktop layouts
were not designed in Figma and are waiting for the designer's confirmation.

**Why this priority**: The constitution requires provisional layouts to be marked; it does not
change what visitors see, so it ranks below the layouts themselves.

**Independent Test**: Read the README and the validation notes for this feature; both say the
tablet and desktop layouts are provisional and awaiting designer confirmation.

**Acceptance Scenarios**:

1. **Given** the feature is finished, **When** someone reads the README, **Then** it states that the
   tablet and desktop layouts of the Create an account screen are provisional until the designer
   confirms them or supplies a frame.
2. **Given** the feature is finished, **When** someone reads the validation notes, **Then** they
   record the checks at each width and list the wider layouts as provisional.

---

### Edge Cases

- **Exactly at the tablet width (768px)**: the card layout applies; at 767px the mobile layout
  applies.
- **Short window (for example a landscape tablet or a small laptop)**: when the card is taller than
  the window, the page scrolls vertically and the whole card, including its top and bottom edges,
  can be reached; nothing is cut off.
- **Very wide window (1920px and above)**: the card stays about 480px wide and centered; the page
  background fills the rest.
- **Browser zoom at 200% on a desktop**: the effective width drops below the tablet width, so the
  mobile layout applies and nothing scrolls sideways.
- **Error or confirmation messages, and switching to email**: the card's height changes to fit the
  content and its width does not change.
- **Card corners and focus outlines**: focus outlines of controls near the card's edge stay fully
  visible.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Below the tablet width (768px), the screen MUST look and behave exactly as it does
  today and keep matching Figma frame `2341:12062` at 375px.
- **FR-002**: From the tablet width (768px) upward, all of the screen's content MUST appear inside a
  single card about 480px wide, centered horizontally.
- **FR-003**: The card MUST keep the same width at every window width from 768px upward and MUST NOT
  stretch on wide screens (checked up to 1920px).
- **FR-004**: From the tablet width upward, the page behind the card MUST use a background color
  from the existing design tokens that is visibly different from the card's surface.
- **FR-005**: The card MUST be clearly separated from the background with rounded corners and a
  border or a shadow, each taken from the existing design tokens.
- **FR-006**: The card layout MUST keep a visible gap between the card and the window edges, top and
  bottom, so the card reads as a card rather than a full-height panel.
- **FR-007**: When the card is taller than the window, the page MUST scroll vertically so the whole
  card can be reached.
- **FR-008**: The layout MUST use only existing design tokens and existing shared components; it
  MUST NOT introduce new hardcoded design values or new tokens.
- **FR-009**: Nothing MUST scroll sideways at 320, 375, 768, 1280 or 1920px wide.
- **FR-010**: All existing behavior (phone and email sign-up, validation, errors, focus movement,
  confirmation, method switching, keyboard order) MUST work identically in the card layout and the
  mobile layout.
- **FR-011**: The README and this feature's validation notes MUST mark the tablet and desktop
  layouts as provisional, awaiting designer confirmation.
- **FR-012**: The card and page background MUST keep text contrast and visible focus at WCAG 2.1 AA,
  as on mobile.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At 375px, a screenshot of the screen after the change is identical to one taken before
  the change (0 visual differences).
- **SC-002**: At 768, 1280 and 1920px, the card is 480px wide (±16px) and centered (left and right
  gaps equal within 1px).
- **SC-003**: At all five checked widths (320, 375, 768, 1280, 1920px), horizontal scrolling is 0px.
- **SC-004**: A visitor on a tablet or desktop can complete the phone and the email sign-up flows
  with the same number of steps and the same messages as on mobile (100% of existing behavior
  checks pass).
- **SC-005**: A search of the screen's styling finds 0 new hardcoded design values and 0 new tokens.
- **SC-006**: Both the README and the validation notes contain an explicit "provisional" note for
  the tablet and desktop layouts.

## Assumptions

- The tablet width starts at 768px, the project's existing tablet breakpoint; one card layout covers
  tablet and desktop, with no separate desktop design.
- The whole screen, including the top bar with back and close buttons, moves into the card; nothing
  is placed outside it.
- The exact page background color, border or shadow, and corner radius are chosen during planning
  from the existing tokens; any choice that meets FR-004, FR-005 and FR-012 is acceptable until the
  designer decides.
- "About 480px" can be met with the existing spacing scale without a new token.
- The card is vertically placed near the top of the page with a gap above it, not forced into the
  exact vertical center; this is part of the provisional design.
- The existing screen, its behavior and its tests (feature 002) are the baseline; this feature
  changes layout only.
- Out of scope: a second column, images or illustrations, routing, new screens, and any change to
  the mobile layout.
