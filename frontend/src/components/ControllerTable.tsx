import type { SimulationRunResponse } from '../types/simulation'
import { formatNumber } from '../traffic'

export default function ControllerTable({ metrics }: {metrics: SimulationRunResponse['metrics']}) {
  const rows = [['Fixed-Time', metrics.baseline], ['Rule-Based', metrics.rule], ['Q-Learning', metrics.rl]] as const
  return <div className="table-scroll"><table><caption>Thống kê cuối phiên · thời gian mô phỏng</caption>
    <thead><tr>{['Điều khiển','Chờ TB (s)','P95 (s)','Chờ lâu nhất (s)','Xe đến','Xe qua','Còn chờ','Bị loại','Xe qua/s','Lần đổi pha'].map(t => <th key={t}>{t}</th>)}</tr></thead>
    <tbody>{rows.map(([name,m]) => <tr key={name}><th>{name}</th>
      {[m.avg_wait_time,m.p95_wait_time,m.max_wait_time,m.total_arrived,m.total_passed,m.remaining_vehicles,m.dropped_vehicles,m.throughput,m.phase_switches]
        .map((v,i) => <td key={i}>{formatNumber(v,2)}</td>)}</tr>)}</tbody></table></div>
}
