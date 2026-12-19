import { IsIn, IsInt, Min, Max, ValidateBy } from 'class-validator'
import { Decimal } from '../../common/validation'

export class ExperimentDto {
  @IsIn(['low', 'normal', 'peak', 'ns', 'ew', 'asymmetric', 'overload'])
  scenario!: string

  @Decimal() @IsInt() @Min(1) @Max(30) seed_count = 5
  @Decimal() @IsInt() @Min(0) @Max(Number.MAX_SAFE_INTEGER) start_seed = 3000

  @Decimal() @IsInt() @Min(50) @Max(500)
  @ValidateBy({
    name: 'workload',
    validator: {
      validate: (steps, args) => steps * (args!.object as ExperimentDto).seed_count * 3 <= 18000,
      defaultMessage: () => 'Experiment exceeds 18000 controller steps',
    },
  })
  steps = 200
}
