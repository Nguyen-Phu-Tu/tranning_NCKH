import { generateMockSimulation, MOCK_HISTORY_ITEMS, MOCK_TRAINING_METRICS } from '../mocks/mockData.ts'
import type { AuthResponse, PaginatedHistoryResponse, SimulationCreateRequest, SimulationHistoryItem, SimulationRunResponse,
  TrainingMetricPoint, UserProfile } from '../types/simulation.ts'

export const USE_MOCK = false;
const BASE_URL = "http://localhost:8000/api/v1"
export const tokenKey = 'traffic_rl_token'
const userKey = 'traffic_rl_user'
const historyKey = 'traffic_rl_mock_history_v1'
const accountsKey = 'traffic_rl_mock_accounts_v1'
const delay = () => new Promise<void>(resolve => setTimeout(resolve, 300))
export const sessionExpiredEvent = 'traffic-rl-session-expired'

type ApiRequest = { method?: 'GET' | 'POST' | 'DELETE'; body?: unknown; authenticated?: boolean }

async function request(path: string, { method = 'GET', body, authenticated }: ApiRequest = {}): Promise<Response> {
  const headers = new Headers()
  const token = authenticated ? localStorage.getItem(tokenKey) : null
  if (token) headers.set('Authorization', 'Bearer ' + token)
  if (body !== undefined) headers.set('Content-Type', 'application/json')

  let response: Response
  try {
    response = await fetch(BASE_URL + path, { method, headers, body: JSON.stringify(body) })
  } catch {
    throw new Error('Lỗi kết nối máy chủ')
  }
  if (!response.ok) {
    const data = await response.json().catch(() => null)
    const message = data?.error?.message || data?.detail || 'Lỗi kết nối máy chủ'
    if (response.status === 401 && authenticated && token === localStorage.getItem(tokenKey)) {
      logoutUser()
      window.dispatchEvent(new CustomEvent(sessionExpiredEvent, { detail: message }))
    }
    throw new Error(message)
  }
  return response
}
async function withLock<T>(key: string, action: () => T | Promise<T>): Promise<T> {
  return navigator.locks ? navigator.locks.request(key, action) : action()
}

type Account = { user: UserProfile; salt: string; verifier: string }
const accounts = (): Account[] => JSON.parse(localStorage.getItem(accountsKey) ?? '[]')

async function verifier(password: string, salt: string) {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
  const hash = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt),
    iterations: 120000, hash: 'SHA-256' }, key, 256)
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('')
}

function mockSession(user: UserProfile): AuthResponse {
  const access_token = 'mock-' + crypto.randomUUID()
  localStorage.setItem(userKey, JSON.stringify(user))
  localStorage.setItem(tokenKey, access_token)
  return { access_token, token_type: 'bearer', user }
}

export async function registerUser(username: string, password: string, email?: string): Promise<AuthResponse> {
  if (!USE_MOCK) {
    await request('/auth/register', { method: 'POST', body: { username, email: email?.trim(), password } })
    // Registration returns a profile; login issues the bearer token.
    return loginUser(username, password)
  }
  await delay()
  const name = username.trim()
  if (!name || !password) throw new Error('Hãy nhập tên người dùng và mật khẩu.')
  return withLock(accountsKey, async () => {
    const existing = accounts()
    if (name.toLowerCase() === 'demo' || existing.some(a => a.user.username.toLowerCase() === name.toLowerCase())) {
      throw new Error('Tên người dùng đã được sử dụng.')
    }
    const user = { id: Date.now(), username: name, email: email?.trim() || undefined }
    const salt = crypto.randomUUID()
    existing.push({ user, salt, verifier: await verifier(password, salt) })
    localStorage.setItem(accountsKey, JSON.stringify(existing))
    return mockSession(user)
  })
}

