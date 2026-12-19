import { Body, Controller, Get, HttpCode, Post, Req } from '@nestjs/common'
import { Public } from '../../common/decorators/public.decorator'
import type { GatewayRequest } from '../../infrastructure/fastapi.client'
import { LoginDto, RegisterDto } from './auth.dto'
import { AuthService } from './auth.service'

@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public() @Post('register')
  register(@Body() body: RegisterDto) { return this.auth.register(body) }

  @Public() @Post('login') @HttpCode(200)
  login(@Body() body: LoginDto) { return this.auth.login(body) }

  @Get('me')
  me(@Req() req: GatewayRequest) { return req.profile }
}
