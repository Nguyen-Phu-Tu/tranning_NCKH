import { generateMockSimulation, MOCK_HISTORY_ITEMS, MOCK_TRAINING_METRICS } from '../mocks/mockData.ts'
import type { AuthResponse, SimulationCreateRequest, SimulationHistoryItem, SimulationRunResponse,
  TrainingMetricPoint, UserProfile } from '../types/simulation.ts'

export const USE_MOCK = true
const baseUrl = 'http://localhost:8000/api/v1'
const tokenKey = 'traffic_rl_token'
const userKey = 'traffic_rl_user'
const historyKey = 'traffic_rl_mock_history_v1'
const accountsKey = 'traffic_rl_mock_accounts_v1'
const delay = () => new Promise<void>(resolve => setTimeout(resolve, 300))
const missingContract = (operation: string): never => {
  throw new Error('Chưa có hợp đồng API FastAPI cho chức năng ' + operation + '.')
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
  if (!USE_MOCK) return missingContract('đăng ký')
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
  if (!USE_MOCK) return missingContract('đăng nhập')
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
  if (!USE_MOCK) return missingContract('lấy thông tin phiên đăng nhập')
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
  const token = localStorage.getItem(tokenKey)
  if (!token || token.startsWith('mock-')) {
    throw new Error('Cần Bearer token FastAPI để chạy mô phỏng. Repo chưa có hợp đồng API đăng nhập.')
  }
  let response: Response
  try {
    response = await fetch(baseUrl + '/simulations', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(req) })
  } catch {
    throw new Error('Không thể kết nối tới FastAPI tại ' + baseUrl + '.')
  }
  if (!response.ok) throw new Error('FastAPI trả về lỗi HTTP ' + response.status + ' khi chạy mô phỏng.')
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
  if (!USE_MOCK) return missingContract('xem lịch sử mô phỏng')
  await delay()
  return withLock(historyKey, () => historyStore().items)
}

export async function deleteSimulationHistory(runId: number): Promise<void> {
  if (!USE_MOCK) return missingContract('xóa lịch sử mô phỏng')
  await delay()
  await withLock(historyKey, () => {
    const store = historyStore()
    store.items = store.items.filter(item => item.run_id !== runId)
    localStorage.setItem(historyKey, JSON.stringify(store))
  })
}

export async function getTrainingMetrics(): Promise<TrainingMetricPoint[]> {
  if (!USE_MOCK) return missingContract('đọc log huấn luyện')
  await delay()
  return MOCK_TRAINING_METRICS
}
