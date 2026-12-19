import { request } from '../services/httpClient'
import type { PaginatedHistoryResponse } from '../types/simulation'

export const pageSize = 10

export function getSimulationHistory(offset: number, signal: AbortSignal) {
  return request<PaginatedHistoryResponse>(`/simulations?limit=${pageSize}&offset=${offset}`, { authenticated: true, signal })
}

export function deleteSimulationHistory(id: number, signal: AbortSignal) {
  return request<void>('/simulations/' + id, { method: 'DELETE', authenticated: true, signal })
}
