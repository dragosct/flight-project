import { useMemo, useState } from 'react'
import type { FlightStatus } from '@/lib/domain/flight'
import { applyFilters } from '@/lib/filtering/predicates'
import type { ActiveFilters } from '@/lib/filtering/types'
import { groupingStrategies } from '@/lib/grouping/strategies'
import type { GroupKey } from '@/lib/grouping/types'
import { useFlights } from '@/hooks/useFlights'
import { BoardHeader } from './BoardHeader'
import { FlightGroup } from './FlightGroup'
import { StatusFilter } from './StatusFilter'
import { FirstLoadError } from './states/FirstLoadError'
import { InitialLoadingSkeleton } from './states/InitialLoadingSkeleton'
import { StaleBanner } from './states/StaleBanner'

export function FlightBoard() {
  const { data, lastUpdated, isRefreshing, error, refresh } = useFlights()
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({})

  const isFirstLoad = data === null && isRefreshing
  const isFirstLoadError = data === null && error !== null && !isRefreshing
  const isStale = data !== null && error !== null && !isRefreshing

  const groupBy: GroupKey = 'terminal' // we can add more grouping here later

  const filtered = useMemo(
    () => (data ? applyFilters(data, activeFilters) : []),
    [data, activeFilters],
  )

  const groups = useMemo(
    () => groupingStrategies[groupBy].groupBy(filtered),
    [filtered, groupBy],
  )

  function handleStatusFilter(value: FlightStatus | 'all') {
    setActiveFilters((prev) => {
      if (value === 'all') {
        const { status: _, ...rest } = prev
        return rest
      }
      return { ...prev, status: value }
    })
  }

  if (isFirstLoad) return <InitialLoadingSkeleton />
  if (isFirstLoadError && error) return <FirstLoadError error={error} onRetry={refresh} />

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <BoardHeader
          lastUpdated={lastUpdated}
          isRefreshing={isRefreshing}
          onRefresh={refresh}
        />
        {isStale && <StaleBanner lastUpdated={lastUpdated} />}
        <StatusFilter
          activeStatus={(activeFilters.status as FlightStatus | undefined) ?? 'all'}
          onChange={handleStatusFilter}
        />
        {groups.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No flights match the current filter.
          </p>
        ) : (
          groups.map((group) => <FlightGroup key={group.key} group={group} />)
        )}
      </div>
    </div>
  )
}
