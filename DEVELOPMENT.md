# Development Guide

## Architecture

Debo is a local-first private memory OS built as a monorepo with Bun workspaces.

### Apps

- **apps/web** — Landing page for debo.life
- **apps/app** — Main product app with all features

### Packages

- **@debo/db** — Drizzle ORM schema, SQLite client, query helpers
- **@debo/memory** — Memory engine: chunking, search, citations
- **@debo/ai** — AI provider abstraction, Ask Debo pipeline
- **@debo/storage** — Local file storage helpers
- **@debo/ui** — Shared UI components (dark editorial theme)
- **@debo/config** — Environment configuration
- **@debo/types** — Shared TypeScript types and Zod schemas

## Data Flow

```txt
Capture → Source Created → Processing → Extract → Chunk → Index → Ready
                                                              ↓
Ask Debo → Search Memory → Build Context → Generate Answer → Cite Sources
```

## Database

Uses SQLite via `bun:sqlite` with Drizzle ORM. All data stays local by default.

### Key Tables

- `sources` — All captured content (journal, voice, files, links, mail)
- `memory_chunks` — Text chunks with optional embeddings
- `memory_items` — Extracted facts, promises, decisions, tasks
- `people` — People mentioned in sources
- `tasks` — Extracted and manual tasks
- `decisions` — Tracked decisions with source references
- `chat_threads` / `chat_messages` — Ask Debo conversations
- `debo_mail_*` — Internal Debo Mail system

### Source Lifecycle

```txt
draft → saved → processing → ready
                    ↓
              needs_review / failed
```

## AI Providers

The app supports BYOK (Bring Your Own Key) with graceful fallback:

1. OpenAI (if OPENAI_API_KEY set)
2. Anthropic (if ANTHROPIC_API_KEY set)
3. Groq (if GROQ_API_KEY set)
4. Ollama (if OLLAMA_BASE_URL set)
5. Mock provider (always available, returns realistic demo answers)

## Adding a New Route

1. Create page at `apps/app/src/app/(dashboard)/your-route/page.tsx`
2. Add sidebar entry in `apps/app/src/components/sidebar.tsx`
3. Use existing components from `@debo/ui`
4. Query data from `@debo/db/queries`

## Style Guide

- Dark background: `#0a0a0a`
- Surface: `#141414`
- Border: `#1f1f1f`
- Text: `#e5e5e5` (primary), `#a3a3a3` (secondary), `#737373` (muted)
- Accent: `#22c55e` (green-500)
- Danger: `#ef4444`
- Warning: `#f59e0b`

Use Tailwind CSS v4 with `@import "tailwindcss"`.
