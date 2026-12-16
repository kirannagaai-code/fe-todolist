import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'

describe('Select', () => {
  it('shows the placeholder and updates on option selection', async () => {
    const user = userEvent.setup()
    render(
      <Select>
        <SelectTrigger aria-label="Priority">
          <SelectValue placeholder="Select priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="low">Low</SelectItem>
        </SelectContent>
      </Select>
    )

    const trigger = screen.getByRole('combobox', { name: /priority/i })
    expect(trigger).toBeInTheDocument()

    await user.click(trigger)
    const option = await screen.findByRole('option', { name: 'High' })
    await user.click(option)

    expect(await screen.findByText('High')).toBeInTheDocument()
  })
})
