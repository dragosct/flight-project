import { renderHook, act, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { RawPost } from '@/lib/domain/flight'

vi.mock('@/lib/api/posts', () => ({
  fetchPosts: vi.fn(),
}))

import { fetchPosts } from '@/lib/api/posts'
import { useFlights } from '@/hooks/useFlights'

type Deferred<T> = {
  promise: Promise<T>
  resolve: (value: T) => void
}

function defer<T>(): Deferred<T> {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((res) => {
    resolve = res
  })
  return { promise, resolve }
}

beforeEach(() => {
  vi.mocked(fetchPosts).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useFlights race guard', () => {
  it('commits only the latest refresh when an earlier request resolves last', async () => {
    const first = defer<RawPost[]>()
    const second = defer<RawPost[]>()

    vi.mocked(fetchPosts)
      .mockImplementationOnce(() => first.promise)
      .mockImplementationOnce(() => second.promise)

    const { result } = renderHook(() => useFlights())

    // Mount has already fired refresh() once — fetchPosts #1 is in flight.
    // Trigger a second refresh while the first is pending. This increments
    // requestIdRef and aborts the first controller.
    await act(async () => {
      void result.current.refresh()
    })

    // Resolve the SECOND request first with the "newer" data.
    await act(async () => {
      second.resolve([{ id: 2, userId: 1, title: 'Second' }])
    })

    await waitFor(() => {
      expect(result.current.data).not.toBeNull()
    })
    expect(result.current.data).toHaveLength(1)
    expect(result.current.data?.[0].destination).toBe('Second')

    // Now resolve the FIRST (older) request. Its late arrival must not
    // overwrite the already-committed newer state.
    await act(async () => {
      first.resolve([{ id: 1, userId: 1, title: 'First' }])
    })

    // State is still the second request's data.
    expect(result.current.data).toHaveLength(1)
    expect(result.current.data?.[0].destination).toBe('Second')
    expect(result.current.isRefreshing).toBe(false)
    expect(result.current.error).toBeNull()
  })
})
