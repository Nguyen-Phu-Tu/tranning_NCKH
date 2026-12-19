import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common'
import { Transform } from 'class-transformer'
import { type ValidationError } from 'class-validator'

export const Trim = () => Transform(({ value }) => typeof value === 'string' ? value.trim() : value)

// Do not convert empty strings, booleans, null or hexadecimal notation to numbers.
export const Decimal = () => Transform(({ value }) =>
  typeof value === 'string' && /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value.trim()) ? Number(value) : value)

function details(errors: ValidationError[], parent: string[] = []): object[] {
  return errors.flatMap(({ property, constraints, children }) => {
    const source = property === 'run_id' ? 'path' : ['limit', 'offset'].includes(property) ? 'query' : 'body'
    const loc = [...(parent.length ? parent : [source]), property]
    return [
      ...Object.entries(constraints ?? {}).map(([type, msg]) => ({ loc, type, msg })),
      ...details(children ?? [], loc),
    ]
  })
}

export const validationPipe = new ValidationPipe({
  transform: true,
  whitelist: true,
  validationError: { target: false, value: false },
  exceptionFactory: errors => new UnprocessableEntityException({
    error: { code: 422, message: 'Validation error', details: details(errors) },
  }),
})
