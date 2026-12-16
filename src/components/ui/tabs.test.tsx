import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

describe('Tabs', () => {
  it('shows the default panel and switches panels on trigger click', async () => {
    const user = userEvent.setup()
    render(
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
        </TabsList>
        <TabsContent value="first">
          <p>First panel</p>
        </TabsContent>
        <TabsContent value="second">
          <p>Second panel</p>
        </TabsContent>
      </Tabs>
    )

    expect(screen.getByText('First panel')).toBeInTheDocument()
    expect(screen.queryByText('Second panel')).not.toBeInTheDocument()

    const secondTab = screen.getByRole('tab', { name: 'Second' })
    await user.click(secondTab)
    expect(secondTab).toHaveAttribute('aria-selected', 'true')
    expect(await screen.findByText('Second panel')).toBeInTheDocument()
  })
})
