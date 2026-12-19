import { BadGatewayException, GatewayTimeoutException, HttpException, Inject, Injectable, Scope } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { REQUEST } from '@nestjs/core'
import type { Request } from 'express'

export interface GatewayRequest extends Request {
  requestId: string
  bearer?: string
  profile?: unknown
}

type ReadPath = '/health' | '/auth/me' | '/simulations' | '/simulations/training-metrics'
  | '/model/info' | '/experiments/benchmark'
type WritePath = '/auth/login' | '/auth/register' | '/simulations' | '/experiments'

@Injectable({ scope: Scope.REQUEST })
export class FastApiClient {
  constructor(private readonly config: ConfigService, @Inject(REQUEST) private readonly req: GatewayRequest) {}

  get(path: ReadPath, query?: URLSearchParams) {
    return this.send('GET', path, undefined, query)
  }

  post(path: WritePath, body: object) {
    return this.send('POST', path, body)
  }

  deleteRun(id: number) {
    return this.send('DELETE', '/simulations/' + id)
  }

  private async send(method: string, path: string, body?: object, query?: URLSearchParams) {
    const base = this.config.get('FASTAPI_BASE_URL', 'http://127.0.0.1:8000')
    const url = new URL(path === '/health' ? path : '/api/v1' + path, base)
    if (query) url.search = query.toString()
    const headers = new Headers({ 'X-Request-ID': this.req.requestId })
    if (this.req.bearer) headers.set('Authorization', this.req.bearer)
    if (body) headers.set('Content-Type', 'application/json')
    const timeout = Number(this.config.get('FASTAPI_TIMEOUT_MS', '60000'))
    const signal = AbortSignal.timeout(timeout)
    try {
      const response = await fetch(url, {
        method, headers, body: JSON.stringify(body), signal, redirect: 'error',
      })
      if (response.status === 204) return
      const data = await response.json()
      if (!response.ok) {
        if (data?.error?.code === response.status && typeof data.error.message === 'string') {
          throw new HttpException(data, response.status)
        }
        throw new BadGatewayException('Invalid FastAPI response')
      }
      return data
    } catch (error) {
      if (error instanceof HttpException) throw error
      if (signal.aborted) throw new GatewayTimeoutException('FastAPI request timed out')
      throw new BadGatewayException('FastAPI unavailable')
    }
  }
}
