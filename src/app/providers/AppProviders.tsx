import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactElement } from 'react'
import { Toaster } from '../../components/ui/sonner'
import { createAppQueryClient } from '../../lib/query/queryClient'

const queryClient = createAppQueryClient()

export function AppProviders({ children }: { children: ReactElement }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
    </QueryClientProvider>
  )
}
