import { renderHook, act, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/api/posts', () => ({
  fetchPosts: vi.fn(),
}))

import { fetchPosts } from '@/lib/api/posts'
import { useFlights } from '@/hooks/useFlights'

beforeEach(() => {
  vi.mocked(fetchPosts).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useFlights stale-on-error', () => {
  it('preserves previous data and lastUpdated when a subsequent refresh fails', async () => {
    vi.mocked(fetchPosts)
      .mockResolvedValueOnce([{ id: 1, userId: 1, title: 'Paris' }])
      .mockRejectedValueOnce(new Error('boom'))

    const { result } = renderHook(() => useFlights())

    await waitFor(() => {
      expect(result.current.data).not.toBeNull()
    })

    const previousData = result.current.data
    const previousTimestamp = result.current.lastUpdated

    expect(previousData).toHaveLength(1)
    expect(previousTimestamp).toBeInstanceOf(Date)

    await act(async () => {
      await result.current.refresh()
    })

    // Data reference is preserved — the failed refresh did not clear it.
    expect(result.current.data).toBe(previousData)

    // Error is surfaced as an Error instance.
    expect(result.current.error).toBeInstanceOf(Error)
    expect(result.current.error?.message).toBe('boom')

    // lastUpdated is the SAME Date instance — locks in the invariant that
    // the timestamp reflects the last *successful* refresh only.
    expect(result.current.lastUpdated).toBe(previousTimestamp)

    // No longer refreshing.
    expect(result.current.isRefreshing).toBe(false)
  })
})
