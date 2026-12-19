import { useEffect, useRef, useState, type FormEvent } from 'react'
import { getTrainingMetrics, runSimulation } from '../api/simulationApi'
import { directions, errorMessage, presets } from '../traffic'
import type { SimulationRunResponse, TrainingMetricPoint } from '../types/simulation'
import { usePlayback } from './usePlayback'

// Keep the form values when sign-in replaces the account-specific page.
export function useSimulationConfig() {
  const [rates, setRates] = useState(presets[0].rates)
  const [steps, setSteps] = useState('200')
  const [seed, setSeed] = useState('42')
  const preset = presets.findIndex(p => directions.every(d => p.rates[d] === rates[d]))
  return { rates, setRates, steps, setSteps, seed, setSeed, preset }
}

export type SimulationConfig = ReturnType<typeof useSimulationConfig>

export function useSimulation(config: SimulationConfig, signedIn: boolean, showLogin: () => void, refreshHistory: () => void) {
  const { rates, steps, seed, preset } = config
  const [run, setRun] = useState<SimulationRunResponse | null>(null)
  const [busy, setBusy] = useState(false)
  const [runError, setRunError] = useState('')
  const [training, setTraining] = useState<TrainingMetricPoint[]>([])
  const [trainingError, setTrainingError] = useState('')
  const pending = useRef<AbortController | null>(null)
  const playback = usePlayback(run?.frames)

  useEffect(() => {
    const controller = new AbortController()
    getTrainingMetrics(controller.signal).then(data => {
      if (!controller.signal.aborted) setTraining(data)
    }).catch(error => {
      if (!controller.signal.aborted) setTrainingError(errorMessage(error))
    })
    return () => {
      controller.abort()
      pending.current?.abort()
    }
  }, [])

  async function start(event: FormEvent) {
    event.preventDefault()
    if (pending.current) return
    if (!signedIn) return showLogin()
    setRunError('')
    if (!steps.trim() || !Number.isSafeInteger(+steps) || +steps < 50 || +steps > 500) {
      setRunError('Số bước phải là số nguyên từ 50 đến 500.')
      return
    }
    if (!seed.trim() || !Number.isSafeInteger(+seed) || +seed < 0) {
      setRunError('Seed phải là số nguyên từ 0 đến 9007199254740991.')
      return
    }
    const { signal } = pending.current = new AbortController()
    setBusy(true)
    playback.pause()
    try {
      const result = await runSimulation({
        scenario_name: presets[preset]?.name ?? 'Tùy chỉnh',
        arrival_rates: { ...rates }, seed: +seed, steps: +steps,
      }, signal)
      if (signal.aborted) return
      playback.reset()
      setRun(result)
      refreshHistory()
    } catch (error) {
      if (!signal.aborted) setRunError(errorMessage(error))
    } finally {
      pending.current = null
      if (!signal.aborted) setBusy(false)
    }
  }

  return { run, busy, runError, start, playback, training, trainingError }
}
