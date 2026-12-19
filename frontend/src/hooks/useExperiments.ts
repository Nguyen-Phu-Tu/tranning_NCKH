import { useEffect, useRef, useState, type FormEvent } from 'react'
import { getBenchmark, runExperiment } from '../api/experimentApi'
import { getModelInfo } from '../api/simulationApi'
import { errorMessage } from '../traffic'
import type { Benchmark, ExperimentResult, ModelInfo } from '../types/simulation'

export function useExperiments(signedIn: boolean) {
  const [model, setModel] = useState<ModelInfo>()
  const [benchmark, setBenchmark] = useState<Benchmark>()
  const [result, setResult] = useState<ExperimentResult>()
  const [scenario, setScenario] = useState('normal')
  const [benchmarkScenario, setBenchmarkScenario] = useState('normal')
  const [horizon, setHorizon] = useState(200)
  const [steps, setSteps] = useState(200)
  const [seeds, setSeeds] = useState(5)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [loadError, setLoadError] = useState('')
  const pending = useRef<AbortController | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    function fail(error: unknown) {
      if (!signal.aborted) setLoadError(errorMessage(error))
    }
    getModelInfo(signal).then(data => { if (!signal.aborted) setModel(data) }).catch(fail)
    getBenchmark(signal).then(data => { if (!signal.aborted) setBenchmark(data) }).catch(fail)
    return () => {
      controller.abort()
      pending.current?.abort()
    }
  }, [])

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!signedIn || pending.current || seeds * steps * 3 > 18000) return
    const { signal } = pending.current = new AbortController()
    setError('')
    setBusy(true)
    try {
      const data = await runExperiment(scenario, seeds, steps, signal)
      if (!signal.aborted) setResult(data)
    } catch (error) {
      if (!signal.aborted) setError(errorMessage(error))
    } finally {
      pending.current = null
      if (!signal.aborted) setBusy(false)
    }
  }

  return {
    model, benchmark, result, scenario, setScenario, benchmarkScenario, setBenchmarkScenario,
    horizon, setHorizon, steps, setSteps, seeds, setSeeds, busy, error, loadError, submit,
  }
}
