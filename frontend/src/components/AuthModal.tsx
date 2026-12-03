import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LogIn, X, UserRound } from 'lucide-react'
import { loginUser, registerUser, USE_MOCK } from '../services/apiClient'
import type { UserProfile } from '../types/simulation'
import { errorMessage } from '../traffic'

export default function AuthModal({ close, authenticated }: { close: () => void; authenticated: (u: UserProfile) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [register, setRegister] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  async function submit(e?: FormEvent, demo = false) {
    e?.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const result = demo ? await loginUser('demo', 'demo') : register ?
        await registerUser(username, password, email) : await loginUser(username, password)
      authenticated(result.user)
    } catch (err) { setError(errorMessage(err)); setBusy(false) }
  }
  return <dialog ref={dialog} aria-labelledby="auth-title" onCancel={e => { e.preventDefault(); if (!busy) close() }}>
    <div className="section-title"><h2 id="auth-title">{register ? 'Đăng ký tài khoản' : 'Đăng nhập'}</h2>
      <button className="icon-btn" type="button" onClick={close} disabled={busy} aria-label="Đóng"><X size={18} /></button></div>
    <div className="auth-tabs">{['Đăng nhập', 'Đăng ký'].map((name, i) =>
      <button key={name} type="button" aria-pressed={register === Boolean(i)} disabled={busy}
        onClick={() => { setRegister(Boolean(i)); setError('') }}>{name}</button>)}</div>
    <form onSubmit={submit}><fieldset disabled={busy}>
      <label>Tên người dùng<input autoFocus autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} /></label>
      {register && <label>{USE_MOCK ? 'Email (tùy chọn)' : 'Email'}<input type="email" autoComplete="email" required={!USE_MOCK}
        value={email} onChange={e => setEmail(e.target.value)} /></label>}
      <label>Mật khẩu<input type="password" autoComplete={register ? 'new-password' : 'current-password'} required
        minLength={register && !USE_MOCK ? 6 : undefined} value={password} onChange={e => setPassword(e.target.value)} /></label>
      {error && <p role="alert" className="error">{error}</p>}
      <button className="primary"><LogIn size={16} />{busy ? 'Đang gửi…' : register ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      {USE_MOCK && <button className="outline" type="button" onClick={() => void submit(undefined, true)}>
        <UserRound size={16} />Đăng nhập nhanh (Demo Account)</button>}
    </fieldset></form>
  </dialog>
}
