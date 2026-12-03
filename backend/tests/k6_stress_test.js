import http from 'k6/http';
import { check, fail } from 'k6';

// Run from backend/ with: k6 run tests/k6_stress_test.js
const api = `http://127.0.0.1:${__ENV.PORT || '8000'}/api/v1`;
const username = 'loadtest_user';
const password = __ENV.LOADTEST_PASSWORD || 'local-loadtest-password';
const jsonHeaders = { 'Content-Type': 'application/json' };
const scenario = JSON.stringify({
  scenario_name: 'NS heavy load test',
  arrival_rates: { north: 0.45, south: 0.45, east: 0.10, west: 0.10 },
  steps: 100,
  seed: 42,
});

export const options = {
  discardResponseBodies: true,
  scenarios: {
    simulations: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10s', target: 10 },
        { duration: '0s', target: 20 },
        { duration: '20s', target: 20 },
        { duration: '5s', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export function setup() {
  const registration = http.post(
    `${api}/auth/register`,
    JSON.stringify({ username, email: 'loadtest_user@example.com', password }),
    { headers: jsonHeaders, responseCallback: http.expectedStatuses(201, 409) },
  );
  if (![201, 409].includes(registration.status)) {
    fail(`Registration returned HTTP ${registration.status}`);
  }

  const login = http.post(
    `${api}/auth/login`,
    JSON.stringify({ username, password }),
    { headers: jsonHeaders, responseType: 'text', responseCallback: http.expectedStatuses(200) },
  );
  if (login.status !== 200) {
    fail(`Login returned HTTP ${login.status}`);
  }
  const token = login.json('access_token');
  if (!token) {
    fail('Login response is missing access_token');
  }
  return token;
}

export default function (token) {
  const headers = { ...jsonHeaders, Authorization: `Bearer ${token}` };
  if (__ENV.PROFILE === 'experiment') {
    const result = http.post(`${api}/experiments`, JSON.stringify({
      scenario: 'normal', steps: 100, seed_count: 3,
    }), { headers, responseCallback: http.expectedStatuses(200) });
    check(result, { 'experiment completed (200)': (response) => response.status === 200 });
    return;
  }
  const created = http.post(`${api}/simulations`, scenario, {
    headers,
    responseCallback: http.expectedStatuses(201),
  });
  check(created, { 'simulation created (201)': (response) => response.status === 201 });

  const history = http.get(`${api}/simulations?limit=10`, {
    headers,
    responseCallback: http.expectedStatuses(200),
  });
  check(history, { 'history loaded (200)': (response) => response.status === 200 });
}
