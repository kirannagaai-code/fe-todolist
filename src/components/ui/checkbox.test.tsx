import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './checkbox'

describe('Checkbox', () => {
  it('toggles checked state and reports via onCheckedChange', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(
      <Checkbox aria-label="Notify me" onCheckedChange={onCheckedChange} />
    )
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await user.click(checkbox)
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
  })

  it('respects the disabled state', () => {
    render(<Checkbox aria-label="Disabled box" disabled />)
    expect(screen.getByRole('checkbox')).toBeDisabled()
  })
})
