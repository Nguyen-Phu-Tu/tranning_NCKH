import type { CSSProperties } from 'react'
import { Activity, BarChart3, CarFront, Check, Clock3, Gauge, GitCompareArrows, History, Layers,
  Pause, Play, Radio, RotateCcw, TrendingDown } from 'lucide-react'
import { useHistory } from '../hooks/useHistory'
import { useSimulation, type SimulationConfig } from '../hooks/useSimulation'
import type { AgentStepState } from '../types/simulation'
import { formatNumber, waitChange } from '../traffic'
import SimulationForm from '../components/SimulationForm'
import HistoryPanel from '../components/HistoryPanel'
import Experiments from '../components/Experiments'
import ControllerTable from '../components/ControllerTable'
import IntersectionCanvas from '../components/IntersectionCanvas'
import MetricsCharts from '../components/MetricsCharts'

const initialState: AgentStepState = { phase: 'NS_GREEN', queues: { north: 0, south: 0, east: 0, west: 0 } }
const metrics = [
  { key: 'avg_wait_time', title: 'Thời gian chờ trung bình', unit: 'giây', Icon: Clock3 },
  { key: 'total_passed', title: 'Tổng xe đã qua nút', unit: 'xe', Icon: CarFront },
  { key: 'max_queue', title: 'Hàng chờ lớn nhất', unit: 'xe', Icon: Layers },
] as const
const fill = (n: number): CSSProperties => ({ '--fill': n + '%' } as CSSProperties)

type Props = { config: SimulationConfig; signedIn: boolean; showLogin: () => void }

export default function SimulationPage({ config, signedIn, showLogin }: Props) {
  const { history, deleting, remove, historyError, historyOffset, historyTotal, refreshHistory, pageSize } = useHistory(signedIn)
  const { run, busy, start, runError, playback, training, trainingError } = useSimulation(config, signedIn, showLogin, refreshHistory)
  const { index, frame, length, playing, speed, setSpeed, toggle, reset, seek } = playback
  const frames = run?.frames
  const adaptive = 'Q-Learning'
  const shortName = 'Q-Learning'
  const change = waitChange(run?.metrics.baseline.avg_wait_time ? run.metrics.wait_time_reduction_pct : null)
  const disabled = !length || busy

  return <>
    <section id="mo-phong">
      <div className="page-heading"><div><h1>Bảng điều khiển mô phỏng</h1>
        <p>So sánh Fixed-Time, Rule-Based và Q-Learning.</p></div>
        <span className={'status ' + (playing ? 'running' : '')}><Radio size={15}/>{busy ? 'Đang tính toán' : playing ? 'Đang phát' : run ? 'Đã mô phỏng' : 'Sẵn sàng'}</span></div>
      <div className="workspace">
        <SimulationForm config={config} busy={busy} start={start} runError={runError}/>
        <div className="simulation"><div className="section-title view-heading"><h2><GitCompareArrows/>So sánh hai ngã tư</h2>
          <span className="unit-tag">1 bước = 1 giây mô phỏng</span></div>
          <small>Vị trí xe minh họa số xe chờ và pha đèn của từng bước.</small>
          <div className="map-grid"><IntersectionCanvas title="Fixed-Time Baseline" isAI={false} state={frame?.baseline ?? initialState} step={frame?.step ?? 0}/>
            <IntersectionCanvas title={adaptive} isAI state={frame?.rl ?? initialState} step={frame?.step ?? 0}/></div>
          <div className="panel player"><div className="player-line">
            <button type="button" className="play" disabled={disabled || length === 1} title={playing ? 'Pause' : 'Play'}
              aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
              {playing ? <Pause size={16} fill="currentColor"/> : <Play size={16} fill="currentColor"/>}</button>
            <button className="icon-btn" type="button" disabled={disabled} title="Reset" aria-label="Reset"
              onClick={reset}><RotateCcw size={16}/></button>
            <div className="frame-count">Bước <b>{frame?.step ?? 0}</b><span> / {length}</span></div>
            <div className="speed"><Gauge size={16}/>{[1, 2, 4].map(s => <button type="button" key={s} aria-pressed={speed === s}
              disabled={disabled} onClick={() => setSpeed(s)}>{s}x</button>)}</div></div>
            <input aria-label="Tua mô phỏng" type="range" min="0" max={Math.max(0, length - 1)} disabled={disabled || length === 1}
              style={fill(length > 1 ? index / (length - 1) * 100 : 0)} value={index} onChange={e => seek(+e.target.value)}/>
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
    <Experiments signedIn={signedIn}/>
    <section id="lich-su"><div className="section-title"><h2><History/>Lịch sử mô phỏng</h2></div>
      {signedIn ? <><HistoryPanel items={history} pending={deleting} remove={remove} error={historyError}/>
        {historyTotal > pageSize && <div className="pager"><button disabled={!historyOffset} onClick={()=>void refreshHistory(historyOffset - pageSize)}>Trước</button>
          <span>{historyOffset+1}–{Math.min(historyOffset + pageSize,historyTotal)} / {historyTotal}</span>
          <button disabled={historyOffset + pageSize>=historyTotal} onClick={()=>void refreshHistory(historyOffset + pageSize)}>Sau</button></div>}</>
        : <p className="panel empty">Đăng nhập để xem lịch sử mô phỏng.</p>}</section>
  </>
}
