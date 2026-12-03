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
export interface AgentSummaryMetrics {
  avg_wait_time: number; max_wait_time: number; p95_wait_time: number
  total_arrived: number; total_admitted: number; total_passed: number
  remaining_vehicles: number; dropped_vehicles: number; max_queue: number
  avg_queue_length: number; throughput: number; throughput_rate: number; drop_rate: number; phase_switches: number
}
export interface SimulationRunResponse {
  run_id: number
  model_version: string
  scenario_name?: string
  arrival_rates?: ArrivalRates
  metrics: { baseline: AgentSummaryMetrics; rule: AgentSummaryMetrics; rl: AgentSummaryMetrics; wait_time_reduction_pct: number }
  frames: SimulationFrame[]
}
export interface SimulationHistoryItem {
  id: number
  seed: number
  steps: number
  model_version: string | null
  metrics: SimulationRunResponse['metrics'] | null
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
  items: SimulationHistoryItem[]
}
export interface TrainingMetricPoint { episode: number; avg_reward: number; avg_wait_time: number }
export interface UserProfile { id: number; username: string; email: string; created_at: string }
export interface AuthResponse { access_token: string; token_type: string; user: UserProfile }

export interface GroupSummary {
  scenario: string; steps: number; seeds: number; controller: 'fixed' | 'rule' | 'rl' | 'legacy'
  mean_wait: number; std_wait: number; mean_throughput: number; mean_drop_rate: number; demand_cost: number
  median_wait: number; min_wait: number; max_wait: number; worst_vehicle_wait: number
  paired_gain: number; ci95_low: number | null; ci95_high: number | null
  rl_win_rate: number; rl_improvement_pct: number | null
}
export interface ExperimentResult { model_version: string; config: { scenario: string; steps: number; seed_count: number; start_seed: number }; items: GroupSummary[] }
export interface Benchmark { config: { model_version: string; start_seed: number; seeds: number; steps: number[]; scenarios: Record<string, ArrivalRates> }; items: GroupSummary[] }
export interface ModelInfo {
  algorithm: string; model_version: string; state_version: string; state_count: number; action_count: number
  training: { alpha: number; gamma: number; epsilon_start: number; epsilon_end: number; decay: number; episodes: number; seed: number; switch: number; drop: number; starvation: number }
  selected_episode: number; validation_cost: number; fixed_green: number; training_scenarios: string[]
}
