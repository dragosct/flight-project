import type { Flight } from '@/lib/domain/flight'

export type FilterPredicate<T = unknown> = {
  key: string
  matches: (flight: Flight, value: T) => boolean
}

export type ActiveFilters = Record<string, unknown>
