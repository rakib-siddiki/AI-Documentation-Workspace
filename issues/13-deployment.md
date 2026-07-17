# 13 — Deployment — Vercel + Render + Supabase + README Setup Guide

## What to build

Deploy the full application to its zero-cost production infrastructure and document every step so any external contributor can self-host for $0.

This is a HITL (human-in-the-loop) slice — it requires manual account setup, secret provisioning, and environment configuration across three platforms.

**Frontend → Vercel:**
- Connect the `apps/web` Next.js project to Vercel via the Vercel Git integration
- Configure the Nx build command (`nx run web:build`) and output directory in Vercel project settings
- Set all frontend environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_API_URL`) in the Vercel dashboard
- Verify the production deployment renders the login page and can connect to the backend

**Backend → Render:**
- Create a Render Web Service pointing to `apps/api`
- Set the start command (`nx run api:serve:production` or the compiled output)
- Set all backend environment variables (`DATABASE_URL`, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) in Render's environment settings
- Verify the backend health-check endpoint (`GET /health`) returns `200` in production

**Database → Supabase:**
- Confirm Supabase free-tier Postgres with the `pgvector` extension enabled is the single source of truth for both relational and vector data
- Run `prisma migrate deploy` against the production `DATABASE_URL` to apply all migrations
- Verify the `Chunk.embedding` vector column exists and pgvector queries work in production

**GitHub Actions secrets:**
- Add all required secrets to the repository: `DATABASE_URL`, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GITHUB_TOKEN`
- Trigger the ingestion workflow manually (`workflow_dispatch`) to populate the production database
- Verify the ingestion run completes successfully and chunks appear in the production database

**README setup guide:** Document all steps above so a new contributor can reproduce the full deployment from scratch with zero cost, including:
- Supabase project creation + pgvector extension + `prisma migrate deploy`
- Vercel project setup + env vars
- Render service setup + env vars
- GitHub Actions secrets setup
- Running the first ingestion manually

## Acceptance criteria

- [ ] Production frontend on Vercel loads the login page and authenticates successfully
- [ ] Production backend on Render responds to `GET /health` with `200`
- [ ] Frontend successfully connects to the backend API in production (CORS configured)
- [ ] `prisma migrate deploy` has been run against the production Supabase database
- [ ] pgvector extension is enabled on the production Supabase project
- [ ] A manual ingestion run via `workflow_dispatch` completes successfully in production
- [ ] At least one chat query on the production deployment returns a streamed, cited answer
- [ ] No secrets are hardcoded — all injected via platform environment variable settings
- [ ] README contains a step-by-step self-hosting guide covering all four platforms
- [ ] README includes the Non-Goals section verbatim

## Blocked by

- `06-chat-ui.md`
- `08-notes-ui.md`
- `10-progress-ui.md`
- `12-quiz-ui.md`

## Status
Pending
