import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BarChart3, CarFront, Check, ChevronDown,
  Clock3, Gauge, GitCompareArrows, History, Layers, LayoutDashboard, LogIn, LogOut, Pause, Play,
  Radio, RotateCcw, SlidersHorizontal, TrendingDown, UserRound } from 'lucide-react'
import AuthModal from './components/AuthModal'
import HistoryPanel from './components/HistoryPanel'
import Experiments from './components/Experiments'
import ControllerTable from './components/ControllerTable'
import IntersectionCanvas from './components/IntersectionCanvas'
import MetricsCharts from './components/MetricsCharts'
import { deleteSimulationHistory, getCurrentUser, getSimulationHistory, getTrainingMetrics, logoutUser,
  runSimulation, sessionExpiredEvent, tokenKey } from './services/apiClient'
import type { AgentStepState, SimulationHistoryItem, SimulationRunResponse, TrainingMetricPoint, UserProfile } from './types/simulation'
import { directionNames, directions, errorMessage, formatNumber, presets, waitChange } from './traffic'
import './App.css'

const initialState: AgentStepState = { phase: 'NS_GREEN', queues: { north: 0, south: 0, east: 0, west: 0 } }
const arrows = { north: ArrowUp, south: ArrowDown, east: ArrowRight, west: ArrowLeft }
const metrics = [
  { key: 'avg_wait_time', title: 'Thời gian chờ trung bình', unit: 'giây', Icon: Clock3 },
  { key: 'total_passed', title: 'Tổng xe đã qua nút', unit: 'xe', Icon: CarFront },
  { key: 'max_queue', title: 'Hàng chờ lớn nhất', unit: 'xe', Icon: Layers },
] as const
const nav = [{ id: 'mo-phong', name: 'Mô phỏng', Icon: LayoutDashboard },
  { id: 'phan-tich', name: 'Phân tích', Icon: BarChart3 }, {id:'experiment', name:'Thực nghiệm', Icon:Activity}, { id: 'lich-su', name: 'Lịch sử', Icon: History }]
const fill = (n: number): CSSProperties => ({ '--fill': n + '%' } as CSSProperties)

