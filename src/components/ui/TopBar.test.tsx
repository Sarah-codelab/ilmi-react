import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TopBar } from './TopBar'

describe('TopBar', () => {
  it('renders the title as a heading inside a banner', () => {
    render(<TopBar title="Create an account" />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Create an account' })).toBeInTheDocument()
  })

  it('renders no actions when none are given', () => {
    render(<TopBar title="Create an account" />)
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })

  it('renders only the left action when only it is given', () => {
    render(<TopBar title="Create an account" leftAction={<button type="button">Go back</button>} />)
    expect(screen.getAllByRole('button')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Go back' })).toBeInTheDocument()
  })

  it('renders both actions when both are given', () => {
    render(
      <TopBar
        title="Create an account"
        leftAction={<button type="button">Go back</button>}
        rightAction={<button type="button">Close</button>}
      />,
    )
    expect(screen.getByRole('button', { name: 'Go back' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })
})
