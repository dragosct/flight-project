import type { FlightStatus } from '@/lib/domain/flight'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type Props = {
  status: FlightStatus
}

// Record forces a compile error when a new status is added
const STATUS_CLASSES: Record<FlightStatus, string> = {
  'On Time':
    'border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  Delayed:
    'border-amber-500/30 bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  Cancelled:
    'border-red-500/30 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
}

export function StatusBadge({ status }: Props) {
  return (
    <Badge variant="outline" className={cn('font-medium', STATUS_CLASSES[status])}>
      {status}
    </Badge>
  )
}
