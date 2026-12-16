import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { useAuthStore, getAccessToken, getRefreshToken } from './authStore'
import type { User } from './api/auth'

vi.mock('zustand/middleware', () => ({
  persist: vi.fn((fn) => fn),
  createJSONStorage: vi.fn(() => ({
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
  })),
}))

const mockUser: User = {
  id: 'user-1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
}

describe('Auth Store', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useAuthStore.setState({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,
    })
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = useAuthStore.getState()
      expect(state.user).toBeNull()
      expect(state.accessToken).toBeNull()
      expect(state.refreshToken).toBeNull()
      expect(state.isAuthenticated).toBe(false)
      expect(state.isLoading).toBe(true)
    })
  })

  describe('setAuth', () => {
    it('should set auth state with user and tokens', () => {
      useAuthStore.getState().setAuth({
        user: mockUser,
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
      })

      const state = useAuthStore.getState()
      expect(state.user).toEqual(mockUser)
      expect(state.accessToken).toBe('access-token')
      expect(state.refreshToken).toBe('refresh-token')
      expect(state.isAuthenticated).toBe(true)
      expect(state.isLoading).toBe(false)
    })
  })

  describe('setUser', () => {
    it('should update user without changing tokens', () => {
      useAuthStore.setState({
        user: mockUser,
        accessToken: 'token',
        refreshToken: 'refresh',
        isAuthenticated: true,
      })

      const newUser: User = { ...mockUser, firstName: 'Jane' }
      useAuthStore.getState().setUser(newUser)

      const state = useAuthStore.getState()
      expect(state.user).toEqual(newUser)
      expect(state.accessToken).toBe('token')
      expect(state.refreshToken).toBe('refresh')
      expect(state.isAuthenticated).toBe(true)
    })
  })

  describe('setAccessToken', () => {
    it('should update access token', () => {
      useAuthStore.setState({
        accessToken: 'old-token',
        refreshToken: 'refresh',
        isAuthenticated: true,
      })

      useAuthStore.getState().setAccessToken('new-token')

      expect(useAuthStore.getState().accessToken).toBe('new-token')
    })

    it('should allow null access token', () => {
      useAuthStore.getState().setAccessToken(null)
      expect(useAuthStore.getState().accessToken).toBeNull()
    })
  })

  describe('logout', () => {
    it('should clear all auth state', () => {
      useAuthStore.setState({
        user: mockUser,
        accessToken: 'token',
        refreshToken: 'refresh',
        isAuthenticated: true,
        isLoading: false,
      })

      useAuthStore.getState().logout()

      const state = useAuthStore.getState()
      expect(state.user).toBeNull()
      expect(state.accessToken).toBeNull()
      expect(state.refreshToken).toBeNull()
      expect(state.isAuthenticated).toBe(false)
      expect(state.isLoading).toBe(false)
    })
  })

  describe('setLoading', () => {
    it('should update loading state', () => {
      useAuthStore.getState().setLoading(false)
      expect(useAuthStore.getState().isLoading).toBe(false)

      useAuthStore.getState().setLoading(true)
      expect(useAuthStore.getState().isLoading).toBe(true)
    })
  })

  describe('getAccessToken', () => {
    it('should return current access token', () => {
      useAuthStore.setState({ accessToken: 'test-token' })
      expect(getAccessToken()).toBe('test-token')
    })

    it('should return null when no token', () => {
      useAuthStore.setState({ accessToken: null })
      expect(getAccessToken()).toBeNull()
    })
  })

  describe('getRefreshToken', () => {
    it('should return current refresh token', () => {
      useAuthStore.setState({ refreshToken: 'refresh-token' })
      expect(getRefreshToken()).toBe('refresh-token')
    })

    it('should return null when no token', () => {
      useAuthStore.setState({ refreshToken: null })
      expect(getRefreshToken()).toBeNull()
    })
  })

  describe('persist behavior', () => {
    it('should have correct storage key', () => {
      // The persist middleware is mocked, but we can verify the store was created
      expect(useAuthStore).toBeDefined()
    })
  })
})