import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title,
  Tooltip, Legend, Filler, type ChartOptions } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { ChartNoAxesCombined } from 'lucide-react'
import { USE_MOCK } from '../services/apiClient'
import { sumQueues } from '../traffic'
import type { SimulationFrame, TrainingMetricPoint } from '../types/simulation'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

function options(xTitle: string, unit: string, linear = false): ChartOptions<'line'> {
  const axisTitle = { display: true, color: '#a4b3c9' }
  return { responsive: true, maintainAspectRatio: false, animation: false,
    interaction: { mode: 'index', intersect: false },
    elements: { line: { borderWidth: 2 }, point: { radius: 0, hitRadius: 8, hoverRadius: 3 } },
    plugins: { legend: { display: false },
      tooltip: { callbacks: { label: ctx => ctx.dataset.label + ' · ' + ctx.formattedValue + ' ' + unit } } },
    scales: {
      x: { type: linear ? 'linear' : 'category', title: { ...axisTitle, text: xTitle }, grid: { display: false },
        ticks: { color: '#9aaac2', maxTicksLimit: 6, maxRotation: 0 } },
      y: { beginAtZero: true, title: { ...axisTitle, text: unit === 'xe' ? 'Xe' : 'Giây' },
        grid: { color: '#263547' }, ticks: { color: '#9aaac2', precision: 0, maxTicksLimit: 5 } },
    } }
}

interface Props { frames: SimulationFrame[]; training: TrainingMetricPoint[]; trainingError: string }
export default function MetricsCharts({ frames, training, trainingError }: Props) {
  const adaptive = USE_MOCK ? 'Điều khiển thích ứng (demo)' : 'Q-Learning'
  return <div className="chart-grid">
    <article className="panel chart-panel"><h3>Hàng chờ theo thời gian</h3>
      <div className="legend"><span><i className="orange-line" />Baseline</span><span><i className="green-line" />{adaptive}</span></div>
      {frames.length ? <div className="chart"><Line aria-label="Tổng hàng chờ theo bước" role="img" options={options('Bước (giây)', 'xe')}
        data={{ labels: frames.map(f => f.step), datasets: [
          { label: 'Baseline', data: frames.map(f => sumQueues(f.baseline.queues)), borderColor: '#f97316' },
          { label: adaptive, data: frames.map(f => sumQueues(f.rl.queues)), borderColor: '#10b981' },
        ] }} /></div> : <div className="chart empty"><ChartNoAxesCombined /><p>Chạy mô phỏng để xem hàng chờ theo từng bước.</p></div>}
    </article>
    <article className="panel chart-panel"><h3>{USE_MOCK ? 'Đường huấn luyện minh họa – dữ liệu mẫu'
      : training.length ? 'Kết quả huấn luyện Q-Learning' : 'Dữ liệu huấn luyện'}</h3>
      <div className="legend"><span><i className="blue-line" />Thời gian chờ trung bình</span></div>
      {trainingError ? <p className="error" role="alert">{trainingError}</p> : training.length ?
        <div className="chart"><Line aria-label="Thời gian chờ trung bình theo episode" role="img" options={options('Episode', 'giây', true)}
          data={{ datasets: [{ label: 'Thời gian chờ', data: training.map(p => ({ x: p.episode, y: p.avg_wait_time })),
            borderColor: '#65b4f5', backgroundColor: '#65b4f517', fill: true, tension: .2 }] }} /></div>
        : <div className="chart empty">Chưa có dữ liệu huấn luyện.</div>}
    </article>
  </div>
}
