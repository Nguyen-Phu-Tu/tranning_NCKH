import { useEffect, useState } from 'react'
import type { SimulationFrame } from '../types/simulation'

export function usePlayback(frames?: SimulationFrame[]) {
  const [index, seek] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const length = frames?.length ?? 0

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      const next = Math.min(index + 1, length - 1)
      seek(next)
      if (next >= length - 1) setPlaying(false)
    }, 1000 / speed)
    return () => window.clearTimeout(timer)
  }, [index, length, playing, speed])

  function toggle() {
    if (!playing && index === length - 1) seek(0)
    setPlaying(!playing)
  }

  function reset() {
    setPlaying(false)
    seek(0)
  }

  return { index, frame: frames?.[index], length, playing, speed, setSpeed, toggle, reset, seek, pause: () => setPlaying(false) }
}
