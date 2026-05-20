import { sqliteTable, text, integer, real, blob, index } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// ---------------------------------------------------------------------------
// Enums (stored as text in SQLite)
// ---------------------------------------------------------------------------

export const sourceTypes = [
  "journal",
  "voice",
  "audio",
  "video",
  "file",
  "link",
  "debo_mail",
  "connector",
  "chat",
  "manual",
] as const;

export const sourceStatuses = [
  "draft",
  "saved",
  "processing",
  "ready",
  "needs_review",
  "failed",
  "deleted",
] as const;

export const memoryItemTypes = [
  "fact",
  "preference",
  "event",
  "promise",
  "decision",
  "task",
] as const;

export const confidenceLevels = [
  "strong_source_match",
  "partial_source_match",
  "weak_source_match",
  "no_source_found",
] as const;

export const entityTypes = [
  "person",
  "project",
  "org",
  "concept",
] as const;

export const projectStatuses = ["active", "paused", "completed"] as const;

export const taskStatuses = [
  "inbox",
  "todo",
  "in_progress",
  "done",
  "dismissed",
] as const;

export const taskPriorities = ["low", "medium", "high", "urgent"] as const;

export const decisionStatuses = ["active", "changed", "deprecated"] as const;

export const chatModes = [
  "recall",
  "summarize",
  "find_tasks",
  "plan",
  "draft",
  "compare",
] as const;

export const chatStrictnessLevels = [
  "only_my_memories",
  "memories_plus_reasoning",
  "brainstorm",
] as const;

export const chatRoles = ["user", "assistant"] as const;

export const mailParticipantRoles = ["from", "to", "cc"] as const;

// ---------------------------------------------------------------------------
// Helper: default timestamps
// ---------------------------------------------------------------------------

const defaultCreatedAt = text("createdAt")
  .notNull()
  .default(sql`(datetime('now'))`);

const defaultUpdatedAt = text("updatedAt")
  .notNull()
  .default(sql`(datetime('now'))`);

// ---------------------------------------------------------------------------
// Tables
// ---------------------------------------------------------------------------

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    username: text("username").notNull(),
    avatarUrl: text("avatarUrl"),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("users_email_idx").on(t.email),
    index("users_username_idx").on(t.username),
  ],
);

export const workspaces = sqliteTable(
  "workspaces",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    ownerId: text("ownerId")
      .notNull()
      .references(() => users.id),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [index("workspaces_ownerId_idx").on(t.ownerId)],
);

export const sources = sqliteTable(
  "sources",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    type: text("type", { enum: sourceTypes }).notNull(),
    title: text("title").notNull(),
    content: text("content"),
    summary: text("summary"),
    status: text("status", { enum: sourceStatuses })
      .notNull()
      .default("draft"),
    metadata: text("metadata", { mode: "json" }).$type<Record<string, unknown>>(),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("sources_workspaceId_idx").on(t.workspaceId),
    index("sources_type_idx").on(t.type),
    index("sources_status_idx").on(t.status),
  ],
);

export const sourceFiles = sqliteTable(
  "source_files",
  {
    id: text("id").primaryKey(),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    fileName: text("fileName").notNull(),
    filePath: text("filePath").notNull(),
    mimeType: text("mimeType").notNull(),
    size: integer("size").notNull(),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("source_files_sourceId_idx").on(t.sourceId),
    index("source_files_workspaceId_idx").on(t.workspaceId),
  ],
);

export const documents = sqliteTable(
  "documents",
  {
    id: text("id").primaryKey(),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    content: text("content").notNull(),
    format: text("format").notNull(),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("documents_sourceId_idx").on(t.sourceId),
    index("documents_workspaceId_idx").on(t.workspaceId),
  ],
);

export const transcripts = sqliteTable(
  "transcripts",
  {
    id: text("id").primaryKey(),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    content: text("content").notNull(),
    language: text("language"),
    duration: real("duration"),
    timestamps: text("timestamps", { mode: "json" }).$type<
      Array<{ start: number; end: number; text: string }>
    >(),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("transcripts_sourceId_idx").on(t.sourceId),
    index("transcripts_workspaceId_idx").on(t.workspaceId),
  ],
);

export const memoryChunks = sqliteTable(
  "memory_chunks",
  {
    id: text("id").primaryKey(),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    content: text("content").notNull(),
    embedding: blob("embedding"),
    chunkIndex: integer("chunkIndex").notNull(),
    startOffset: integer("startOffset"),
    endOffset: integer("endOffset"),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("memory_chunks_sourceId_idx").on(t.sourceId),
    index("memory_chunks_workspaceId_idx").on(t.workspaceId),
  ],
);

