import { useEffect, useRef, useState } from 'react'
import {
  errorMessages,
  formatPhoneForDisplay,
  normalizeEmail,
  normalizePhone,
  validateEmail,
  validatePhone,
  type FieldError,
  type SignUpMethod,
} from './validation'

/** Simulated "send code" delay; nothing is sent (no backend in this feature). */
export const SIMULATED_SEND_MS = 1000

export type FormStatus = 'idle' | 'submitting' | 'success'

export interface CodeRequest {
  method: SignUpMethod
  /** Normalized value shown in the confirmation, e.g. "+966 51 234 5678" or "name@example.com" */
  value: string
}

const validators: Record<SignUpMethod, (raw: string) => FieldError | null> = {
  phone: validatePhone,
  email: validateEmail,
}

/** Call only with a value that passed validation. */
function toRequestValue(method: SignUpMethod, raw: string): string {
  if (method === 'email') return normalizeEmail(raw)
  const national = normalizePhone(raw)
  return national === null ? raw : formatPhoneForDisplay(national)
}

/**
 * Form state and submit flow for the Create an account screen.
 * State and transitions: specs/002-create-account-screen/data-model.md
 */
export function useCreateAccountForm() {
  const [method, setMethodState] = useState<SignUpMethod>('phone')
  const [values, setValues] = useState({ phone: '', email: '' })
  const [attempted, setAttempted] = useState({ phone: false, email: false })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [request, setRequest] = useState<CodeRequest | null>(null)
  const pendingSend = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // Never fire a send after the screen is gone.
  useEffect(() => () => clearTimeout(pendingSend.current), [])

  /** Cancels a send in progress and clears any confirmation. */
  function resetSubmission() {
    clearTimeout(pendingSend.current)
    pendingSend.current = undefined
    setStatus('idle')
    setRequest(null)
  }

  const value = values[method]
  // Errors are derived, not stored: only for the current method, and only after a submit attempt.
  const fieldError = attempted[method] ? validators[method](value) : null
  const error = fieldError ? errorMessages[method][fieldError] : null

  function setMethod(next: SignUpMethod) {
    if (next === method) return
    resetSubmission()
    setMethodState(next)
  }

  function setValue(next: string) {
    resetSubmission()
    setValues((current) => ({ ...current, [method]: next }))
  }

  /** Returns false when the value is invalid, so the screen can focus the field. */
  function submit(): boolean {
    if (status === 'submitting') return true
    setAttempted((current) => ({ ...current, [method]: true }))
    if (validators[method](value) !== null) return false

    const nextRequest: CodeRequest = { method, value: toRequestValue(method, value) }
    setRequest(null)
    setStatus('submitting')
    pendingSend.current = setTimeout(() => {
      pendingSend.current = undefined
      setRequest(nextRequest)
      setStatus('success')
    }, SIMULATED_SEND_MS)
    return true
  }

  return { method, setMethod, value, setValue, error, status, request, submit }
}
