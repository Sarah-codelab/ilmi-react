/**
 * Format-only validation rules for the Create an account screen.
 * Pure functions: no React, no DOM. Rules and examples:
 * specs/002-create-account-screen/data-model.md
 */

export type SignUpMethod = 'phone' | 'email'
export type FieldError = 'required' | 'invalid'

const SAUDI_MOBILE = /^5\d{8}$/
const SEPARATORS = /[\s\-.()]/g

/**
 * Returns the 9 national digits of a Saudi mobile number, or null when the format is wrong.
 * Ignores spaces, dashes, dots and brackets; strips one prefix: +966, 00966, or a leading 0.
 */
export function normalizePhone(raw: string): string | null {
  const compact = raw.replace(SEPARATORS, '')
  let national = compact
  if (compact.startsWith('+966')) national = compact.slice(4)
  else if (compact.startsWith('00966')) national = compact.slice(5)
  else if (compact.length === 10 && compact.startsWith('0')) national = compact.slice(1)
  return SAUDI_MOBILE.test(national) ? national : null
}

export function validatePhone(raw: string): FieldError | null {
  if (raw.trim() === '') return 'required'
  return normalizePhone(raw) === null ? 'invalid' : null
}

/** "512345678" → "+966 51 234 5678" */
export function formatPhoneForDisplay(national: string): string {
  return `+966 ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5)}`
}

export const errorMessages = {
  phone: {
    required: 'Enter your phone number',
    invalid: 'Enter a valid Saudi mobile number (9 digits starting with 5)',
  },
} satisfies Partial<Record<SignUpMethod, Record<FieldError, string>>>
