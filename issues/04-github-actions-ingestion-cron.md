# 04 — GitHub Actions Weekly Cron for Ingestion

## What to build

Automate the ingestion pipeline so it runs without any manual intervention. Add a GitHub Actions workflow that triggers the ingestion script on a weekly cron schedule and also supports manual dispatch for immediate re-indexing after major docs updates.

The workflow must: check out the repo, install dependencies, run the ingestion pipeline script end-to-end (crawl → chunk → embed → upsert), and report success or failure in the Actions run log. All secrets (`DATABASE_URL`, `GEMINI_API_KEY`, `GITHUB_TOKEN`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) are injected via GitHub Actions encrypted secrets — never hardcoded.

Add a `workflow_dispatch` trigger so a maintainer can manually trigger a run from the GitHub Actions UI without pushing a commit.

## Acceptance criteria

- [ ] Workflow file exists at `.github/workflows/ingestion.yml`
- [ ] Workflow triggers on `schedule: cron: '0 2 * * 0'` (weekly, Sunday 02:00 UTC)
- [ ] Workflow triggers on `workflow_dispatch` (manual trigger from GitHub UI)
- [ ] All required secrets are referenced via `${{ secrets.* }}` — no hardcoded values
- [ ] Workflow installs dependencies and runs the ingestion script successfully in CI
- [ ] Workflow logs show per-source crawl status (skipped / updated / new)
- [ ] A failed ingestion step causes the workflow run to fail (non-zero exit code)
- [ ] README documents how to set the required GitHub Actions secrets

## Blocked by

- `03-ingestion-pipeline.md`

## Status
Pending
