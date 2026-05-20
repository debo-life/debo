# Debo Phase Prompts

This document contains prompt packs for Claude Code, Google Antigravity, or other coding agents.

Use these prompts to rebuild Debo in organized phases. The goal is to make the app in one strong push while still keeping the work modular.

---

## Global Rules For Every Agent

Use this block at the top of every prompt.

```txt
You are working on Debo, a local-first private memory OS for Mac.

Debo's core promise:
Capture anything intentionally, process it into source-backed memory, ask your past with citations, and keep data local by default.

Non-negotiables:
- Do not build real SMTP email.
- Do not create external Debo Mail delivery.
- Debo Mail is internal-only between Debo users.
- Do not use generic CopilotKit UI.
- Keep the custom premium dark editorial UI.
- Do not silently remember everything.
- Memory must be source-backed.
- No source = honest no-source answer.
- Agents must never decide permissions.
- Keep cloud sync optional and later.
- Local-first architecture is the default.
- Cloud keys must be optional.
- The app must work in local/dev mode with stubs/mocks where needed.
- Use TypeScript strictly.
- Avoid `any`.
- Run typecheck/build after changes.
- Use Context7/official docs before implementing unfamiliar library APIs.
```

---

# One-Shot Master Prompt

Use this when you want Claude/Antigravity to run multiple agents in parallel and build the full app architecture.

```txt
You are an elite staff-level product engineer and architect.

You are rebuilding Debo into a local-first private memory OS.

First read the entire repository:
- README.md
- AGENTS.md
- app.md
- DESIGN.md
- backend.md if present
- frontend.md if present
- docs/*
- all package.json files
- apps/*
- packages/*

Then inspect the current app UI and code.

Your mission:
Rebuild the repo into a clean local-first Debo app with two main surfaces:

1. apps/web
   - landing page for debo.life

2. apps/app
   - main product app
   - desktop-ready full-stack app
   - custom premium UI
   - local-first memory system
   - LangGraph/LangChain intelligence
   - Debo Mail
   - voice capture
   - vault/privacy controls

Architecture direction:
- Local-first desktop app is the product direction.
- Electron-first is acceptable for fast MVP.
- Cloud sync is optional later.
- Cloud keys and services must be optional.
- Do not make the MVP depend on a server storing private user data.
- If heavy AI frameworks are used, do not target Cloudflare Workers for the main app runtime.
- Keep Cloudflare for DNS/CDN/R2 if useful, but not as the main heavy app runtime.

Use multiple parallel agents:
Agent 1: repo audit and docs cleanup
Agent 2: app architecture and package cleanup
Agent 3: local database and schema
Agent 4: memory engine and ingestion
Agent 5: LangGraph Ask Debo pipeline
Agent 6: frontend UI shell and navigation
Agent 7: Debo Mail
Agent 8: voice capture
Agent 9: vault/privacy/export
Agent 10: final build/typecheck/polish

Do not ask follow-up questions.
Make the best decisions based on the repo and this prompt.

Implementation priorities:
1. Make architecture coherent.
2. Make build/typecheck pass.
3. Keep UI premium and custom.
4. Build source-backed memory foundation.
5. Build the core demo flow:
   capture → process → extract → ask → cite → act.

After implementation, output:
- what was changed
- what was removed
- what is implemented
- what remains mocked/stubbed
- how to run the app
- build/typecheck results
- next steps
```

---

# Phase 0 — Repo Audit and Architecture Reset

