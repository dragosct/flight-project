import type { Flight } from '@/lib/domain/flight'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { FlightRow } from './FlightRow'

type Props = {
  flights: Flight[]
}

export function FlightTable({ flights }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[120px]">Flight</TableHead>
          <TableHead>Destination</TableHead>
          <TableHead className="w-[130px]">Status</TableHead>
          <TableHead className="w-[90px]">Gate</TableHead>
          <TableHead className="w-[110px] text-right">Departure</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {flights.map((flight) => (
          <FlightRow key={flight.flightNumber} flight={flight} />
        ))}
      </TableBody>
    </Table>
  )
}
