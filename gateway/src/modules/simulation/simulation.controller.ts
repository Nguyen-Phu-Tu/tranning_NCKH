import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query } from '@nestjs/common'
import { Public } from '../../common/decorators/public.decorator'
import { PaginationDto, RunIdDto, SimulationDto } from './simulation.dto'
import { SimulationService } from './simulation.service'

@Controller('api/v1')
export class SimulationController {
  constructor(private readonly simulations: SimulationService) {}

  @Post('simulations')
  create(@Body() body: SimulationDto) { return this.simulations.create(body) }

  @Get('simulations')
  history(@Query() query: PaginationDto) { return this.simulations.history(query) }

  @Delete('simulations/:run_id') @HttpCode(204)
  remove(@Param() params: RunIdDto) { return this.simulations.remove(params.run_id) }

  @Public() @Get('simulations/training-metrics')
  training() { return this.simulations.training() }

  @Public() @Get('model/info')
  model() { return this.simulations.model() }
}
