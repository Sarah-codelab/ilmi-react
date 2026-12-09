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

const EMAIL_REQUIRED = 'Enter your email address'
const EMAIL_INVALID = 'Enter a valid email address'

describe('CreateAccountScreen — method switching and email', () => {
  const email = () => screen.getByRole('textbox', { name: 'Email address' })
  const radio = (name: 'Email' | 'Phone') => screen.getByRole('radio', { name })

  it('selects Phone by default', () => {
    setup()
    expect(screen.getByRole('radiogroup', { name: 'Sign-up method' })).toBeInTheDocument()
    expect(radio('Phone')).toHaveAttribute('aria-checked', 'true')
    expect(screen.queryByRole('textbox', { name: 'Email address' })).not.toBeInTheDocument()
  })

  it('shows one email field instead of the phone fields when Email is clicked', async () => {
    const { user } = setup()
    await user.click(radio('Email'))
    expect(radio('Email')).toHaveAttribute('aria-checked', 'true')
    expect(email()).toHaveAttribute('type', 'email')
    expect(screen.queryByRole('textbox', { name: 'Phone number' })).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'Prefix' })).not.toBeInTheDocument()
  })

  it('switches with the arrow keys', async () => {
    const { user } = setup()
    radio('Phone').focus()
    await user.keyboard('{ArrowLeft}')
    expect(radio('Email')).toHaveAttribute('aria-checked', 'true')
    expect(email()).toBeInTheDocument()
  })

  it('keeps the value typed for each method', async () => {
    const { user, phone } = setup()
    await user.type(phone(), '5123')
    await user.click(radio('Email'))
    await user.type(email(), 'a@b')
    await user.click(radio('Phone'))
    expect(phone()).toHaveValue('5123')
    await user.click(radio('Email'))
    expect(email()).toHaveValue('a@b')
  })

  it("does not show one method's error in the other method", async () => {
    const { user, phone, submitButton } = setup()
    await user.click(submitButton())
    expect(phone()).toHaveAccessibleDescription(PHONE_REQUIRED)

    await user.click(radio('Email'))
    expect(email()).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText(PHONE_REQUIRED)).not.toBeInTheDocument()
  })

  it('shows email errors on submit and focuses the email field', async () => {
    const { user, submitButton } = setup()
    await user.click(radio('Email'))
    await user.click(submitButton())
    expect(email()).toHaveAccessibleDescription(EMAIL_REQUIRED)
    expect(email()).toHaveFocus()

    await user.type(email(), 'name@{Enter}')
    expect(email()).toHaveAccessibleDescription(EMAIL_INVALID)
  })

  it('confirms a valid email address, trimmed', async () => {
    const { user } = setup()
    await user.click(radio('Email'))
    await user.type(email(), '  name@example.com  {Enter}')
    finishSend()
    expect(screen.getByRole('status')).toHaveTextContent("We've sent a verification code to name@example.com.")
  })

  it('clears the confirmation when the method is switched', async () => {
    const { user, phone } = setup()
    await user.type(phone(), '512345678{Enter}')
    finishSend()
    expect(screen.getByRole('status')).toHaveTextContent('+966 51 234 5678')

    await user.click(radio('Email'))
    expect(screen.getByRole('status')).toHaveTextContent('')
  })

  it('cancels a pending send when the method is switched', async () => {
    const { user, phone, submitButton } = setup()
    await user.type(phone(), '512345678{Enter}')
    await user.click(radio('Email'))
    expect(submitButton()).not.toHaveAttribute('aria-busy')
    finishSend()
    expect(screen.getByRole('status')).toHaveTextContent('')
  })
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
