import { useEffect, useRef, useState } from 'react'
import { errorMessages, formatPhoneForDisplay, normalizePhone, validatePhone, type SignUpMethod } from './validation'

/** Simulated "send code" delay; nothing is sent (no backend in this feature). */
export const SIMULATED_SEND_MS = 1000

export type FormStatus = 'idle' | 'submitting' | 'success'

export interface CodeRequest {
  method: SignUpMethod
  /** Normalized value shown in the confirmation, e.g. "+966 51 234 5678" */
  value: string
}

/**
 * Form state and submit flow for the Create an account screen.
 * State and transitions: specs/002-create-account-screen/data-model.md
 */
export function useCreateAccountForm() {
  const [method] = useState<SignUpMethod>('phone')
  const [values, setValues] = useState({ phone: '', email: '' })
  const [attempted, setAttempted] = useState({ phone: false, email: false })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [request, setRequest] = useState<CodeRequest | null>(null)
  const pendingSend = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  function cancelPendingSend() {
    clearTimeout(pendingSend.current)
    pendingSend.current = undefined
  }

  // Never fire a send after the screen is gone.
  useEffect(() => () => clearTimeout(pendingSend.current), [])

  const value = values[method]
  const fieldError = attempted[method] ? validatePhone(value) : null
  const error = fieldError ? errorMessages.phone[fieldError] : null

  function setValue(next: string) {
    cancelPendingSend()
    setValues((current) => ({ ...current, [method]: next }))
    setStatus('idle')
    setRequest(null)
  }

  /** Returns false when the value is invalid, so the screen can focus the field. */
  function submit(): boolean {
    if (status === 'submitting') return true
    setAttempted((current) => ({ ...current, [method]: true }))
    const national = normalizePhone(value)
    if (national === null) return false

    const nextRequest: CodeRequest = { method, value: formatPhoneForDisplay(national) }
    setRequest(null)
    setStatus('submitting')
    pendingSend.current = setTimeout(() => {
      pendingSend.current = undefined
      setRequest(nextRequest)
      setStatus('success')
    }, SIMULATED_SEND_MS)
    return true
  }

  return { method, value, setValue, error, status, request, submit }
}
