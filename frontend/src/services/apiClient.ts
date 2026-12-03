import type { AuthResponse, Benchmark, ExperimentResult, ModelInfo, PaginatedHistoryResponse,
  SimulationCreateRequest, SimulationRunResponse, TrainingMetricPoint, UserProfile } from '../types/simulation'

export const USE_MOCK = false
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/$/, '')
export const tokenKey = 'traffic_rl_token'
export const sessionExpiredEvent = 'traffic-rl-session-expired'
type ApiRequest = { method?: 'GET' | 'POST' | 'DELETE'; body?: unknown; authenticated?: boolean }

async function request(path: string, { method = 'GET', body, authenticated }: ApiRequest = {}): Promise<Response> {
  const headers = new Headers()
  const token = authenticated ? localStorage.getItem(tokenKey) : null
  if (token) headers.set('Authorization', 'Bearer ' + token)
  if (body !== undefined) headers.set('Content-Type', 'application/json')
  let response: Response
  try {
    response = await fetch(BASE_URL + path, { method, headers, body: JSON.stringify(body), signal: AbortSignal.timeout(30000) })
  } catch (e) {
    throw new Error(e instanceof DOMException && e.name === 'TimeoutError' ? 'Máy chủ quá thời gian phản hồi.' : 'Lỗi kết nối máy chủ')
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

export async function registerUser(username: string, password: string, email: string): Promise<AuthResponse> {
  await request('/auth/register', { method: 'POST', body: { username, email: email.trim(), password } })
  return loginUser(username, password)
}

export async function loginUser(username: string, password: string): Promise<AuthResponse> {
  const response = await request('/auth/login', { method: 'POST', body: { username, password } })
  const session: AuthResponse = await response.json()
  localStorage.setItem(tokenKey, session.access_token)
  return session
}

export async function getCurrentUser(): Promise<UserProfile | null> {
  if (!localStorage.getItem(tokenKey)) return null
  return (await request('/auth/me', { authenticated: true })).json()
}

export function logoutUser(): void {
  localStorage.removeItem(tokenKey)
  localStorage.removeItem('traffic_rl_user')
}

export async function runSimulation(req: SimulationCreateRequest): Promise<SimulationRunResponse> {
  const data: SimulationRunResponse = await (await request('/simulations', { method: 'POST', body: req, authenticated: true })).json()
  return { ...data, scenario_name: req.scenario_name, arrival_rates: req.arrival_rates,
    frames: data.frames.map(f => ({ ...f, step: f.step + 1 })) }
}

export async function getSimulationHistory(offset = 0): Promise<PaginatedHistoryResponse> {
  return (await request('/simulations?limit=10&offset=' + offset, { authenticated: true })).json()
}

export async function deleteSimulationHistory(runId: number): Promise<void> {
  await request('/simulations/' + runId, { method: 'DELETE', authenticated: true })
}

export async function getTrainingMetrics(): Promise<TrainingMetricPoint[]> {
  return (await request('/simulations/training-metrics')).json()
}
export async function getModelInfo(): Promise<ModelInfo> {
  return (await request('/model/info')).json()
}
export async function getBenchmark(): Promise<Benchmark> {
  return (await request('/experiments/benchmark')).json()
}
export async function runExperiment(scenario: string, seed_count: number, steps: number): Promise<ExperimentResult> {
  return (await request('/experiments', { method: 'POST', authenticated: true, body: { scenario, seed_count, steps } })).json()
}
