import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Skeleton } from './skeleton'

describe('Skeleton', () => {
  it('renders with default classes', () => {
    render(<Skeleton />)
    const skeleton = screen.getByTestId('skeleton') as HTMLElement
    expect(skeleton).toHaveClass('animate-pulse')
    expect(skeleton).toHaveClass('rounded-md')
    expect(skeleton).toHaveClass('bg-muted')
  })

  it('applies custom className', () => {
    render(<Skeleton className="h-4 w-20" />)
    const skeleton = screen.getByTestId('skeleton') as HTMLElement
    expect(skeleton).toHaveClass('h-4')
    expect(skeleton).toHaveClass('w-20')
  })

  it('passes through additional props', () => {
    render(<Skeleton data-testid="custom" />)
    const skeleton = screen.getByTestId('custom') as HTMLElement
    expect(skeleton).toHaveAttribute('data-testid', 'custom')
  })

  it('applies custom styles', () => {
    render(<Skeleton style={{ width: '100px', height: '20px' }} />)
    const skeleton = screen.getByTestId('skeleton') as HTMLElement
    expect(skeleton).toHaveStyle({ width: '100px', height: '20px' })
  })
})