import type { Flight } from '@/lib/domain/flight'
import type { FlightGroup, GroupKey, GroupingStrategy } from './types'

function groupByTerminal(flights: Flight[]): FlightGroup[] {
  const buckets = new Map<number, Flight[]>()
  for (const flight of flights) {
    const existing = buckets.get(flight.terminal)
    if (existing) {
      existing.push(flight)
    } else {
      buckets.set(flight.terminal, [flight])
    }
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a - b)
    .map(([terminal, flights]) => ({
      key: `terminal-${terminal}`,
      label: `Terminal ${terminal}`,
      flights,
    }))
}

// adding a new grouping = one entry below + one union member in GroupKey
export const groupingStrategies: Record<GroupKey, GroupingStrategy> = {
  terminal: {
    key: 'terminal',
    label: 'Terminal',
    groupBy: groupByTerminal,
  },
}