```txt
You are Agent 0: repo auditor and architecture lead.

Read the full repo:
- README.md
- AGENTS.md
- app.md
- DESIGN.md
- backend.md if present
- frontend.md if present
- package.json files
- apps/*
- packages/*

Find:
- outdated architecture instructions
- Mastra/Cloudflare conflicts
- unused apps
- broken package imports
- duplicate dependencies
- stale docs
- build errors
- type errors
- misleading README claims
- places where frontend/backend/agents are over-split

Target architecture:
- apps/web = landing page
- apps/app = main Debo product app, local-first, desktop-ready
- packages/* = shared DB, memory, AI, UI, config, types
- cloud sync later
- no real SMTP
- no generic CopilotKit UI

Tasks:
1. Create a concise architecture audit.
2. Update docs so they no longer conflict.
3. Mark Mastra-in-Cloudflare as deprecated history.
4. Remove instructions that tell agents to add heavy AI frameworks into a Cloudflare Worker.
5. Make README honest and aligned with local-first Debo.
6. Keep useful archived context in app.md but do not let it drive new architecture.
7. Run typecheck/build and list current failures.

Do not implement features yet unless needed to fix obvious broken docs/imports.

Output:
- audit summary
- files changed
- remaining issues
```

---

# Phase 1 — Package and Runtime Cleanup

```txt
You are Agent 1: package/runtime cleanup engineer.

Goal:
Make the repo structure simple, buildable, and ready for local-first app development.

Read package.json files and workspace config.

Tasks:
1. Ensure workspaces are correct.
2. Ensure apps/web and apps/app can be developed independently.
3. Remove or isolate stale apps/api, apps/agents, apps/voice-worker if they are no longer active.
4. Preserve useful code by moving it into apps/app/server or packages/*
5. Ensure packages/db, packages/memory, packages/ai, packages/types, packages/ui, packages/config exist and export correctly.
6. Remove heavy unused dependencies from apps/web.
7. Remove CopilotKit UI dependency if unused.
8. Remove Mastra from active app code if not used.
9. Add LangChain/LangGraph dependencies only where needed.
10. Ensure local dev does not require cloud env vars.

Target:
- bun install works
- bun run typecheck gets closer to passing
- package boundaries are clear

Do not destroy working UI.
Do not delete useful code without moving it or documenting why.

Output:
- dependency changes
- moved files
- removed stale code
- build/typecheck status
```

---

# Phase 2 — Local-First Database

```txt
You are Agent 2: local database engineer.

Goal:
Create the local-first database foundation for Debo.

Preferred:
- SQLite/libSQL
- Drizzle ORM
- schema works locally
- future cloud sync can map to same records

Inspect existing packages/db.

Create or fix tables:
- users
- workspaces
- sources
- source_files
- documents
- transcripts
- memory_chunks
- memory_items
- entities
- people
- person_mentions
- projects
- project_links
- tasks
- decisions
- memory_relations
- chat_threads
- chat_messages
- answer_citations
- debo_mail_addresses
- debo_mail_threads
- debo_mail_messages
- debo_mail_participants
- audit_logs
- settings

Rules:
- use consistent id fields
- include workspaceId where useful
- include createdAt/updatedAt
- source-backed generated records must link back to sourceId
- deletion must be supportable
- sync later should be possible

Create query helpers:
- sources.queries.ts
- memory.queries.ts
- tasks.queries.ts
- people.queries.ts
- mail.queries.ts
- chat.queries.ts
- audit.queries.ts

Add dev seed:
- Raj
- Dev
- Debo project
- Q4 budget example
- voice note transcript
- Debo Mail thread
- tasks/open loops

Output:
- schema summary
- migration/setup instructions
- seed command
```

---

# Phase 3 — Local Storage and Source Model

```txt
You are Agent 3: storage and source lifecycle engineer.

Goal:
Implement source storage and source lifecycle.

Source types:
- journal
- voice
- audio
- video
- file
- link
- debo_mail
- connector
- chat
- manual

Status lifecycle:
draft → saved/uploaded → processing → ready
processing → needs_review
processing → failed
ready → deleted

Tasks:
1. Create local file storage helper.
2. Store files in app data directory or dev local storage folder.
3. Add object key/path helper.
4. Add source creation service.
5. Add source detail service.
6. Add delete source service.
7. Delete source should remove or mark derived records:
   - chunks
   - memory items
   - citations
   - generated tasks if source-only
   - file refs
8. Add audit logs.

If cloud/R2 helpers exist, keep them optional and behind provider interface:
- local provider default
- R2 provider later

Output:
- source APIs/services created
- local storage path
- deletion behavior
```

