# Issue 01 — Nx Workspace Scaffold + Prisma Schema + Supabase Database Setup

## Overview

Bootstrap the full monorepo skeleton for the AI Documentation Workspace. This sets up the Nx integrated monorepo with 5 projects (`apps/web`, `apps/api`, `libs/shared`, `libs/ui`, `libs/data-access`), configures Prisma with the exact data model and connects it to the provided Supabase PostgreSQL + pgvector database, initializes shadcn/ui directly inside `apps/web` (as confirmed by user), and scaffolds all environment variable files and the README.

## Latest Dependency Versions (July 2026)

| Package | Version |
|---|---|
| Nx | 23.x (latest) |
| Next.js | 16.x (latest stable) |
| NestJS | 11.x (latest stable) |
| Prisma | 7.x (latest stable) |
| shadcn/ui | latest CLI |
| TypeScript | 5.x |
| Package Manager | pnpm 10.x |

## Proposed Changes

---

### Step 1 — Create the Nx Integrated Monorepo (pnpm)

Scaffold the Nx workspace directly inside `d:\workspace\ai-documentation-workspace` using `pnpm` and create the 5 projects:

1. `apps/web` — Next.js 16 App Router frontend (`@nx/next:app`)
2. `apps/api` — NestJS 11 backend (`@nx/nest:app`)
3. `libs/shared` — TypeScript lib for Zod schemas + types (`@nx/js:lib`)
4. `libs/ui` — React lib for non-shadcn utilities like `cn()` (`@nx/react:lib`)
5. `libs/data-access` — React lib for typed API client hooks (`@nx/react:lib`)

---

### Step 2 — Configure Nx Boundary Rules

Update `nx.json` and `eslint.config.mjs` (`@nx/enforce-module-boundaries`):
- `apps/web` → tags: `type:app, scope:frontend`
- `apps/api` → tags: `type:app, scope:backend`
- `libs/shared` → tags: `type:lib, scope:shared`
- `libs/ui` → tags: `type:lib, scope:frontend`
- `libs/data-access` → tags: `type:lib, scope:frontend`

Boundary rules:
- `scope:frontend` can import from `scope:frontend` or `scope:shared`
- `scope:backend` can import from `scope:backend` or `scope:shared`
- `type:app` can only import from `type:lib`

---

### Step 3 — Prisma Schema + Supabase Database Setup

Configure `prisma/schema.prisma` with all 8 models (`User`, `Source`, `Document`, `Chunk`, `Note`, `Topic`, `Progress`, `QuizAttempt`).
Set `Chunk.embedding` to `Unsupported("vector(768)")` for pgvector compatibility.

Wire `.env` with the provided Supabase credentials:
```env
DATABASE_URL="postgresql://postgres.eqkszfpqjnghazlnsskm:1Af2aPE8HTOWh6bK@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.eqkszfpqjnghazlnsskm:1Af2aPE8HTOWh6bK@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres"
SUPABASE_URL="https://eqkszfpqjnghazlnsskm.supabase.co"
```

Run `pnpm prisma db push` to apply the full schema cleanly against the remote Supabase Postgres database.

---

### Step 4 — Initialize shadcn/ui inside `apps/web`

Per user feedback, since there is only one frontend app, initialize shadcn/ui directly inside `apps/web` with the `base-nova` preset:
```bash
cd apps/web && npx shadcn@latest init --preset base-nova
```

---

### Step 5 — Environment Scaffolding & README

Write `.env.example` with placeholder values for all environment variables (`DATABASE_URL`, `DIRECT_URL`, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GITHUB_TOKEN`).
Write `README.md` with the Non-Goals section verbatim from `prd.md`.

---

## Resolved Questions & Decisions

- [x] **Workspace location**: Scaffolded inside `d:\workspace\ai-documentation-workspace`.
- [x] **Package manager**: Using `pnpm`.
- [x] **Supabase credentials**: Received exact pooler and direct URLs (`postgres.eqkszfpqjnghazlnsskm`). Will push Prisma migrations right away.
- [x] **shadcn/ui location**: Installed directly into `apps/web` instead of `libs/ui`.

## Verification Plan

### Automated Checks
- `pnpm nx show projects` — lists all 5 projects (`web`, `api`, `shared`, `ui`, `data-access`)
- `pnpm nx run-many -t build` — builds all projects successfully
- `pnpm nx run-many -t lint` — runs ESLint with no boundary violations
- `pnpm prisma db push` — pushes schema without error against Supabase

### Manual Verification
- Verify `components.json` is created inside `apps/web`.
- Verify `Chunk.embedding` column has type `vector(768)` in the Supabase database.
