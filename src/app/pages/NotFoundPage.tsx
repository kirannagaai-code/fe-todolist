import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title" className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="text-5xl font-bold text-primary">404</p>
      <h1 id="not-found-title" className="text-xl font-semibold">
        Page not found
      </h1>
      <p className="text-sm text-muted-foreground">The page you are looking for does not exist or has been moved.</p>
      <Link
        to="/todos"
        className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Go to My Tasks
      </Link>
    </section>
  )
}