---

# Phase 4 — Ingestion Pipeline

```txt
You are Agent 4: ingestion pipeline engineer.

Goal:
Build Debo's core ingestion pipeline.

Create structure:

src/server/ingestion/
  core/
    pipeline-runner.ts
    pipeline-step.ts
    ingest-context.ts
    idempotency.ts
    cost-policy.ts
  adapters/
    journal.adapter.ts
    voice.adapter.ts
    file.adapter.ts
    link.adapter.ts
    debo-mail.adapter.ts
  steps/
    load-source.step.ts
    normalize-text.step.ts
    transcribe.step.ts
    parse.step.ts
    summarize.step.ts
    extract-memory.step.ts
    chunk.step.ts
    embed.step.ts
    index.step.ts
    finalize.step.ts
  providers/
    transcription/
    parsing/
    embeddings/

Pipeline:
1. load source
2. normalize/transcribe/parse
3. summarize
4. extract people/tasks/decisions/entities
5. chunk
6. embed
7. index
8. finalize

Rules:
- idempotent
- retryable
- provider-replaceable
- works with stubs if API keys missing
- local-first
- updates source status
- writes audit logs
- does not silently save sensitive memory without review

Add a mock/dev ingestion mode so the UI can work without paid APIs.

Output:
- pipeline files
- supported source types
- stub providers
- example usage
```

---

# Phase 5 — Memory Engine and Citations

```txt
You are Agent 5: memory engine engineer.

Goal:
Implement source-backed memory retrieval.

Create structure:

src/server/memory/
  chunking/
    semantic-chunker.ts
    transcript-chunker.ts
    document-chunker.ts
  retrieval/
    query-rewrite.ts
    hybrid-search.ts
    filters.ts
    rerank.ts
    context-builder.ts
  citations/
    build-citation.ts
    validate-citations.ts
    source-excerpt.ts
  graph/
    link-entities.ts
    merge-people.ts
    relations.ts
  review/
    review-rules.ts
    sensitivity-rules.ts

Implement:
- keyword search
- local vector search placeholder
- sqlite-vec integration if possible
- fallback text scoring if sqlite-vec is not ready
- structured retrieval for people/tasks/projects
- recency boost
- source type filter
- privacy filter
- citation builder
- citation validator

Confidence labels:
- strong_source_match
- partial_source_match
- weak_source_match
- no_source_found

Rules:
- every retrieved chunk must include sourceId
- every answer citation must map to a real source/chunk
- no cross-user/workspace leaks
- no source = honest no-source response

Output:
- retrieval functions
- citation functions
- tests/examples if possible
```

---

# Phase 6 — LangGraph Ask Debo

```txt
You are Agent 6: LangGraph intelligence engineer.

Goal:
Replace manual AI orchestration with LangGraph.

Use Context7/official docs for LangGraph JS and LangChain JS before coding.

Create:

src/server/langgraph/
  graphs/
    ask-debo.graph.ts
    extract-memory.graph.ts
    post-call-summary.graph.ts
    connector-action.graph.ts
  nodes/
    classify-intent.node.ts
    retrieve-memory.node.ts
    build-context.node.ts
    generate-answer.node.ts
    validate-citations.node.ts
    suggest-actions.node.ts
  tools/
    search-memory.tool.ts
    get-source.tool.ts
    create-task.tool.ts
    save-memory.tool.ts
    update-person.tool.ts
  schemas/
    answer.schema.ts
    citation.schema.ts
    extraction.schema.ts

Ask Debo graph:
1. classify intent
2. retrieve source-backed memory
3. retrieve people/tasks/projects
4. build context
5. generate answer
6. validate citations
7. suggest actions
8. persist chat/citations

Ask modes:
- recall
- summarize
- find_tasks
- plan
- draft
- compare

Source strictness:
- only_my_memories
- memories_plus_reasoning
- brainstorm

Rules:
- no source = say no source found
- memory-backed claims require citations
- do not let AI decide permissions
- use BYOK/cloud/local provider abstraction
- local dev should work with mock model if keys missing

Output:
- graph implementation
- API route integration
- streaming or event response
```

