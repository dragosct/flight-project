import type { FlightStatus } from '@/lib/domain/flight'
import { Button } from '@/components/ui/button'

type Value = FlightStatus | 'all'

type Props = {
  activeStatus: Value
  onChange: (value: Value) => void
}

const STATUS_OPTIONS: readonly Value[] = ['all', 'On Time', 'Delayed', 'Cancelled']

export function StatusFilter({ activeStatus, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Filter by status"
      className="flex flex-wrap items-center gap-1 rounded-lg border bg-muted/40 p-1"
    >
      {STATUS_OPTIONS.map((value) => {
        const isActive = value === activeStatus
        return (
          <Button
            key={value}
            type="button"
            variant={isActive ? 'default' : 'ghost'}
            size="sm"
            aria-pressed={isActive}
            onClick={() => onChange(value)}
          >
            {value === 'all' ? 'All' : value}
          </Button>
        )
      })}
    </div>
  )
}
