import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as authApi from './auth'
import { apiRequest } from './client'
import { ApiError, ApiErrorCode, isApiError } from '../../types/api'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function authResponse(overrides: Partial<authApi.AuthResponse> = {}): authApi.AuthResponse {
  return {
    accessToken: 'access-token',
    refreshToken: 'refresh-token',
    user: {
      id: 'user-1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    ...overrides,
  }
}

function userResponse(overrides: Partial<authApi.User> = {}): authApi.User {
  return {
    id: 'user-1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

function profileResponse(overrides: Partial<authApi.ProfileResponse> = {}): authApi.ProfileResponse {
  return {
    id: 'user-1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('Auth API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('register', () => {
    it('should call apiRequest with correct parameters', async () => {
      mockApiRequest.mockResolvedValue(authResponse())
      const data: authApi.RegisterRequest = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
      }

      const result = await authApi.register(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/register', {
        method: 'POST',
        body: data,
      })
      expect(result).toEqual(authResponse())
    })

    it('should propagate apiRequest errors', async () => {
      const error = new ApiError('Email already exists', 409, ApiErrorCode.Conflict)
      mockApiRequest.mockRejectedValue(error)

      await expect(authApi.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
      })).rejects.toThrow(ApiError)
    })
  })

  describe('login', () => {
    it('should call apiRequest with correct parameters', async () => {
      mockApiRequest.mockResolvedValue(authResponse())
      const data: authApi.LoginRequest = {
        email: 'john@example.com',
        password: 'password123',
      }

      const result = await authApi.login(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/login', {
        method: 'POST',
        body: data,
      })
      expect(result).toEqual(authResponse())
    })

    it('should propagate authentication errors', async () => {
      const error = new ApiError('Invalid credentials', 401, ApiErrorCode.Unauthorized)
      mockApiRequest.mockRejectedValue(error)

      await expect(authApi.login({
        email: 'wrong@example.com',
        password: 'wrongpassword',
      })).rejects.toThrow(ApiError)
    })
  })

  describe('refresh', () => {
    it('should call apiRequest with refresh token', async () => {
      mockApiRequest.mockResolvedValue(authResponse())
      const data: authApi.RefreshRequest = { refreshToken: 'old-refresh-token' }

      const result = await authApi.refresh(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/refresh', {
        method: 'POST',
        body: data,
      })
      expect(result).toEqual(authResponse())
    })
  })

  describe('logout', () => {
    it('should call apiRequest with refresh token', async () => {
      mockApiRequest.mockResolvedValue(undefined)
      const refreshToken = 'refresh-token'

      await authApi.logout(refreshToken)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/logout', {
        method: 'POST',
        body: { refreshToken },
      })
    })
  })

  describe('logoutAll', () => {
    it('should call apiRequest without body', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await authApi.logoutAll()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/logout-all', {
        method: 'POST',
      })
    })
  })

  describe('getMe', () => {
    it('should call apiRequest for current user', async () => {
      mockApiRequest.mockResolvedValue(userResponse())

      const result = await authApi.getMe()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/me')
      expect(result).toEqual(userResponse())
    })
  })

  describe('getProfile', () => {
    it('should call apiRequest for user profile', async () => {
      mockApiRequest.mockResolvedValue(profileResponse())

      const result = await authApi.getProfile()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/users/me')
      expect(result).toEqual(profileResponse())
    })
  })

  describe('updateProfile', () => {
    it('should call apiRequest with PATCH method', async () => {
      mockApiRequest.mockResolvedValue(profileResponse())
      const data: authApi.UpdateProfileRequest = {
        firstName: 'Jane',
        lastName: 'Smith',
      }

      const result = await authApi.updateProfile(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/users/me', {
        method: 'PATCH',
        body: data,
      })
      expect(result).toEqual(profileResponse())
    })

    it('should allow partial updates', async () => {
      mockApiRequest.mockResolvedValue(profileResponse({ firstName: 'Jane' }))
      const data: authApi.UpdateProfileRequest = { firstName: 'Jane' }

      const result = await authApi.updateProfile(data)

      expect(result.firstName).toBe('Jane')
    })
  })

  describe('changePassword', () => {
    it('should call apiRequest with PATCH method', async () => {
      mockApiRequest.mockResolvedValue(undefined)
      const data: authApi.ChangePasswordRequest = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      }

      await authApi.changePassword(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/users/me/password', {
        method: 'PATCH',
        body: data,
      })
    })
  })

  describe('type exports', () => {
    it('should export RegisterRequest type', () => {
      const data: authApi.RegisterRequest = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
      }
      expect(data.firstName).toBe('John')
    })

    it('should export LoginRequest type', () => {
      const data: authApi.LoginRequest = {
        email: 'john@example.com',
        password: 'password123',
      }
      expect(data.email).toBe('john@example.com')
    })

    it('should export AuthResponse type', () => {
      const response: authApi.AuthResponse = authResponse()
      expect(response.accessToken).toBe('access-token')
      expect(response.user.id).toBe('user-1')
    })

    it('should export User type', () => {
      const user: authApi.User = userResponse()
      expect(user.id).toBe('user-1')
      expect(user.email).toBe('john@example.com')
    })

    it('should export ProfileResponse type', () => {
      const profile: authApi.ProfileResponse = profileResponse()
      expect(profile.id).toBe('user-1')
    })

    it('should export UpdateProfileRequest type', () => {
      const data: authApi.UpdateProfileRequest = { firstName: 'Jane' }
      expect(data.firstName).toBe('Jane')
    })

    it('should export ChangePasswordRequest type', () => {
      const data: authApi.ChangePasswordRequest = {
        currentPassword: 'old',
        newPassword: 'new',
      }
      expect(data.currentPassword).toBe('old')
    })
  })
})
