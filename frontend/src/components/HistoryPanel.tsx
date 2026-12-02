import { Trash2 } from 'lucide-react'
import type { SimulationHistoryItem } from '../types/simulation'
import { directions, directionNames, formatNumber, waitChange } from '../traffic'
import { USE_MOCK } from '../services/apiClient'

interface Props {
  items: SimulationHistoryItem[]
  pending: number[]
  remove: (id: number) => void
  error: string
}
export default function HistoryPanel({ items, pending, remove, error }: Props) {
  return <div className="panel history-panel">
    {error && <p role="alert" className="error">{error}</p>}
    {items.length ? <div className="table-scroll" role="region" aria-label="Lịch sử mô phỏng" tabIndex={0}><table>
      <thead><tr><th>Kịch bản</th><th>Lưu lượng <small>(Bắc / Nam / Đông / Tây)</small></th>
        <th>Chờ Baseline</th><th>Chờ {USE_MOCK ? 'thích ứng' : 'Q-Learning'}</th><th>Thay đổi</th><th><span className="sr-only">Thao tác</span></th></tr></thead>
      <tbody>{items.map(item => {
        const change = waitChange(item.wait_time_reduction_pct)
        return <tr key={item.run_id}><td><strong>{item.scenario_name}</strong>
          <small>{new Date(item.created_at).toLocaleString('vi-VN')}</small></td>
          <td className="numbers">{directions.map(d => <span key={d} title={directionNames[d]}>{item.arrival_rates[d].toFixed(2)}</span>)}</td>
          <td>{formatNumber(item.baseline_avg_wait)} s</td><td>{formatNumber(item.rl_avg_wait)} s</td>
          <td><span className={'change ' + change.color}>{change.label}</span></td>
          <td><button className="icon-btn delete" title="Xóa" aria-label={'Xóa ' + item.scenario_name}
            disabled={pending.includes(item.run_id)} onClick={() => remove(item.run_id)}><Trash2 size={16} /></button></td>
        </tr>
      })}</tbody></table></div> : !error && <p className="empty">Chưa có lượt mô phỏng nào trong lịch sử.</p>}
  </div>
}
