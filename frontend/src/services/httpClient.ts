const BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:3000/api/v1').replace(/\/+$/, '')
export const tokenKey = 'traffic_rl_token'
export const sessionExpiredEvent = 'traffic-rl-session-expired'

export function clearToken() {
  localStorage.removeItem(tokenKey)
  localStorage.removeItem('traffic_rl_user')
}

type ApiRequest = {
  method?: 'GET' | 'POST' | 'DELETE'
  body?: unknown
  authenticated?: boolean
  signal?: AbortSignal
}

export async function request<T>(path: string, options: ApiRequest = {}): Promise<T> {
  const { method = 'GET', body, authenticated, signal } = options
  const headers = new Headers()
  const token = authenticated ? localStorage.getItem(tokenKey) : null
  if (token) headers.set('Authorization', 'Bearer ' + token)
  if (body !== undefined) headers.set('Content-Type', 'application/json')
  const timeout = AbortSignal.timeout(method === 'POST' ? 130000 : 70000)
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout
  let response: Response
  let raw: string
  try {
    response = await fetch(BASE_URL + path, { method, headers, body: JSON.stringify(body), signal: combined })
    raw = await response.text()
  } catch (error) {
    if (signal?.aborted) throw error
    throw new Error(timeout.aborted ? 'Máy chủ quá thời gian phản hồi.' : 'Lỗi kết nối máy chủ')
  }
  combined.throwIfAborted()
  let data
  try {
    data = raw ? JSON.parse(raw) : undefined
  } catch {
    throw new Error('Phản hồi không hợp lệ từ máy chủ.')
  }
  if (!response.ok) {
    const message = data?.error?.message || data?.detail || 'Lỗi kết nối máy chủ'
    if (response.status === 401 && token && token === localStorage.getItem(tokenKey)) {
      clearToken()
      window.dispatchEvent(new CustomEvent(sessionExpiredEvent, { detail: message }))
    }
    throw new Error(message)
  }
  if (!raw && response.status !== 204) throw new Error('Máy chủ trả về dữ liệu trống.')
  return data as T
}
