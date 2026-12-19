import { Injectable, Logger, NestMiddleware } from '@nestjs/common'
import { randomUUID } from 'node:crypto'
import type { NextFunction, Response } from 'express'
import type { GatewayRequest } from '../../infrastructure/fastapi.client'

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP')

  use(req: GatewayRequest, res: Response, next: NextFunction) {
    const id = req.requestId = randomUUID()
    res.setHeader('X-Request-ID', id)
    const start = Date.now()
    this.logger.log(`${id} ${req.method} ${req.path} ${new Date(start).toISOString()}`)
    res.once('finish', () => this.logger.log(`${id} ${res.statusCode} ${Date.now() - start}ms`))
    next()
  }
}
