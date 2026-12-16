import { describe, expect, it, vi, beforeEach } from 'vitest'
import { useSidebarStore } from './sidebarStore'

describe('Sidebar Store', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useSidebarStore.setState({ collapsed: false })
  })

  describe('initial state', () => {
    it('should default to expanded (not collapsed)', () => {
      const state = useSidebarStore.getState()
      expect(state.collapsed).toBe(false)
    })
  })

  describe('setCollapsed', () => {
    it('should set collapsed to true', () => {
      useSidebarStore.getState().setCollapsed(true)
      expect(useSidebarStore.getState().collapsed).toBe(true)
    })

    it('should set collapsed to false', () => {
      useSidebarStore.setState({ collapsed: true })
      useSidebarStore.getState().setCollapsed(false)
      expect(useSidebarStore.getState().collapsed).toBe(false)
    })
  })

  describe('toggleCollapsed', () => {
    it('should toggle from false to true', () => {
      useSidebarStore.setState({ collapsed: false })
      useSidebarStore.getState().toggleCollapsed()
      expect(useSidebarStore.getState().collapsed).toBe(true)
    })

    it('should toggle from true to false', () => {
      useSidebarStore.setState({ collapsed: true })
      useSidebarStore.getState().toggleCollapsed()
      expect(useSidebarStore.getState().collapsed).toBe(false)
    })

    it('should toggle multiple times correctly', () => {
      useSidebarStore.setState({ collapsed: false })
      useSidebarStore.getState().toggleCollapsed()
      expect(useSidebarStore.getState().collapsed).toBe(true)
      useSidebarStore.getState().toggleCollapsed()
      expect(useSidebarStore.getState().collapsed).toBe(false)
      useSidebarStore.getState().toggleCollapsed()
      expect(useSidebarStore.getState().collapsed).toBe(true)
    })
  })
})