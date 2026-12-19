const assert = require('node:assert/strict')
const { createServer } = require('node:http')
const { before, after, test } = require('node:test')
const { createGateway } = require('../dist/main')

const calls = []
const upstream = createServer(async (req, res) => {
  let raw = ''
  for await (const chunk of req) raw += chunk
  const body = raw && JSON.parse(raw)
  calls.push({ path: req.url, method: req.method, id: req.headers['x-request-id'], auth: req.headers.authorization, body })
  if (body.scenario_name === 'slow') return
  if (req.headers.authorization === 'Bearer unreachable') return req.socket.destroy()
  if (req.url === '/api/v1/model/info') {
    res.statusCode = 503
    return res.end(JSON.stringify({ error: { code: 503, message: 'Missing model', details: null } }))
  }
  if (req.method === 'DELETE') {
    res.writeHead(204).end()
    return
  }
  res.end(JSON.stringify(req.url.endsWith('/auth/me') ? { id: 3 } : body || { status: 'ok' }))
})

let app, base
const rates = { north: 0, east: 1, west: 0.2, south: 0.3 }
const simulation = { arrival_rates: rates, scenario_name: 'ns' }
const auth = { Authorization: 'Bearer test' }
const post = (path, body, headers = auth) => fetch(base + path, {
  method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
})

before(async () => {
  await new Promise(resolve => upstream.listen(0, '127.0.0.1', resolve))
  process.env.FASTAPI_BASE_URL = 'http://127.0.0.1:' + upstream.address().port
  process.env.FASTAPI_TIMEOUT_MS = '500'
  process.env.CORS_ORIGINS = 'http://localhost:5173'
  app = await createGateway(true)
  await app.listen(0, '127.0.0.1')
  base = await app.getUrl() + '/api/v1'
})
after(async () => {
  await app?.close()
  upstream.closeAllConnections()
  upstream.close()
})

test('preflight and public routes bypass authentication and omit credentials', async () => {
  const preflight = await fetch(base + '/simulations', {
    method: 'OPTIONS', headers: { Origin: 'http://localhost:5173', 'Access-Control-Request-Method': 'POST' },
  })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), 'http://localhost:5173')
  const response = await fetch(base + '/model/info', { headers: auth })
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { error: { code: 503, message: 'Missing model', details: null } })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].auth, undefined)
})

test('guard precedes pipes, returns Bearer challenge and reuses /me', async () => {
  const denied = await post('/simulations', {}, {})
  assert.equal(denied.status, 401)
  assert.equal(denied.headers.get('www-authenticate'), 'Bearer')
  const start = calls.length
  const me = await fetch(base + '/auth/me', { headers: auth })
  assert.deepEqual(await me.json(), { id: 3 })
  assert.equal(calls.length, start + 1)
  assert.equal(calls.at(-1).auth, auth.Authorization)
  assert.equal(calls.at(-1).id, me.headers.get('x-request-id'))
})

test('simulation defaults, forwarded request ID, query and empty deletion', async () => {
  const response = await post('/simulations', simulation)
  assert.equal(response.status, 201)
  assert.deepEqual(await response.json(), { ...simulation, steps: 200, seed: 42 })
  assert.ok(response.headers.get('x-request-id'))
  for (const call of calls.slice(-2)) {
    assert.equal(call.id, response.headers.get('x-request-id'))
    assert.equal(call.auth, auth.Authorization)
  }
  await fetch(base + '/simulations?offset=7&limit=2&ignored=x', { headers: auth })
  assert.equal(calls.at(-1).path, '/api/v1/simulations?limit=2&offset=7')
  const removed = await fetch(base + '/simulations/7', { method: 'DELETE', headers: auth })
  assert.equal(removed.status, 204)
  assert.equal(await removed.text(), '')
})

test('invalid bodies do not reach the write endpoint or leak passwords', async () => {
  const start = calls.length
  const invalid = [
    { arrival_rates: { north: 0, east: 1, south: 0 } }, { arrival_rates: { ...rates, extra: 0 } },
    { arrival_rates: { ...rates, north: -0.1 } }, { arrival_rates: { ...rates, east: 1.1 } },
    { arrival_rates: [] }, { arrival_rates: null }, { scenario_name: '  ' }, { seed: -1 },
    { seed: 2 ** 53 }, { steps: 49 }, { steps: 501 }, { steps: 60.5 }, { steps: null },
  ]
  for (const patch of invalid) {
    const result = await post('/simulations', { ...simulation, ...patch })
    assert.equal(result.status, 422, JSON.stringify(patch))
    assert.ok((await result.json()).error.details[0].loc.includes('body'))
  }
  for (const password of ['short', 'ậ'.repeat(25)]) {
    const response = await post('/auth/register', { username: 'user', password, email: 'student@example.com' })
    assert.equal(response.status, 422)
    assert.ok(!(await response.text()).includes(password))
  }
  assert.ok(calls.slice(start).every(call => call.method === 'GET'))
})

test('query/path reject non-integers, out-of-range and unsafe integers', async () => {
  for (const path of ['?limit=0', '?offset=-1', '?offset=', '?limit=1.5', '/abc', '/9007199254740993']) {
    const result = await fetch(base + '/simulations' + path, {
      headers: auth, method: path.startsWith('?') ? 'GET' : 'DELETE',
    })
    assert.equal(result.status, 422, path)
    assert.equal((await result.json()).error.details[0].loc[0], path.startsWith('?') ? 'query' : 'path')
  }
})

test('malformed JSON is a 422 without echoing credentials', async () => {
  const response = await fetch(base + '/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"password":"hidden"',
  })
  assert.equal(response.status, 422)
  const { error } = await response.json()
  assert.equal(error.code, 422)
  assert.equal(error.details[0].type, 'json_invalid')
  assert.ok(!JSON.stringify(error).includes('hidden'))
})

test('experiment defaults and workload boundary', async () => {
  const response = await post('/experiments', { scenario: 'ew' })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { scenario: 'ew', seed_count: 5, steps: 200, start_seed: 3000 })
  assert.equal((await post('/experiments', { scenario: 'normal', steps: 500, seed_count: 12 })).status, 200)
  for (const patch of [{ scenario: 'other' }, { seed_count: 0 }, { seed_count: 31 }, { start_seed: -1 },
    { start_seed: 2 ** 53 }, { steps: 500, seed_count: 13 }]) {
    assert.equal((await post('/experiments', { scenario: 'ns', ...patch })).status, 422)
  }
})

test('upstream transport failure is 502, timed-out POST is 504 and never retried', async () => {
  const failed = await fetch(base + '/auth/me', { headers: { Authorization: 'Bearer unreachable' } })
  assert.equal(failed.status, 502)
  const result = await post('/simulations', { ...simulation, scenario_name: 'slow' })
  assert.equal(result.status, 504)
  assert.equal((await result.json()).error.code, 504)
  assert.equal(calls.filter(call => call.body.scenario_name === 'slow').length, 1)
})
