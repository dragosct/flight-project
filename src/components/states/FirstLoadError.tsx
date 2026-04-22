type Props = {
  error: Error
  onRetry: () => void
}

export function FirstLoadError({ error, onRetry }: Props) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="max-w-sm space-y-4 text-center">
        <h1 className="text-lg font-semibold">Could not load flights</h1>
        <p className="text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={onRetry}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
