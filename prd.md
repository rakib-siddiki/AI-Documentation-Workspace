# PRD — AI Documentation Workspace (MCP v1)

> **Version:** 1.0
> **Date:** 2026-07-16
> **Status:** Draft — Awaiting Approval
> **Target Users:** React, Next.js, and backend developers learning a specific technology deeply

---

## Problem Statement

Developers who want to learn a specific technology deeply (e.g., Model Context Protocol / MCP) face a fragmented learning experience. Existing resources are spread across official documentation sites, GitHub repositories, README files, and community posts. Generic search tools surface too much noise and lack domain-specific context. There is no unified workspace that:

- Lets a developer **chat with** domain-specific documentation using natural language
- Provides **grounded, cited answers** instead of hallucinated responses
- Auto-saves **notes** tied to specific passages of documentation
- Tracks **learning progress** across topics
- Tests comprehension through **auto-generated quizzes**

Developers end up tab-hopping, losing context, repeating searches, and having no clear sense of what they have actually learned.

---

## Solution

An **open-source, domain-scoped AI documentation workspace** that:

1. **Indexes ONE domain deeply** — MCP (Model Context Protocol) for v1 — ingesting official docs + curated GitHub repos
2. Exposes a **chat interface** where developers ask natural-language questions and receive answers with inline citations linked to exact source documents
3. Provides a **notes panel** for capturing and tagging insights tied to document chunks
4. Tracks **learning progress** across predefined MCP topics (Introduction, Architecture, Building Servers, Building Clients, Transports, Primitives, SDKs)
5. Generates **quiz questions** from topic content via Gemini and records attempt scores

All on **zero recurring cost** — Supabase free tier (Postgres + pgvector + Auth), Gemini API free tier, Vercel free tier (frontend), Render free tier (backend).

---

## Tech Stack (Non-Substitutable)

| Layer | Technology |
|---|---|
| **Monorepo** | **Nx** (Integrated Monorepo) |
| **Frontend** | Next.js (App Router) + TypeScript + **shadcn/ui** + Tailwind CSS |
| **Backend** | NestJS (TypeScript), REST API |
| **ORM** | Prisma |
| **Database** | PostgreSQL + pgvector, hosted on Supabase free tier |
| **Auth** | Supabase Auth |
| **LLM** | Google Gemini API (`gemini-3.1-flash-lite`, streaming SSE, free tier) via internal LlmProvider adapter |
| **Embeddings** | Google Gemini Embeddings API (`gemini-embedding-001`, 768-dim, free tier) |
| **Ingestion** | Node/TypeScript scripts, scheduled via GitHub Actions weekly cron |
| **Hosting** | Frontend on Vercel free tier; Backend on Render free tier |
| **Validation** | Zod (shared between NestJS DTOs and frontend forms) |
| **Testing** | Jest (NestJS default) |
| **UI Library** | shadcn/ui (component-first, Radix UI primitives, semantic Tailwind tokens) |

---

## Nx Monorepo Architecture

### Workspace Layout

```
ai-documentation-workspace/
├── apps/
│   ├── web/                    (Next.js App Router frontend)
│   └── api/                    (NestJS backend)
├── libs/
│   ├── shared/                 (Zod schemas + TypeScript types)
│   ├── ui/                     (shadcn/ui component library)
│   └── data-access/            (typed API client hooks)
├── ingestion/                  (crawler + embedder scripts)
├── prisma/                     (schema + migrations)
├── docker-compose.yml
├── nx.json
├── package.json
└── README.md
```

### Nx Project Tags

| Project | Tags |
|---|---|
| apps/web | type:app, scope:frontend |
| apps/api | type:app, scope:backend |
| libs/shared | type:lib, scope:shared |
| libs/ui | type:lib, scope:frontend |
| libs/data-access | type:lib, scope:frontend |

---

## shadcn/ui Design System

- Initialized with: `npx shadcn@latest init --preset base-nova --monorepo`
- Components installed as source code into `libs/ui/src/components/ui/`
- Semantic color tokens only — never raw Tailwind color values
- Dark mode via CSS variable theming (`[data-theme="dark"]`) — no manual `dark:` overrides
- Chat UI uses `MessageScroller`, `Message`, `Bubble` chat primitives
- Forms use `FieldGroup` + `Field` pattern
- Loading states use `Skeleton` component
- Empty states use `Empty` component

### Component Mapping

| UI Feature | shadcn/ui Components |
|---|---|
| Chat interface | MessageScroller, Message, Bubble, Attachment, Marker |
| Chat input | InputGroup + InputGroupInput + InputGroupAddon |
| Notes panel | Card, Textarea, Badge, Sheet |
| Progress dashboard | Card, Badge, Progress, Tabs, Separator |
| Quiz UI | Card, RadioGroup, Button, Progress, Alert, Dialog |
| Auth forms | FieldGroup, Field, Input, Button |
| Navigation | Sidebar, NavigationMenu, Breadcrumb |
| Feedback / loading | Skeleton, Spinner, sonner (toast) |
| Confirmations | AlertDialog |
| Empty states | Empty |

