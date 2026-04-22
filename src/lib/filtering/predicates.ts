import type { Flight, FlightStatus } from '@/lib/domain/flight'
import type { ActiveFilters, FilterPredicate } from './types'

export const statusPredicate: FilterPredicate<FlightStatus | 'all'> = {
  key: 'status',
  matches: (flight, value) => value === 'all' || flight.status === value,
}

const predicates: FilterPredicate[] = [statusPredicate as FilterPredicate]

export function applyFilters(
  flights: Flight[],
  active: ActiveFilters,
): Flight[] {
  return flights.filter((flight) =>
    predicates.every((predicate) => {
      const value = active[predicate.key]
      return value === undefined || predicate.matches(flight, value)
    }),
  )
}
