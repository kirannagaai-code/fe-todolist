import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { RouteError } from './RouteError'

function Recovered(): string {
  return 'Recovered'
}

describe('RouteError', () => {
  it('renders the error for a failed route and recovers on retry', async () => {
    let calls = 0
    const router = createMemoryRouter(
      [
        {
          path: '/',
          errorElement: <RouteError />,
          children: [
            {
              path: '',
              element: <Recovered />,
              loader: async () => {
                calls += 1
                if (calls === 1) throw new Error('boom')
                return null
              },
            },
          ],
        },
      ],
      { initialEntries: ['/'] },
    )
    const user = userEvent.setup()
    render(<RouterProvider router={router} />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Something went wrong')
    expect(alert).toHaveTextContent('boom')

    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('Recovered')).toBeInTheDocument()
  })
})
