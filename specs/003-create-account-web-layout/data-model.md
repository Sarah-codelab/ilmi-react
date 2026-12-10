# Data Model: Create an Account Web Layout (Tablet and Desktop)

**Feature**: [spec.md](./spec.md) | **Date**: 2026-12-10

This feature changes layout only. It adds no data, state, props or validation; the form state and
rules from feature 002 (`specs/002-create-account-screen/data-model.md`) are unchanged.

The one "model" is the layout mode, chosen by window width alone (no JavaScript, no state):

## LayoutMode

| Mode | Window width | Page background | Card | Source |
|---|---|---|---|---|
| Mobile | below 768px | none (white `body`) | none: content fills the width, full height | Figma frame `2341:12062` (designed) |
| Card | 768px and up | `overlay-action` token | white, max 480px wide, centered, 16px radius, `border-secondary` border, `segment` shadow, 48px gap top and bottom, height fits content | Provisional (no Figma frame) |

**Rules**

- The mode switches at exactly 768px (Tailwind `md:`); 767px is Mobile (spec › Edge cases).
- At 200% browser zoom the effective width halves, so a 1280px desktop window shows Mobile.
- Content, order, behavior and keyboard order are the same in both modes (FR-010).
- When a Figma frame for a wider width is supplied, it replaces the Card mode for that width
  (Constitution VII).

All values are existing tokens; see [research.md](./research.md) R3–R6.