---

# Phase 7 — Frontend App Shell and UI System

```txt
You are Agent 7: frontend product engineer.

Goal:
Make Debo's UI feel like a premium local-first private memory OS.

Keep the current dark green/black editorial direction.
Do not replace it with generic templates.
Do not use CopilotKit UI.

Global layout:
- left app sidebar
- top search/capture bar
- main panel
- right context rail where useful

Sidebar groups:
Core:
- Home
- Ask Debo
- Journal

Tools:
- Voice
- Media
- Debo Mail
- Connectors
- Vault

Memory:
- Inbox
- Daily Debrief
- Timeline
- Library

Work:
- Tasks
- Projects
- Decisions
- People
- Follow-Up Radar

Build reusable components:
- AppShell
- Sidebar
- Topbar
- ContextRail
- CommandMenu
- SourceCard
- MemoryCard
- TaskCard
- PersonCard
- CitationCard
- EmptyState
- LoadingState
- StatusBadge
- CaptureModal

UX rules:
- selected states must be obvious
- empty states must be useful
- context rail must not be skeleton-only
- keyboard-first feel
- responsive layout
- no fake clutter

Output:
- app shell
- component system
- route polish
```

---

# Phase 8 — Capture, Journal, Library

```txt
You are Agent 8: capture/journal/library engineer.

Goal:
Build the core capture and source browsing surfaces.

Routes:
- /dashboard
- /dashboard/journal
- /dashboard/library
- /dashboard/library/[sourceId]
- /dashboard/inbox
- /dashboard/timeline

Capture modal:
- write
- record voice
- upload file
- save link
- create task

Journal:
- clean editor
- title
- content
- templates
- detected tasks/people
- related memories
- save to source

Library:
- search
- filters
- source type tabs
- status tabs
- source cards
- source detail
- transcript viewer
- extracted tasks
- extracted people
- related sources

Source detail:
- summary
- original content/transcript
- citations
- tasks
- people
- decisions
- ask about this
- delete/export

Output:
- working capture flow with mock/stub processing
- source pages
- library search UI
```

---

# Phase 9 — Ask Debo UI

```txt
You are Agent 9: Ask Debo UI engineer.

Goal:
Create the best custom Ask Debo experience.

Do not use CopilotKit UI.
Use the custom dark editorial Debo design.

Route:
- /dashboard/ask

UI:
- chat thread
- composer
- ask modes
- source strictness toggle
- source cards
- citations
- related memories
- suggested actions
- right context rail

States:
- empty
- searching memories
- source found
- answer streaming
- no source found
- weak source match
- error
- saved answer

Suggested actions:
- create task
- open source
- draft message
- save answer
- ask follow-up
- turn into decision

Demo query:
“What did I promise Raj?”

Answer should cite:
- Voice note · Marketing Sync · timestamp
- Task · Q4 Budget follow-up
- PDF/source if available

Output:
- premium Ask page
- integrated with LangGraph API if ready
- mock fallback if backend missing
```

---

# Phase 10 — Debo Mail

```txt
You are Agent 10: Debo Mail engineer.

Goal:
Complete Debo Mail as internal-only Debo user messaging.

Rules:
- username@debo.life is internal only
- no SMTP
- no MX
- no external email delivery
- Gmail/Outlook cannot send to it
- only Debo users can send to Debo users
- mail can be manually saved to memory

Route:
- /dashboard/mail

UI:
- auto-select first thread
- compose modal
- address card
- folder list
- thread list
- thread detail
- reply composer
- context rail
- save-to-memory action
- turn-into-task action
- ask Debo about this mail action
- internal-only notice

Backend/API:
- get address
- claim username
- check username
- list threads
- get thread
- send mail
- mark read
- archive
- delete
- save message to memory

DB:
- debo_mail_addresses
- debo_mail_threads
- debo_mail_messages
- debo_mail_participants

Context rail:
- sender profile
- related memories
- possible tasks
- source status
- save to memory CTA

Output:
- working internal mail MVP
- no duplicate rendering
- polished selected thread state
```

