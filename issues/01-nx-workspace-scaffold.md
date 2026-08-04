# 01 — Nx Workspace Scaffold + Prisma Schema + Supabase Database Setup

## What to build

Bootstrap the entire monorepo skeleton so every subsequent slice has a working foundation to build on. This is the only slice with no blockers and must land first.

Set up the Nx Integrated Monorepo with four projects: `apps/web` (Next.js App Router), `apps/api` (NestJS), `libs/shared` (Zod schemas + TypeScript types), `libs/ui` (shadcn/ui component library), and `libs/data-access` (typed API client hooks). Configure project boundary rules (scope:frontend / scope:backend / scope:shared tags) in `nx.json` so cross-layer imports are caught at lint time.

Initialize Prisma with the exact data model from the PRD (User, Source, Document, Chunk with `vector(768)`, Note, Topic, Progress, QuizAttempt). Wire it to the remote Supabase PostgreSQL database (with pgvector enabled) using the Supabase database connection string in `.env`. Run `prisma migrate dev` or `prisma db push` to verify the schema applies cleanly.

Scaffold environment variable files (`.env.example`) covering: `DATABASE_URL`, `DIRECT_URL`, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GITHUB_TOKEN`.

Initialize shadcn/ui in the `libs/ui` project with the `base-nova` preset (`npx shadcn@latest init --preset base-nova --monorepo`).

Write a README that includes the Non-Goals section verbatim from the PRD.

## Acceptance criteria

- [x] `nx show projects` lists: `web`, `api`, `shared`, `ui`, `data-access`
- [x] `nx run-many -t build` succeeds for all projects (empty shells)
- [x] `nx run-many -t lint` passes with no boundary violations
- [x] pgvector extension is enabled on the Supabase Postgres database
- [x] `prisma migrate dev` (or `prisma db push`) applies all migrations/schemas cleanly against the Supabase database
- [x] `prisma db pull` round-trips with no schema drift
- [x] `Chunk.embedding` column is type `vector(768)` (pgvector)
- [x] `.env.example` lists all required environment variables with placeholder values (including database URLs)
- [x] `libs/ui` contains a `components.json` (shadcn/ui initialized)
- [x] README contains the Non-Goals section verbatim

## Blocked by

None — can start immediately.

## Status
Completed
