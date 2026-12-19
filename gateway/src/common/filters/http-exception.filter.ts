import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common'
import type { Request, Response } from 'express'

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>()
    const http = exception instanceof HttpException ? exception : undefined
    const status = http?.getStatus() ?? 500
    const body = http?.getResponse()
    if (status === 401) res.setHeader('WWW-Authenticate', 'Bearer')
    if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'object') {
      return res.status(status).json(body)
    }
    // Express parser errors can include fragments of the request body.
    const req = host.switchToHttp().getRequest<Request>()
    if (status === 400 && req.method === 'POST' && req.is('application/json')) {
      const details = [{ loc: ['body'], type: 'json_invalid', msg: 'Invalid JSON body' }]
      return res.status(422).json({ error: { code: 422, message: 'Validation error', details } })
    }
    const message = status === 400 ? 'Bad request' : http?.message ?? 'Internal server error'
    res.status(status).json({ error: { code: status, message, details: null } })
  }
}