export async function loginUser(username: string, password: string): Promise<AuthResponse> {
  if (!USE_MOCK) {
    const response = await request('/auth/login', { method: 'POST', body: { username, password } })
    const session: AuthResponse = await response.json()
    localStorage.setItem(tokenKey, session.access_token)
    return session
  }
  await delay()
  const name = username.trim().toLowerCase()
  if (name === 'demo' && password === 'demo') return mockSession({ id: 1, username: 'Demo' })
  const account = accounts().find(a => a.user.username.toLowerCase() === name)
  if (!account || account.verifier !== await verifier(password, account.salt)) {
    throw new Error('Tên người dùng hoặc mật khẩu chưa đúng.')
  }
  return mockSession(account.user)
}

export async function getCurrentUser(): Promise<UserProfile | null> {
  if (USE_MOCK) await delay()
  if (!localStorage.getItem(tokenKey)) return null
  if (!USE_MOCK) {
    const response = await request('/auth/me', { authenticated: true })
    return response.json()
  }
  return JSON.parse(localStorage.getItem(userKey) ?? 'null')
}

export function logoutUser(): void {
  localStorage.removeItem(tokenKey)
  localStorage.removeItem(userKey)
}

type HistoryStore = { lastId: number; items: SimulationHistoryItem[] }
function historyStore(): HistoryStore {
  const stored = localStorage.getItem(historyKey)
  if (stored !== null) return JSON.parse(stored)
  const initial = { lastId: 3, items: [...MOCK_HISTORY_ITEMS] }
  localStorage.setItem(historyKey, JSON.stringify(initial))
  return initial
}

async function liveSimulation(req: SimulationCreateRequest): Promise<SimulationRunResponse> {
  const response = await request('/simulations', { method: 'POST', body: req, authenticated: true })
  const data: SimulationRunResponse = await response.json()
  if (!data.metrics?.baseline || !data.metrics?.rl || !Array.isArray(data.frames) || !data.frames.length) {
    throw new Error('FastAPI trả về kết quả mô phỏng thiếu chỉ số hoặc khung hình.')
  }
  // The documented live response starts at step 0. The dashboard counts from 1.
  const offset = data.frames[0].step === 0 ? 1 : 0
  return { ...data, scenario_name: data.scenario_name ?? req.scenario_name,
    arrival_rates: data.arrival_rates ?? req.arrival_rates,
    frames: data.frames.map(frame => ({ ...frame, step: frame.step + offset })) }
}

export async function runSimulation(req: SimulationCreateRequest): Promise<SimulationRunResponse> {
  if (!USE_MOCK) return liveSimulation(req)
  await delay()
  const run = generateMockSimulation(req)
  return withLock(historyKey, () => {
    const store = historyStore()
    run.run_id = ++store.lastId
    store.items.unshift({ run_id: run.run_id, scenario_name: req.scenario_name,
      arrival_rates: { ...req.arrival_rates }, baseline_avg_wait: run.metrics.baseline.avg_wait_time,
      rl_avg_wait: run.metrics.rl.avg_wait_time, wait_time_reduction_pct: run.metrics.wait_time_reduction_pct,
      created_at: new Date().toISOString() })
    localStorage.setItem(historyKey, JSON.stringify(store))
    return run
  })
}

export async function getSimulationHistory(): Promise<SimulationHistoryItem[]> {
  if (!USE_MOCK) {
    const response = await request('/simulations?limit=10&offset=0', { authenticated: true })
    const page: PaginatedHistoryResponse = await response.json()
    return page.items.map(({ id, ...item }) => ({ ...item, run_id: id }))
  }
  await delay()
  return withLock(historyKey, () => historyStore().items)
}

export async function deleteSimulationHistory(runId: number): Promise<void> {
  if (!USE_MOCK) {
    await request('/simulations/' + runId, { method: 'DELETE', authenticated: true })
    return
  }
  await delay()
  await withLock(historyKey, () => {
    const store = historyStore()
    store.items = store.items.filter(item => item.run_id !== runId)
    localStorage.setItem(historyKey, JSON.stringify(store))
  })
}

export async function getTrainingMetrics(): Promise<TrainingMetricPoint[]> {
  if (!USE_MOCK) {
    const response = await request('/simulations/training-metrics')
    return response.json()
  }
  await delay()
  return MOCK_TRAINING_METRICS
}
