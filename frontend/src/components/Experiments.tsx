import { useEffect, useState, type FormEvent } from 'react'
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { getBenchmark, getModelInfo, runExperiment } from '../services/apiClient'
import type { Benchmark, ExperimentResult, GroupSummary, ModelInfo } from '../types/simulation'
import { errorMessage, formatNumber, waitChange } from '../traffic'

ChartJS.register(BarElement, CategoryScale, LinearScale)
const names = {fixed:'Fixed-Time', rule:'Rule-Based', rl:'Q-Learning', legacy:'Q cũ (cùng ràng buộc)'}
const scenarios: Record<string,string> = {low:'Thấp',normal:'Bình thường',peak:'Cao điểm đều',ns:'Lệch Bắc–Nam',
  ew:'Lệch Đông–Tây',asymmetric:'Bất đối xứng',overload:'Quá tải'}

function Results({items}: {items: GroupSummary[]}) {
  function download() {
    if (!items.length) return
    const keys = Object.keys(items[0]) as (keyof GroupSummary)[]
    const csv = [keys.join(','), ...items.map(r=>keys.map(k=>r[k] ?? '').join(','))].join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}))
    const link = document.createElement('a')
    link.href = url
    link.download = 'comparison-'+items[0].scenario+'-'+items[0].steps+'.csv'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(url), 1000)
  }
  return <><div className="table-scroll"><table><thead><tr>{['Điều khiển','Chờ TB ± SD (s)','Xe qua/s','Xe bị loại','Chi phí gồm xe loại','Q thắng về chờ','Q so với đối chứng'].map(h=><th key={h}>{h}</th>)}</tr></thead>
    <tbody>{items.map(r=><tr key={r.controller}><th>{names[r.controller]}</th><td>{formatNumber(r.mean_wait,2)} ± {formatNumber(r.std_wait,2)}</td>
      <td>{formatNumber(r.mean_throughput,2)}</td><td>{formatNumber(100*r.mean_drop_rate,2)}%</td>
      <td>{formatNumber(r.demand_cost,2)}</td>
      <td>{r.controller==='rl'?'—':formatNumber(100*r.rl_win_rate)+'%'}</td><td>{r.controller==='rl'?'—':waitChange(r.rl_improvement_pct).label}</td></tr>)}</tbody></table></div>
    <div className="chart"><Bar aria-label="Thời gian chờ theo bộ điều khiển" role="img"
      options={{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,title:{display:true,text:'Giây mô phỏng / xe'}}}}}
      data={{labels:items.map(r=>names[r.controller]),datasets:[{label:'Chờ trung bình (s)',data:items.map(r=>r.mean_wait),backgroundColor:['#f97316','#65b4f5','#10b981','#a78bfa']}]}}/></div>
    <button className="outline" onClick={download}>Tải bảng CSV</button></>
}

export default function Experiments({signedIn}: {signedIn:boolean}) {
  const [model,setModel] = useState<ModelInfo>()
  const [benchmark,setBenchmark] = useState<Benchmark>()
  const [result,setResult] = useState<ExperimentResult>()
  const [scenario,setScenario] = useState('normal')
  const [benchmarkScenario,setBenchmarkScenario] = useState('normal')
  const [horizon,setHorizon] = useState(200)
  const [steps,setSteps] = useState(200)
  const [seeds,setSeeds] = useState(5)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [loadError,setLoadError] = useState('')
  useEffect(()=>{
    let current=true
    getModelInfo().then(m=>{if(current)setModel(m)}).catch(e=>{if(current)setLoadError(errorMessage(e))})
    getBenchmark().then(b=>{if(current)setBenchmark(b)}).catch(e=>{if(current)setLoadError(errorMessage(e))})
    return ()=>{current=false}
  },[])
  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {setResult(await runExperiment(scenario,seeds,steps))}
    catch(e){setError(errorMessage(e))}
    finally{setBusy(false)}
  }
  return <section id="experiment" className="research"><h2>Đánh giá mô hình</h2>
    {loadError && <p role="alert" className="error">{loadError}</p>}
    <article className="panel"><h3>Thông tin mô hình AI</h3>{model ? <>
      <p>{model.algorithm} · {model.model_version}</p>
      <dl>{Object.entries({
        'State':model.state_version+' · '+model.state_count+' trạng thái',
        'Action':model.action_count+' hành động (giữ / đổi pha)',
        'Reward':`− hàng chờ − ${model.training.switch} × đổi pha − ${model.training.drop} × xe bị loại − ${model.training.starvation} × chờ vượt ngưỡng`,
        'Checkpoint':model.selected_episode+' / '+model.training.episodes+' episode · seed '+model.training.seed,
        'Tham số':`α = ${model.training.alpha}, γ = ${model.training.gamma}, ε = ${model.training.epsilon_start} → ${model.training.epsilon_end}`,
        'Kịch bản học':model.training_scenarios.map(k=>scenarios[k]).join(', '),
        'Validation':`Chi phí ${formatNumber(model.validation_cost,2)} · Fixed-Time xanh ${model.fixed_green} giây`,
      }).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>:!loadError && <p>Đang tải mô hình…</p>}</article>
    <article className="panel"><h3>Benchmark chính thức</h3>
      <label>Kịch bản benchmark <select value={benchmarkScenario} onChange={e=>setBenchmarkScenario(e.target.value)}>{Object.entries(scenarios).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      {benchmark ? <><label>Số bước benchmark <select value={horizon} onChange={e=>setHorizon(+e.target.value)}>{benchmark.config.steps.map(s=><option key={s}>{s}</option>)}</select></label>
        <p>{benchmark.config.model_version} · {benchmark.config.seeds} seed từ {benchmark.config.start_seed}</p>
        <Results items={benchmark.items.filter(r=>r.scenario===benchmarkScenario && r.steps===horizon)}/></>:!loadError && <p>Đang tải benchmark…</p>}</article>
    <article className="panel"><h3>Thực nghiệm tùy chỉnh</h3><form onSubmit={submit}><fieldset disabled={busy}>
      <label>Kịch bản thực nghiệm <select value={scenario} onChange={e=>setScenario(e.target.value)}>{Object.entries(scenarios).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      <label>Số seed <input type="number" min="1" max="30" required value={seeds} onChange={e=>setSeeds(+e.target.value)}/></label>
      <label>Số bước mỗi seed <input type="number" min="50" max="500" required value={steps} onChange={e=>setSteps(+e.target.value)}/></label>
      <button className="primary" disabled={!signedIn || seeds*steps*3>18000}>{busy?'Đang đánh giá…':'Chạy thực nghiệm'}</button>
      <p>{!signedIn?'Đăng nhập để chạy thực nghiệm.':`Kịch bản ${scenarios[scenario]} · tải ${seeds*steps*3} / 18.000 bước điều khiển.`}</p>
    </fieldset></form>{error && <p role="alert" className="error">{error}</p>}
    {result && <><p>{scenarios[result.config.scenario]} · {result.config.steps} bước · {result.config.seed_count} seed từ {result.config.start_seed}</p><Results items={result.items}/></>}</article>
  </section>
}
