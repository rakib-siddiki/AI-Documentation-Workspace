# 03 — Ingestion Pipeline — Crawl, Chunk, Embed, Upsert

## What to build

Build the standalone ingestion pipeline in the `ingestion/` directory that takes raw MCP documentation and GitHub repo content, chunks it, embeds it with Gemini, and writes vectors into the Supabase Postgres database via Prisma. This is the data foundation that the Chat, Progress, and Quiz features depend on.

**Crawl step:** Scrape the official MCP docs site (walk `sitemap.xml` if available; otherwise scoped recursive crawl limited to the docs domain). Pull curated GitHub repo content (READMEs, example directories, reference server code) via the GitHub REST API using `GITHUB_TOKEN`. Seed Source rows for each of the curated MCP sources listed in the PRD. Each crawled page maps to a `Document` row and is tagged with the `Topic` it belongs to.

**Chunk step:** Split each document's raw text using a recursive/semantic splitter targeting 300–800 tokens per chunk with 50-token overlap. Write `Chunk` rows with `tokenCount` populated.

**Embed step:** Call the Gemini Embeddings API (`gemini-embedding-001`) for each chunk to get a 768-dimensional vector. Write the vector into `Chunk.embedding` via Prisma's pgvector support.

**Content-hash gating:** Before re-processing a `Source`, compute a hash of the raw content. If `Source.contentHash` matches, skip that source entirely — only re-embed changed or new documents.

**Priority topics seeded on first run:** "Building an MCP Server" and "Building an MCP Client" must exist as `Topic` rows and be linked to the correct documents from the first crawl.

The pipeline runs as a plain Node/TypeScript script (`ts-node` or compiled), not as part of the NestJS app.

## Acceptance criteria

- [ ] Running the ingestion script against the MCP docs site produces `Document` and `Chunk` rows in the database
- [ ] `Chunk.embedding` contains a non-null `vector(768)` value for every chunk
- [ ] Running the script a second time on unchanged sources skips re-embedding (content-hash check)
- [ ] GitHub repo content (READMEs + example dirs) is ingested for the curated MCP repos
- [ ] `Topic` rows exist for all MCP topic areas listed in the PRD
- [ ] "Building an MCP Server" and "Building an MCP Client" topics are populated with document chunks
- [ ] Each `Source` row has `lastCrawledAt` and `contentHash` populated after a run
- [ ] A pgvector cosine similarity query against the populated `Chunk` table returns relevant results for a test query about MCP servers
- [ ] Unit tests cover the chunking logic (correct token bounds, overlap, edge cases)

## Blocked by

- `01-nx-workspace-scaffold.md`

## Status
Pending
