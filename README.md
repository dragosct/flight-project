## Flight Status Board

A small React flight status board built for the AirportLabs frontend interview. Pulls 100 posts from `jsonplaceholder.typicode.com/posts`, maps them deterministically to flights, groups them by terminal, and lets you filter by status. Auto-refreshes every 30 seconds.

## Getting started

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test
```

## What it does

- Fetches 100 posts, maps each to a `Flight` via deterministic function (same post ID always yields the same flight shape).
- Groups flights by terminal with a strategy object, adding an "airline" grouping is one union member plus one record entry.
- Filters by status with registry, adding a new filter dimension is one predicate plus one UI control, no state-shape change.
- Renders five UI states derived from one state object: initial loading, loaded, first-load error, stale (refresh failed, last-good data visible), refreshing.
- Manual refresh button, auto-refresh every 30 s, and a switch in the header that simulates a failed next refresh — used to demonstrate the stale and first-load-error states on demand.

## Testing

Two tests on `useFlights`:

1. `tests/useFlights.race.test.ts` — two overlapping refreshes; the later one resolves first; the earlier one's late arrival must not overwrite already-committed state.
2. `tests/useFlights.staleOnError.test.ts` — a successful refresh followed by a failing one. Asserts `data` and `lastUpdated` are the **same references** afterward (not just structurally equal) — proves the hook didn't touch them on failure.

I picked the tests, not the AI these two are the pieces you can't test manually — the race guard and the stale-on-error reference preservation are easy to break in a refactor. Pure functions and component rendering I skipped on purpose, they're obvious on read.

One small correction I made on the AI's first pass:

- The stale-on-error test originally used `toEqual` for `data` and `lastUpdated`. I swapped it for `toBe`, the whole point of the test is to prove those references weren't touched, and `toEqual` would pass even if a refactor rebuilt the array.

## AI usage

Architecture was a mix between me and the AI before any code was written — state shape, two-guard race handling, strategy/predicate registries, five derived UI states, dev failure switch all came out of that discussion. AI then implemented against the plan; I reviewed every components and file.

**Where I worked:**

- Architecture and planning (shared with the AI, final calls were mine).
- Components: `FlightGroup`, `FlightRow`, `FlightTable`, `StatusBadge`, `StatusFilter`, `FirstLoadError`, `InitialLoadingSkeleton`.
- Code review and sign-off.

**Shared (me + AI):**

- `FlightBoard.tsx` — AI drafted the initial code, I rewrote the pipeline to decouple filter and grouping into two separate `useMemo`s with `groupBy` parameterized.
- `useFlights.ts` — AI wrote the first pass, but I went through this one line by line. It's the brain of the app (race guards, abort, stale-on-error, polling, cleanup).

**Where the AI worked:**

- `src/lib/domain/`, `src/lib/api/`, `src/lib/grouping/`, `src/lib/filtering/`
- `src/components/states/StaleBanner` and `BoardHeader`
- `src/components/ui/` (shadcn primitives)
- First drafts of both tests.

**Corrections during review:**

- Fused `useMemo` for filter + group in `FlightBoard` — split into two memos.
- Fail-switch drifted between React state and the module-level flag — fixed with `useSyncExternalStore` + subscribe/notify in `client.ts`.
- `toEqual` → `toBe` on the stale-on-error test.
- Small layout polish on `<thead>` / `<tbody>` alignment.

## What I would change with more time

- **Reset the auto-refresh timer after a manual click.** The interval ticks on wall clock, so a click at 29s triggers another fetch at 30s. Harmless thanks to the guards, just wasteful. A self-rescheduling `setTimeout` at the end of each refresh would fix it.
- **Sortable columns.** Click the header, sort. Just a `useState` inside `FlightTable`, no prop drilling. Not in the brief.
- **More filter dimensions.** Airline, terminal, departure time, etc. The predicate registry makes this easy to add, just a new predicate and a new UI control.
- **Search by destination or flight number.** A simple input above the filter chips. Would pair well with the existing predicate registry.
- **Per-status counts in the filter chips.** "On Time (57)", "Delayed (29)", "Cancelled (14)" — gives the user a reason to click before they click.
- **Relative "updated 12s ago" timestamp.** The HH:mm:ss format is fine but less useful at a glance. Would refresh the label every few seconds with `useEffect` + a small interval.
- **Persist the active filter in the URL.** So a page refresh or shared link keeps the current view instead of resetting to "all".
- **Design polish.** The UI is functional but not beautiful. A designer's touch on layout, typography, colors, and the status badges would go a long way.
- and more..
