/**
 * Creates all tables directly from the Drizzle schema using bun:sqlite.
 * Run with: bun run src/migrate.ts
 *
 * This bypasses drizzle-kit (which requires better-sqlite3 native bindings)
 * and instead uses the bun:sqlite driver + drizzle-orm's SQL generation.
 */
import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { sql } from "drizzle-orm";
import * as schema from "./schema/index.js";

const databaseUrl = process.env.DATABASE_URL ?? "./debo.db";
const sqlite = new Database(databaseUrl);
sqlite.exec("PRAGMA journal_mode = WAL");
sqlite.exec("PRAGMA foreign_keys = ON");

const db = drizzle(sqlite, { schema });

// Get all table names from the schema and create them
// Drizzle-orm exposes the table creation DDL through its introspection

console.log("Creating tables...");

// We execute raw DDL since drizzle-kit push is unavailable without better-sqlite3 native bindings.
// These statements mirror the schema in ./schema/index.ts exactly.

const ddl = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  username TEXT NOT NULL,
  avatarUrl TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);
CREATE INDEX IF NOT EXISTS users_username_idx ON users(username);

CREATE TABLE IF NOT EXISTS workspaces (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  ownerId TEXT NOT NULL REFERENCES users(id),
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS workspaces_ownerId_idx ON workspaces(ownerId);

CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  summary TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  metadata TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS sources_workspaceId_idx ON sources(workspaceId);
CREATE INDEX IF NOT EXISTS sources_type_idx ON sources(type);
CREATE INDEX IF NOT EXISTS sources_status_idx ON sources(status);

CREATE TABLE IF NOT EXISTS source_files (
  id TEXT PRIMARY KEY NOT NULL,
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  fileName TEXT NOT NULL,
  filePath TEXT NOT NULL,
  mimeType TEXT NOT NULL,
  size INTEGER NOT NULL,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS source_files_sourceId_idx ON source_files(sourceId);
CREATE INDEX IF NOT EXISTS source_files_workspaceId_idx ON source_files(workspaceId);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY NOT NULL,
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  content TEXT NOT NULL,
  format TEXT NOT NULL,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS documents_sourceId_idx ON documents(sourceId);
CREATE INDEX IF NOT EXISTS documents_workspaceId_idx ON documents(workspaceId);

CREATE TABLE IF NOT EXISTS transcripts (
  id TEXT PRIMARY KEY NOT NULL,
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  content TEXT NOT NULL,
  language TEXT,
  duration REAL,
  timestamps TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS transcripts_sourceId_idx ON transcripts(sourceId);
CREATE INDEX IF NOT EXISTS transcripts_workspaceId_idx ON transcripts(workspaceId);

CREATE TABLE IF NOT EXISTS memory_chunks (
  id TEXT PRIMARY KEY NOT NULL,
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  content TEXT NOT NULL,
  embedding BLOB,
  chunkIndex INTEGER NOT NULL,
  startOffset INTEGER,
  endOffset INTEGER,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS memory_chunks_sourceId_idx ON memory_chunks(sourceId);
CREATE INDEX IF NOT EXISTS memory_chunks_workspaceId_idx ON memory_chunks(workspaceId);

CREATE TABLE IF NOT EXISTS memory_items (
  id TEXT PRIMARY KEY NOT NULL,
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  type TEXT NOT NULL,
  content TEXT NOT NULL,
  confidence TEXT NOT NULL,
  reviewed INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS memory_items_sourceId_idx ON memory_items(sourceId);
CREATE INDEX IF NOT EXISTS memory_items_workspaceId_idx ON memory_items(workspaceId);
CREATE INDEX IF NOT EXISTS memory_items_type_idx ON memory_items(type);

CREATE TABLE IF NOT EXISTS entities (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  metadata TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS entities_workspaceId_idx ON entities(workspaceId);
CREATE INDEX IF NOT EXISTS entities_type_idx ON entities(type);

CREATE TABLE IF NOT EXISTS people (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  name TEXT NOT NULL,
  email TEXT,
  avatarUrl TEXT,
  company TEXT,
  role TEXT,
  notes TEXT,
  lastMentionedAt TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS people_workspaceId_idx ON people(workspaceId);
CREATE INDEX IF NOT EXISTS people_name_idx ON people(name);

CREATE TABLE IF NOT EXISTS person_mentions (
  id TEXT PRIMARY KEY NOT NULL,
  personId TEXT NOT NULL REFERENCES people(id),
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  context TEXT,
  timestamp TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS person_mentions_personId_idx ON person_mentions(personId);
CREATE INDEX IF NOT EXISTS person_mentions_sourceId_idx ON person_mentions(sourceId);
CREATE INDEX IF NOT EXISTS person_mentions_workspaceId_idx ON person_mentions(workspaceId);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS projects_workspaceId_idx ON projects(workspaceId);
CREATE INDEX IF NOT EXISTS projects_status_idx ON projects(status);

CREATE TABLE IF NOT EXISTS project_links (
  id TEXT PRIMARY KEY NOT NULL,
  projectId TEXT NOT NULL REFERENCES projects(id),
  sourceId TEXT NOT NULL REFERENCES sources(id),
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS project_links_projectId_idx ON project_links(projectId);
CREATE INDEX IF NOT EXISTS project_links_sourceId_idx ON project_links(sourceId);

CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  sourceId TEXT NOT NULL REFERENCES sources(id),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'inbox',
  priority TEXT NOT NULL DEFAULT 'medium',
  dueDate TEXT,
  confidence TEXT,
  reviewed INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS tasks_workspaceId_idx ON tasks(workspaceId);
CREATE INDEX IF NOT EXISTS tasks_sourceId_idx ON tasks(sourceId);
CREATE INDEX IF NOT EXISTS tasks_status_idx ON tasks(status);
CREATE INDEX IF NOT EXISTS tasks_priority_idx ON tasks(priority);

CREATE TABLE IF NOT EXISTS decisions (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  sourceId TEXT NOT NULL REFERENCES sources(id),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  decidedAt TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS decisions_workspaceId_idx ON decisions(workspaceId);
CREATE INDEX IF NOT EXISTS decisions_sourceId_idx ON decisions(sourceId);
CREATE INDEX IF NOT EXISTS decisions_status_idx ON decisions(status);

CREATE TABLE IF NOT EXISTS memory_relations (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  fromEntityId TEXT NOT NULL REFERENCES entities(id),
  toEntityId TEXT NOT NULL REFERENCES entities(id),
  relationType TEXT NOT NULL,
  sourceId TEXT REFERENCES sources(id),
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS memory_relations_workspaceId_idx ON memory_relations(workspaceId);
CREATE INDEX IF NOT EXISTS memory_relations_fromEntityId_idx ON memory_relations(fromEntityId);
CREATE INDEX IF NOT EXISTS memory_relations_toEntityId_idx ON memory_relations(toEntityId);

CREATE TABLE IF NOT EXISTS chat_threads (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  title TEXT,
  mode TEXT NOT NULL DEFAULT 'recall',
  strictness TEXT NOT NULL DEFAULT 'only_my_memories',
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS chat_threads_workspaceId_idx ON chat_threads(workspaceId);

CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY NOT NULL,
  threadId TEXT NOT NULL REFERENCES chat_threads(id),
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  sources TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS chat_messages_threadId_idx ON chat_messages(threadId);

CREATE TABLE IF NOT EXISTS answer_citations (
  id TEXT PRIMARY KEY NOT NULL,
  messageId TEXT NOT NULL REFERENCES chat_messages(id),
  sourceId TEXT NOT NULL REFERENCES sources(id),
  chunkId TEXT REFERENCES memory_chunks(id),
  excerpt TEXT NOT NULL,
  confidence TEXT,
  startIndex INTEGER,
  endIndex INTEGER,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS answer_citations_messageId_idx ON answer_citations(messageId);
CREATE INDEX IF NOT EXISTS answer_citations_sourceId_idx ON answer_citations(sourceId);

CREATE TABLE IF NOT EXISTS debo_mail_addresses (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  username TEXT NOT NULL,
  displayName TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS debo_mail_addresses_workspaceId_idx ON debo_mail_addresses(workspaceId);
CREATE INDEX IF NOT EXISTS debo_mail_addresses_username_idx ON debo_mail_addresses(username);

CREATE TABLE IF NOT EXISTS debo_mail_threads (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  subject TEXT NOT NULL,
  lastMessageAt TEXT,
  isRead INTEGER NOT NULL DEFAULT 0,
  isArchived INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS debo_mail_threads_workspaceId_idx ON debo_mail_threads(workspaceId);
CREATE INDEX IF NOT EXISTS debo_mail_threads_isRead_idx ON debo_mail_threads(isRead);
CREATE INDEX IF NOT EXISTS debo_mail_threads_isArchived_idx ON debo_mail_threads(isArchived);

CREATE TABLE IF NOT EXISTS debo_mail_messages (
  id TEXT PRIMARY KEY NOT NULL,
  threadId TEXT NOT NULL REFERENCES debo_mail_threads(id),
  fromAddressId TEXT NOT NULL REFERENCES debo_mail_addresses(id),
  toAddressId TEXT NOT NULL REFERENCES debo_mail_addresses(id),
  content TEXT NOT NULL,
  isRead INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS debo_mail_messages_threadId_idx ON debo_mail_messages(threadId);
CREATE INDEX IF NOT EXISTS debo_mail_messages_fromAddressId_idx ON debo_mail_messages(fromAddressId);
CREATE INDEX IF NOT EXISTS debo_mail_messages_toAddressId_idx ON debo_mail_messages(toAddressId);

CREATE TABLE IF NOT EXISTS debo_mail_participants (
  id TEXT PRIMARY KEY NOT NULL,
  threadId TEXT NOT NULL REFERENCES debo_mail_threads(id),
  addressId TEXT NOT NULL REFERENCES debo_mail_addresses(id),
  role TEXT NOT NULL,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS debo_mail_participants_threadId_idx ON debo_mail_participants(threadId);
CREATE INDEX IF NOT EXISTS debo_mail_participants_addressId_idx ON debo_mail_participants(addressId);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  action TEXT NOT NULL,
  entityType TEXT NOT NULL,
  entityId TEXT NOT NULL,
  metadata TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS audit_logs_workspaceId_idx ON audit_logs(workspaceId);
CREATE INDEX IF NOT EXISTS audit_logs_entityType_idx ON audit_logs(entityType);
CREATE INDEX IF NOT EXISTS audit_logs_entityId_idx ON audit_logs(entityId);

CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY NOT NULL,
  workspaceId TEXT NOT NULL REFERENCES workspaces(id),
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS settings_workspaceId_idx ON settings(workspaceId);
CREATE INDEX IF NOT EXISTS settings_key_idx ON settings(key);
`;

sqlite.exec(ddl);
console.log("All tables and indexes created successfully.");
