import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { InputField } from './InputField'

describe('InputField', () => {
  it('uses the label as the accessible name', () => {
    render(<InputField label="Phone number" />)
    expect(screen.getByRole('textbox', { name: 'Phone number' })).toBeInTheDocument()
  })

  it('shows helper text and links it to the input', () => {
    render(<InputField label="Email" helperText="We never share it" />)
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription('We never share it')
  })

  it('shows the error instead of the helper text and marks the input invalid', () => {
    render(<InputField label="Email" helperText="We never share it" error="Enter a valid email" />)
    const input = screen.getByRole('textbox', { name: 'Email' })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Enter a valid email')
    expect(screen.queryByText('We never share it')).not.toBeInTheDocument()
  })

  it('is not marked invalid without an error', () => {
    render(<InputField label="Email" />)
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('counts characters as the user types (uncontrolled)', async () => {
    render(<InputField label="Name" showCounter maxLength={10} />)
    expect(screen.getByText('0/10')).toBeInTheDocument()
    await userEvent.type(screen.getByRole('textbox'), 'abc')
    expect(screen.getByText('3/10')).toBeInTheDocument()
  })

  it('counts characters of a controlled value', async () => {
    function Controlled() {
      const [value, setValue] = useState('hi')
      return (
        <InputField label="Name" showCounter maxLength={10} value={value} onChange={(e) => setValue(e.target.value)} />
      )
    }
    render(<Controlled />)
    expect(screen.getByText('2/10')).toBeInTheDocument()
    await userEvent.type(screen.getByRole('textbox'), '!!')
    expect(screen.getByText('4/10')).toBeInTheDocument()
  })

  it('does not show a counter without maxLength', () => {
    render(<InputField label="Name" showCounter />)
    expect(screen.queryByText(/\/\d+$/)).not.toBeInTheDocument()
  })

  it('cannot be typed in when disabled', async () => {
    const onChange = vi.fn()
    render(<InputField label="Name" disabled onChange={onChange} />)
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
    await userEvent.type(input, 'abc')
    expect(input).toHaveValue('')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('shows a required marker and marks the input required', () => {
    render(<InputField label="Name" required />)
    expect(screen.getByText('*')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /Name/ })).toBeRequired()
  })

  it('passes ref to the input so screens can focus it', () => {
    const ref = createRef<HTMLInputElement>()
    render(<InputField label="Phone number" ref={ref} />)
    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Phone number' }))
    ref.current?.focus()
    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('renders start and end slots', () => {
    render(<InputField label="Prefix" startSlot={<span>flag</span>} endSlot={<span>arrow</span>} />)
    expect(screen.getByText('flag')).toBeInTheDocument()
    expect(screen.getByText('arrow')).toBeInTheDocument()
  })
})
