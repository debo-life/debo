import { z } from "zod";

// --- Enums / Literal Union Types ---

export const SourceTypeSchema = z.enum([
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
]);
export type SourceType = z.infer<typeof SourceTypeSchema>;

export const SourceStatusSchema = z.enum([
  "draft",
  "saved",
  "processing",
  "ready",
  "needs_review",
  "failed",
  "deleted",
]);
export type SourceStatus = z.infer<typeof SourceStatusSchema>;

export const MemoryItemTypeSchema = z.enum([
  "fact",
  "preference",
  "event",
  "promise",
  "decision",
  "task",
]);
export type MemoryItemType = z.infer<typeof MemoryItemTypeSchema>;

export const ConfidenceSchema = z.enum([
  "strong_source_match",
  "partial_source_match",
  "weak_source_match",
  "no_source_found",
]);
export type Confidence = z.infer<typeof ConfidenceSchema>;

export const TaskStatusSchema = z.enum([
  "inbox",
  "todo",
  "in_progress",
  "done",
  "dismissed",
]);
export type TaskStatus = z.infer<typeof TaskStatusSchema>;

export const TaskPrioritySchema = z.enum([
  "low",
  "medium",
  "high",
  "urgent",
]);
export type TaskPriority = z.infer<typeof TaskPrioritySchema>;

export const DecisionStatusSchema = z.enum([
  "active",
  "changed",
  "deprecated",
]);
export type DecisionStatus = z.infer<typeof DecisionStatusSchema>;

export const AskModeSchema = z.enum([
  "recall",
  "summarize",
  "find_tasks",
  "plan",
  "draft",
  "compare",
]);
export type AskMode = z.infer<typeof AskModeSchema>;

export const SourceStrictnessSchema = z.enum([
  "only_my_memories",
  "memories_plus_reasoning",
  "brainstorm",
]);
export type SourceStrictness = z.infer<typeof SourceStrictnessSchema>;

export const EntityTypeSchema = z.enum([
  "person",
  "project",
  "org",
  "concept",
]);
export type EntityType = z.infer<typeof EntityTypeSchema>;

export const ChatRoleSchema = z.enum(["user", "assistant"]);
export type ChatRole = z.infer<typeof ChatRoleSchema>;

export const MailRoleSchema = z.enum(["from", "to", "cc"]);
export type MailRole = z.infer<typeof MailRoleSchema>;

export const ProjectStatusSchema = z.enum([
  "active",
  "paused",
  "completed",
]);
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

// --- Interfaces / Zod Schemas ---

export const SourceFileSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  filename: z.string(),
  mimeType: z.string(),
  size: z.number(),
  path: z.string(),
  createdAt: z.string().datetime(),
});
export type SourceFile = z.infer<typeof SourceFileSchema>;

export const SourceSchema = z.object({
  id: z.string(),
  type: SourceTypeSchema,
  status: SourceStatusSchema,
  title: z.string(),
  content: z.string().optional(),
  url: z.string().optional(),
  sourceFileId: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Source = z.infer<typeof SourceSchema>;

export const DocumentSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  title: z.string(),
  content: z.string(),
  format: z.string(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});
export type Document = z.infer<typeof DocumentSchema>;

export const TranscriptSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  text: z.string(),
  segments: z
    .array(
      z.object({
        start: z.number(),
        end: z.number(),
        text: z.string(),
        speaker: z.string().optional(),
      })
    )
    .optional(),
  language: z.string().optional(),
});
export type Transcript = z.infer<typeof TranscriptSchema>;

export const MemoryChunkSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  content: z.string(),
  index: z.number(),
  embedding: z.array(z.number()).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
});
export type MemoryChunk = z.infer<typeof MemoryChunkSchema>;

export const MemoryItemSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  type: MemoryItemTypeSchema,
  content: z.string(),
  confidence: ConfidenceSchema,
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type MemoryItem = z.infer<typeof MemoryItemSchema>;

