import { QueryClientProvider } from '@tanstack/react-query'
import { createAppQueryClient } from '../../lib/query/queryClient'
import { Toaster } from '../../components/ui/sonner'
import { useAuthStore, getAccessToken } from '../../lib/authStore'
import { setApiTokenProvider } from '../../lib/api/client'
import type { ReactElement } from 'react'
import { useEffect } from 'react'

const queryClient = createAppQueryClient()

setApiTokenProvider(() => Promise.resolve(getAccessToken()))

export function AppProviders({ children }: { children: ReactElement }) {
  const setLoading = useAuthStore((state) => state.setLoading)
  const isLoading = useAuthStore((state) => state.isLoading)

  useEffect(() => {
    setLoading(false)
  }, [setLoading])

  if (isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
    </QueryClientProvider>
  )
}
