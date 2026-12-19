import { Injectable } from '@nestjs/common'
import { FastApiClient } from '../../infrastructure/fastapi.client'
import type { LoginDto, RegisterDto } from './auth.dto'

@Injectable()
export class AuthService {
  constructor(private readonly api: FastApiClient) {}

  register(body: RegisterDto) { return this.api.post('/auth/register', body) }
  login(body: LoginDto) { return this.api.post('/auth/login', body) }
}
