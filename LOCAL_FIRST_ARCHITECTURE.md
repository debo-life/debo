# Local-First Architecture

## Why Local-First

Debo's core promise: "Your memories stay on your device by default."

Local-first means:
- Your database lives on your Mac
- Your files live on your Mac
- Your search runs on your Mac
- Your AI can run on your Mac (via Ollama)
- Cloud sync is optional and paid (coming later)

## Data Storage

### Database

SQLite via `bun:sqlite` with Drizzle ORM.

- Location: `apps/app/debo.db`
- WAL mode enabled for performance
- Foreign keys enforced
- All tables have `createdAt` / `updatedAt` timestamps

### Files

Local filesystem storage in app data directory:

- macOS: `~/Library/Application Support/debo/`
- Linux: `~/.local/share/debo/`
- Windows: `%APPDATA%/debo/`

### Search

- Primary: SQLite FTS (Full Text Search)
- Future: sqlite-vec for vector similarity search
- No external search service required

## AI Strategy

### Local AI (Ollama)

Run AI models locally with Ollama:

```bash
# Install Ollama
brew install ollama

# Pull a model
ollama pull llama3

# Start Ollama
ollama serve
```

Set `OLLAMA_BASE_URL=http://localhost:11434` in `.env.local`.

### BYOK Cloud AI

Use your own API keys for cloud providers:

- OpenAI: `OPENAI_API_KEY`
- Anthropic: `ANTHROPIC_API_KEY`
- Groq: `GROQ_API_KEY`

### Mock Provider

When no AI keys are set, Debo uses a mock provider that returns realistic demo answers. This lets you develop and test the UI without paying for API calls.

## Sync Strategy (Future)

Optional encrypted cloud sync will use:

- End-to-end encryption
- Conflict resolution via CRDTs or last-write-wins
- Selective sync (choose what to sync)
- Sync status visible in Vault

### Options Being Evaluated

- PowerSync
- ElectricSQL
- Custom encrypted sync over REST

## Security

- All data stored locally by default
- No data leaves device without explicit action
- API keys stored in `.env.local` (gitignored)
- Audit log tracks all data operations
- Private session mode available
- Export and delete always available

## Desktop Packaging (Future)

The app is designed to be packaged as a desktop app:

1. **Electron** — Fastest path to desktop
2. **Tauri** — Smaller binary, Rust-based
3. **PWA** — Installable web app

The architecture supports all three by keeping:
- Database access in `packages/db`
- File storage in `packages/storage`
- UI in `apps/app` (Next.js)
- No server-only dependencies in client code
