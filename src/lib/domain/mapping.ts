import type { Flight, FlightStatus, RawPost } from './flight'

export function mapPostToFlight(post: RawPost): Flight {
  // First departure at 06:00; each subsequent id adds 5 minutes.
  // Modulo a day so ids past midnight still produce a valid HH:mm.
  const minutes = (6 * 60 + post.id * 5) % (24 * 60)
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  // id % 7 → all three statuses show up
  const b = post.id % 7
  const status: FlightStatus = b < 4 ? 'On Time' : b < 6 ? 'Delayed' : 'Cancelled'

  return {
    flightNumber: `FL-${post.id}`,
    destination: post.title,
    status,
    gate: `${'ABCDE'.charAt(post.id % 5)}${((post.id * 7) % 30) + 1}`,
    terminal: post.userId,
    departureTime: `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`,
  }
}