---

## User Stories

### Authentication

1. As a developer, I want to sign up with my email address, so that I can create a personal workspace
2. As a developer, I want to sign in with my existing account, so that I can access my saved notes, progress, and quiz history
3. As a developer, I want to sign in with Google OAuth, so that I can avoid managing a separate password
4. As a developer, I want to stay signed in across browser sessions, so that I do not have to re-authenticate every visit
5. As a developer, I want to sign out of my account, so that I can secure my workspace on shared machines
6. As a developer, I want to receive a clear error message when login fails, so that I can understand what went wrong

### Chat Interface

7. As a developer, I want to ask a natural-language question about MCP, so that I can get a relevant answer without searching multiple docs pages
8. As a developer, I want to see the answer streamed progressively, so that I do not have to wait for the entire response before reading
9. As a developer, I want to see inline citations for every factual claim in the answer, so that I can verify the source
10. As a developer, I want to click a citation to open the original source document or URL, so that I can read the full context
11. As a developer, I want the chat to remember my conversation history within a session, so that I can ask follow-up questions naturally
12. As a developer, I want the chat to indicate when it is retrieving context, so that I know the system is working
13. As a developer, I want to clear my chat history, so that I can start a fresh conversation
14. As a developer, I want to see a message when my question is out-of-domain, so that I am not misled by a hallucinated answer
15. As a developer, I want to attach a note to any cited chunk directly from the chat, so that I can capture insights in context
16. As a developer, I want to copy any chat response to my clipboard, so that I can paste it into my own notes or code editor
17. As a developer, I want to ask questions specifically about Building an MCP Server, so that I can get focused guidance on that first-class topic
18. As a developer, I want to ask questions specifically about Building an MCP Client, so that I can get focused guidance on that first-class topic

### Notes

19. As a developer, I want to create a new note from the notes panel, so that I can capture free-form thoughts while learning
20. As a developer, I want to tag a note with one or more topic labels, so that I can organize notes by subject
21. As a developer, I want to edit an existing note, so that I can refine my understanding over time
22. As a developer, I want to delete a note I no longer need, so that I can keep my workspace tidy
23. As a developer, I want to link a note to a specific document chunk, so that it retains the source context
24. As a developer, I want to view all my notes sorted by creation date, so that I can review recent captures first
25. As a developer, I want to filter notes by tag, so that I can focus on a specific topic area
26. As a developer, I want to search my notes by keyword, so that I can find a note when I remember what I wrote
27. As a developer, I want to see a note linked source chunk inline, so that I can read the original passage without switching views
28. As a developer, I want notes to auto-save as I type, so that I do not lose content on accidental navigation

### Progress Tracking

29. As a developer, I want to see a dashboard of all MCP topics, so that I can get a bird's-eye view of what I have covered
30. As a developer, I want to see each topic status — Not Started, In Progress, or Done — so that I know where I stand
31. As a developer, I want to manually mark a topic as In Progress or Done, so that I have control over my progress state
32. As a developer, I want the system to automatically move a topic to In Progress when I ask a chat question about it, so that progress is tracked passively
33. As a developer, I want to see when I last interacted with a topic, so that I know when to revisit it
34. As a developer, I want Building an MCP Server and Building an MCP Client to be prominently featured in the dashboard, so that I focus on the most practical skills first
35. As a developer, I want to see my overall completion percentage, so that I have a motivating sense of total progress
36. As a developer, I want to reset a topic status back to Not Started, so that I can redo it intentionally
37. As a developer, I want the progress data to persist across sessions, so that I can pick up where I left off

### Quiz

38. As a developer, I want to start a quiz for a specific topic, so that I can test my understanding on demand
39. As a developer, I want to see multiple-choice questions generated from the actual topic documentation, so that I am tested on real content
40. As a developer, I want to answer one question at a time and navigate forward, so that I can focus on each question in turn
41. As a developer, I want to see my score at the end of the quiz, so that I can evaluate how well I understand the topic
42. As a developer, I want to see which questions I got wrong and what the correct answer was, so that I can learn from mistakes
43. As a developer, I want my quiz attempts and scores to be stored, so that I can track improvement over time
44. As a developer, I want to retake a quiz as many times as I want, so that I can drill until I am confident
45. As a developer, I want the quiz to be generated fresh each time, so that I am not just memorizing the same questions
46. As a developer, I want to see a summary of all past quiz attempts for a topic, so that I can see my score trajectory
47. As a developer, I want quizzes prioritized for Building an MCP Server and Building an MCP Client, so that I focus on the highest-value skills first

