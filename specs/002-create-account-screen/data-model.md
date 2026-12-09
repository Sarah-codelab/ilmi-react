# Data Model: Create an Account Screen (Phone / Email)

All state is in memory on the client; nothing is stored or sent.

## SignUpMethod

`'phone' | 'email'`. Default `'phone'` (FR-004).

## PhoneNumber

| Field | Type | Rule |
|---|---|---|
| `raw` | string | What the user typed, kept as typed |
| `national` | string \| null | `normalizePhone(raw)`: 9 digits starting with `5`, or `null` if invalid |

**Normalization** (`normalizePhone`, research R2):
1. Remove spaces, `-`, `.`, `(`, `)`.
2. Strip one prefix: `+966`, else `00966`, else a single leading `0` when exactly 10 characters
   remain.
3. Valid when the result matches `^5\d{8}$`.

**Display** (`formatPhoneForDisplay(national)`): `+966 ` + `NN NNN NNNN`, e.g. `+966 51 234 5678`.

**Validation** (`validatePhone(raw)` → `PhoneError | null`):

| Input (examples) | Result |
|---|---|
| `''`, `'   '` | `'required'` |
| `512345678`, `0512345678`, `+966512345678`, `00966512345678`, `51 234 5678`, `051-234-5678`, `(051) 234 5678` | `null` (valid) |
| `12345`, `412345678`, `5123456789`, `51234567a`, `+96651234567`, `0 0512345678` | `'invalid'` |

## EmailAddress

| Field | Type | Rule |
|---|---|---|
| `raw` | string | As typed |
| `normalized` | string | `raw.trim()` |

**Validation** (`validateEmail(raw)` → `EmailError | null`):

| Input (examples) | Result |
|---|---|
| `''`, `'  '` | `'required'` |
| `name@example.com`, `  name@example.com  `, `a.b+c@sub.example.org` | `null` (valid) |
| `name@`, `name example.com`, `name@example`, `@example.com`, `a@b@c.com`, `na me@example.com` | `'invalid'` |

## Error messages (`errorMessages`, FR-010)

| Key | Message |
|---|---|
| `phone.required` | Enter your phone number |
| `phone.invalid` | Enter a valid Saudi mobile number (9 digits starting with 5) |
| `email.required` | Enter your email address |
| `email.invalid` | Enter a valid email address |

## CreateAccountFormState (hook state)

| Field | Type | Initial |
|---|---|---|
| `method` | `SignUpMethod` | `'phone'` |
| `values` | `{ phone: string; email: string }` | `{ phone: '', email: '' }` |
| `attempted` | `{ phone: boolean; email: boolean }` | both `false` |
| `status` | `'idle' \| 'submitting' \| 'success'` | `'idle'` |
| `request` | `CodeRequest \| null` | `null` |

**Derived** (not stored): `error` for the current method = `attempted[method] ?
validate(values[method]) : null`, shown through `errorMessages`.

## CodeRequest

| Field | Type | Example |
|---|---|---|
| `method` | `SignUpMethod` | `'phone'` |
| `value` | string | `'+966 51 234 5678'` or `'name@example.com'` |

Produced on a valid submit; shown in the confirmation; never sent.

## State transitions

```text
idle ──submit (invalid)──▶ idle            attempted[method]=true, focus invalid field
idle ──submit (valid)────▶ submitting      button loading; further submits ignored
submitting ──1000 ms─────▶ success         request set; confirmation announced
submitting ──switch method or edit──▶ idle timer cancelled, nothing confirmed
success ──switch method or edit─────▶ idle request cleared
any ──switch method──▶ same status rules; values kept per method; only the new method's error shown
```
