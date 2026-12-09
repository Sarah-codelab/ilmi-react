# Feature Specification: Create an Account Screen (Phone / Email)

**Feature Branch**: `002-create-account-screen`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Build the 'Create an account' screen (Phone/Email) from this Figma
frame: https://www.figma.com/design/tNKfEg8qLvqUIf01XvA0Wb/UI-ilmi-app--EXT--Final-1--Copy-?node-id=2341-12062.
It must be built only from the shared components and tokens already in the repo, with no new
hardcoded values. Phone/Email switching must work, with simple form validation and error
messages. Out of scope: backend, real SMS or email sending, routing."

**Design reference**: Figma frame `2341:12062` ("Create an account", 375 × 750).

**Depends on**: `001-design-tokens-components` (design tokens and shared components). That work
must be merged, or this feature branched from it, before planning and implementation.

## User Scenarios & Testing *(mandatory)*

The user is a new visitor who wants an ilmi account. This screen is step 1 of 4 of sign-up: the
visitor chooses phone or email, enters it, and asks for a verification code.

### User Story 1 - Request a code with a phone number (Priority: P1)

A new visitor enters their Saudi mobile number and asks for a verification code. The phone
option is selected by default, as in the design.

**Why this priority**: Phone is the default method in the design and the main sign-up path.
On its own it delivers a working first step of sign-up.

**Independent Test**: Open the screen, type a valid Saudi mobile number, press "Confirm and send
a code", and see a confirmation that a code would be sent to that number. Typing an invalid
number shows a clear error instead.

**Acceptance Scenarios**:

1. **Given** the screen has just opened, **When** the visitor looks at it, **Then** "Phone" is
   selected, the prefix shows the Saudi flag and +966, and the phone number field is empty.
2. **Given** the phone option is selected, **When** the visitor enters `512345678` and presses
   "Confirm and send a code", **Then** the button shows a short loading state and then a
   confirmation message names the number (e.g. "+966 51 234 5678").
3. **Given** the phone option is selected, **When** the visitor enters `0512345678` (with the
   local leading 0) and submits, **Then** it is accepted as the same number `+966 512345678`.
4. **Given** the phone field is empty, **When** the visitor submits, **Then** the field shows
   "Enter your phone number" and no confirmation appears.
5. **Given** the visitor entered `12345` or `412345678`, **When** they submit, **Then** the field
   shows "Enter a valid Saudi mobile number (9 digits starting with 5)".
6. **Given** an error is shown, **When** the visitor corrects the number, **Then** the error
   disappears as soon as the value becomes valid.

---

### User Story 2 - Switch to email and request a code (Priority: P1)

A visitor who prefers email switches to the Email option, enters their email address, and asks
for a verification code.

**Why this priority**: The user asked explicitly for working Phone/Email switching; it is the
second half of the same step.

**Independent Test**: Select "Email", type a valid address, submit, and see a confirmation naming
the address; an invalid address shows a clear error.

**Acceptance Scenarios**:

1. **Given** "Phone" is selected, **When** the visitor selects "Email" (by click, tap, or arrow
   keys), **Then** the prefix and phone fields are replaced by a single email field, and the
   selection highlight moves to "Email".
2. **Given** the email option is selected, **When** the visitor enters `name@example.com` and
   submits, **Then** after a short loading state a confirmation names the address.
3. **Given** the email field is empty, **When** the visitor submits, **Then** the field shows
   "Enter your email address".
4. **Given** the visitor entered `name@` or `name example.com`, **When** they submit, **Then**
   the field shows "Enter a valid email address".
5. **Given** the visitor typed a phone number and switched to email, **When** they switch back
   to phone, **Then** the number they typed is still there, and errors from the other option
   are not shown.

---

### User Story 3 - Screen matches the Figma design (Priority: P2)

A reviewer compares the screen with the Figma frame at 375px and finds it visually identical
(apart from the documented font stand-in), including the top bar, step progress, heading,
alternative sign-in buttons and log-in link.

**Why this priority**: Required by the constitution (Figma is the source of truth), but the
sign-up step works without pixel perfection.

**Independent Test**: View the screen at 375px next to the Figma frame `2341:12062` and compare
element by element.

**Acceptance Scenarios**:

1. **Given** a 375px-wide viewport, **When** the screen is shown, **Then** it shows, top to
   bottom: top bar with back and close buttons and the title "Create an account"; a 4-step
   progress bar with step 1 active; the heading "Join our community" and its subtitle; the
   Email/Phone switch; the fields; the "Confirm and send a code" button; "or continue with";
   Apple and Google buttons; "Already have an account?" and the "Log in" link.
2. **Given** tablet or desktop widths, **When** the screen is shown, **Then** the content stays
   in a centered column of mobile width and nothing overflows horizontally.

---

### Edge Cases

- The visitor types spaces, dashes or brackets in the phone number (`51 234 5678`,
  `051-234-5678`): these are ignored when checking and the number is accepted if the digits are
  valid.
- The visitor types letters in the phone field: they are not accepted as part of the number, and
  submission shows the "valid Saudi mobile number" error.
- The visitor pastes a number with the country code (`+966512345678` or `00966512345678`) into the
  phone field: it is accepted as the same number.
