import { create } from 'zustand'
import type { UserThemePreference } from '../types/domain'

const THEME_STORAGE_KEY = 'todo-theme-preference'

function readStoredTheme(): UserThemePreference | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
    return null
  } catch {
    return null
  }
}

function systemTheme(): UserThemePreference {
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

function applyTheme(theme: UserThemePreference): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

interface ThemeState {
  theme: UserThemePreference
  setTheme: (theme: UserThemePreference) => void
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>((set, getState) => ({
  theme: readStoredTheme() ?? systemTheme(),
  setTheme: (theme) => {
    set({ theme })
    applyTheme(theme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Storage unavailable (private mode); theme still applies for the session.
    }
  },
  toggleTheme: () => {
    const next: UserThemePreference = getState().theme === 'dark' ? 'light' : 'dark'
    getState().setTheme(next)
  },
}))

applyTheme(useThemeStore.getState().theme)
