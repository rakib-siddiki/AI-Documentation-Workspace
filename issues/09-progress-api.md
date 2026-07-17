# 09 — Progress API — Topic CRUD + Status Transitions

## What to build

Build the NestJS `ProgressModule` that lets authenticated users read and update their learning progress across MCP topics.

**Endpoints (all protected by `AuthGuard`):**
- `GET /topics` — list all `Topic` rows (seeded by the ingestion pipeline); includes each topic's current `Progress` status for the authenticated user (defaults to `not_started` if no record exists yet)
- `GET /progress` — list all `Progress` records for the authenticated user
- `GET /progress/summary` — return overall completion stats: `{ total: number, done: number, inProgress: number, notStarted: number, percentage: number }`
- `PATCH /progress/:topicId` — upsert the user's progress for a topic with `{ status: "not_started" | "in_progress" | "done" }`, updating `lastTouchedAt` to now
- `POST /progress/:topicId/touch` — mark a topic as `in_progress` if currently `not_started` (idempotent); used internally by the Chat API when a relevant topic is detected in a query

All status transitions are valid in any direction — a user can reset a topic back to `not_started`.

**Chat integration:** The `ChatModule` calls `POST /progress/:topicId/touch` whenever the retrieved chunks for a query belong to a known topic. This drives passive progress tracking without user action.

**Shared:** Add `ProgressStatusSchema`, `UpdateProgressSchema`, and `ProgressSummarySchema` Zod types to `libs/shared`.

## Acceptance criteria

- [ ] `GET /topics` returns all topics with the current user's status on each
- [ ] Topics seeded by the ingestion pipeline appear in `GET /topics`
- [ ] "Building an MCP Server" and "Building an MCP Client" appear in the list
- [ ] `PATCH /progress/:topicId` with `{ status: "done" }` updates the record and `lastTouchedAt`
- [ ] `PATCH /progress/:topicId` with `{ status: "not_started" }` resets the topic (any → not_started allowed)
- [ ] `POST /progress/:topicId/touch` moves `not_started` → `in_progress`; is idempotent if already `in_progress` or `done`
- [ ] `GET /progress/summary` returns correct counts and percentage
- [ ] All endpoints return `401` without a valid auth token
- [ ] Unit tests cover all status transitions and the touch idempotency rule
- [ ] `ProgressStatusSchema` and `UpdateProgressSchema` exist in `libs/shared`

## Blocked by

- `02-supabase-auth.md`

## Status
Pending
