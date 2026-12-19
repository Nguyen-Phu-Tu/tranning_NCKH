import { Global, Module } from '@nestjs/common'
import { FastApiClient } from './fastapi.client'

@Global()
@Module({ providers: [FastApiClient], exports: [FastApiClient] })
export class FastApiModule {}