---

# Phase 11 — Tasks, People, Projects, Decisions

```txt
You are Agent 11: structured memory surfaces engineer.

Goal:
Build useful pages for extracted structured memory.

Routes:
- /dashboard/tasks
- /dashboard/people
- /dashboard/people/[id]
- /dashboard/projects
- /dashboard/projects/[id]
- /dashboard/decisions
- /dashboard/follow-up-radar

Tasks:
- inbox
- today
- upcoming
- extracted/review
- completed
- source chip
- confidence label
- approve/edit/dismiss

People:
- people list
- person profile
- last mentioned
- promises
- open tasks
- related sources
- suggested follow-up
- merge duplicate placeholder

Projects:
- project cards
- summary
- tasks
- decisions
- sources
- ask within project

Decisions:
- decision log
- decision source
- status active/changed/deprecated

Follow-Up Radar:
- promises
- unanswered threads
- repeated ideas
- overdue tasks

Output:
- source-backed structured memory pages
- polished UI
```

---

# Phase 12 — Voice

```txt
You are Agent 12: voice memory engineer.

Goal:
Build voice capture as a core Debo input.

Routes:
- /dashboard/voice
- /dashboard/voice/session/[id] if needed

MVP:
- record voice note
- save local audio
- create source
- transcribe with stub/provider
- show transcript
- extract tasks/people/decisions
- show memory receipt

Future-ready:
- LiveKit session
- daily debrief
- meeting memory
- pitch practice
- post-call summary

UI:
- large record button
- waveform/timer
- recent recordings
- processing states
- transcript viewer
- memory receipt
- save/delete/export

Provider strategy:
- local/dev stub
- BYOK transcription provider later
- Deepgram/AssemblyAI/Groq optional

Output:
- working voice note flow
- transcript/source integration
```

---

# Phase 13 — Connectors

```txt
You are Agent 13: connectors engineer.

Goal:
Build safe, optional connector foundation.

Initial connectors:
- Gmail
- Google Calendar
- Notion
- GitHub
- Google Drive

Rules:
- manual import first
- no automatic full sync by default
- no sending email without confirmation
- no external app modifications without confirmation
- every imported item becomes a Debo source
- connector permissions must be plain English
- connectors must be optional

Use Composio only if configured.
Otherwise use mocked connector cards.

UI:
- connector cards
- status
- permissions
- memory rules
- last sync
- imported sources
- pause/disconnect

Backend:
- connector account record
- sync rule record
- manual import endpoint
- provider interface
- Composio provider optional
- Nango placeholder later only

Output:
- privacy-first connector UI
- safe backend structure
```

---

# Phase 14 — Vault, Privacy, Export, Delete

```txt
You are Agent 14: privacy/vault engineer.

Goal:
Make Debo trustworthy.

Route:
- /dashboard/vault

Features:
- private session mode
- memory review queue
- export data
- delete source
- clear assistant memory
- audit log
- cloud sync disabled/off by default
- connector permissions
- local data location

Private session:
- does not write embeddings
- does not write Mem0/personalization
- saves only if user explicitly saves

Export:
- JSON
- Markdown
- CSV for tasks/people
- source files optional later

Delete:
- delete source
- remove chunks
- remove memory items
- unlink generated tasks if source-only
- remove file refs
- write audit log

UI:
- danger zone
- confirmation modals
- plain-language consequences

Output:
- vault page
- privacy services
- audit logs
```

---

# Phase 15 — Desktop Packaging

```txt
You are Agent 15: desktop packaging engineer.

Goal:
Prepare Debo to be installable on Mac.

Preferred first:
- Electron for fast MVP

Tasks:
1. Inspect whether current app can be wrapped cleanly.
2. Add Electron shell if appropriate.
3. Configure local app data directory.
4. Ensure local DB path works.
5. Ensure local file storage path works.
6. Add dev command for desktop app.
7. Add build command for Mac.
8. Add app icon/name placeholders.
9. Document signing/notarization later.

Do not block web dev if desktop packaging is incomplete.
Make desktop support additive.

Output:
- desktop run command
- packaging notes
- remaining notarization steps
```

