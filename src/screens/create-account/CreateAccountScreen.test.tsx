import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CreateAccountScreen } from './CreateAccountScreen'
import { SIMULATED_SEND_MS } from './useCreateAccountForm'

const PHONE_REQUIRED = 'Enter your phone number'
const PHONE_INVALID = 'Enter a valid Saudi mobile number (9 digits starting with 5)'

function setup() {
  // delay: null keeps user-event from scheduling its own timers, which fake timers would freeze.
  const user = userEvent.setup({ delay: null })
  render(<CreateAccountScreen />)
  const phone = () => screen.getByRole('textbox', { name: 'Phone number' })
  const submitButton = () => screen.getByRole('button', { name: 'Confirm and send a code' })
  return { user, phone, submitButton }
}

function finishSend(ms = SIMULATED_SEND_MS) {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}

beforeEach(() => {
  vi.useFakeTimers()
  // Testing Library waits on a 0ms timer between steps and only advances fake timers when it
  // detects `jest`. Without this shim the wait never resolves under Vitest's fake timers.
  vi.stubGlobal('jest', { advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms) })
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('CreateAccountScreen — phone', () => {
  it('shows the Saudi prefix and an empty phone field by default', () => {
    const { phone } = setup()
    expect(screen.getByRole('textbox', { name: 'Prefix' })).toHaveValue('+966')
    expect(phone()).toHaveValue('')
    expect(screen.getByRole('progressbar', { name: 'Sign-up progress' })).toHaveAttribute('aria-valuenow', '1')
  })

  it('shows no error before the first submit', async () => {
    const { user, phone } = setup()
    await user.type(phone(), '41')
    expect(phone()).not.toHaveAttribute('aria-invalid')
  })

  it('shows the required error on an empty submit and focuses the field', async () => {
    const { user, phone, submitButton } = setup()
    await user.click(submitButton())
    expect(phone()).toHaveAttribute('aria-invalid', 'true')
    expect(phone()).toHaveAccessibleDescription(PHONE_REQUIRED)
    expect(phone()).toHaveFocus()
  })

  it('shows the invalid error for a wrong number, then clears it as soon as the number is valid', async () => {
    const { user, phone } = setup()
    await user.type(phone(), '412345678{Enter}')
    expect(phone()).toHaveAccessibleDescription(PHONE_INVALID)

    await user.clear(phone())
    await user.type(phone(), '51234567')
    expect(phone()).toHaveAccessibleDescription(PHONE_INVALID)
    await user.type(phone(), '8')
    expect(phone()).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText(PHONE_INVALID)).not.toBeInTheDocument()
  })

  it('submits with Enter, shows loading, then confirms the normalized number', async () => {
    const { user, phone, submitButton } = setup()
    await user.type(phone(), '0512345678{Enter}')

    expect(submitButton()).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('')

    finishSend()
    expect(submitButton()).not.toHaveAttribute('aria-busy')
    expect(screen.getByRole('status')).toHaveTextContent(
      "We've sent a verification code to +966 51 234 5678.",
    )
  })

  it('ignores a second submit while sending', async () => {
    const { user, phone, submitButton } = setup()
    await user.type(phone(), '512345678')
    await user.click(submitButton())
    finishSend(SIMULATED_SEND_MS / 2)

    await user.click(submitButton())
    await user.type(phone(), '{Enter}')
    finishSend(SIMULATED_SEND_MS / 2)

    // Confirmed on the first submit's schedule; a restarted timer would still be pending.
    expect(screen.getByRole('status')).toHaveTextContent('+966 51 234 5678')
  })

  it('clears the confirmation when the number is edited', async () => {
    const { user, phone } = setup()
    await user.type(phone(), '512345678{Enter}')
    finishSend()
    expect(screen.getByRole('status')).toHaveTextContent('+966 51 234 5678')

    await user.type(phone(), '9')
    expect(screen.getByRole('status')).toHaveTextContent('')
  })

  it('cancels a pending send when the number is edited', async () => {
    const { user, phone, submitButton } = setup()
    await user.type(phone(), '512345678{Enter}')
    await user.type(phone(), '{Backspace}')
    expect(submitButton()).not.toHaveAttribute('aria-busy')
    finishSend()
    expect(screen.getByRole('status')).toHaveTextContent('')
  })
})
