import { useCallback, useEffect, useRef, useState } from 'react'
import type { Flight } from '@/lib/domain/flight'
import { mapPostToFlight } from '@/lib/domain/mapping'
import { fetchPosts } from '@/lib/api/posts'

export type FlightsState = {
  data: Flight[] | null
  lastUpdated: Date | null
  isRefreshing: boolean
  error: Error | null
}

export function useFlights() {
  const [state, setState] = useState<FlightsState>({
    data: null,
    lastUpdated: null,
    isRefreshing: false,
    error: null,
  })

  // counter guards against out-of-order resolution — abort isn't enough
  const requestIdRef = useRef(0)
  const abortRef = useRef<AbortController | null>(null)

  const refresh = useCallback(async () => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    const id = ++requestIdRef.current
    setState((s) => ({ ...s, isRefreshing: true }))

    try {
      const posts = await fetchPosts(controller.signal)

      if (controller.signal.aborted) return
      if (id !== requestIdRef.current) return

      setState({
        data: posts.map(mapPostToFlight),
        lastUpdated: new Date(),
        isRefreshing: false,
        error: null,
      })
    } catch (err) {
      if (controller.signal.aborted) return
      if (id !== requestIdRef.current) return

      // TODO: retry a couple times before showing the error
      // keep lastUpdated — stale banner needs it
      setState((s) => ({
        ...s,
        isRefreshing: false,
        error: err instanceof Error ? err : new Error(String(err)),
      }))
    }
  }, [])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, 30_000)
    return () => {
      clearInterval(interval)
      abortRef.current?.abort()
    }
  }, [refresh])

  return { ...state, refresh }
}
