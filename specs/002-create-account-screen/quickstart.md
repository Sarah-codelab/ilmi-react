# Quickstart & Validation: Create an Account Screen

## Prerequisites

- On branch `002-create-account-screen` (includes the merged foundation from feature 001)
- `npm install` (no new dependencies in this feature)

## Run

```bash
npm run dev     # http://localhost:5173/ shows the screen; /?preview shows the component preview
npm run test
npm run lint
npm run build
```

## Validation scenarios

| # | Scenario | Steps | Expected |
|---|---|---|---|
| V1 | Default state | Open `/` | Phone selected; prefix +966 with flag; empty phone field; step 1 of 4 active |
| V2 | Valid phone | Type `0512345678`, press Enter | Button loads ~1 s, then "We've sent a verification code to +966 51 234 5678." |
| V3 | Phone errors | Submit empty; then type `412345678` | "Enter your phone number", focus in field; then "Enter a valid Saudi mobile number (9 digits starting with 5)"; error clears once the number is valid |
| V4 | Switch to email | Select Email (click or arrow keys) | Single email field; phone value kept when switching back; no phone error shown in email mode |
| V5 | Email errors and success | Submit empty, then `name@`, then `name@example.com` | Required error, invalid error, then confirmation naming the address |
| V6 | Double submit | Press the button twice quickly with a valid value | One loading cycle, one confirmation |
| V7 | Inputs from data-model.md | `npm run test` | Every valid/invalid example in [data-model.md](./data-model.md) behaves as listed |
| V8 | Figma match | 375px viewport next to Figma frame `2341:12062` | No visual difference except the documented heading font stand-in |
| V9 | No hardcoded values | Search `src/screens` for `#[0-9a-fA-F]{3,8}`, `rgb(`, `[0-9]px`, `-[` | No matches outside comments/prose |
| V10 | Keyboard and screen reader | Tab through; submit invalid and valid values | All controls reachable; focus moves to invalid field; error read with the field; confirmation announced |
| V11 | Responsive | 320, 768, 1280px | No horizontal scroll; centered mobile-width column on larger screens |
| V12 | Preview still available | Open `/?preview` | Component preview from feature 001 loads |

Contracts: [contracts/create-account.md](./contracts/create-account.md).
