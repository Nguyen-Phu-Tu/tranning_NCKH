import { request } from '../services/httpClient'
import type { SimulationCreateRequest, SimulationRunResponse, TrainingMetricPoint, ModelInfo } from '../types/simulation'

export async function runSimulation(body: SimulationCreateRequest, signal: AbortSignal) {
  const data = await request<SimulationRunResponse>('/simulations', { method: 'POST', body, authenticated: true, signal })
  return {
    ...data, scenario_name: body.scenario_name, arrival_rates: body.arrival_rates,
    frames: data.frames.map(frame => ({ ...frame, step: frame.step + 1 })),
  }
}

export function getTrainingMetrics(signal: AbortSignal) {
  return request<TrainingMetricPoint[]>('/simulations/training-metrics', { signal })
}

export function getModelInfo(signal: AbortSignal) {
  return request<ModelInfo>('/model/info', { signal })
}
