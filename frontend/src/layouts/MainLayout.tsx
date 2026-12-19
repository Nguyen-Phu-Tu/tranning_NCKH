import { useEffect, useState, type ReactNode } from 'react'
import { Activity, BarChart3, History, LayoutDashboard, LogIn, LogOut, UserRound } from 'lucide-react'
import type { useAuth } from '../hooks/useAuth'
import AuthModal from '../components/AuthModal'

const nav = [{ id: 'mo-phong', name: 'Mô phỏng', Icon: LayoutDashboard },
  { id: 'phan-tich', name: 'Phân tích', Icon: BarChart3 }, {id:'experiment', name:'Thực nghiệm', Icon:Activity}, { id: 'lich-su', name: 'Lịch sử', Icon: History }]

type Props = { auth: ReturnType<typeof useAuth>; children: ReactNode }

export default function MainLayout({ auth, children }: Props) {
  const { user, open, authError, logout, showLogin, close, authenticate } = auth
  const [activeSection, setActiveSection] = useState(location.hash.slice(1) || 'mo-phong')
  useEffect(() => {
    function updateNav() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = nav.filter(n => (document.getElementById(n.id)?.getBoundingClientRect().top ?? Infinity) <= 110)
      setActiveSection(bottom ? 'lich-su' : visible.at(-1)?.id ?? 'mo-phong')
    }
    window.addEventListener('scroll', updateNav, { passive: true })
    return () => window.removeEventListener('scroll', updateNav)
  }, [])

  return <>
    <header className="topbar"><div className="shell top-inner">
      <a href="#mo-phong" className="brand" aria-label="Smart Traffic Light Control — Q-Learning RL">
        <span className="brand-icon" aria-hidden="true"><i/><i/><i/></span>
        <span>Smart Traffic Light Control <small>— Q-Learning RL</small></span></a>
      <div className="header-actions"><span className="mode"><i/>LIVE FASTAPI</span>
        {user ? <><span className="username"><UserRound size={16}/>{user.username}</span>
          <button className="icon-btn" aria-label="Đăng xuất" title="Đăng xuất" onClick={logout}><LogOut size={17}/></button></>
          : <button className="outline" onClick={showLogin}><LogIn size={16}/>Đăng nhập</button>}</div>
    </div></header>
    <nav className="nav"><div className="shell nav-inner">{nav.map(({ id, name, Icon }) =>
      <a key={id} href={'#' + id} className={activeSection === id ? 'selected' : ''} aria-current={activeSection === id ? 'location' : undefined}>
        <Icon size={16}/>{name}</a>)}</div></nav>
    <main className="shell">
      {authError && <p className="error" role="alert">{authError}</p>}
      {children}
    </main>
    {open && <AuthModal close={close} authenticate={authenticate}/>}
  </>
}
