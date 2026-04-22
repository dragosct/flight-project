import type { Flight } from '@/lib/domain/flight'

export type GroupKey = 'terminal'

export type FlightGroup = {
  key: string
  label: string
  flights: Flight[]
}

export type GroupingStrategy = {
  key: GroupKey
  label: string
  groupBy: (flights: Flight[]) => FlightGroup[]
}
