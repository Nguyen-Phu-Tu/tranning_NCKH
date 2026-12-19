import { CanActivate, ExecutionContext, Injectable, Scope, UnauthorizedException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { FastApiClient, type GatewayRequest } from '../../infrastructure/fastapi.client'
import { IS_PUBLIC } from '../decorators/public.decorator'

@Injectable({ scope: Scope.REQUEST })
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly api: FastApiClient) {}

  async canActivate(ctx: ExecutionContext) {
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [ctx.getHandler(), ctx.getClass()])) return true
    const req = ctx.switchToHttp().getRequest<GatewayRequest>()
    const auth = req.headers.authorization
    if (!auth || !/^Bearer \S+$/i.test(auth)) throw new UnauthorizedException('Not authenticated')
    req.bearer = auth
    req.profile = await this.api.get('/auth/me')
    return true
  }
}
