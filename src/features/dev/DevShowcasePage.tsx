import { Plus, Search } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '../../components/ui/avatar'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Checkbox } from '../../components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select'
import { Separator } from '../../components/ui/separator'
import { Skeleton } from '../../components/ui/skeleton'
import { Switch } from '../../components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { Textarea } from '../../components/ui/textarea'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../components/ui/tooltip'
import { useThemeStore } from '../../lib/themeStore'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          Source-managed shadcn-style component driven by the shared design tokens.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  )
}

export function DevShowcasePage() {
  const { theme, toggleTheme } = useThemeStore()
  const [checked, setChecked] = useState(false)
  const [switchOn, setSwitchOn] = useState(true)
  const [priority, setPriority] = useState('medium')

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Component Showcase</h1>
          <p className="text-sm text-muted-foreground">Development only. Not reachable in production builds.</p>
        </div>
        <Button variant="outline" onClick={toggleTheme}>
          Theme: {theme}
        </Button>
      </header>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
          <Button loading loadingText="Saving">Save</Button>
          <Button size="sm">Small</Button>
          <Button size="icon" aria-label="Search">
            <Search className="size-4" aria-hidden="true" />
          </Button>
          <Button
            onClick={() => toast.success('Saved successfully', { description: 'All changes were stored.' })}
          >
            <Plus className="size-4" aria-hidden="true" />
            Fire toast
          </Button>
        </div>
      </Section>

      <Section title="Inputs & Forms">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="showcase-email">Email</Label>
            <Input id="showcase-email" type="email" placeholder="you@example.com" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="showcase-notes">Notes</Label>
            <Textarea id="showcase-notes" placeholder="Optional details" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="showcase-priority">Priority</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger aria-label="Priority">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Checkbox id="showcase-notify" checked={checked} onCheckedChange={(value) => setChecked(value === true)} />
              <Label htmlFor="showcase-notify">Notify me</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="showcase-switch" checked={switchOn} onCheckedChange={setSwitchOn} />
              <Label htmlFor="showcase-switch">Switch</Label>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Badges & Status">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Completed</Badge>
          <Badge variant="warning">Due soon</Badge>
          <Badge variant="danger">Overdue</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="priorityLow">Low</Badge>
          <Badge variant="priorityMedium">Medium</Badge>
          <Badge variant="priorityHigh">High</Badge>
          <Badge variant="priorityUrgent">Urgent</Badge>
        </div>
      </Section>

      <Section title="Overlays & Menus">
        <div className="flex flex-wrap items-center gap-3">
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>Short hint, not the only way to discover actions.</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary">Task actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Task</DropdownMenuLabel>
              <DropdownMenuItem>Edit task</DropdownMenuItem>
              <DropdownMenuItem>Pin task</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Archive task</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm change</DialogTitle>
                <DialogDescription>Dialogs are used for focused interactions with a clear outcome.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </Section>

      <Section title="Tabs & Structure">
        <Tabs defaultValue="first">
          <TabsList>
            <TabsTrigger value="first">First</TabsTrigger>
            <TabsTrigger value="second">Second</TabsTrigger>
          </TabsList>
          <TabsContent value="first">
            <p className="text-sm text-muted-foreground">First panel.</p>
          </TabsContent>
          <TabsContent value="second">
            <p className="text-sm text-muted-foreground">Second panel.</p>
          </TabsContent>
        </Tabs>
        <Separator />
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>KI</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </Section>
    </main>
  )
}
