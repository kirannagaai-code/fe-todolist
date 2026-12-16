import { X, Search, Filter, SlidersHorizontal } from 'lucide-react'
import { type FormEvent } from 'react'
import * as React from 'react'
import { Button } from './button'
import { Checkbox } from './checkbox'
import { Input } from './input'
import { Label } from './label'
import { Separator } from './separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet'
import { cn } from '../../lib/utils/cn'

export interface FilterState {
  status?: string
  priority?: string
  categoryId?: string
  tagIds?: string[]
  isPinned?: boolean
  isArchived?: boolean
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  search?: string
}

export interface FilterOptions {
  categories: { id: string; name: string }[]
  tags: { id: string; name: string }[]
  statuses: { value: string; label: string }[]
  priorities: { value: string; label: string }[]
  sortFields: { value: string; label: string }[]
}

interface TodoFilterSheetProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  options: FilterOptions
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function TodoFilterSheet({
  filters,
  onFiltersChange,
  options,
  isOpen = false,
  onOpenChange,
}: TodoFilterSheetProps) {
  const [localFilters, setLocalFilters] = React.useState<FilterState>(filters)
  const [searchQuery, setSearchQuery] = React.useState(filters.search ?? '')

  const handleChange = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleChange('search', searchQuery.trim() || undefined)
  }

  const handleApply = () => {
    onFiltersChange(localFilters)
    onOpenChange?.(false)
  }

  const handleClear = () => {
    const cleared: FilterState = { sortBy: localFilters.sortBy, sortOrder: localFilters.sortOrder }
    setLocalFilters(cleared)
    setSearchQuery('')
    onFiltersChange(cleared)
  }

  const hasActiveFilters = Object.entries(localFilters).some(
    ([key, value]) => key !== 'sortBy' && key !== 'sortOrder' && value !== undefined && value !== ''
  )

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            className={cn('gap-2', hasActiveFilters && 'bg-primary-soft text-primary')}
          >
            <Filter className="size-4" aria-hidden="true" />
            <span>Filters</span>
            {hasActiveFilters && <span className="size-4 rounded-full bg-primary text-primary-foreground text-xs">✓</span>}
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-80 sm:w-96">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Refine your task list</SheetDescription>
          </SheetHeader>
          <form onSubmit={handleSearchSubmit} className="flex flex-col gap-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="filter-search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input
                  id="filter-search"
                  type="search"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Status</Label>
              <Select
                value={localFilters.status ?? ''}
                onValueChange={(value) => handleChange('status', value || undefined)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All statuses</SelectItem>
                  {options.statuses.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Priority</Label>
              <Select
                value={localFilters.priority ?? ''}
                onValueChange={(value) => handleChange('priority', value || undefined)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All priorities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All priorities</SelectItem>
                  {options.priorities.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Category</Label>
              <Select
                value={localFilters.categoryId ?? ''}
                onValueChange={(value) => handleChange('categoryId', value || undefined)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All categories</SelectItem>
                  {options.categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Tags</Label>
              <Select
                multiple
                // @ts-expect-error - Radix Select value type doesn't account for multiple prop
                value={localFilters.tagIds ?? []}
                onValueChange={(value: unknown) => handleChange('tagIds', value as string[])}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All tags" />
                </SelectTrigger>
                <SelectContent>
                  {options.tags.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Pinned</Label>
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={localFilters.isPinned === true}
                  onCheckedChange={(checked) => handleChange('isPinned', checked ? true : undefined)}
                  id="filter-pinned"
                />
                <Label htmlFor="filter-pinned">Only pinned tasks</Label>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Archived</Label>
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={localFilters.isArchived === true}
                  onCheckedChange={(checked) => handleChange('isArchived', checked ? true : undefined)}
                  id="filter-archived"
                />
                <Label htmlFor="filter-archived">Include archived</Label>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Sort by</Label>
              <Select
                value={localFilters.sortBy ?? ''}
                onValueChange={(value) => handleChange('sortBy', value || undefined)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Default sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Default</SelectItem>
                  {options.sortFields.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Sort order</Label>
              <Select
                value={localFilters.sortOrder ?? 'asc'}
                onValueChange={(value) => handleChange('sortOrder', value as 'asc' | 'desc')}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="asc">Ascending</SelectItem>
                  <SelectItem value="desc">Descending</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 pt-2 border-t">
              <Button type="button" variant="outline" onClick={handleClear} className="flex-1">
                <X className="size-4 mr-2" aria-hidden="true" />
                Clear all
              </Button>
              <Button type="button" onClick={handleApply} className="flex-1">
                <SlidersHorizontal className="size-4 mr-2" aria-hidden="true" />
                Apply
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </>
  )
}
