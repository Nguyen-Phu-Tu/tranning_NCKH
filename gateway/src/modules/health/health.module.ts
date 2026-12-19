import { Controller, Get, Module } from '@nestjs/common'
import { Public } from '../../common/decorators/public.decorator'
import { FastApiClient } from '../../infrastructure/fastapi.client'

@Controller()
class HealthController {
  constructor(private readonly api: FastApiClient) {}

  @Public() @Get('health')
  health() { return this.api.get('/health') }
}

@Module({ controllers: [HealthController] })
export class HealthModule {}
