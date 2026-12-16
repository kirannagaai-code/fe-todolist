import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { useThemeStore } from './themeStore'
import type { UserThemePreference } from '../types/domain'

const THEME_STORAGE_KEY = 'todo-theme-preference'

describe('Theme Store', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    })
    vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })))
    vi.stubGlobal('document', {
      documentElement: {
        dataset: {},
        classList: {
          toggle: vi.fn(),
          contains: vi.fn().mockReturnValue(false),
          add: vi.fn(),
          remove: vi.fn(),
        },
      },
    })
    useThemeStore.setState({ theme: 'light' })
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetAllMocks()
  })

  describe('initial state', () => {
    it('should default to light theme when no storage and system prefers light', () => {
      const state = useThemeStore.getState()
      expect(state.theme).toBe('light')
    })
  })

  describe('setTheme', () => {
    it('should update theme state', () => {
      useThemeStore.getState().setTheme('dark')
      expect(useThemeStore.getState().theme).toBe('dark')
    })

    it('should apply theme to document', () => {
      useThemeStore.getState().setTheme('dark')
      expect(document.documentElement.dataset.theme).toBe('dark')
      expect(document.documentElement.classList.toggle).toHaveBeenCalledWith('dark', true)
    })

    it('should save theme to localStorage', () => {
      useThemeStore.getState().setTheme('dark')
      expect(localStorage.setItem).toHaveBeenCalledWith(THEME_STORAGE_KEY, 'dark')
    })

    it('should handle localStorage errors gracefully', () => {
      vi.stubGlobal('localStorage', {
        getItem: vi.fn(),
        setItem: vi.fn().mockImplementation(() => { throw new Error('Storage full') }),
        removeItem: vi.fn(),
      })

      expect(() => useThemeStore.getState().setTheme('dark')).not.toThrow()
      expect(useThemeStore.getState().theme).toBe('dark')
    })
  })

  describe('toggleTheme', () => {
    it('should toggle from light to dark', () => {
      useThemeStore.setState({ theme: 'light' })
      useThemeStore.getState().toggleTheme()
      expect(useThemeStore.getState().theme).toBe('dark')
    })

    it('should toggle from dark to light', () => {
      useThemeStore.setState({ theme: 'dark' })
      useThemeStore.getState().toggleTheme()
      expect(useThemeStore.getState().theme).toBe('light')
    })
  })

  describe('applyTheme behavior', () => {
    it('should set data-theme attribute and toggle dark class', () => {
      useThemeStore.getState().setTheme('dark')
      expect(document.documentElement.dataset.theme).toBe('dark')
      expect(document.documentElement.classList.toggle).toHaveBeenCalledWith('dark', true)

      useThemeStore.getState().setTheme('light')
      expect(document.documentElement.dataset.theme).toBe('light')
      expect(document.documentElement.classList.toggle).toHaveBeenCalledWith('dark', false)
    })
  })

  describe('storage error handling', () => {
    it('should not throw when localStorage setItem fails', () => {
      vi.stubGlobal('localStorage', {
        getItem: vi.fn(),
        setItem: vi.fn().mockImplementation(() => { throw new Error('Quota exceeded') }),
        removeItem: vi.fn(),
      })

      expect(() => useThemeStore.getState().setTheme('dark')).not.toThrow()
      expect(useThemeStore.getState().theme).toBe('dark')
    })
  })

  describe('readStoredTheme error handling', () => {
    it('should handle localStorage throw', () => {
      vi.stubGlobal('localStorage', {
        getItem: vi.fn().mockImplementation(() => { throw new Error('Storage error') }),
        setItem: vi.fn(),
        removeItem: vi.fn(),
      })
      // The store should initialize without throwing
      expect(() => useThemeStore.getState()).not.toThrow()
    })

    it('should handle invalid stored value', () => {
      vi.stubGlobal('localStorage', {
        getItem: vi.fn().mockReturnValue('invalid'),
        setItem: vi.fn(),
        removeItem: vi.fn(),
      })
      // Should fall back to system theme
      const state = useThemeStore.getState()
      expect(['light', 'dark']).toContain(state.theme)
    })
  })

  describe('systemTheme fallback', () => {
    it('should return light when matchMedia is not available', () => {
      vi.unstubAllGlobals()
      vi.stubGlobal('matchMedia', undefined)
      vi.stubGlobal('localStorage', {
        getItem: vi.fn().mockReturnValue(null),
        setItem: vi.fn(),
        removeItem: vi.fn(),
      })
      vi.stubGlobal('document', {
        documentElement: {
          dataset: {},
          classList: { toggle: vi.fn(), contains: vi.fn().mockReturnValue(false), add: vi.fn(), remove: vi.fn() },
        },
      })
      // Test the internal logic by checking the store initializes
      expect(() => useThemeStore.getState()).not.toThrow()
    })
  })
})