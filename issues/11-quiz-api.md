# 11 — Quiz API — Gemini Question Generation + QuizAttempt Storage

## What to build

Build the NestJS `QuizModule` that generates multiple-choice quiz questions from a topic's document chunks using `gemini-3.1-flash-lite` structured output, then stores attempt scores.

**Endpoints (all protected by `AuthGuard`):**
- `POST /quiz/:topicId/generate` — retrieve the top chunks for the topic, call `LlmProvider.generateStructuredOutput<QuizQuestion[]>()` to produce 5 multiple-choice questions, return them (not stored — generated fresh each call)
- `POST /quiz/:topicId/attempt` — accept the user's answers `{ answers: { questionIndex: number, selectedOption: number }[] }`, score them server-side, persist a `QuizAttempt` row with `score` and `answers` JSON, return the scored result with correct answers revealed
- `GET /quiz/:topicId/attempts` — return all `QuizAttempt` records for the user on a given topic, sorted by `createdAt` descending

**Question generation:** All Gemini calls go through `LlmProvider.generateStructuredOutput<T>()` — no direct SDK calls. The prompt instructs Gemini to return a JSON array matching:

```typescript
// From PRD — encodes the structured output shape
type QuizQuestion = {
  question: string;
  options: [string, string, string, string]; // exactly 4 options
  correctIndex: number; // 0–3
  explanation: string;
};
```

Validate the Gemini response against this schema (Zod) before returning it. If validation fails, retry once before returning a `503`.

**Scoring:** Done entirely server-side — the client never receives `correctIndex` until after submitting answers.

**Shared:** Add `QuizQuestionSchema`, `QuizAttemptRequestSchema`, and `QuizAttemptResponseSchema` Zod types to `libs/shared`.

## Acceptance criteria

- [ ] `POST /quiz/:topicId/generate` returns 5 valid multiple-choice questions with 4 options each
- [ ] Questions are generated from the topic's actual document chunks — not generic MCP knowledge
- [ ] `correctIndex` is NOT included in the generate response (only returned after attempt submission)
- [ ] `POST /quiz/:topicId/attempt` scores the answers server-side and returns results with correct answers and explanations
- [ ] A `QuizAttempt` row is persisted with `score`, `answers` JSON, and `createdAt`
- [ ] `GET /quiz/:topicId/attempts` returns all past attempts for the user, newest first
- [ ] All Gemini calls go through `LlmProvider` — no direct SDK imports in `QuizModule`
- [ ] Gemini response is validated with Zod before being returned; retries once on failure
- [ ] All endpoints return `401` without a valid auth token
- [ ] Unit tests mock `LlmProvider` — no real Gemini calls in tests
- [ ] `QuizQuestionSchema` and `QuizAttemptResponseSchema` exist in `libs/shared`

## Blocked by

- `05-chat-api-rag-flow.md`
- `09-progress-api.md`

## Status
Pending
