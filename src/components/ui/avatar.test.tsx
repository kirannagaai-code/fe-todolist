import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Avatar, AvatarFallback } from './avatar'

describe('Avatar', () => {
  it('renders with default classes', () => {
    render(<Avatar><AvatarFallback>JD</AvatarFallback></Avatar>)
    const avatar = screen.getByTestId('avatar')
    expect(avatar).toHaveClass('relative')
    expect(avatar).toHaveClass('flex')
    expect(avatar).toHaveClass('size-10')
    expect(avatar).toHaveClass('shrink-0')
    expect(avatar).toHaveClass('overflow-hidden')
    expect(avatar).toHaveClass('rounded-pill')
  })

  it('renders fallback with initials', () => {
    render(<Avatar><AvatarFallback>JD</AvatarFallback></Avatar>)
    const fallback = screen.getByTestId('avatar-fallback')
    expect(fallback).toHaveTextContent('JD')
    expect(fallback).toHaveClass('flex')
    expect(fallback).toHaveClass('size-full')
    expect(fallback).toHaveClass('items-center')
    expect(fallback).toHaveClass('justify-center')
    expect(fallback).toHaveClass('rounded-pill')
    expect(fallback).toHaveClass('bg-primary-soft')
    expect(fallback).toHaveClass('text-primary')
  })

  it('applies custom className to avatar', () => {
    render(<Avatar className="size-12"><AvatarFallback>AB</AvatarFallback></Avatar>)
    const avatar = screen.getByTestId('avatar')
    expect(avatar).toHaveClass('size-12')
  })

  it('applies custom className to fallback', () => {
    render(<Avatar><AvatarFallback className="bg-red-500">AB</AvatarFallback></Avatar>)
    const fallback = screen.getByTestId('avatar-fallback')
    expect(fallback).toHaveClass('bg-red-500')
  })

  it('renders AvatarFallback component', () => {
    render(<Avatar><AvatarFallback>JD</AvatarFallback></Avatar>)
    const fallback = screen.getByTestId('avatar-fallback')
    expect(fallback).toBeInTheDocument()
    expect(fallback).toHaveTextContent('JD')
  })

  it('applies custom className to fallback', () => {
    render(<Avatar><AvatarFallback className="bg-red-500">AB</AvatarFallback></Avatar>)
    const fallback = screen.getByTestId('avatar-fallback')
    expect(fallback).toHaveClass('bg-red-500')
  })
})