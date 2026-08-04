# AI Documentation Workspace

An AI-powered developer learning workspace and RAG assistant built with an **Nx Monorepo**, **Next.js 16 (App Router)**, **NestJS 11**, **Prisma**, **Supabase Postgres + pgvector**, and **Google Gemini (`gemini-3.1-flash-lite` & `gemini-embedding-001`)**.

## Architecture & Monorepo Structure

```
ai-documentation-workspace/
├── apps/
│   ├── web/                # Next.js 16 App Router frontend (tags: type:app, scope:frontend)
│   │   ├── src/
│   │   └── components.json # shadcn/ui (base-nova preset)
│   └── api/                # NestJS 11 backend API (tags: type:app, scope:backend)
│       ├── prisma/         # Prisma 7 schema & migrations (`schema.prisma` & `prisma.config.ts`)
│       └── src/
└── libs/
    ├── shared/             # TypeScript shared Zod schemas & types (tags: type:lib, scope:shared)
    └── data-access/        # React API client hooks (tags: type:lib, scope:frontend)
```

## Getting Started

### Prerequisites
- Node.js 20.19.0+ or 22.x
- `pnpm` v10+ (`npm install -g pnpm`)
- Supabase project with PostgreSQL & `pgvector` enabled
- Google Gemini API key

### Installation & Setup

1. **Clone the repository and install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Supabase connection strings and Gemini API key:
   ```bash
   cp .env.example .env
   ```

3. **Generate Prisma Client and sync database schema:**
   We use Prisma 7 with driver adapters (`@prisma/adapter-pg`). Run the schema sync command from the root:
   ```bash
   set NODE_OPTIONS=--experimental-require-module && npx prisma db push --config=apps/api/prisma.config.ts
   ```

4. **Start local development servers:**
   Run both frontend (`web`) and backend (`api`) concurrently:
   ```bash
   pnpm nx run-many -t dev
   ```

## Non-Goals / Out of Scope (v1)

As defined in the PRD, the following items are explicitly **Out of Scope** for Phase 1 and v1 development:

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

## Nx Boundary & Dependency Rules

Enforced via `@nx/enforce-module-boundaries` in `eslint.config.mjs`:
- `scope:frontend` (`apps/web`, `libs/data-access`) may only depend on `scope:frontend` or `scope:shared`
- `scope:backend` (`apps/api`) may only depend on `scope:backend` or `scope:shared`
- `type:app` (`apps/web`, `apps/api`) may only depend on `type:lib`
