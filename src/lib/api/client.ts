export type FailureMode = 'never' | 'always-next'

let failureMode: FailureMode = 'never'
const listeners = new Set<() => void>()

function notify(): void {
  listeners.forEach((listener) => listener())
}

export function setFailureMode(mode: FailureMode): void {
  if (failureMode === mode) return
  failureMode = mode
  notify()
}

export function getFailureMode(): FailureMode {
  return failureMode
}

// Lets React components subscribe via useSyncExternalStore so the UI
// stays in sync when the one-shot flag auto-resets during a fetch.
export function subscribeFailureMode(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export async function apiFetch(
  url: string,
  signal?: AbortSignal,
): Promise<unknown> {
  // one-shot: auto-resets so the next refresh succeeds
  if (failureMode === 'always-next') {
    failureMode = 'never'
    notify()
    throw new Error('Simulated refresh failure')
  }

  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`)
  }
  return res.json()
}
