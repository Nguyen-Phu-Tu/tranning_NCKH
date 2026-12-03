export type Direction = 'north' | 'south' | 'east' | 'west'
export type TrafficPhase = 'NS_GREEN' | 'NS_YELLOW' | 'EW_GREEN' | 'EW_YELLOW'

export interface ArrivalRates { north: number; south: number; east: number; west: number }
export interface SimulationCreateRequest {
  scenario_name: string
  arrival_rates: ArrivalRates
  steps: number
  seed: number
}
export interface AgentStepState { phase: TrafficPhase; queues: Record<Direction, number> }
export interface SimulationFrame { step: number; baseline: AgentStepState; rl: AgentStepState }
export interface AgentSummaryMetrics { avg_wait_time: number; total_passed: number; max_queue: number }
export interface SimulationRunResponse {
  run_id: number
  scenario_name?: string
  arrival_rates?: ArrivalRates
  metrics: { baseline: AgentSummaryMetrics; rl: AgentSummaryMetrics; wait_time_reduction_pct: number | null }
  frames: SimulationFrame[]
}
export interface SimulationHistoryItem {
  run_id: number
  scenario_name: string
  arrival_rates: ArrivalRates
  baseline_avg_wait: number
  rl_avg_wait: number
  wait_time_reduction_pct: number | null
  created_at: string
}
export interface PaginatedHistoryResponse {
  total: number
  limit: number
  offset: number
  items: (Omit<SimulationHistoryItem, 'run_id'> & { id: number; steps: number; seed: number })[]
}
export interface TrainingMetricPoint { episode: number; avg_reward: number; avg_wait_time: number }
export interface UserProfile { id: number; username: string; email?: string }
export interface AuthResponse { access_token: string; token_type: string; user: UserProfile }
