import { useRevalidator, useRouteError } from 'react-router-dom'
import { Button } from '../../components/ui/button'

export function RouteError() {
  const error = useRouteError()
  const revalidator = useRevalidator()
  const message =
    error instanceof Error ? error.message : 'An unexpected error occurred while loading this page.'

  return (
    <div className="flex min-h-dvh items-center justify-center p-6" role="alert">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 text-center shadow-card">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        <Button className="mt-4" onClick={() => revalidator.revalidate()}>
          Try again
        </Button>
      </div>
    </div>
  )
}