export default function App() {
  const [rates, setRates] = useState(presets[0].rates)
  const preset = presets.findIndex(p => directions.every(d => p.rates[d] === rates[d]))
  const [steps, setSteps] = useState('200')
  const [seed, setSeed] = useState('42')
  const [run, setRun] = useState<SimulationRunResponse | null>(null)
  const [busy, setBusy] = useState(false)
  const submitting = useRef(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [auth, setAuth] = useState(false)
  const [history, setHistory] = useState<SimulationHistoryItem[]>([])
  const [training, setTraining] = useState<TrainingMetricPoint[]>([])
  const [deleting, setDeleting] = useState<number[]>([])
  const [runError, setRunError] = useState('')
  const [historyError, setHistoryError] = useState('')
  const [trainingError, setTrainingError] = useState('')
  const [authError, setAuthError] = useState('')
  const [activeSection, setActiveSection] = useState(location.hash.slice(1) || 'mo-phong')
  const historyVersion = useRef(0)
  const [historyOffset,setHistoryOffset] = useState(0)
  const [historyTotal,setHistoryTotal] = useState(0)
  const sessionVersion = useRef(0)

  function changeSession(next: UserProfile | null) {
    sessionVersion.current++
    historyVersion.current++
    setHistoryOffset(0)
    setHistoryTotal(0)
    setUser(next)
    setAuth(false)
    setAuthError('')
    setHistoryError('')
    setRunError('')
    setDeleting([])
    submitting.current = false
    setBusy(false)
    setHistory([])
    setRun(null)
    setPlaying(false)
    setIndex(0)
    if (next) void refreshHistory()
  }

  async function refreshHistory(offset = 0) {
    const version = ++historyVersion.current
    try {
      const page = await getSimulationHistory(offset)
      if (version !== historyVersion.current) return
      if (!page.items.length && offset > 0) {
        void refreshHistory(Math.max(0, Math.floor((page.total-1)/10)*10))
        return
      }
      setHistoryOffset(offset)
      setHistory(page.items); setHistoryTotal(page.total); setHistoryError('')
    } catch (e) { if (version === historyVersion.current) setHistoryError(errorMessage(e)) }
  }
  useEffect(() => {
    let current = true
    function restoreSession() {
      const version = sessionVersion.current
      getCurrentUser().then(u => {
        if (current && version === sessionVersion.current) {
          setUser(u)
          if (u) void refreshHistory()
        }
      }).catch(e => {
        if (current && version === sessionVersion.current) setAuthError(errorMessage(e))
      })
    }
    restoreSession()
    getTrainingMetrics().then(data => { if (current) setTraining(data) }).catch(e => { if (current) setTrainingError(errorMessage(e)) })
    function syncStorage(e: StorageEvent) {
      if (e.key === tokenKey || e.key === null) {
        changeSession(null)
        restoreSession()
      }
    }
    function sessionExpired(e: Event) {
      changeSession(null)
      setAuthError((e as CustomEvent<string>).detail)
    }
    window.addEventListener('storage', syncStorage)
    window.addEventListener(sessionExpiredEvent, sessionExpired)
    return () => {
      current = false
      window.removeEventListener('storage', syncStorage)
      window.removeEventListener(sessionExpiredEvent, sessionExpired)
    }
  }, [])
  useEffect(() => {
    function updateNav() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = nav.filter(n => (document.getElementById(n.id)?.getBoundingClientRect().top ?? Infinity) <= 110)
      setActiveSection(bottom ? 'lich-su' : visible.at(-1)?.id ?? 'mo-phong')
    }
    window.addEventListener('scroll', updateNav, { passive: true })
    return () => window.removeEventListener('scroll', updateNav)
  }, [])

  const frames = run?.frames
  const length = frames?.length ?? 0
  const frame = frames?.[index]
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      const next = Math.min(index + 1, length - 1)
      setIndex(next)
      if (next >= length - 1) setPlaying(false)
    }, 1000 / speed)
    return () => window.clearTimeout(timer)
  }, [index, length, playing, speed])
  async function start(e: FormEvent) {
    e.preventDefault()
    if (submitting.current) return
    if (!user) { setAuth(true); return }
    setRunError('')
    if (!steps.trim() || !Number.isSafeInteger(+steps) || +steps < 1) {
      setRunError('Số bước phải là số nguyên dương.'); return
    }
    if (+steps < 50 || +steps > 500) { setRunError('Số bước phải từ 50 đến 500.'); return }
    if (!seed.trim() || !Number.isSafeInteger(+seed) || +seed < 0) {
      setRunError('Seed phải là số nguyên không âm.'); return
    }
    const version = sessionVersion.current
    submitting.current = true
    setBusy(true)
    setPlaying(false)
    try {
      const result = await runSimulation({ scenario_name: presets[preset]?.name ?? 'Tùy chỉnh',
        arrival_rates: { ...rates }, seed: +seed, steps: +steps })
      if (version !== sessionVersion.current) return
      setIndex(0)
      setRun(result)
      void refreshHistory(0)
    } catch (err) { if (version === sessionVersion.current) setRunError(errorMessage(err)) }
    finally {
      if (version === sessionVersion.current) { submitting.current = false; setBusy(false) }
    }
  }
  async function remove(id: number) {
    const version = sessionVersion.current
    setDeleting(ids => [...ids, id])
    try {
      await deleteSimulationHistory(id)
      if (version !== sessionVersion.current) return
      setHistory(items => items.filter(item => item.id !== id))
      void refreshHistory(historyOffset)
    } catch (e) { if (version === sessionVersion.current) setHistoryError(errorMessage(e)) }
    finally { if (version === sessionVersion.current) setDeleting(ids => ids.filter(n => n !== id)) }
  }

  const adaptive = 'Q-Learning'
  const shortName = 'Q-Learning'
  const change = waitChange(run?.metrics.baseline.avg_wait_time ? run.metrics.wait_time_reduction_pct : null)
  const disabled = !length || busy

  return <>
    <header className="topbar"><div className="shell top-inner">
      <a href="#mo-phong" className="brand" aria-label="Smart Traffic Light Control — Q-Learning RL">
        <span className="brand-icon" aria-hidden="true"><i/><i/><i/></span>
        <span>Smart Traffic Light Control <small>— Q-Learning RL</small></span></a>
      <div className="header-actions"><span className="mode"><i/>LIVE FASTAPI</span>
        {user ? <><span className="username"><UserRound size={16}/>{user.username}</span>
          <button className="icon-btn" aria-label="Đăng xuất" title="Đăng xuất" onClick={() => { logoutUser(); changeSession(null) }}><LogOut size={17}/></button></>
          : <button className="outline" onClick={() => setAuth(true)}><LogIn size={16}/>Đăng nhập</button>}</div>
    </div></header>
    <nav className="nav"><div className="shell nav-inner">{nav.map(({ id, name, Icon }) =>
      <a key={id} href={'#' + id} className={activeSection === id ? 'selected' : ''} aria-current={activeSection === id ? 'location' : undefined}>
        <Icon size={16}/>{name}</a>)}</div></nav>
    <main className="shell">
      {authError && <p className="error" role="alert">{authError}</p>}
      <section id="mo-phong">
        <div className="page-heading"><div><h1>Bảng điều khiển mô phỏng</h1>
          <p>So sánh Fixed-Time, Rule-Based và Q-Learning.</p></div>
          <span className={'status ' + (playing ? 'running' : '')}><Radio size={15}/>{busy ? 'Đang tính toán' : playing ? 'Đang phát' : run ? 'Đã mô phỏng' : 'Sẵn sàng'}</span></div>
        <div className="workspace">
          <form className="panel config" onSubmit={start} noValidate>
            <div className="panel-heading"><SlidersHorizontal size={18}/><h2>Cấu hình kịch bản</h2></div>
            <fieldset disabled={busy}>
              <label className="field">Kịch bản<div className="select-wrap"><select value={preset}
                onChange={e => setRates(presets[Number(e.target.value)].rates)}>
                {preset < 0 && <option value={-1}>Tùy chỉnh</option>}
                {presets.map((p, i) => <option value={i} key={p.name}>{p.name}</option>)}
              </select><ChevronDown size={15}/></div></label>
              <div className="flow"><div className="flow-heading"><h3>Lưu lượng xe đến</h3><span>xe/giây</span></div>
                {directions.map(d => { const Icon = arrows[d]; return <label className="direction" key={d}>
                  <span><Icon size={15}/>{directionNames[d]}<output>{rates[d].toFixed(2)}</output></span>
                  <input aria-label={'Lưu lượng ' + directionNames[d]} type="range" min="0" max="1" step=".01"
                    style={fill(rates[d] * 100)} value={rates[d]}
                    onChange={e => setRates({ ...rates, [d]: +e.target.value })}/></label> })}
              </div>
              <div className="number-grid"><label>Số bước<input type="number" min="50" max="500" step="1" required value={steps}
                onChange={e => setSteps(e.target.value)}/></label>
                <label>Seed<input type="number" min="0" step="1" required value={seed} onChange={e => setSeed(e.target.value)}/></label></div>
              {runError && <p className="error" role="alert">{runError}</p>}
              <button className="primary"><Play size={16} fill="currentColor"/>{busy ? 'Đang mô phỏng…' : 'Chạy mô phỏng so sánh'}</button>
            </fieldset>
          </form>
          <div className="simulation"><div className="section-title view-heading"><h2><GitCompareArrows/>So sánh hai ngã tư</h2>
            <span className="unit-tag">1 bước = 1 giây mô phỏng</span></div>
            <small>Vị trí xe minh họa số xe chờ và pha đèn của từng bước.</small>
            <div className="map-grid"><IntersectionCanvas title="Fixed-Time Baseline" isAI={false} state={frame?.baseline ?? initialState} step={frame?.step ?? 0}/>
              <IntersectionCanvas title={adaptive} isAI state={frame?.rl ?? initialState} step={frame?.step ?? 0}/></div>
            <div className="panel player"><div className="player-line">
              <button type="button" className="play" disabled={disabled || length === 1} title={playing ? 'Pause' : 'Play'}
                aria-label={playing ? 'Pause' : 'Play'} onClick={() => { if (index === length - 1) setIndex(0); setPlaying(!playing) }}>
                {playing ? <Pause size={16} fill="currentColor"/> : <Play size={16} fill="currentColor"/>}</button>
              <button className="icon-btn" type="button" disabled={disabled} title="Reset" aria-label="Reset"
                onClick={() => { setPlaying(false); setIndex(0) }}><RotateCcw size={16}/></button>
              <div className="frame-count">Bước <b>{frame?.step ?? 0}</b><span> / {length}</span></div>
              <div className="speed"><Gauge size={16}/>{[1, 2, 4].map(s => <button type="button" key={s} aria-pressed={speed === s}
                disabled={disabled} onClick={() => setSpeed(s)}>{s}x</button>)}</div></div>
              <input aria-label="Tua mô phỏng" type="range" min="0" max={Math.max(0, length - 1)} disabled={disabled || length === 1}
                style={fill(length > 1 ? index / (length - 1) * 100 : 0)} value={index} onChange={e => setIndex(+e.target.value)}/>
            </div>
          </div>
        </div>
      </section>
      <section id="phan-tich" className="analysis-section"><div className="section-title"><h2><Activity/>Kết quả so sánh</h2>
        {run && <span className="unit-tag"><Check size={14}/>{run.scenario_name} · {length} bước</span>}</div>
        <div className="kpis">{metrics.map(({ key, title, unit, Icon }) => <article key={key} className="panel kpi"><div className="kpi-heading"><Icon size={16}/><h3>{title}</h3></div>
          <div className="stat-pair">{(['baseline', 'rl'] as const).map(agent => <div key={agent}>
            <strong>{run ? formatNumber(run.metrics[agent][key]) : '—'} <small>{unit}</small></strong>
            <span className={'metric-name ' + agent}>{agent === 'baseline' ? 'Baseline' : shortName}</span></div>)}</div>
        </article>)}<article className="panel kpi"><div className="kpi-heading"><TrendingDown size={17}/><h3>Thay đổi thời gian chờ</h3></div>
          <strong className={'delta ' + change.color}>{change.label}</strong><span className="muted">So với Fixed-Time Baseline</span></article></div>
        <div className="section-title sub-heading"><h2><BarChart3/>Biểu đồ phân tích</h2></div>
        <MetricsCharts frames={frames ?? []} training={training} trainingError={trainingError}/>
        {run && <article className="panel history-panel"><ControllerTable metrics={run.metrics}/>
          <p>{run.metrics.rl.total_arrived === 0 ? 'Không có xe đến để so sánh.' :
            'Q-Learning so với Fixed-Time: '+change.label+'. Chờ trung bình của Rule-Based: '+formatNumber(run.metrics.rule.avg_wait_time,2)+' giây.'}
            {run.metrics.rl.dropped_vehicles > 0 && ' Có xe bị loại do hàng đợi đầy.'}</p></article>}
      </section>
      <Experiments key={user?.id ?? 'guest'} signedIn={!!user}/>
      <section id="lich-su"><div className="section-title"><h2><History/>Lịch sử mô phỏng</h2></div>
        {user ? <><HistoryPanel items={history} pending={deleting} remove={remove} error={historyError}/>
          {historyTotal > 10 && <div className="pager"><button disabled={!historyOffset} onClick={()=>void refreshHistory(historyOffset-10)}>Trước</button>
            <span>{historyOffset+1}–{Math.min(historyOffset+10,historyTotal)} / {historyTotal}</span>
            <button disabled={historyOffset+10>=historyTotal} onClick={()=>void refreshHistory(historyOffset+10)}>Sau</button></div>}</>
          : <p className="panel empty">Đăng nhập để xem lịch sử mô phỏng.</p>}</section>
    </main>
    {auth && <AuthModal close={() => setAuth(false)} authenticated={changeSession}/>}
  </>
}
