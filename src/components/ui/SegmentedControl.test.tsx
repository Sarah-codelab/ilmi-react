import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SegmentedControl } from './SegmentedControl'

const options = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'other', label: 'Other' },
] as const

type Method = (typeof options)[number]['value']

function setup(props: { value?: Method; defaultValue?: Method; onChange?: (v: Method) => void } = {}) {
  render(<SegmentedControl label="Sign-up method" options={[...options]} {...props} />)
  return {
    group: screen.getByRole('radiogroup', { name: 'Sign-up method' }),
    radio: (name: string) => screen.getByRole('radio', { name }),
  }
}

describe('SegmentedControl', () => {
  it('renders a radio group with exactly one checked option', () => {
    setup({ defaultValue: 'phone' })
    const checked = screen.getAllByRole('radio').filter((r) => r.getAttribute('aria-checked') === 'true')
    expect(checked).toHaveLength(1)
    expect(checked[0]).toHaveAccessibleName('Phone')
  })

  it('selects the first option when no value is given', () => {
    const { radio } = setup()
    expect(radio('Email')).toHaveAttribute('aria-checked', 'true')
  })

  it('selects the first option when the value is unknown', () => {
    render(<SegmentedControl label="Method" options={[...options]} value={'fax' as Method} />)
    expect(screen.getByRole('radio', { name: 'Email' })).toHaveAttribute('aria-checked', 'true')
  })

  it('changes selection on click and reports the new value', async () => {
    const onChange = vi.fn()
    const { radio } = setup({ onChange })
    await userEvent.click(radio('Phone'))
    expect(radio('Phone')).toHaveAttribute('aria-checked', 'true')
    expect(radio('Email')).toHaveAttribute('aria-checked', 'false')
    expect(onChange).toHaveBeenCalledWith('phone')
  })

  it('does not report a change when the selected option is clicked again', async () => {
    const onChange = vi.fn()
    const { radio } = setup({ onChange })
    await userEvent.click(radio('Email'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('moves selection with arrow keys and wraps around', async () => {
    const onChange = vi.fn()
    const { radio } = setup({ onChange })
    radio('Email').focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(radio('Phone')).toHaveAttribute('aria-checked', 'true')
    expect(radio('Phone')).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(radio('Other')).toHaveAttribute('aria-checked', 'true')
    expect(onChange).toHaveBeenLastCalledWith('other')
  })

  it('keeps only the selected option in the tab order', () => {
    const { radio } = setup({ defaultValue: 'phone' })
    expect(radio('Phone')).toHaveAttribute('tabindex', '0')
    expect(radio('Email')).toHaveAttribute('tabindex', '-1')
  })

  it('follows the value prop when controlled', async () => {
    const onChange = vi.fn()
    const { radio } = setup({ value: 'email', onChange })
    await userEvent.click(radio('Phone'))
    expect(onChange).toHaveBeenCalledWith('phone')
    expect(radio('Email')).toHaveAttribute('aria-checked', 'true')
  })
})