export const memoryItems = sqliteTable(
  "memory_items",
  {
    id: text("id").primaryKey(),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    type: text("type", { enum: memoryItemTypes }).notNull(),
    content: text("content").notNull(),
    confidence: text("confidence", { enum: confidenceLevels }).notNull(),
    reviewed: integer("reviewed", { mode: "boolean" }).notNull().default(false),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("memory_items_sourceId_idx").on(t.sourceId),
    index("memory_items_workspaceId_idx").on(t.workspaceId),
    index("memory_items_type_idx").on(t.type),
  ],
);

export const entities = sqliteTable(
  "entities",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    name: text("name").notNull(),
    type: text("type", { enum: entityTypes }).notNull(),
    metadata: text("metadata", { mode: "json" }).$type<Record<string, unknown>>(),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("entities_workspaceId_idx").on(t.workspaceId),
    index("entities_type_idx").on(t.type),
  ],
);

export const people = sqliteTable(
  "people",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    name: text("name").notNull(),
    email: text("email"),
    avatarUrl: text("avatarUrl"),
    company: text("company"),
    role: text("role"),
    notes: text("notes"),
    lastMentionedAt: text("lastMentionedAt"),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("people_workspaceId_idx").on(t.workspaceId),
    index("people_name_idx").on(t.name),
  ],
);

export const personMentions = sqliteTable(
  "person_mentions",
  {
    id: text("id").primaryKey(),
    personId: text("personId")
      .notNull()
      .references(() => people.id),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    context: text("context"),
    timestamp: text("timestamp"),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("person_mentions_personId_idx").on(t.personId),
    index("person_mentions_sourceId_idx").on(t.sourceId),
    index("person_mentions_workspaceId_idx").on(t.workspaceId),
  ],
);

export const projects = sqliteTable(
  "projects",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    name: text("name").notNull(),
    description: text("description"),
    status: text("status", { enum: projectStatuses })
      .notNull()
      .default("active"),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("projects_workspaceId_idx").on(t.workspaceId),
    index("projects_status_idx").on(t.status),
  ],
);

export const projectLinks = sqliteTable(
  "project_links",
  {
    id: text("id").primaryKey(),
    projectId: text("projectId")
      .notNull()
      .references(() => projects.id),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("project_links_projectId_idx").on(t.projectId),
    index("project_links_sourceId_idx").on(t.sourceId),
  ],
);

export const tasks = sqliteTable(
  "tasks",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    title: text("title").notNull(),
    description: text("description"),
    status: text("status", { enum: taskStatuses })
      .notNull()
      .default("inbox"),
    priority: text("priority", { enum: taskPriorities })
      .notNull()
      .default("medium"),
    dueDate: text("dueDate"),
    confidence: text("confidence"),
    reviewed: integer("reviewed", { mode: "boolean" }).notNull().default(false),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("tasks_workspaceId_idx").on(t.workspaceId),
    index("tasks_sourceId_idx").on(t.sourceId),
    index("tasks_status_idx").on(t.status),
    index("tasks_priority_idx").on(t.priority),
  ],
);

export const decisions = sqliteTable(
  "decisions",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    title: text("title").notNull(),
    description: text("description"),
    status: text("status", { enum: decisionStatuses })
      .notNull()
      .default("active"),
    decidedAt: text("decidedAt"),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("decisions_workspaceId_idx").on(t.workspaceId),
    index("decisions_sourceId_idx").on(t.sourceId),
    index("decisions_status_idx").on(t.status),
  ],
);

export const memoryRelations = sqliteTable(
  "memory_relations",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    fromEntityId: text("fromEntityId")
      .notNull()
      .references(() => entities.id),
    toEntityId: text("toEntityId")
      .notNull()
      .references(() => entities.id),
    relationType: text("relationType").notNull(),
    sourceId: text("sourceId").references(() => sources.id),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("memory_relations_workspaceId_idx").on(t.workspaceId),
    index("memory_relations_fromEntityId_idx").on(t.fromEntityId),
    index("memory_relations_toEntityId_idx").on(t.toEntityId),
  ],
);

export const chatThreads = sqliteTable(
  "chat_threads",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    title: text("title"),
    mode: text("mode", { enum: chatModes }).notNull().default("recall"),
    strictness: text("strictness", { enum: chatStrictnessLevels })
      .notNull()
      .default("only_my_memories"),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [index("chat_threads_workspaceId_idx").on(t.workspaceId)],
);

