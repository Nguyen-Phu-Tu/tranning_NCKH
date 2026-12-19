import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteSimulationHistory, getSimulationHistory, pageSize } from '../api/historyApi'
import { errorMessage } from '../traffic'
import type { SimulationHistoryItem } from '../types/simulation'

export function useHistory(signedIn: boolean) {
  const [history, setHistory] = useState<SimulationHistoryItem[]>([])
  const [deleting, setDeleting] = useState<number[]>([])
  const [historyError, setHistoryError] = useState('')
  const [historyOffset, setHistoryOffset] = useState(0)
  const [historyTotal, setHistoryTotal] = useState(0)
  const requestedOffset = useRef(0)
  const pending = useRef<AbortController | null>(null)
  const removals = useRef(new Map<number, AbortController>())

  const refreshHistory = useCallback(function refresh(offset = 0) {
    pending.current?.abort()
    const { signal } = pending.current = new AbortController()
    requestedOffset.current = offset
    void getSimulationHistory(offset, signal).then(page => {
      if (signal.aborted) return
      if (!page.items.length && offset > 0) {
        const last = Math.max(0, Math.floor((page.total - 1) / pageSize) * pageSize)
        if (last < offset) return refresh(last)
      }
      setHistoryOffset(offset)
      setHistory(page.items)
      setHistoryTotal(page.total)
      setHistoryError('')
    }).catch(error => {
      if (!signal.aborted) setHistoryError(errorMessage(error))
    })
  }, [])

  useEffect(() => {
    const operations = removals.current
    if (signedIn) refreshHistory()
    return () => {
      pending.current?.abort()
      operations.forEach(operation => operation.abort())
      operations.clear()
    }
  }, [signedIn, refreshHistory])

  async function remove(id: number) {
    if (removals.current.has(id)) return
    const controller = new AbortController()
    removals.current.set(id, controller)
    setDeleting(ids => [...ids, id])
    try {
      await deleteSimulationHistory(id, controller.signal)
      if (!controller.signal.aborted) refreshHistory(requestedOffset.current)
    } catch (error) {
      if (!controller.signal.aborted) setHistoryError(errorMessage(error))
    } finally {
      removals.current.delete(id)
      if (!controller.signal.aborted) setDeleting(ids => ids.filter(n => n !== id))
    }
  }

  return { history, deleting, remove, historyError, historyOffset, historyTotal, refreshHistory, pageSize }
}
