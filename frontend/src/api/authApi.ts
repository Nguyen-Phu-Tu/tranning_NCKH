import { request, tokenKey } from '../services/httpClient'
import type { AuthResponse, UserProfile } from '../types/simulation'

export function registerUser(username: string, password: string, email: string, signal: AbortSignal) {
  return request<UserProfile>('/auth/register', {
    method: 'POST', body: { username, email: email.trim(), password }, signal,
  })
}

export function loginUser(username: string, password: string, signal: AbortSignal) {
  return request<AuthResponse>('/auth/login', { method: 'POST', body: { username, password }, signal })
}

export async function getCurrentUser(signal: AbortSignal) {
  if (!localStorage.getItem(tokenKey)) return null
  return request<UserProfile>('/auth/me', { authenticated: true, signal })
}
