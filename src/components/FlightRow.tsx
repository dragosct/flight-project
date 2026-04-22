import { memo } from 'react'
import type { Flight } from '@/lib/domain/flight'
import { TableCell, TableRow } from '@/components/ui/table'
import { StatusBadge } from './StatusBadge'

type Props = {
  flight: Flight
}

export const FlightRow = memo(function FlightRow({ flight }: Props) {
  return (
    <TableRow>
      <TableCell className="font-mono text-sm">{flight.flightNumber}</TableCell>
      <TableCell className="font-medium">{flight.destination}</TableCell>
      <TableCell>
        <StatusBadge status={flight.status} />
      </TableCell>
      <TableCell className="font-mono text-sm text-muted-foreground">
        {flight.gate}
      </TableCell>
      <TableCell className="text-right font-mono tabular-nums text-sm">
        {flight.departureTime}
      </TableCell>
    </TableRow>
  )
})
