import { Bell, LogOut, Menu, Moon, Search, Settings as SettingsIcon, Sun, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback } from '../ui/avatar'
import { Button } from '../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { Input } from '../ui/input'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetCloseButton,
  SheetTrigger,
} from '../ui/sheet'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip'
import { useThemeStore } from '../../lib/themeStore'
import { NavLinks } from './Sidebar'

function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()
  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Toggle theme</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function NotificationsMenu() {
  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" disabled aria-label="Notifications, 0 unread">
            <Bell className="size-5" aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Notifications (Phase 06)</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function AccountMenu() {
  const navigate = useNavigate()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="flex min-h-9 items-center gap-2 rounded-md p-1 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Avatar className="size-8">
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <span className="hidden text-sm font-medium md:inline">Account</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Not signed in</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate('/login')}>
          <User aria-hidden="true" />
          Sign in
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate('/settings')}>
          <SettingsIcon aria-hidden="true" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>
          <LogOut aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Header() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/todos?search=${encodeURIComponent(trimmed)}` : '/todos')
  }

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-card px-4">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open navigation menu" className="lg:hidden">
            <Menu className="size-5" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" aria-label="Navigation menu">
          <SheetCloseButton />
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Primary navigation</SheetDescription>
          </SheetHeader>
          <SheetClose asChild>
            <div className="px-2">
              <NavLinks />
            </div>
          </SheetClose>
        </SheetContent>
      </Sheet>

      <span className="text-lg font-semibold lg:hidden">Todo</span>

      <form role="search" onSubmit={handleSearch} className="relative hidden flex-1 max-w-md sm:block">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search tasks…"
          aria-label="Search tasks"
          className="pl-9"
        />
      </form>

      <div className="ml-auto flex items-center gap-1">
        <NotificationsMenu />
        <ThemeToggle />
        <AccountMenu />
      </div>
    </header>
  )
}
