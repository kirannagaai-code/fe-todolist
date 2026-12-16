import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from './badge'

describe('Badge', () => {
  it('renders text and default variant classes', () => {
    render(<Badge>Completed</Badge>)
    const badge = screen.getByText('Completed')
    expect(badge).toHaveClass('bg-primary')
    expect(badge).toHaveClass('text-primary-foreground')
  })

  it('applies priority variant classes', () => {
    render(<Badge variant="priorityUrgent">Urgent</Badge>)
    expect(screen.getByText('Urgent')).toHaveClass('bg-priority-urgent/15')
    expect(screen.getByText('Urgent')).toHaveClass('text-priority-urgent')
  })
})
