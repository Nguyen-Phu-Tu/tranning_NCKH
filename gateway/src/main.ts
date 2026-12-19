import 'reflect-metadata'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { LoggerMiddleware } from './common/middleware/logger.middleware'
import { validationPipe } from './common/validation'

export async function createGateway(quiet = false) {
  const app = await NestFactory.create(AppModule, quiet ? { logger: false } : {})
  const config = app.get(ConfigService)
  const middleware = app.get(LoggerMiddleware)
  app.use(middleware.use.bind(middleware))
  app.enableCors({
    origin: config.get<string>('CORS_ORIGINS', 'http://127.0.0.1:5173,http://localhost:5173')
      .split(',').map(value => value.trim()).filter(Boolean),
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    exposedHeaders: ['X-Request-ID'],
  })
  app.useGlobalPipes(validationPipe)
  return app
}

async function bootstrap() {
  const app = await createGateway()
  await app.listen(Number(app.get(ConfigService).get('PORT', '3000')), '127.0.0.1')
}

if (require.main === module) void bootstrap()
