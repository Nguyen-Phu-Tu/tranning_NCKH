import type { CSSProperties, FormEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronDown, Play, SlidersHorizontal } from 'lucide-react'
import { directionNames, directions, presets } from '../traffic'
import type { SimulationConfig } from '../hooks/useSimulation'
import type { Direction } from '../types/simulation'

const arrows = { north: ArrowUp, south: ArrowDown, east: ArrowRight, west: ArrowLeft }

function FlowField({ direction, value, onChange }: {
  direction: Direction; value: number; onChange: (value: number) => void
}) {
  const Icon = arrows[direction]
  return <label className="direction">
    <span><Icon size={15}/>{directionNames[direction]}<output>{value.toFixed(2)}</output></span>
    <input aria-label={'Lưu lượng ' + directionNames[direction]} type="range" min="0" max="1" step=".01"
      style={{ '--fill': value * 100 + '%' } as CSSProperties} value={value} onChange={e => onChange(+e.target.value)}/>
  </label>
}

type Props = { config: SimulationConfig; busy: boolean; runError: string; start: (event: FormEvent) => void }

export default function SimulationForm({ config, busy, runError, start }: Props) {
  const { rates, setRates, steps, setSteps, seed, setSeed, preset } = config
  return <form className="panel config" onSubmit={start} noValidate>
    <div className="panel-heading"><SlidersHorizontal size={18}/><h2>Cấu hình kịch bản</h2></div>
    <fieldset disabled={busy}>
      <label className="field">Kịch bản<div className="select-wrap"><select value={preset}
        onChange={e => setRates(presets[Number(e.target.value)].rates)}>
        {preset < 0 && <option value={-1}>Tùy chỉnh</option>}
        {presets.map((p, i) => <option value={i} key={p.name}>{p.name}</option>)}
      </select><ChevronDown size={15}/></div></label>
      <div className="flow"><div className="flow-heading"><h3>Lưu lượng xe đến</h3><span>xe/giây</span></div>
        {directions.map(d => <FlowField key={d} direction={d} value={rates[d]}
          onChange={value => setRates({ ...rates, [d]: value })}/>)}
      </div>
      <div className="number-grid"><label>Số bước<input type="number" min="50" max="500" step="1" required value={steps}
        onChange={e => setSteps(e.target.value)}/></label>
        <label>Seed<input type="number" min="0" step="1" required value={seed} onChange={e => setSeed(e.target.value)}/></label></div>
      {runError && <p className="error" role="alert">{runError}</p>}
      <button className="primary"><Play size={16} fill="currentColor"/>{busy ? 'Đang mô phỏng…' : 'Chạy mô phỏng so sánh'}</button>
    </fieldset>
  </form>
}
