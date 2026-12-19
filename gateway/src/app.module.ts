import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core'
import { HttpExceptionFilter } from './common/filters/http-exception.filter'
import { AuthGuard } from './common/guards/auth.guard'
import { LoggingInterceptor } from './common/interceptors/logging.interceptor'
import { LoggerMiddleware } from './common/middleware/logger.middleware'
import { FastApiModule } from './infrastructure/fastapi.module'
import { AuthModule } from './modules/auth/auth.module'
import { SimulationModule } from './modules/simulation/simulation.module'
import { ExperimentsModule } from './modules/experiments/experiments.module'
import { HealthModule } from './modules/health/health.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), FastApiModule,
    AuthModule, SimulationModule, ExperimentsModule, HealthModule,
  ],
  providers: [
    LoggerMiddleware,
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
  ],
})
export class AppModule {}
