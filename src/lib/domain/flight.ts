export type FlightStatus = 'On Time' | 'Delayed' | 'Cancelled'

export type Flight = {
  flightNumber: string  // "FL-42"
  destination: string
  status: FlightStatus
  gate: string          // "B17"
  terminal: number      // 1–10
  departureTime: string // "HH:mm" 24h
}

// Shape expected from jsonplaceholder.typicode.com/posts.
// Only the three fields we read are declared — the rest are ignored.
export type RawPost = {
  id: number
  userId: number
  title: string
}
