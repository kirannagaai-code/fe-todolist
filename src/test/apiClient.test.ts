import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { apiRequest, setApiTokenProvider, apiClient } from '../lib/api/client'
import { ApiError, ApiErrorCode, isApiError } from '../types/api'

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function emptyResponse(status: number): Response {
  return new Response(null, { status })
}

function assertApiError(caught: unknown): ApiError {
  expect(isApiError(caught)).toBe(true)
  if (!isApiError(caught)) throw new Error('Expected an ApiError instance')
  return caught
}

describe('apiRequest', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse(200, { ok: true })))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetAllMocks()
  })

  it('returns parsed JSON on success', async () => {
    const result = await apiRequest<{ ok: boolean }>('/todos')
    expect(result).toEqual({ ok: true })
  })

  it('normalizes non-OK responses into ApiError', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => jsonResponse(404, { code: 'NOT_FOUND', message: 'Todo not found' })),
    )
    let caught: unknown
    try {
      await apiRequest('/todos/missing')
    } catch (error) {
      caught = error
    }
    const error = assertApiError(caught)
    expect(error.status).toBe(404)
    expect(error.code).toBe(ApiErrorCode.NotFound)
  })

  it('maps 401 responses to the Unauthorized error code', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse(401, { code: 'UNAUTHORIZED' })))
    let caught: unknown
    try {
      await apiRequest('/auth/me')
    } catch (error) {
      caught = error
    }
    const error = assertApiError(caught)
    expect(error.code).toBe(ApiErrorCode.Unauthorized)
  })

  it('maps network failures to NETWORK_ERROR', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => {
      throw new TypeError('Failed to fetch')
    }))
    let caught: unknown
    try {
      await apiRequest('/todos')
    } catch (error) {
      caught = error
    }
    const error = assertApiError(caught)
    expect(error.status).toBe(0)
    expect(error.code).toBe(ApiErrorCode.Network)
  })

  it('handles 204 No Content response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => emptyResponse(204)))
    const result = await apiRequest('/todos/1', { method: 'DELETE' })
    expect(result).toBeUndefined()
  })

  it('uses custom token when provided', async () => {
    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    await apiRequest('/todos', { token: 'custom-token' })

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/todos'),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer custom-token' }),
      })
    )
  })

  it('includes Accept header by default', async () => {
    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    await apiRequest('/todos')

    expect(mockFetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: 'application/json' }),
      })
    )
  })

  it('includes Content-Type header when body is provided', async () => {
    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    await apiRequest('/todos', { method: 'POST', body: { title: 'Test' } })

    expect(mockFetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({ 'Content-Type': 'application/json' }),
      })
    )
  })

  it('does not include Content-Type header when body is undefined', async () => {
    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    await apiRequest('/todos', { method: 'GET' })

    const callArgs = mockFetch.mock.calls[0]
    const headers = callArgs[1]?.headers as Record<string, string>
    expect(headers['Content-Type']).toBeUndefined()
  })

  it('includes Authorization header from tokenProvider', async () => {
    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    const provider = vi.fn().mockResolvedValue('provider-token')
    setApiTokenProvider(provider)

    await apiRequest('/todos')

    expect(provider).toHaveBeenCalled()
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/todos'),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer provider-token' }),
      })
    )

    setApiTokenProvider(undefined)
  })

  it('prefers explicit token over tokenProvider', async () => {
    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    const provider = vi.fn().mockResolvedValue('provider-token')
    setApiTokenProvider(provider)

    await apiRequest('/todos', { token: 'explicit-token' })

    expect(provider).not.toHaveBeenCalled()
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/todos'),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer explicit-token' }),
      })
    )

    setApiTokenProvider(undefined)
  })

  it('handles 204 No Content response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => emptyResponse(204)))

    const result = await apiRequest('/todos/1', { method: 'DELETE' })

    expect(result).toBeUndefined()
  })

  it('strips trailing slash from baseUrl', async () => {
    const originalBaseUrl = apiClient.baseUrl
    apiClient.baseUrl = 'http://localhost:3000/'

    const mockFetch = vi.fn(async () => jsonResponse(200, { ok: true }))
    vi.stubGlobal('fetch', mockFetch)

    await apiRequest('/todos')

    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/todos', expect.any(Object))

    apiClient.baseUrl = originalBaseUrl
  })

  it('parses error body with code field', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse(400, { code: 'CUSTOM_ERROR', details: { field: 'email' } })))
    let caught: unknown
    try {
      await apiRequest('/todos')
    } catch (error) {
      caught = error
    }
    const error = assertApiError(caught)
    expect(error.code).toBe('CUSTOM_ERROR')
    expect(error.details).toEqual({ field: 'email' })
  })

  it('parses error body with error field', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse(400, { error: 'VALIDATION_FAILED', data: { field: 'name' } })))
    let caught: unknown
    try {
      await apiRequest('/todos')
    } catch (error) {
      caught = error
    }
    const error = assertApiError(caught)
    expect(error.code).toBe('VALIDATION_FAILED')
    expect(error.details).toEqual({ field: 'name' })
  })

  it('handles non-JSON error response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('Internal Server Error', { status: 500 })))
    let caught: unknown
    try {
      await apiRequest('/todos')
    } catch (error) {
      caught = error
    }
    const error = assertApiError(caught)
    expect(error.code).toBe(ApiErrorCode.Server)
  })
})

describe('setApiTokenProvider', () => {
  it('should set the token provider', () => {
    const provider = vi.fn().mockResolvedValue('token')
    setApiTokenProvider(provider)
    expect(apiClient.tokenProvider).toBe(provider)
  })

  it('should allow clearing the token provider', () => {
    setApiTokenProvider(undefined)
    expect(apiClient.tokenProvider).toBeUndefined()
  })
})

describe('apiClient config', () => {
  it('should have baseUrl from env or default', () => {
    expect(apiClient.baseUrl).toBeDefined()
  })
})