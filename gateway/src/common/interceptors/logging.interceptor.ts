import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common'
import { tap } from 'rxjs'
import type { GatewayRequest } from '../../infrastructure/fastapi.client'

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('Handler')

  intercept(ctx: ExecutionContext, next: CallHandler) {
    const { requestId } = ctx.switchToHttp().getRequest<GatewayRequest>()
    const start = Date.now()
    this.logger.log(`${requestId} start ${ctx.getHandler().name}`)
    return next.handle().pipe(tap({
      complete: () => this.logger.log(`${requestId} success ${Date.now() - start}ms`),
      error: () => this.logger.warn(`${requestId} error ${Date.now() - start}ms`),
    }))
  }
}
