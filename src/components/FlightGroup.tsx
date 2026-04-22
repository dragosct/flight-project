import type { FlightGroup as FlightGroupType } from '@/lib/grouping/types'
import { FlightTable } from './FlightTable'

type Props = {
  group: FlightGroupType
}

export function FlightGroup({ group }: Props) {
  const headingId = `group-${group.key}`
  const count = group.flights.length

  return (
    <section
      role="region"
      aria-labelledby={headingId}
      className="rounded-lg border bg-card shadow-sm"
    >
      <header className="flex items-baseline justify-between border-b px-4 py-3">
        <h2 id={headingId} className="text-sm font-semibold tracking-tight">
          {group.label}
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {count} {count === 1 ? 'flight' : 'flights'}
        </span>
      </header>
      <FlightTable flights={group.flights} />
    </section>
  )
}