export const chatMessages = sqliteTable(
  "chat_messages",
  {
    id: text("id").primaryKey(),
    threadId: text("threadId")
      .notNull()
      .references(() => chatThreads.id),
    role: text("role", { enum: chatRoles }).notNull(),
    content: text("content").notNull(),
    sources: text("sources", { mode: "json" }).$type<
      Array<{ sourceId: string; excerpt: string }>
    >(),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("chat_messages_threadId_idx").on(t.threadId),
  ],
);

export const answerCitations = sqliteTable(
  "answer_citations",
  {
    id: text("id").primaryKey(),
    messageId: text("messageId")
      .notNull()
      .references(() => chatMessages.id),
    sourceId: text("sourceId")
      .notNull()
      .references(() => sources.id),
    chunkId: text("chunkId").references(() => memoryChunks.id),
    excerpt: text("excerpt").notNull(),
    confidence: text("confidence"),
    startIndex: integer("startIndex"),
    endIndex: integer("endIndex"),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("answer_citations_messageId_idx").on(t.messageId),
    index("answer_citations_sourceId_idx").on(t.sourceId),
  ],
);

export const deboMailAddresses = sqliteTable(
  "debo_mail_addresses",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    username: text("username").notNull(),
    displayName: text("displayName"),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("debo_mail_addresses_workspaceId_idx").on(t.workspaceId),
    index("debo_mail_addresses_username_idx").on(t.username),
  ],
);

export const deboMailThreads = sqliteTable(
  "debo_mail_threads",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    subject: text("subject").notNull(),
    lastMessageAt: text("lastMessageAt"),
    isRead: integer("isRead", { mode: "boolean" }).notNull().default(false),
    isArchived: integer("isArchived", { mode: "boolean" }).notNull().default(false),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("debo_mail_threads_workspaceId_idx").on(t.workspaceId),
    index("debo_mail_threads_isRead_idx").on(t.isRead),
    index("debo_mail_threads_isArchived_idx").on(t.isArchived),
  ],
);

export const deboMailMessages = sqliteTable(
  "debo_mail_messages",
  {
    id: text("id").primaryKey(),
    threadId: text("threadId")
      .notNull()
      .references(() => deboMailThreads.id),
    fromAddressId: text("fromAddressId")
      .notNull()
      .references(() => deboMailAddresses.id),
    toAddressId: text("toAddressId")
      .notNull()
      .references(() => deboMailAddresses.id),
    content: text("content").notNull(),
    isRead: integer("isRead", { mode: "boolean" }).notNull().default(false),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("debo_mail_messages_threadId_idx").on(t.threadId),
    index("debo_mail_messages_fromAddressId_idx").on(t.fromAddressId),
    index("debo_mail_messages_toAddressId_idx").on(t.toAddressId),
  ],
);

export const deboMailParticipants = sqliteTable(
  "debo_mail_participants",
  {
    id: text("id").primaryKey(),
    threadId: text("threadId")
      .notNull()
      .references(() => deboMailThreads.id),
    addressId: text("addressId")
      .notNull()
      .references(() => deboMailAddresses.id),
    role: text("role", { enum: mailParticipantRoles }).notNull(),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("debo_mail_participants_threadId_idx").on(t.threadId),
    index("debo_mail_participants_addressId_idx").on(t.addressId),
  ],
);

export const auditLogs = sqliteTable(
  "audit_logs",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    action: text("action").notNull(),
    entityType: text("entityType").notNull(),
    entityId: text("entityId").notNull(),
    metadata: text("metadata", { mode: "json" }).$type<Record<string, unknown>>(),
    createdAt: defaultCreatedAt,
  },
  (t) => [
    index("audit_logs_workspaceId_idx").on(t.workspaceId),
    index("audit_logs_entityType_idx").on(t.entityType),
    index("audit_logs_entityId_idx").on(t.entityId),
  ],
);

export const settings = sqliteTable(
  "settings",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspaceId")
      .notNull()
      .references(() => workspaces.id),
    key: text("key").notNull(),
    value: text("value").notNull(),
    createdAt: defaultCreatedAt,
    updatedAt: defaultUpdatedAt,
  },
  (t) => [
    index("settings_workspaceId_idx").on(t.workspaceId),
    index("settings_key_idx").on(t.key),
  ],
);
