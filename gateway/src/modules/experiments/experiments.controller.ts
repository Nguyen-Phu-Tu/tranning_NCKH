import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common'
import { Public } from '../../common/decorators/public.decorator'
import { ExperimentDto } from './experiments.dto'
import { ExperimentsService } from './experiments.service'

@Controller('api/v1/experiments')
export class ExperimentsController {
  constructor(private readonly experiments: ExperimentsService) {}

  @Public() @Get('benchmark')
  benchmark() { return this.experiments.benchmark() }

  @Post() @HttpCode(200)
  experiment(@Body() body: ExperimentDto) { return this.experiments.run(body) }
}
