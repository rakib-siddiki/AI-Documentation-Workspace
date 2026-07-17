# 08 — Notes UI — Panel with Tag Filter, Keyword Search, Inline Source

## What to build

Build the notes experience in `app/(dashboard)/notes`. Users can view, create, edit, tag, filter, search, and delete notes. When a note is linked to a document chunk, the source passage is shown inline.

**Notes list:** A scrollable list of `Card` components, each showing the note content (truncated), its tags as `Badge` elements, creation date, and an edit/delete action menu (`DropdownMenu`). Sorted newest first. A `Separator` divides the list header from the entries.

**Tag filter:** A `ToggleGroup` above the list allows selecting one tag to filter by. Selecting a tag calls `GET /notes?tag=<tag>`. Deselecting shows all notes.

**Keyword search:** An `Input` with a search icon filters notes by keyword (`GET /notes?q=<term>`). Debounced to avoid excessive API calls.

**Create note:** A `Button` in the header opens a `Sheet` (side panel) containing a `Textarea` for content, a tag input field (comma-separated, rendered as `Badge` pills), and a save button. Notes auto-save as a draft in local state while the sheet is open.

**Edit note:** Clicking a note card opens the same `Sheet` pre-filled with existing content and tags. Saving calls `PATCH /notes/:id`.

**Delete note:** The action menu on each card has a "Delete" option that triggers an `AlertDialog` confirmation before calling `DELETE /notes/:id`.

**Inline source chunk:** When a note has a linked chunk, a collapsible `Collapsible` section below the note content renders the original passage text, document title, and a link to the source URL.

**Save from chat:** The "Save as note" button on a chat citation opens this same `Sheet` pre-filled with the chunk context and source URL. Wires up to `POST /notes` with the `chunkId` from the citation.

**Empty state:** Use the `Empty` component when no notes exist.

**Loading state:** Use `Skeleton` cards while fetching.

## Acceptance criteria

- [ ] Notes list displays all user notes, newest first
- [ ] Clicking a tag `Badge` in the `ToggleGroup` filters the list to that tag
- [ ] Typing in the search input filters notes by keyword (debounced)
- [ ] "New Note" button opens a `Sheet` with a `Textarea` and tag input
- [ ] Saving a new note adds it to the list without a full page reload
- [ ] Editing a note opens the `Sheet` pre-filled and saves changes on submit
- [ ] Deleting a note shows an `AlertDialog` and removes the note on confirm
- [ ] A note linked to a chunk shows the source passage inline in a collapsible section
- [ ] Empty state renders the `Empty` component when no notes exist
- [ ] `Skeleton` cards shown while notes are loading
- [ ] UI renders correctly in light and dark mode
- [ ] "Save as note" from the chat citation panel pre-fills the note sheet with chunk context

## Blocked by

- `02-supabase-auth.md`
- `07-notes-api.md`

## Status
Pending
