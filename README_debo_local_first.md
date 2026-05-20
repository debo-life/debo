# Debo

**Debo is a local-first private memory OS for your Mac.**

Capture thoughts, voice notes, files, links, mail, tasks, and decisions — then ask your past with source-backed answers.

Debo is built around a simple promise:

> Your memories stay on your device by default. Cloud sync is optional later.

---

## Why Debo Exists

People lose useful context every day:

- voice notes become forgotten audio files
- journals do not turn into actions
- AI chats start from zero
- tasks hide inside meetings and messages
- people, promises, and decisions get scattered everywhere
- search finds words, not meaning

Debo turns intentional capture into trustworthy recall.

```txt
Capture → Process → Extract → Ask → Cite Sources → Act
```

---

## Product Principles

### 1. Local-first by default

Debo should work without uploading a user's private life to a server.

Local-first means:

- local database
- local files
- local search
- local memory graph
- optional local AI
- optional BYOK cloud AI
- optional encrypted cloud sync later

### 2. Source-backed memory

Debo should never act like it magically knows something.

Every memory-backed answer should be able to point to:

- a journal entry
- a voice transcript timestamp
- a file/page
- a Debo Mail thread
- a task
- a person/project/decision record

### 3. User control before automation

Debo should not silently remember everything.

Users should be able to:

- save manually
- review extracted memories
- reject uncertain tasks/facts
- run private sessions
- export everything
- delete source data and derived memory

### 4. Beautiful custom UI

Debo should not look like a generic AI SaaS dashboard or CopilotKit template.

The UI direction is:

- dark editorial interface
- green memory accent
- thin borders and hairlines
- three-pane productivity layouts
- calm premium spacing
- source/context rail
- fast keyboard-first interactions

### 5. Cloud later, not cloud required

Debo Cloud can become a paid upgrade later:

- encrypted sync
- mobile access
- cloud backup
- cloud AI
- connector sync
- team memory

But the first product should be useful as an installable local app.

---

## Core Features

### Capture

Save anything you want Debo to remember:

- journal entries
- quick thoughts
- voice notes
- audio/video files
- PDFs and documents
- links
- internal Debo Mail
- tasks
- project notes
- decisions

### Ask Debo

Ask natural-language questions over your memory:

```txt
What did I promise Raj?
What decisions did I make about Debo architecture?
What tasks are hidden in my voice notes?
Summarize my last 7 days.
What should I follow up on?
```

Answers should include citations and source cards.

### Open Loops

Debo detects unfinished context:

```txt
You promised Raj the Q4 budget by Friday.
You mentioned “landing page revamp” three times.
You saved 5 product ideas but did not choose one.
You have 2 voice notes waiting for review.
```

### People Memory

Debo creates editable profiles for people mentioned in sources:

- recent mentions
- open tasks
- promises
- related projects
- source history
- suggested follow-ups

### Tasks

Debo can extract tasks from sources, but users review them before they become real tasks.

### Decisions

Debo tracks product/work/life decisions with source references.

### Debo Mail

Debo Mail is internal-only messaging between Debo users.

Example:

```txt
shaswat@debo.life
raj@debo.life
```

Important:

- not SMTP
- no MX records
- not real external email
- Gmail/Outlook cannot send to it
- only Debo users can message Debo users
- mail can be manually saved to memory

### Vault

Privacy and control center:

- private session
- memory review
- export data
- delete sources
- clear assistant memory
- audit log
- cloud sync controls later

---

## Recommended Tech Stack

This repo is evolving toward a local-first desktop architecture.

### MVP Stack

| Layer | Choice |
|---|---|
| Desktop shell | Electron first |
| UI | React / Next-style UI |
| Styling | Tailwind CSS + custom components |
| Local database | SQLite / libSQL |
| ORM | Drizzle |
| Local vector search | sqlite-vec first |
| Large vector search later | LanceDB or cloud vector DB |
| AI orchestration | LangGraph.js |
| AI utilities | LangChain.js |
| Local AI | Ollama |
| BYOK AI | OpenAI / Anthropic / Groq |
| Files | Local app data directory |
| Voice | LiveKit later / local capture first |
| Cloud sync later | PowerSync / ElectricSQL / custom encrypted sync |
| Observability later | LangSmith or Langfuse |

### Current Repository Reality

The repository has existing web/cloud structure and older docs mentioning Cloudflare, Mastra, Qdrant, Stack Auth, and separate API/agents/voice services.

The desired direction is now simpler:

```txt
apps/web      → public landing page
apps/app      → main product app / desktop-ready full-stack app
packages/*    → shared DB, memory, AI, UI, config, types
```

If heavy AI frameworks like LangChain/LangGraph are used inside `apps/app`, do **not** deploy `apps/app` as a Cloudflare Worker. Use a Node runtime such as Electron, Vercel Node, Railway, Fly.io, or Render.

---

## Architecture

### Target Local-First Architecture

