# Setup Guide

## Prerequisites

- [Bun](https://bun.sh) >= 1.1
- Node.js >= 20 (for Next.js)

## Installation

```bash
# Clone the repo
git clone https://github.com/debo-life/debo.git
cd debo

# Install dependencies
bun install
```

## Development

```bash
# Run main app (port 3000)
bun run dev

# Run landing page (port 3001)
bun run dev:web

# Run both
bun run dev & bun run dev:web
```

## Database

```bash
# Run migrations
bun run db:migrate

# Seed with dev data
bun run db:seed
```

## Environment Variables

Create `apps/app/.env.local`:

```txt
# Required for local dev
DATABASE_URL=file:./debo.db

# Optional: BYOK AI keys
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GROQ_API_KEY=
OLLAMA_BASE_URL=http://localhost:11434
```

All AI keys are optional. The app works with a mock AI provider when no keys are set.

## Build

```bash
# Type check all packages
bun run typecheck

# Build main app
bun run build

# Build landing page
bun run build:web
```

## Project Structure

```txt
debo/
├── apps/
│   ├── web/          # Landing page (debo.life)
│   └── app/          # Main product app
├── packages/
│   ├── db/           # Drizzle schema, queries, migrations
│   ├── memory/       # Memory engine, chunking, citations
│   ├── ai/           # AI providers, Ask Debo pipeline
│   ├── storage/      # Local file storage
│   ├── ui/           # Shared UI components
│   ├── config/       # Environment config
│   └── types/        # Shared TypeScript types
└── package.json
```
