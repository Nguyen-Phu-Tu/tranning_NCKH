import { Injectable } from '@nestjs/common'
import { FastApiClient } from '../../infrastructure/fastapi.client'
import type { ExperimentDto } from './experiments.dto'

@Injectable()
export class ExperimentsService {
  constructor(private readonly api: FastApiClient) {}

  benchmark() { return this.api.get('/experiments/benchmark') }
  run(body: ExperimentDto) { return this.api.post('/experiments', body) }
}