export const EntitySchema = z.object({
  id: z.string(),
  type: EntityTypeSchema,
  name: z.string(),
  normalized: z.string(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
});
export type Entity = z.infer<typeof EntitySchema>;

export const PeopleSchema = z.object({
  id: z.string(),
  name: z.string(),
  normalized: z.string(),
  role: z.string().optional(),
  org: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
});
export type People = z.infer<typeof PeopleSchema>;

export const PersonMentionSchema = z.object({
  id: z.string(),
  personId: z.string(),
  sourceId: z.string(),
  chunkId: z.string().optional(),
  context: z.string().optional(),
  createdAt: z.string().datetime(),
});
export type PersonMention = z.infer<typeof PersonMentionSchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  status: ProjectStatusSchema,
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Project = z.infer<typeof ProjectSchema>;

export const ProjectLinkSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  sourceId: z.string().optional(),
  taskId: z.string().optional(),
  decisionId: z.string().optional(),
  createdAt: z.string().datetime(),
});
export type ProjectLink = z.infer<typeof ProjectLinkSchema>;

export const TaskSchema = z.object({
  id: z.string(),
  sourceId: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  status: TaskStatusSchema,
  priority: TaskPrioritySchema,
  assignee: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Task = z.infer<typeof TaskSchema>;

export const DecisionSchema = z.object({
  id: z.string(),
  sourceId: z.string().optional(),
  title: z.string(),
  content: z.string(),
  status: DecisionStatusSchema,
  context: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Decision = z.infer<typeof DecisionSchema>;

export const AnswerCitationSchema = z.object({
  chunkId: z.string(),
  sourceId: z.string(),
  sourceTitle: z.string(),
  sourceType: SourceTypeSchema,
  excerpt: z.string(),
  relevance: z.number().min(0).max(1),
});
export type AnswerCitation = z.infer<typeof AnswerCitationSchema>;

export const ChatMessageSchema = z.object({
  id: z.string(),
  threadId: z.string(),
  role: ChatRoleSchema,
  content: z.string(),
  citations: z.array(AnswerCitationSchema).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const ChatThreadSchema = z.object({
  id: z.string(),
  title: z.string().optional(),
  messages: z.array(ChatMessageSchema).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type ChatThread = z.infer<typeof ChatThreadSchema>;

export const DeboMailAddressSchema = z.object({
  name: z.string().optional(),
  email: z.string(),
});
export type DeboMailAddress = z.infer<typeof DeboMailAddressSchema>;

export const DeboMailParticipantSchema = z.object({
  address: DeboMailAddressSchema,
  role: MailRoleSchema,
});
export type DeboMailParticipant = z.infer<typeof DeboMailParticipantSchema>;

export const DeboMailMessageSchema = z.object({
  id: z.string(),
  threadId: z.string(),
  subject: z.string(),
  body: z.string(),
  participants: z.array(DeboMailParticipantSchema),
  sentAt: z.string().datetime(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});
export type DeboMailMessage = z.infer<typeof DeboMailMessageSchema>;

export const DeboMailThreadSchema = z.object({
  id: z.string(),
  subject: z.string(),
  messages: z.array(DeboMailMessageSchema).optional(),
  participants: z.array(DeboMailParticipantSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type DeboMailThread = z.infer<typeof DeboMailThreadSchema>;

export const AuditLogSchema = z.object({
  id: z.string(),
  action: z.string(),
  entityType: z.string(),
  entityId: z.string(),
  changes: z.record(z.string(), z.unknown()).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string().datetime(),
});
export type AuditLog = z.infer<typeof AuditLogSchema>;

export const SearchResultSchema = z.object({
  source: SourceSchema,
  chunks: z.array(MemoryChunkSchema),
  score: z.number(),
  citation: AnswerCitationSchema,
});
export type SearchResult = z.infer<typeof SearchResultSchema>;

export const AskResponseSchema = z.object({
  answer: z.string(),
  citations: z.array(AnswerCitationSchema),
  suggestedActions: z.array(z.string()),
  sources: z.array(SourceSchema),
});
export type AskResponse = z.infer<typeof AskResponseSchema>;

export const MemoryReceiptSchema = z.object({
  source: SourceSchema,
  people: z.array(PeopleSchema),
  tasks: z.array(TaskSchema),
  decisions: z.array(DecisionSchema),
  chunksCount: z.number(),
});
export type MemoryReceipt = z.infer<typeof MemoryReceiptSchema>;
