import { useEffect, useRef, useState } from 'react'
import { getCurrentUser, loginUser, registerUser } from '../api/authApi'
import { clearToken, sessionExpiredEvent, tokenKey } from '../services/httpClient'
import { errorMessage } from '../traffic'
import type { UserProfile } from '../types/simulation'

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [session, setSession] = useState(0)
  const [open, setOpen] = useState(false)
  const [authError, setAuthError] = useState('')
  const pending = useRef<AbortController | null>(null)

  function changeSession(next: UserProfile | null, message = '') {
    pending.current?.abort()
    setSession(version => version + 1)
    setUser(next)
    setOpen(false)
    setAuthError(message)
  }

  useEffect(() => {
    function restore() {
      pending.current?.abort()
      const { signal } = pending.current = new AbortController()
      getCurrentUser(signal).then(profile => {
        if (!signal.aborted && profile) changeSession(profile)
      }).catch(error => {
        if (!signal.aborted) setAuthError(errorMessage(error))
      })
    }
    function syncStorage(event: StorageEvent) {
      if (event.key === tokenKey || event.key === null) {
        changeSession(null)
        restore()
      }
    }
    function expire(event: Event) {
      changeSession(null, (event as CustomEvent<string>).detail)
    }
    window.addEventListener('storage', syncStorage)
    window.addEventListener(sessionExpiredEvent, expire)
    restore()
    return () => {
      pending.current?.abort()
      window.removeEventListener('storage', syncStorage)
      window.removeEventListener(sessionExpiredEvent, expire)
    }
  }, [])

  async function authenticate(username: string, password: string, email?: string) {
    pending.current?.abort()
    const { signal } = pending.current = new AbortController()
    if (email !== undefined) await registerUser(username, password, email, signal)
    const result = await loginUser(username, password, signal)
    if (signal.aborted) return
    localStorage.setItem(tokenKey, result.access_token)
    changeSession(result.user)
  }

  function logout() {
    clearToken()
    changeSession(null)
  }

  return { user, session, open, authError, authenticate, logout, showLogin: () => setOpen(true), close: () => setOpen(false) }
}