- The visitor enters an email with spaces around it: surrounding spaces are ignored.
- The visitor presses Enter inside a field: this submits the form, the same as pressing the button.
- The visitor presses the button twice quickly: only one request is made; the button is not
  usable while loading.
- The visitor switches method while a confirmation is shown: the confirmation is cleared.
- The visitor presses back, close, Apple, Google or Log in: nothing breaks; since routing and
  backend are out of scope, these do nothing yet (see Assumptions).

## Requirements *(mandatory)*

### Functional Requirements

**Layout and content**

- **FR-001**: The screen MUST reproduce the Figma frame `2341:12062` using only the existing
  shared components and design tokens; it MUST NOT introduce new hardcoded colors, sizes,
  spacing, radii or font values. Any value missing from the tokens MUST be added as a token first.
- **FR-002**: The screen MUST show a step progress indicator with 4 steps and step 1 active.
- **FR-003**: The screen MUST show back and close buttons with accessible names ("Go back",
  "Close") in the top bar.

**Method switching**

- **FR-004**: The visitor MUST be able to choose between "Email" and "Phone"; "Phone" MUST be
  selected when the screen opens.
- **FR-005**: With "Phone" selected, the screen MUST show a prefix field (Saudi flag, +966) and a
  phone number field; with "Email" selected, it MUST show one email field instead.
- **FR-006**: Switching method MUST keep the value typed for each method, hide errors that belong
  to the other method, and clear any confirmation message.

**Validation**

- **FR-007**: A phone number MUST be accepted when, after removing spaces, dashes, brackets, a
  leading `0`, `+966` or `00966`, it is exactly 9 digits starting with `5`.
- **FR-008**: An email address MUST be accepted when, after trimming spaces, it has one `@`, a
  non-empty part before it, and a domain with at least one dot and no spaces.
- **FR-009**: Validation MUST run when the visitor submits. After the first submit attempt, the
  field MUST re-validate as the visitor types, so errors disappear as soon as the value is valid.
- **FR-010**: Each error MUST be shown under its field, in the field's error state, and be
  announced to screen-reader users; the field MUST be marked invalid. Messages:
  - empty phone: "Enter your phone number"
  - invalid phone: "Enter a valid Saudi mobile number (9 digits starting with 5)"
  - empty email: "Enter your email address"
  - invalid email: "Enter a valid email address"
- **FR-011**: On an invalid submit, keyboard focus MUST move to the field with the error.

**Submission (simulated)**

- **FR-012**: On a valid submit, the button MUST show its loading state for a short simulated
  delay (about 1 second), during which it cannot be pressed again, and the form MUST NOT be
  sent anywhere.
- **FR-013**: After the simulated delay, the screen MUST show a confirmation that names the
  normalized phone number (`+966` and the 9 digits) or the trimmed email address, announced to
  screen-reader users. Moving to the verification step is out of scope.
- **FR-014**: Pressing Enter in a field MUST submit the form.

**Other controls**

- **FR-015**: Back, close, Apple, Google and "Log in" MUST be visible and keyboard-operable but
  MUST NOT navigate or contact any service in this feature.

**Quality**

- **FR-016**: Phone and email validation, normalization, and the submit flow (errors, focus,
  loading, confirmation, method switching) MUST have automated tests, per Constitution III.

### Key Entities

- **Sign-up method**: Either "phone" or "email"; one is selected at a time.
- **Phone number**: Country prefix (+966, fixed for now) and a 9-digit national mobile number
  starting with 5; stored normalized.
- **Email address**: A trimmed address in a standard format.
- **Code request**: The method plus the normalized contact value, produced on a valid submit
  (simulated, not sent).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can enter a valid phone number or email and reach the confirmation in
  under 30 seconds, using only a keyboard or only touch.
- **SC-002**: 100% of the invalid inputs listed in the acceptance scenarios and edge cases show
  the correct error message, and 100% of the valid ones are accepted.
- **SC-003**: Side by side with the Figma frame at 375px, a reviewer finds no visual difference
  other than the documented heading-font stand-in.
- **SC-004**: A review of the screen's files finds zero raw colors, pixel values or other
  hardcoded design values.
- **SC-005**: Every control on the screen is reachable and operable with the keyboard, and every
  error and confirmation is announced to screen-reader users.
- **SC-006**: No horizontal scrolling at widths from 320px to 1280px.

## Assumptions

- Only Saudi Arabia (+966) is supported for now; the prefix field shows the dropdown arrow from
  the design but choosing another country is out of scope.
- The confirmation message is a stand-in for the next step (code verification), which is a
  later feature.
- Back, close, Apple, Google and "Log in" are placeholders until routing and authentication
  exist; they are rendered as in the design but do nothing.
- The error look (red border and message) is the provisional error state from feature 001, since
  the Figma frame shows no error state.
- With no routing, this screen becomes the app's default view; the component preview from
  feature 001 stays in the code and remains available to developers in a way chosen during
  planning.
- The phone status bar in the Figma frame is a device mock-up and is not built.
- Out of scope: backend, real SMS or email sending, routing, the verification step, and
  country selection.
