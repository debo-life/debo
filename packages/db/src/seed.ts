import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import * as schema from "./schema/index.js";
import {
  users,
  workspaces,
  people,
  projects,
  sources,
  transcripts,
  memoryChunks,
  memoryItems,
  tasks,
  decisions,
  personMentions,
  deboMailAddresses,
  deboMailThreads,
  deboMailMessages,
  deboMailParticipants,
  chatThreads,
  chatMessages,
  auditLogs,
} from "./schema/index.js";

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

const databaseUrl = process.env.DATABASE_URL ?? "./debo.db";
const sqlite = new Database(databaseUrl);
sqlite.exec("PRAGMA journal_mode = WAL");
sqlite.exec("PRAGMA foreign_keys = ON");
const db = drizzle(sqlite, { schema });

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function now(): string {
  return new Date().toISOString();
}

// ---------------------------------------------------------------------------
// Seed data
// ---------------------------------------------------------------------------

console.log("Seeding database...");

// User
db.insert(users)
  .values({
    id: "user_1",
    name: "Shaswat",
    email: "shaswat@debo.life",
    username: "shaswat",
    avatarUrl: null,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Workspace
db.insert(workspaces)
  .values({
    id: "ws_1",
    name: "Personal",
    ownerId: "user_1",
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// People
db.insert(people)
  .values({
    id: "person_1",
    workspaceId: "ws_1",
    name: "Raj",
    email: null,
    avatarUrl: null,
    company: null,
    role: null,
    notes: null,
    lastMentionedAt: now(),
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

db.insert(people)
  .values({
    id: "person_2",
    workspaceId: "ws_1",
    name: "Dev",
    email: null,
    avatarUrl: null,
    company: null,
    role: null,
    notes: null,
    lastMentionedAt: null,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Project
db.insert(projects)
  .values({
    id: "proj_1",
    workspaceId: "ws_1",
    name: "Debo",
    description: "Local-first private memory OS",
    status: "active",
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Source: voice note from Marketing Sync
db.insert(sources)
  .values({
    id: "src_1",
    workspaceId: "ws_1",
    type: "voice",
    title: "Marketing Sync - Voice Note",
    content:
      "I promised Raj I'll send the Q4 budget allocation by Friday",
    summary: "Promise to send Q4 budget allocation to Raj by Friday",
    status: "ready",
    metadata: null,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Transcript for voice note
db.insert(transcripts)
  .values({
    id: "transcript_1",
    sourceId: "src_1",
    workspaceId: "ws_1",
    content:
      "I promised Raj I'll send the Q4 budget allocation by Friday",
    language: "en",
    duration: 12.5,
    timestamps: [
      { start: 0, end: 12.5, text: "I promised Raj I'll send the Q4 budget allocation by Friday" },
    ],
    createdAt: now(),
  })
  .run();

// Source: journal entry about Debo architecture
db.insert(sources)
  .values({
    id: "src_2",
    workspaceId: "ws_1",
    type: "journal",
    title: "Debo Architecture Notes",
    content:
      "Decided to go local-first for Debo. SQLite as the primary store, with embedding search done locally. No cloud dependency for the core memory layer.",
    summary: "Architecture decision: local-first with SQLite for Debo",
    status: "ready",
    metadata: null,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Memory chunk from voice note
db.insert(memoryChunks)
  .values({
    id: "chunk_1",
    sourceId: "src_1",
    workspaceId: "ws_1",
    content:
      "I promised Raj I'll send the Q4 budget allocation by Friday",
    embedding: null,
    chunkIndex: 0,
    startOffset: 0,
    endOffset: 60,
    createdAt: now(),
  })
  .run();

// Memory item: promise to Raj about Q4 budget
db.insert(memoryItems)
  .values({
    id: "mem_1",
    sourceId: "src_1",
    workspaceId: "ws_1",
    type: "promise",
    content: "Promised Raj to send the Q4 budget allocation by Friday",
    confidence: "strong_source_match",
    reviewed: true,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Task: Send Q4 budget to Raj
db.insert(tasks)
  .values({
    id: "task_1",
    workspaceId: "ws_1",
    sourceId: "src_1",
    title: "Send Q4 budget allocation to Raj",
    description:
      "From Marketing Sync voice note: promised Raj the Q4 budget allocation by Friday",
    status: "todo",
    priority: "high",
    dueDate: "Friday",
    confidence: "strong_source_match",
    reviewed: true,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Decision: Use local-first architecture for Debo
db.insert(decisions)
  .values({
    id: "dec_1",
    workspaceId: "ws_1",
    sourceId: "src_2",
    title: "Use local-first architecture for Debo",
    description:
      "SQLite as the primary store, embedding search done locally. No cloud dependency for the core memory layer.",
    status: "active",
    decidedAt: now(),
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Person mention: Raj in voice note
db.insert(personMentions)
  .values({
    id: "mention_1",
    personId: "person_1",
    sourceId: "src_1",
    workspaceId: "ws_1",
    context: "Promised Raj to send Q4 budget allocation by Friday",
    timestamp: "5.2",
    createdAt: now(),
  })
  .run();

// Debo Mail address
db.insert(deboMailAddresses)
  .values({
    id: "addr_1",
    workspaceId: "ws_1",
    username: "shaswat",
    displayName: "Shaswat",
    createdAt: now(),
  })
  .run();

db.insert(deboMailAddresses)
  .values({
    id: "addr_2",
    workspaceId: "ws_1",
    username: "raj",
    displayName: "Raj",
    createdAt: now(),
  })
  .run();

// Debo Mail thread
db.insert(deboMailThreads)
  .values({
    id: "mail_thread_1",
    workspaceId: "ws_1",
    subject: "Q4 Budget Allocation",
    lastMessageAt: now(),
    isRead: false,
    isArchived: false,
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

// Debo Mail participants
db.insert(deboMailParticipants)
  .values({
    id: "participant_1",
    threadId: "mail_thread_1",
    addressId: "addr_1",
    role: "from",
    createdAt: now(),
  })
  .run();

db.insert(deboMailParticipants)
  .values({
    id: "participant_2",
    threadId: "mail_thread_1",
    addressId: "addr_2",
    role: "to",
    createdAt: now(),
  })
  .run();

// Debo Mail message
db.insert(deboMailMessages)
  .values({
    id: "mail_msg_1",
    threadId: "mail_thread_1",
    fromAddressId: "addr_1",
    toAddressId: "addr_2",
    content: "Hey Raj, attaching the Q4 budget allocation as discussed.",
    isRead: false,
    createdAt: now(),
  })
  .run();

// Chat thread for "What did I promise Raj?"
db.insert(chatThreads)
  .values({
    id: "chat_1",
    workspaceId: "ws_1",
    title: "What did I promise Raj?",
    mode: "recall",
    strictness: "only_my_memories",
    createdAt: now(),
    updatedAt: now(),
  })
  .run();

db.insert(chatMessages)
  .values({
    id: "chat_msg_1",
    threadId: "chat_1",
    role: "user",
    content: "What did I promise Raj?",
    sources: null,
    createdAt: now(),
  })
  .run();

db.insert(chatMessages)
  .values({
    id: "chat_msg_2",
    threadId: "chat_1",
    role: "assistant",
    content:
      "You promised Raj to send the Q4 budget allocation by Friday. This was mentioned in your Marketing Sync voice note.",
    sources: [{ sourceId: "src_1", excerpt: "I promised Raj I'll send the Q4 budget allocation by Friday" }],
    createdAt: now(),
  })
  .run();

// Audit logs
const auditEntries = [
  { entityType: "source", entityId: "src_1", action: "created" },
  { entityType: "source", entityId: "src_2", action: "created" },
  { entityType: "memory_item", entityId: "mem_1", action: "created" },
  { entityType: "task", entityId: "task_1", action: "created" },
  { entityType: "decision", entityId: "dec_1", action: "created" },
];

for (const entry of auditEntries) {
  db.insert(auditLogs)
    .values({
      id: `audit_${entry.entityType}_${entry.entityId}`,
      workspaceId: "ws_1",
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId,
      metadata: { seeded: true },
      createdAt: now(),
    })
    .run();
}

console.log("Seed complete.");
