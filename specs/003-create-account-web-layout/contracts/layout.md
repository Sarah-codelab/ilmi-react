# UI Contract: Create an Account Screen Layout

**Feature**: [spec.md](../spec.md) | **Date**: 2026-12-10

The screen's public interface (`CreateAccountScreen`, no props) is unchanged. This contract fixes
the DOM structure and the classes added at `md:` so the mobile layout cannot drift.

## Structure

```text
div  (page wrapper, NEW)          md:min-h-dvh md:bg-overlay-action md:px-6 md:py-12
└── div  (card, existing root)    unprefixed classes UNCHANGED
    │                             + md:max-w-120 md:min-h-0 md:rounded-md
    │                               md:border md:border-border-secondary md:shadow-segment
    ├── header (TopBar), StepProgress      unchanged
    └── main …                             unchanged
```

## Guarantees

1. **Mobile unchanged**: the page wrapper has no unprefixed classes, and the card's unprefixed
   classes stay exactly `mx-auto flex min-h-dvh w-full flex-col gap-6 bg-surface-primary pb-6`.
   The existing `md:max-w-sm` is replaced by `md:max-w-120`; no other class is removed.
2. **No new semantics**: the wrapper is a plain `div` with no role, label or landmark. Landmarks
   stay as in feature 002: one banner (`TopBar`), one `main`, one named `form`.
3. **Tokens only**: every added class maps to an existing token (`--spacing`, `--color-overlay-action`,
   `--color-border-secondary`, `--radius-md`, `--shadow-segment`) or a Tailwind layout keyword. No
   arbitrary values (`-[…]`), no hex, rgb or px in `src/screens`.
4. **No other files change** in `src/` (no shared component, `App.tsx` or `index.css` edits).
5. **Provisional**: a comment above the wrapper states that the `md:` layout is provisional until
   the designer confirms it (Constitution VII).
