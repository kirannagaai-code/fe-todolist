import { apiRequest } from './client'

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RefreshRequest {
  refreshToken: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
}

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface ProfileResponse {
  id: string
  firstName: string
  lastName: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface UpdateProfileRequest {
  firstName?: string
  lastName?: string
  email?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export async function register(data: RegisterRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/api/v1/auth/register', {
    method: 'POST',
    body: data,
  })
}

export async function login(data: LoginRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: data,
  })
}

export async function refresh(data: RefreshRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/api/v1/auth/refresh', {
    method: 'POST',
    body: data,
  })
}

export async function logout(refreshToken: string): Promise<void> {
  return apiRequest<void>('/api/v1/auth/logout', {
    method: 'POST',
    body: { refreshToken },
  })
}

export async function logoutAll(): Promise<void> {
  return apiRequest<void>('/api/v1/auth/logout-all', {
    method: 'POST',
  })
}

export async function getMe(): Promise<User> {
  return apiRequest<User>('/api/v1/auth/me')
}

export async function getProfile(): Promise<ProfileResponse> {
  return apiRequest<ProfileResponse>('/api/v1/users/me')
}

export async function updateProfile(data: UpdateProfileRequest): Promise<ProfileResponse> {
  return apiRequest<ProfileResponse>('/api/v1/users/me', {
    method: 'PATCH',
    body: data,
  })
}

export async function changePassword(data: ChangePasswordRequest): Promise<void> {
  return apiRequest<void>('/api/v1/users/me/password', {
    method: 'PATCH',
    body: data,
  })
}
