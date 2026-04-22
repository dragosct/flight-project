type Props = {
  lastUpdated: Date | null
}

export function StaleBanner({ lastUpdated }: Props) {
  const time = lastUpdated?.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-md border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200"
    >
      {time
        ? `Refresh failed — showing data last updated at ${time}`
        : 'Refresh failed — data may be outdated'}
    </div>
  )
}
