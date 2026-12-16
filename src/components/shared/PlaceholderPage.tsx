import type { ReactNode } from 'react'

interface PlaceholderPageProps {
  title: string
  description?: string
  children?: ReactNode
}

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
    </div>
  )
}

export function PlaceholderPage({ title, description, children }: PlaceholderPageProps) {
  return (
    <section aria-labelledby="placeholder-page-title" className="flex flex-col gap-4 p-4 sm:p-6">
      <PageHeader title={title} description={description} />
      {children}
    </section>
  )
}
