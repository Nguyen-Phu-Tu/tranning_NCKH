import { Transform, Type } from 'class-transformer'
import { IsInt, IsNumber, IsObject, IsString, Max, Min, MinLength, ValidateNested } from 'class-validator'
import { Decimal, Trim } from '../../common/validation'

export class ArrivalRatesDto {
  @Decimal() @IsNumber() @Min(0) @Max(1) north!: number
  @Decimal() @IsNumber() @Min(0) @Max(1) south!: number
  @Decimal() @IsNumber() @Min(0) @Max(1) east!: number
  @Decimal() @IsNumber() @Min(0) @Max(1) west!: number
}

export class SimulationDto {
  @Trim() @IsString() @MinLength(1) scenario_name!: string
  @IsObject()
  @ValidateNested()
  @Type(() => ArrivalRatesDto)
  // Unlike top-level fields, FastAPI forbids extra directions. Inspect before whitelist strips them.
  @Transform(({ value, obj }) => Object.keys(obj.arrival_rates ?? {}).every(
    key => ['north', 'south', 'east', 'west'].includes(key)) ? value : null)
  arrival_rates!: ArrivalRatesDto

  @Decimal() @IsInt() @Min(50) @Max(500) steps = 200
  @Decimal() @IsInt() @Min(0) @Max(Number.MAX_SAFE_INTEGER) seed = 42
}

export class PaginationDto {
  @Decimal() @IsInt() @Min(1) @Max(Number.MAX_SAFE_INTEGER) limit = 10
  @Decimal() @IsInt() @Min(0) @Max(Number.MAX_SAFE_INTEGER) offset = 0
}

export class RunIdDto {
  @Decimal() @IsInt() @Min(Number.MIN_SAFE_INTEGER) @Max(Number.MAX_SAFE_INTEGER) run_id!: number
}
