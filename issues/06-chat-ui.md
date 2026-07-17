# 06 — Chat UI — MessageScroller + Streaming Citations

## What to build

Build the chat interface in `app/(dashboard)/chat` — the primary user-facing feature. The UI connects to the Chat API SSE stream and renders answers progressively with inline citations.

**Layout:** A full-height split view. The main area is the chat conversation. A collapsible right panel shows the notes drawer (placeholder for issue #08). The persistent `Sidebar` (shadcn/ui) provides navigation to Chat, Notes, Progress, Quiz.

**Chat conversation:** Use shadcn/ui `MessageScroller` as the scroll container — it handles streaming follow, scroll anchoring, and the jump-to-latest button automatically. Each exchange renders as a `Message` row. The assistant's answer renders inside a `Bubble`. Do not hand-roll a scroll container or a `useStickToBottom` hook.

**Streaming:** Connect to the `POST /chat` SSE endpoint. Render tokens as they arrive inside the active `Bubble`. On stream end, render the citations list below the bubble — each citation is a clickable link opening the source URL in a new tab.

**Input area:** Use `InputGroup` + `InputGroupInput` + `InputGroupAddon` (send button with a `SendIcon` via `data-icon`). Disable the input while a response is streaming.

**Loading state:** Show a `Skeleton` bubble while waiting for the first token.

**Out-of-domain response:** Render as a normal `Bubble` styled with the `Alert` semantic — no special error UI needed.

**Clear conversation:** A button in the header clears local conversation state (client-side only — no server persistence of history in v1).

**Copy response:** Each assistant `Bubble` has a copy-to-clipboard icon button.

**Attach note from citation:** Each citation item has a "Save as note" button — clicking it opens a pre-filled note creation sheet (calls Notes API from issue #07 once it exists; wire up after #07 lands).

**Auth:** All API calls include the Supabase session token from `@supabase/ssr`.

## Acceptance criteria

- [ ] User can type a question and receive a streamed answer in the chat UI
- [ ] Tokens appear progressively — the bubble updates as the stream arrives
- [ ] Citations appear below the answer bubble after streaming completes, each linking to the source URL
- [ ] Input is disabled while a response is streaming; re-enabled on completion
- [ ] A `Skeleton` bubble appears while waiting for the first token
- [ ] "Clear conversation" button resets the chat to the empty state
- [ ] Each assistant bubble has a working copy-to-clipboard button
- [ ] Out-of-domain response renders in the chat without crashing the UI
- [ ] `MessageScroller` (shadcn/ui) is used — no hand-rolled scroll container
- [ ] Sidebar navigation renders and links to Chat, Notes, Progress, Quiz routes
- [ ] UI renders correctly in both light and dark mode
- [ ] `Skeleton` loading states shown for initial page load (no layout shift)

## Blocked by

- `02-supabase-auth.md`
- `05-chat-api-rag-flow.md`

## Status
Pending
