# 07 — Notes API — CRUD + Chunk Linking

## What to build

Build the NestJS `NotesModule` that gives authenticated users full CRUD control over their notes, with optional linking to a specific document chunk.

**Endpoints (all protected by `AuthGuard`):**
- `POST /notes` — create a note (`content`, `tags[]`, optional `chunkId`)
- `GET /notes` — list the authenticated user's notes, sorted by `createdAt` descending; support `?tag=` and `?q=` (keyword search on `content`) query params
- `GET /notes/:id` — get a single note (must belong to the requesting user)
- `PATCH /notes/:id` — update `content` and/or `tags`
- `DELETE /notes/:id` — delete a note (must belong to the requesting user)

When a `chunkId` is supplied on create/update, include the linked `Chunk` (with its parent `Document.title` and `Document.url`) in `GET` responses so the frontend can render the source passage inline.

Ownership enforcement: a user can only read, update, or delete their own notes — return `403` for cross-user access attempts.

**Shared:** Add `CreateNoteSchema`, `UpdateNoteSchema`, and `NoteResponseSchema` Zod types to `libs/shared`.

```typescript
// From PRD — encodes the shape decision
const CreateNoteSchema = z.object({
  content: z.string().min(1).max(10000),
  tags: z.array(z.string()).max(10),
  chunkId: z.string().uuid().optional(),
});
```

## Acceptance criteria

- [ ] `POST /notes` creates a note and returns the created entity
- [ ] `GET /notes` returns the authenticated user's notes, newest first
- [ ] `GET /notes?tag=mcp-server` filters notes to the given tag
- [ ] `GET /notes?q=transport` returns notes whose content contains the keyword
- [ ] `GET /notes/:id` returns the note with linked chunk data (title + url) when `chunkId` is set
- [ ] `PATCH /notes/:id` updates content and tags; returns the updated entity
- [ ] `DELETE /notes/:id` removes the note; returns `204`
- [ ] All endpoints return `401` without a valid auth token
- [ ] `GET/PATCH/DELETE /notes/:id` on another user's note returns `403`
- [ ] `CreateNoteSchema`, `UpdateNoteSchema`, `NoteResponseSchema` are in `libs/shared`
- [ ] Unit tests cover CRUD happy paths and ownership enforcement

## Blocked by

- `02-supabase-auth.md`

## Status
Pending
