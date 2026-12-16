import {
  CalendarCheck,
  CalendarClock,
  CircleCheck,
  FolderOpen,
  LayoutDashboard,
  ListTodo,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/todos', label: 'My Tasks', icon: ListTodo },
  { to: '/todos/today', label: 'Today', icon: CalendarCheck },
  { to: '/todos/upcoming', label: 'Upcoming', icon: CalendarClock },
  { to: '/todos/completed', label: 'Completed', icon: CircleCheck },
  { to: '/categories', label: 'Categories', icon: FolderOpen },
  { to: '/settings', label: 'Settings', icon: Settings },
]