### Data Ingestion (Maintainer)

48. As a maintainer, I want the ingestion pipeline to crawl the official MCP docs site on a weekly schedule, so that content stays current
49. As a maintainer, I want each page tagged with its relevant MCP topic on ingestion, so that retrieval and progress tracking are topic-aware
50. As a maintainer, I want the pipeline to pull content from curated MCP GitHub repos (spec, SDKs, example servers), so that developer-facing code examples are indexed
51. As a maintainer, I want the pipeline to skip unchanged documents using a content-hash check, so that re-embedding is not wasteful
52. As a maintainer, I want chunks created with 300-800 token size and overlap, so that semantic context is preserved during retrieval
53. As a maintainer, I want all vector embeddings stored in the Chunk.embedding column via pgvector, so that similarity search works at query time
54. As a maintainer, I want the GitHub Actions workflow to run the ingestion pipeline on a weekly cron, so that no manual intervention is needed
55. As a maintainer, I want to be able to trigger the ingestion pipeline manually, so that I can re-index immediately after a major docs update
56. As a maintainer, I want to see a log of the last crawl per source, so that I can verify the pipeline ran successfully

### General Navigation

57. As a developer, I want a persistent sidebar showing Chat, Notes, Progress, and Quiz sections, so that I can switch between features without losing my place
58. As a developer, I want the interface to support dark mode, so that I can use it comfortably in low-light environments
59. As a developer, I want the app to be responsive on a laptop screen, so that I can use it as a side panel while coding
60. As a developer, I want the app to load quickly, so that it does not slow down my learning workflow
61. As a developer, I want meaningful loading skeletons while data is fetching, so that the UI feels responsive
62. As a developer, I want clear error states with retry actions, so that transient failures do not block my workflow

---

## Implementation Decisions

### 1. Monorepo — Nx Integrated Monorepo

- Use Nx Integrated Monorepo over plain npm/pnpm workspaces to enable `nx affected` in CI, enforced boundary constraints, and shared TypeScript path aliases.
- Override from original spec: the spec suggested "npm/pnpm workspaces, not a heavy tool." Nx is used because the user explicitly requested it and it provides meaningful CI savings and boundary enforcement.

### 2. Frontend — Next.js App Router in Nx

- `apps/web` generated with `nx g @nx/next:app web`
- App Router routes: `app/(auth)/login`, `app/(dashboard)/chat`, `app/(dashboard)/notes`, `app/(dashboard)/progress`, `app/(dashboard)/quiz/[topicId]`
- RSC used for data-fetching pages; `"use client"` applied only to interactive components
- `libs/ui` houses the shared shadcn/ui component library
- `libs/data-access` contains typed API client hooks (SWR or React Query)
- `libs/shared` holds all Zod schemas and TypeScript interfaces

### 3. UI — shadcn/ui

- Initialized: `npx shadcn@latest init --preset base-nova --monorepo`
- Chat UI uses `MessageScroller` / `Message` / `Bubble` — no hand-rolled scroll containers
- Form layouts use `FieldGroup` + `Field` — never raw `div` with `space-y-*`
- All components use semantic Tailwind tokens — never raw color values

### 4. Backend — NestJS Modules

| Module | Responsibility |
|---|---|
| AuthModule | Supabase Auth JWT validation, AuthGuard |
| ChatModule | Query embedding + pgvector search + Gemini call + SSE stream |
| NotesModule | CRUD for Note entities, optional chunk linking |
| ProgressModule | CRUD for Progress per (userId, topicId), status transitions |
| QuizModule | Generate questions via Gemini, store QuizAttempt |
| LlmModule | LlmProvider interface + GeminiProvider implementation |
| EmbeddingModule | Wrap Gemini Embeddings API (`gemini-embedding-001`) for document and query embedding |

### 5. LLM Adapter Interface

All Gemini calls go through a single LlmProvider interface. No direct SDK calls in ChatModule or QuizModule. This enables a future provider swap without touching business logic:

- `generateText(prompt, context): Promise<string>`
- `generateStructuredOutput<T>(prompt, zodSchema): Promise<T>`
- `streamText(prompt, context): AsyncIterable<string>`

### 6. Data Model (Prisma — exact shape, no v1 deviations)

- User: id, email, createdAt
- Source: id, type ("docs" | "github"), url, lastCrawledAt, contentHash
- Document: id, sourceId, title, url, rawText, chunkCount
- Chunk: id, documentId, content, embedding vector(768), tokenCount
- Note: id, userId, chunkId (nullable), content, tags String[], createdAt
- Topic: id, name, domain
- Progress: id, userId, topicId, status ("not_started" | "in_progress" | "done"), lastTouchedAt
- QuizAttempt: id, userId, topicId, score, answers Json, createdAt

