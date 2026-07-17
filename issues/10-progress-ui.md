# 10 — Progress UI — Topic Dashboard with Completion Percentage

## What to build

Build the progress dashboard at `app/(dashboard)/progress`. Users see all MCP topics as cards with their current status, an overall completion percentage, and controls to manually update status.

**Header summary:** A `Progress` bar (shadcn/ui) showing the overall completion percentage derived from `GET /progress/summary`. Next to it, three `Badge` counts: Done, In Progress, Not Started.

**Topic grid:** A responsive grid of `Card` components, one per topic. Each card shows:
- Topic name as `CardTitle`
- Current status as a `Badge` (color-coded via variant: `default` = done, `secondary` = in_progress, `outline` = not_started)
- `lastTouchedAt` formatted as a relative time ("3 days ago") in `CardDescription`
- A `DropdownMenu` action button to manually set status to any of the three values

**Priority topics:** "Building an MCP Server" and "Building an MCP Client" cards appear first in the grid (pinned to the top), visually distinguished with a subtle accent border or `Badge` labeled "Start here".

**Status update:** Selecting a status from the card's `DropdownMenu` calls `PATCH /progress/:topicId` and optimistically updates the card's `Badge` without a full refetch.

**Passive progress:** When a user returns to this page after a chat session, topics touched during chat should already show `in_progress` (handled server-side by the Chat API's touch endpoint).

**Loading state:** Use `Skeleton` cards while fetching.

**Empty state:** If no topics exist yet (ingestion hasn't run), show an `Alert` with an informational message — use `Alert` component, not a custom div.

## Acceptance criteria

- [ ] Progress dashboard shows all topics from `GET /topics`
- [ ] Overall completion `Progress` bar reflects the correct percentage
- [ ] Three status `Badge` counts (Done, In Progress, Not Started) are accurate
- [ ] "Building an MCP Server" and "Building an MCP Client" appear first in the grid
- [ ] Each topic card shows its current status `Badge` and `lastTouchedAt` relative time
- [ ] Selecting a new status from the card `DropdownMenu` updates the card optimistically
- [ ] Topics touched passively during a chat session show `in_progress` on next visit
- [ ] `Skeleton` cards shown while topics are loading
- [ ] Empty/pre-ingestion state shows an `Alert` — not a blank screen
- [ ] UI renders correctly in light and dark mode

## Blocked by

- `02-supabase-auth.md`
- `09-progress-api.md`

## Status
Pending
