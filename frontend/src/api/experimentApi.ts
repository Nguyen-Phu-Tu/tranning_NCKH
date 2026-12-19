import { request } from '../services/httpClient'
import type { Benchmark, ExperimentResult } from '../types/simulation'

export function getBenchmark(signal: AbortSignal) {
  return request<Benchmark>('/experiments/benchmark', { signal })
}

export function runExperiment(scenario: string, seed_count: number, steps: number, signal: AbortSignal) {
  return request<ExperimentResult>('/experiments', {
    method: 'POST', authenticated: true, body: { scenario, seed_count, steps }, signal,
  })
}
