import { describe, expect, it } from 'vitest'
import {
  errorMessages,
  formatPhoneForDisplay,
  normalizeEmail,
  normalizePhone,
  validateEmail,
  validatePhone,
} from './validation'

// Examples from specs/002-create-account-screen/data-model.md › PhoneNumber
describe('normalizePhone', () => {
  it.each([
    ['512345678', '512345678'],
    ['0512345678', '512345678'],
    ['+966512345678', '512345678'],
    ['00966512345678', '512345678'],
    ['51 234 5678', '512345678'],
    ['051-234-5678', '512345678'],
    ['(051) 234 5678', '512345678'],
    ['051.234.5678', '512345678'],
    ['  512345678  ', '512345678'],
  ])('accepts %j as %j', (raw, national) => {
    expect(normalizePhone(raw)).toBe(national)
  })

  it.each([
    '',
    '12345',
    '412345678',
    '5123456789',
    '51234567a',
    '+96651234567',
    '0 0512345678',
    '966512345678',
    '+966 0512345678',
  ])('rejects %j', (raw) => {
    expect(normalizePhone(raw)).toBeNull()
  })
})

describe('validatePhone', () => {
  it.each(['', '   '])('reports %j as required', (raw) => {
    expect(validatePhone(raw)).toBe('required')
  })

  it.each(['12345', '412345678', '5123456789', '51234567a', '+96651234567', '0 0512345678'])(
    'reports %j as invalid',
    (raw) => {
      expect(validatePhone(raw)).toBe('invalid')
    },
  )

  it.each(['512345678', '0512345678', '+966512345678', '00966512345678', '51 234 5678', '051-234-5678', '(051) 234 5678'])(
    'accepts %j',
    (raw) => {
      expect(validatePhone(raw)).toBeNull()
    },
  )
})

describe('formatPhoneForDisplay', () => {
  it('formats the 9 national digits with the +966 prefix', () => {
    expect(formatPhoneForDisplay('512345678')).toBe('+966 51 234 5678')
  })
})

// Examples from specs/002-create-account-screen/data-model.md › EmailAddress
describe('validateEmail', () => {
  it.each(['', '  '])('reports %j as required', (raw) => {
    expect(validateEmail(raw)).toBe('required')
  })

  it.each(['name@', 'name example.com', 'name@example', '@example.com', 'a@b@c.com', 'na me@example.com'])(
    'reports %j as invalid',
    (raw) => {
      expect(validateEmail(raw)).toBe('invalid')
    },
  )

  it.each(['name@example.com', '  name@example.com  ', 'a.b+c@sub.example.org'])('accepts %j', (raw) => {
    expect(validateEmail(raw)).toBeNull()
  })
})

describe('normalizeEmail', () => {
  it('trims surrounding spaces', () => {
    expect(normalizeEmail('  name@example.com  ')).toBe('name@example.com')
  })
})

describe('errorMessages.email', () => {
  it('has the messages from the spec', () => {
    expect(errorMessages.email.required).toBe('Enter your email address')
    expect(errorMessages.email.invalid).toBe('Enter a valid email address')
  })
})

describe('errorMessages.phone', () => {
  it('has the messages from the spec', () => {
    expect(errorMessages.phone.required).toBe('Enter your phone number')
    expect(errorMessages.phone.invalid).toBe('Enter a valid Saudi mobile number (9 digits starting with 5)')
  })
})
