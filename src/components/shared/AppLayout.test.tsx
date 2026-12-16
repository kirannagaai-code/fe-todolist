import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppLayout } from './AppLayout'

function renderLayout() {
  return render(
    <MemoryRouter initialEntries={['/todos']}>
      <Routes>
        <Route element={<AppLayout />} path="/">
          <Route path="todos" element={<div>Tasks content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

describe('AppLayout', () => {
  it('renders primary navigation with all destinations', () => {
    renderLayout()
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    expect(nav).toBeInTheDocument()
    for (const label of [
      'Dashboard',
      'My Tasks',
      'Today',
      'Upcoming',
      'Completed',
      'Categories',
      'Settings',
    ]) {
      expect(nav).toContainElement(screen.getAllByRole('link', { name: label })[0])
    }
    expect(screen.getByRole('link', { name: 'My Tasks' })).toHaveAttribute('href', '/todos')
  })

  it('renders the global search field and account menu', () => {
    renderLayout()
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Account menu' })).toBeInTheDocument()
  })

  it('switches the theme via the toggle', async () => {
    const user = userEvent.setup()
    renderLayout()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('opens the mobile navigation sheet', async () => {
    const user = userEvent.setup()
    renderLayout()
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    const dialog = await screen.findByRole('dialog')
    expect(dialog).toContainElement(screen.getByRole('link', { name: 'Dashboard' }))
  })
})
