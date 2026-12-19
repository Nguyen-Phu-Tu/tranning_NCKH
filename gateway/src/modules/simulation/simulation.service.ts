import { Injectable } from '@nestjs/common'
import { FastApiClient } from '../../infrastructure/fastapi.client'
import type { PaginationDto, SimulationDto } from './simulation.dto'

@Injectable()
export class SimulationService {
  constructor(private readonly api: FastApiClient) {}

  create(body: SimulationDto) { return this.api.post('/simulations', body) }

  history({ limit, offset }: PaginationDto) {
    return this.api.get('/simulations', new URLSearchParams({ limit: String(limit), offset: String(offset) }))
  }

  remove(id: number) { return this.api.deleteRun(id) }
  training() { return this.api.get('/simulations/training-metrics') }
  model() { return this.api.get('/model/info') }
}
