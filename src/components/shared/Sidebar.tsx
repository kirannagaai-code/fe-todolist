import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip'
import { cn } from '../../lib/utils/cn'
import { useSidebarStore } from '../../lib/sidebarStore'
import { NAV_ITEMS } from './nav-items'

export function NavLinks({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  return (
    <nav aria-label="Primary" className="flex flex-col gap-1 p-2">
      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/todos'}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'flex min-h-9 items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  collapsed && 'justify-center px-2',
                  isActive ? 'bg-primary-soft text-primary' : undefined,
                )
              }
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              {collapsed ? (
                <span className="sr-only">{label}</span>
              ) : (
                <span className="truncate">{label}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Sidebar() {
  const collapsed = useSidebarStore((state) => state.collapsed)
  const toggleCollapsed = useSidebarStore((state) => state.toggleCollapsed)

  return (
    <aside
      aria-label="Sidebar"
      className={cn(
        'sticky top-0 hidden h-dvh flex-col border-r border-border bg-card transition-[width] duration-standard lg:flex lg:shrink-0',
        collapsed ? 'lg:w-16' : 'lg:w-60',
      )}
      data-collapsed={collapsed || undefined}
    >
      <div className={cn('flex items-center gap-2 p-3', collapsed && 'xl:justify-start justify-center')}>
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground"
        >
          T
        </span>
        {!collapsed && <span className="text-lg font-semibold">Todo</span>}
      </div>

      <TooltipProvider delayDuration={300}>
        <NavLinks collapsed={collapsed} />
      </TooltipProvider>

      <div className="mt-auto p-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-pressed={collapsed}
              className="flex min-h-9 w-full items-center justify-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {collapsed ? (
                <PanelLeftOpen className="size-5" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="size-5" aria-hidden="true" />
              )}
              <span className={cn(collapsed && 'sr-only')}>
                {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent>
            {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          </TooltipContent>
        </Tooltip>
      </div>
    </aside>
  )
}