---

# Phase 16 — Optional Cloud Sync Planning

```txt
You are Agent 16: cloud sync planning engineer.

Goal:
Add placeholders and docs for future cloud sync without building it now.

Cloud sync is optional later and should be paid.

Principles:
- off by default
- encrypted
- user-controlled
- local remains primary
- no silent upload
- clear sync status

Research and document options:
- PowerSync
- ElectricSQL
- custom encrypted sync

Create docs:
- docs/SYNC.md
- sync data model notes
- conflict strategy notes
- encryption notes
- what not to sync by default

Add UI placeholder:
- Vault → Cloud Sync
- Status: Off
- CTA: Coming later

Do not build actual sync yet.

Output:
- sync plan docs
- UI placeholder
```

---

# Phase 17 — Final QA, Build, and Demo Flow

```txt
You are Agent 17: QA and polish engineer.

Goal:
Make Debo demo-ready.

Run:
- bun install
- bun run typecheck
- bun run build
- bun run build:web
- bun run build:app
- lint/test if available

Fix:
- TypeScript errors
- broken imports
- missing package exports
- duplicate UI rendering
- broken dynamic routes
- inconsistent docs
- env crashes
- hydration errors
- ugly empty states
- inaccessible tabs/buttons

Demo flow to verify:
1. Open app.
2. See Home / Open Loops.
3. Capture a journal/voice/mail memory.
4. Source processes.
5. Task/person/decision extracted.
6. Ask: “What did I promise Raj?”
7. Debo answers with citations.
8. Open cited source.
9. Save mail/source to memory.
10. Use Vault export/delete/private session controls.

Output:
- build results
- demo flow status
- remaining TODOs
```

---

# Prompt For Updating Existing README Only

```txt
Rewrite README.md for the current Debo direction.

Use this positioning:
Debo is a local-first private memory OS for Mac.

Make README honest:
- local-first by default
- source-backed memory
- cloud sync optional later
- Debo Mail is internal-only
- no real SMTP
- custom premium UI
- LangGraph/LangChain intelligence
- SQLite/local DB direction
- Electron first for MVP if desktop packaging is used

Remove or soften unimplemented claims:
- LoRA
- Tinker API
- latent manifolds
- sub-second Jarvis unless implemented
- cloud-only architecture

Include:
- product vision
- features
- architecture
- stack
- repo structure
- roadmap
- development commands
- environment notes
- license
```

---

# Prompt For Fixing The Current Mail Page Only

```txt
Focus only on /dashboard/mail.

Current issue:
The UI has a strong dark premium layout, but the message detail is empty and the context rail is skeleton-like.

Fix:
- auto-select first thread
- selected thread state
- message detail panel
- reply composer
- save to memory button
- turn into task button
- ask Debo about this mail button
- sender profile card in context rail
- related memories in context rail
- possible extracted task in context rail
- internal-only notice:
  “Debo Mail only works between Debo users. External emails are not supported.”

Do not:
- build SMTP
- allow external email
- replace the design with generic UI
- use CopilotKit UI

Make it feel like Superhuman-style internal memory mail, but with Debo's own dark editorial brand.
```

---

# Prompt For Claude To Run Parallel Agents

```txt
Use parallel subagents for this task.

Subagents:
1. Docs/architecture agent
2. DB/schema agent
3. Memory/ingestion agent
4. LangGraph agent
5. Frontend UI agent
6. Mail agent
7. Voice agent
8. Vault/privacy agent
9. QA/build agent

Each subagent should work in its own area and avoid conflicts.
After subagents finish, merge carefully.
Then run typecheck/build and fix all errors.

Do not stop after planning.
Implement.
```

---

## Final Product Test

Every phase should preserve this truth:

```txt
Debo remembers what you choose,
proves where it came from,
and keeps your data local by default.
```
