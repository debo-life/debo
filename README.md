# Debo

**Debo is a local-first private memory OS for your Mac.**

Capture thoughts, voice notes, files, links, mail, tasks, and decisions — then ask your past with source-backed answers.

> Your memories stay on your device by default. Cloud sync is optional later.

---

## Quick Start

```bash
bun install
bun run dev          # Run main app
bun run dev:web      # Run landing page
bun run typecheck    # Type check all packages
bun run build        # Build app
```

---

## Why Debo Exists

People lose useful context every day:

- Voice notes become forgotten audio files
- Journals do not turn into actions
- AI chats start from zero
- Tasks hide inside meetings and messages
- People, promises, and decisions get scattered everywhere
- Search finds words, not meaning

Debo turns intentional capture into trustworthy recall.

```txt
Capture → Process → Extract → Ask → Cite Sources → Act
```

---

## Product Principles

1. **Local-first by default** — local database, local files, local search, optional cloud sync later
2. **Source-backed memory** — every answer points to a source
3. **User control before automation** — review, reject, export, delete
4. **Beautiful custom UI** — dark editorial, green accent, premium spacing
5. **Cloud later, not cloud required** — useful as a local app first

---

## Core Features

- **Capture** — journal, voice, files, links, mail, tasks, decisions
- **Ask Debo** — natural-language questions with source citations
- **Open Loops** — detect unfinished context
- **People Memory** — profiles for people mentioned in sources
- **Tasks** — extracted from sources, reviewed by user
- **Decisions** — tracked with source references
- **Debo Mail** — internal-only messaging between Debo users
- **Vault** — privacy, export, delete, audit log

---

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React / Next.js |
| Styling | Tailwind CSS + custom components |
| Local database | SQLite / libSQL |
| ORM | Drizzle |
| AI orchestration | LangGraph.js |
| AI utilities | LangChain.js |
| BYOK AI | OpenAI / Anthropic / Groq / Ollama |
| Package manager | Bun |

---

## Repository Structure

```txt
debo/
├── apps/
│   ├── web/                  # Landing page for debo.life
│   └── app/                  # Main Debo product app
│
├── packages/
│   ├── db/                   # Drizzle schema, migrations, queries
│   ├── memory/               # Retrieval, chunking, citations
│   ├── ai/                   # LangChain/LangGraph helpers
│   ├── storage/              # Local storage helpers
│   ├── ui/                   # Shared UI components
│   ├── config/               # Env/config validation
│   └── types/                # Shared TypeScript/Zod types
│
└── README.md
```

---

## Environment

Create `.env.local` in apps/app. All cloud keys are optional for local dev:

```txt
DATABASE_URL=file:./debo.db
OPENAI_API_KEY=           # Optional: for cloud AI
ANTHROPIC_API_KEY=        # Optional: for cloud AI
GROQ_API_KEY=             # Optional: for cloud AI
OLLAMA_BASE_URL=http://localhost:11434  # Optional: for local AI
```

---

## License

MIT
