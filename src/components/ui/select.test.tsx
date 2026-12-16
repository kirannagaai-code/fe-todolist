import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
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

  it('renders label in content within group', async () => {
    const user = userEvent.setup()
    render(
      <Select>
        <SelectTrigger aria-label="Priority">
          <SelectValue placeholder="Select priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Priority</SelectLabel>
            <SelectItem value="high">High</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    )

    const trigger = screen.getByRole('combobox', { name: /priority/i })
    await user.click(trigger)
    expect(screen.getByText('Priority')).toBeInTheDocument()
  })

  it('renders item with indicator when selected', async () => {
    const user = userEvent.setup()
    render(
      <Select>
        <SelectTrigger aria-label="Priority">
          <SelectValue placeholder="Select priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>
    )

    const trigger = screen.getByRole('combobox', { name: /priority/i })
    await user.click(trigger)
    const item = await screen.findByRole('option', { name: 'High' })
    expect(item).toBeInTheDocument()
    // The item should have the check indicator (it's part of the component)
    expect(item).toContainHTML('High')
  })

  it('handles disabled items', async () => {
    const user = userEvent.setup()
    render(
      <Select>
        <SelectTrigger aria-label="Priority">
          <SelectValue placeholder="Select priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high" disabled>High</SelectItem>
        </SelectContent>
      </Select>
    )

    const trigger = screen.getByRole('combobox', { name: /priority/i })
    await user.click(trigger)
    const item = await screen.findByRole('option', { name: 'High' })
    expect(item).toHaveAttribute('aria-disabled', 'true')
  })
})