```txt
Debo Desktop App
  ↓
Local SQLite/libSQL database
  ↓
Local file storage
  ↓
Local text + vector search
  ↓
LangGraph workflows
  ↓
BYOK / Ollama / optional Debo Cloud AI
  ↓
Optional encrypted cloud sync later
```

### Core Data Model

Keep the same conceptual model locally and in future cloud sync:

```txt
users
workspaces
sources
source_files
documents
transcripts
memory_chunks
memory_items
entities
people
person_mentions
projects
project_links
tasks
decisions
memory_relations
chat_threads
chat_messages
answer_citations
debo_mail_addresses
debo_mail_threads
debo_mail_messages
debo_mail_participants
audit_logs
```

### Source Lifecycle

```txt
draft
  ↓
uploaded / saved
  ↓
processing
  ↓
ready
```

Alternative states:

```txt
processing → needs_review
processing → failed
ready → deleted
```

### Ingestion Pipeline

Every source should go through a consistent pipeline:

```txt
create source
save raw content
normalize text
transcribe / parse if needed
summarize
extract people/tasks/decisions/entities
chunk
embed
index
finalize
```

### Ask Debo Pipeline

```txt
user question
  ↓
classify intent
  ↓
retrieve memory chunks
  ↓
retrieve structured people/tasks/projects
  ↓
build source-backed context
  ↓
generate answer
  ↓
validate citations
  ↓
suggest actions
  ↓
save chat + citations
```

---

## Repository Structure

Target structure:

```txt
debo/
├── apps/
│   ├── web/                  # Landing page for debo.life
│   └── app/                  # Main Debo product app / desktop-ready app
│
├── packages/
│   ├── db/                   # Drizzle schema, migrations, queries
│   ├── memory/               # Retrieval, chunking, citations, graph
│   ├── ai/                   # LangChain/LangGraph helpers, provider wrappers
│   ├── storage/              # Local/R2 storage helpers
│   ├── ui/                   # Shared UI components
│   ├── config/               # Env/config validation
│   └── types/                # Shared TypeScript/Zod types
│
├── docs/
│   ├── PROMPTS.md            # Phase prompts for Claude/Antigravity
│   ├── ARCHITECTURE.md       # Architecture notes
│   └── LOCAL_FIRST.md        # Local-first strategy
│
├── package.json
└── README.md
```

---

## What Not To Build First

Avoid early:

- real SMTP email
- full connector sync
- team collaboration
- LoRA/fine-tuning
- passive screen recording
- wearable hardware
- huge graph visualization
- cloud-only memory
- automatic remembering of everything
- complex enterprise features

Build the core memory loop first.

---

## Development

Install dependencies:

```bash
bun install
```

Run app:

```bash
bun run dev
```

Run landing page:

```bash
bun run dev:web
```

Typecheck:

```bash
bun run typecheck
```

Build:

```bash
bun run build
```

---

## Environment

Create `.env.local` or use the relevant app/package env files.

Typical variables:

```txt
DATABASE_URL=
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GROQ_API_KEY=
OLLAMA_BASE_URL=http://localhost:11434
QDRANT_URL=
QDRANT_API_KEY=
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
LIVEKIT_URL=
LIVEKIT_API_KEY=
LIVEKIT_API_SECRET=
COMPOSIO_API_KEY=
MEM0_API_KEY=
```

For local-first MVP, cloud keys should be optional. The app should degrade gracefully when keys are missing.

---

## Roadmap

### Phase 1 — Clean architecture

- remove outdated Mastra/Cloudflare assumptions
- simplify repo to landing + app
- make docs truthful
- stabilize build/typecheck

### Phase 2 — Local-first foundation

- local DB
- local storage
- source model
- source status lifecycle
- desktop-ready app structure

### Phase 3 — Capture and ingestion

- journal
- voice notes
- files
- links
- Debo Mail sources
- ingestion pipeline

### Phase 4 — Memory engine

- chunking
- embeddings
- vector search
- citations
- people/tasks/decisions extraction
- memory review

### Phase 5 — Ask Debo

- LangGraph Ask pipeline
- source-backed answers
- source strictness modes
- suggested actions

### Phase 6 — Voice

- record voice note
- transcribe
- extract tasks/people
- post-call summaries later

### Phase 7 — Debo Mail

- internal-only messaging
- save mail to memory
- ask Debo about thread
- turn mail into task

### Phase 8 — Vault

- private session
- export
- delete source
- audit log
- optional sync controls

### Phase 9 — Optional cloud

- encrypted sync
- account system
- cloud backup
- cloud AI
- mobile access

---

## Product Positioning

Short:

> Your private memory OS. Local first. Source-backed. Yours.

Long:

> Debo is a local-first private memory OS for your Mac. Capture thoughts, voice notes, files, mail, tasks, and decisions — then ask your past with source-backed answers while keeping your data on your device by default.

---

## License

MIT
