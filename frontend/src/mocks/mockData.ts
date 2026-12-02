import { directions, presets, sumQueues } from '../traffic.ts'
import type { AgentStepState, AgentSummaryMetrics, ArrivalRates, SimulationCreateRequest,
  SimulationHistoryItem, SimulationRunResponse, TrafficPhase, TrainingMetricPoint } from '../types/simulation.ts'

const emptyQueues = (): ArrivalRates => ({ north: 0, south: 0, east: 0, west: 0 })

// LCG 32-bit. The two controllers consume the same precomputed arrival trace.
function arrivalTrace(req: SimulationCreateRequest) {
  let seed = req.seed >>> 0
  return Array.from({ length: req.steps }, () => {
    const arrivals = emptyQueues()
    for (const direction of directions) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      arrivals[direction] = Number(seed / 0x100000000 < req.arrival_rates[direction])
    }
    return arrivals
  })
}

function simulate(arrivals: ArrivalRates[], adaptive: boolean, totalArrived: number) {
  const queues = emptyQueues()
  const states: AgentStepState[] = []
  let phase: TrafficPhase = 'NS_GREEN'
  let duration = 0
  let passed = 0
  let waitingSeconds = 0
  let maxQueue = 0

  for (const incoming of arrivals) {
    const ns: boolean = phase.startsWith('NS')
    const green: boolean = phase.endsWith('GREEN')
    for (const dir of directions) {
      queues[dir] += incoming[dir]
      if (green && ns === (dir === 'north' || dir === 'south') && queues[dir] > 0) {
        queues[dir]--
        passed++
      }
    }
    const waiting = sumQueues(queues)
    waitingSeconds += waiting
    maxQueue = Math.max(maxQueue, waiting)
    states.push({ phase, queues: { ...queues } })
    duration++

    const nsQueue = queues.north + queues.south
    const ewQueue = queues.east + queues.west
    const oppositeLonger = ns ? ewQueue > nsQueue : nsQueue > ewQueue
    if (green && (adaptive ? duration >= 4 && oppositeLonger : duration === 15)) {
      phase = ns ? 'NS_YELLOW' : 'EW_YELLOW'
      duration = 0
    } else if (!green && duration === 2) {
      phase = ns ? 'EW_GREEN' : 'NS_GREEN'
      duration = 0
    }
  }
  const metrics: AgentSummaryMetrics = {
    avg_wait_time: totalArrived ? waitingSeconds / totalArrived : 0,
    total_passed: passed,
    max_queue: maxQueue,
  }
  return { states, metrics }
}

export function generateMockSimulation(req: SimulationCreateRequest): SimulationRunResponse {
  const arrivals = arrivalTrace(req)
  const total = arrivals.reduce((n, a) => n + sumQueues(a), 0)
  const baseline = simulate(arrivals, false, total)
  const rl = simulate(arrivals, true, total)
  const wait = baseline.metrics.avg_wait_time
  return {
    run_id: Date.now(), scenario_name: req.scenario_name, arrival_rates: { ...req.arrival_rates },
    metrics: { baseline: baseline.metrics, rl: rl.metrics,
      wait_time_reduction_pct: wait === 0 ? null : 100 * (wait - rl.metrics.avg_wait_time) / wait },
    frames: baseline.states.map((state, i) => ({ step: i + 1, baseline: state, rl: rl.states[i] })),
  }
}

export const MOCK_TRAINING_METRICS: TrainingMetricPoint[] = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24
  const progress = (1 - Math.exp(-2.6 * t)) / (1 - Math.exp(-2.6))
  const variation = Math.sin(i * 1.7) * Math.sin(t * Math.PI)
  return { episode: Math.round(20 + 1980 * t),
    avg_reward: Number((-185 + 123 * progress + 3 * variation).toFixed(1)),
    avg_wait_time: Number((24.5 - 13.7 * progress + .6 * variation).toFixed(1)) }
})

export const MOCK_HISTORY_ITEMS: SimulationHistoryItem[] = [2, 1, 0].map((preset, i) => {
  const req = { scenario_name: i === 0 ? 'Lệch làn Bắc – Nam' : presets[preset].name,
    arrival_rates: presets[preset].rates, seed: 42, steps: 200 }
  const { metrics } = generateMockSimulation(req)
  return { run_id: 3 - i, scenario_name: req.scenario_name, arrival_rates: req.arrival_rates,
    baseline_avg_wait: metrics.baseline.avg_wait_time, rl_avg_wait: metrics.rl.avg_wait_time,
    wait_time_reduction_pct: metrics.wait_time_reduction_pct,
    created_at: new Date(Date.UTC(2026, 0, 3 - i, 2)).toISOString() }
})
