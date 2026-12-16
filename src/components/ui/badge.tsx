import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center justify-center gap-1 rounded-pill border border-transparent px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border-border text-foreground',
        success: 'bg-success/15 text-success',
        warning: 'bg-warning/15 text-warning',
        danger: 'bg-destructive/15 text-destructive',
        info: 'bg-info/15 text-info',
        priorityLow: 'bg-priority-low/15 text-priority-low',
        priorityMedium: 'bg-priority-medium/15 text-priority-medium',
        priorityHigh: 'bg-priority-high/15 text-priority-high',
        priorityUrgent: 'bg-priority-urgent/15 text-priority-urgent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} data-slot="badge" {...props} />
}

export { badgeVariants }