### 7. Chat RAG Flow

1. User query embedded via Gemini Embeddings API — `gemini-embedding-001` (768-dim)
2. pgvector similarity search — top-5 Chunk rows
3. Build prompt with retrieved chunks as context
4. Call GeminiProvider.streamText() — stream tokens via SSE
5. Frontend MessageScroller handles streaming follow automatically
6. Citations returned as structured metadata alongside the stream

### 8. Ingestion Pipeline

- Standalone Node/TypeScript scripts in `ingestion/` (not part of the NestJS app)
- GitHub Actions weekly cron: `0 2 * * 0`
- Steps: Crawl → Parse → Chunk (300–800 tokens, 50-token overlap) → Embed via `gemini-embedding-001` → Upsert (content-hash gating)
- Curated MCP sources seeded explicitly (not generic crawl)
- Priority topics: "Building an MCP Server", "Building an MCP Client"

### 9. Authentication

- Supabase Auth for sign-up/sign-in (email + Google OAuth)
- `@supabase/ssr` for session management in Next.js App Router (cookie-based)
- NestJS AuthGuard validates Supabase JWT on all protected routes
- All protected routes require `Authorization: Bearer <token>`

### 10. Nx Boundary Rules (nx.json)

- scope:frontend libs may only depend on scope:frontend or scope:shared
- scope:backend libs may only depend on scope:backend or scope:shared
- type:app may only depend on type:lib

### 11. Deployment (Zero Cost)

| Layer | Service | Tier |
|---|---|---|
| Frontend | Vercel | Free |
| Backend | Render (Node) | Free |
| Database | Supabase Postgres + pgvector | Free |
| Auth | Supabase Auth | Free |
| LLM | Gemini API (`gemini-3.1-flash-lite`, streaming SSE) | Free |
| Embeddings | Gemini Embeddings API (`gemini-embedding-001`, 768-dim) | Free |
| Ingestion | GitHub Actions | Free |

### 12. TypeScript Conventions

- Strict mode everywhere (`"strict": true`)
- No hardcoded secrets — environment variables only
- Zod schemas are single source of truth for runtime validation and compile-time types
- Shared schemas in `libs/shared` consumed by both NestJS and Next.js

---

## Testing Decisions

### What Makes a Good Test

- Test external behavior (what a module returns given inputs), not implementation details
- Each test runs independently — no shared mutable state between cases
- Tests serve as living documentation of the module contract

### Modules to Test

| Module | Test Type | Priority |
|---|---|---|
| LlmProvider interface contract | Unit | P0 |
| ChatModule RAG flow | Unit + Integration | P0 |
| AuthGuard JWT validation | Unit | P0 |
| NotesModule CRUD | Unit | P1 |
| ProgressModule status transitions | Unit | P1 |
| QuizModule generation + storage | Unit | P1 |
| Ingestion chunking logic | Unit | P1 |
| Shared Zod schemas | Unit | P1 |
| data-access API client | Integration | P2 |

### Conventions

- All Jest tests adjacent to source file (`*.spec.ts`)
- No tests make real Gemini API calls — mock LlmProvider in all module tests
- Each NestJS module ships at least one `describe` block covering the happy path before phase advancement

---

## Out of Scope (v1)

- Multi-domain support — architecture allows it later, no UI/config for domain switching
- Multi-tenant / team workspaces — single-user only
- Real-time doc sync — weekly re-crawl is sufficient
- Any paid API integration — Gemini free tier only
- Local/self-hosted LLM — Gemini API only
- Spaced-repetition scheduling algorithms
- Mobile-native app
- Admin dashboard for managing sources
- Document upload by users
- Collaborative notes

---

## Build Phases

| Phase | Deliverable |
|---|---|
| Phase 1 | Nx workspace scaffold, Prisma schema, docker-compose, env scaffolding |
| Phase 2 | Ingestion pipeline (crawl, chunk, embed, upsert), GitHub Actions cron |
| Phase 3 | NestJS REST API — Auth, Chat, Notes, Progress, Quiz modules |
| Phase 4 | Next.js frontend — Chat UI, Notes panel, Progress dashboard, Quiz UI |
| Phase 5 | Deployment — Vercel + Render + Supabase, README setup guide |

Each phase must be complete with passing tests before advancing to the next.

---

## Further Notes

- README must include the Non-Goals section verbatim so external contributors know what NOT to implement
- shadcn/ui feature components live in `libs/ui/src/components/features/` (e.g., ChatMessage, QuizCard, TopicProgressCard)
- Layout components live in `apps/web/src/components/layouts/`
- `cn()` utility imported from `libs/ui/src/lib/utils`
- Icon library: `lucide-react` (shadcn/ui default)

---

*Generated from conversation context and antigravity-prompt.md spec file.*
