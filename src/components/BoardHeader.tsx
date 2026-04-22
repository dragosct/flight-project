import { useSyncExternalStore } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  getFailureMode,
  setFailureMode,
  subscribeFailureMode,
} from '@/lib/api/client'

type Props = {
  lastUpdated: Date | null
  isRefreshing: boolean
  onRefresh: () => void
}

export function BoardHeader({ lastUpdated, isRefreshing, onRefresh }: Props) {
  const failureMode = useSyncExternalStore(
    subscribeFailureMode,
    getFailureMode,
    getFailureMode,
  )
  const failOnNext = failureMode === 'always-next'

  function handleFailToggle(checked: boolean) {
    setFailureMode(checked ? 'always-next' : 'never')
  }

  const timestamp = lastUpdated
    ? lastUpdated.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : null

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Flight Status</h1>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {timestamp ? (
            <>
              Last updated{' '}
              <time dateTime={lastUpdated!.toISOString()}>{timestamp}</time>
            </>
          ) : (
            'Never updated'
          )}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <Switch
            checked={failOnNext}
            onCheckedChange={handleFailToggle}
            aria-label="Simulate next refresh failure"
          />
          Fail next refresh
        </label>

        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw
            className={isRefreshing ? 'animate-spin' : undefined}
            aria-hidden
          />
          {isRefreshing ? 'Refreshing…' : 'Refresh'}
        </Button>
      </div>
    </header>
  )
}
