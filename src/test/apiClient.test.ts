import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { apiRequest } from '../lib/api/client'
import { ApiError, ApiErrorCode, isApiError } from '../types/api'

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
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
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch')
      }),
    )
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
})
