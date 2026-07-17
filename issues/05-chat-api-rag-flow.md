# 05 — Chat API — RAG Flow (embed → pgvector → gemini-3.1-flash-lite → SSE stream)

## What to build

Build the NestJS `ChatModule` that accepts a user query and returns a streamed, cited answer. This is the core intelligence feature of the workspace.

**Flow end-to-end:**
1. Receive a `POST /chat` request with `{ query: string, conversationHistory?: Message[] }` (protected by `AuthGuard`)
2. Embed the query via the `EmbeddingModule` (calls `gemini-embedding-001`, returns a 768-dim vector)
3. Run a pgvector cosine similarity search against `Chunk.embedding` to retrieve the top-5 most relevant chunks
4. Build a prompt containing the system instructions, retrieved chunk content (with source metadata), and the user query
5. Call `GeminiProvider.streamText()` (`gemini-3.1-flash-lite`) — all Gemini calls go through the `LlmProvider` interface, never directly
6. Stream the response tokens to the client via Server-Sent Events (SSE)
7. Alongside the stream, return a `citations` payload: `[{ chunkId, documentTitle, url }]` for every chunk used in context

**LlmModule:** Define the `LlmProvider` interface with `generateText`, `generateStructuredOutput<T>`, and `streamText` methods. Implement `GeminiProvider`. Register both in NestJS as a provider so all modules depend on the interface, not the implementation.

**EmbeddingModule:** Wrap the `gemini-embedding-001` Gemini Embeddings API call. Expose a single `embed(text: string): Promise<number[]>` method used by both the ingestion pipeline and the chat module.

If no relevant chunks are found above a similarity threshold, return a structured "out of domain" response — do not hallucinate an answer.

**Shared:** Add `ChatRequestSchema` and `ChatResponseSchema` Zod types to `libs/shared`.

## Acceptance criteria

- [ ] `POST /chat` with a valid MCP-related query returns a streaming SSE response
- [ ] Response stream contains the answer text followed by a `citations` event with source metadata
- [ ] `POST /chat` with an out-of-domain query returns a structured "I don't have information about that" response — not a hallucinated answer
- [ ] `POST /chat` without a valid auth token returns `401`
- [ ] All Gemini calls go through `LlmProvider` — no direct SDK imports in `ChatModule`
- [ ] `EmbeddingModule.embed()` calls `gemini-embedding-001` and returns a 768-dim array
- [ ] Unit tests for `ChatModule` mock `LlmProvider` — no real Gemini API calls in tests
- [ ] Unit tests for `LlmProvider` interface contract exist
- [ ] `ChatRequestSchema` and `ChatResponseSchema` exist in `libs/shared`
- [ ] Similarity threshold check prevents low-relevance chunks from polluting context

## Blocked by

- `03-ingestion-pipeline.md`

## Status
Pending
