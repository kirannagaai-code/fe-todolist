import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { PlaceholderPage } from '../../../components/shared/PlaceholderPage'

export interface TodosListShellProps {
  title: string
  description: string
}

export function TodosListShell({ title, description }: TodosListShellProps) {
  return (
    <PlaceholderPage title={title} description={description}>
      <Card>
        <CardHeader>
          <CardTitle>Task list</CardTitle>
          <CardDescription>Search, filters, sorting and task rows/cards arrive in Phase 04.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="h-10 rounded-md bg-muted" aria-hidden="true" />
          <div className="h-10 rounded-md bg-muted" aria-hidden="true" />
          <div className="h-10 rounded-md bg-muted" aria-hidden="true" />
        </CardContent>
      </Card>
    </PlaceholderPage>
  )
}
