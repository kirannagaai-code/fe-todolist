import { ApiErrorCode, ApiError } from '../../types/api'

const DEFAULT_TIMEOUT_MS = 15_000

export interface ApiClientConfig {
  baseUrl: string
  tokenProvider?: () => Promise<string | null>
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  body?: unknown
  token?: string
  timeoutMs?: number
  signal?: AbortSignal
}

export const apiClient: ApiClientConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
}

export function setApiTokenProvider(provider: () => Promise<string | null>): void {
  apiClient.tokenProvider = provider
}

function errorCodeForStatus(status: number): string {
  if (status === 401) return ApiErrorCode.Unauthorized
  if (status === 403) return ApiErrorCode.Forbidden
  if (status === 404) return ApiErrorCode.NotFound
  if (status === 409) return ApiErrorCode.Conflict
  if (status === 400 || status === 422) return ApiErrorCode.Validation
  if (status === 429) return ApiErrorCode.RateLimit
  if (status >= 500) return ApiErrorCode.Server
  return ApiErrorCode.Unknown
}

async function parseErrorBody(response: Response): Promise<{ code: string; details?: unknown }> {
  try {
    const payload: unknown = await response.json()
    if (payload && typeof payload === 'object') {
      const record = payload as Record<string, unknown>
      const code =
        typeof record.code === 'string'
          ? record.code
          : typeof record.error === 'string'
            ? record.error
            : undefined
      return {
        code: code ?? errorCodeForStatus(response.status),
        details: record.details ?? record.errors ?? record.data,
      }
    }
    return { code: errorCodeForStatus(response.status), details: undefined }
  } catch {
    return { code: errorCodeForStatus(response.status), details: undefined }
  }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token, timeoutMs = DEFAULT_TIMEOUT_MS, signal } = options

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(new Error(ApiErrorCode.Timeout)), timeoutMs)
  const onOuterAbort = () => controller.abort(new Error(ApiErrorCode.Network))
  if (signal) {
    if (signal.aborted) {
      onOuterAbort()
    } else {
      signal.addEventListener('abort', onOuterAbort, { once: true })
    }
  }

  const headers: Record<string, string> = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  const resolvedToken = token ?? (await apiClient.tokenProvider?.())
  if (resolvedToken) headers.Authorization = `Bearer ${resolvedToken}`

  let response: Response
  try {
    response = await globalThis.fetch(`${apiClient.baseUrl.replace(/\/$/, '')}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    })
  } catch (error: unknown) {
    if (controller.signal.aborted) {
      const reason = controller.signal.reason
      const isTimeout = reason instanceof Error && reason.message === ApiErrorCode.Timeout
      throw new ApiError(
        isTimeout ? 'Request timed out.' : 'Network request failed.',
        0,
        isTimeout ? ApiErrorCode.Timeout : ApiErrorCode.Network,
      )
    }
    if (error instanceof ApiError) throw error
    throw new ApiError('Network request failed.', 0, ApiErrorCode.Network, error)
  } finally {
    clearTimeout(timeoutId)
    signal?.removeEventListener('abort', onOuterAbort)
  }

  if (!response.ok) {
    const { code, details } = await parseErrorBody(response)
    throw new ApiError(`Request failed with status ${response.status}.`, response.status, code, details)
  }

  if (response.status === 204) {
    return undefined as T
  }
  return (await response.json()) as T
}
