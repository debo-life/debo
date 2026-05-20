import { eq, desc } from "drizzle-orm";
import { db } from "../client.js";
import {
  chatThreads,
  chatMessages,
  answerCitations,
  type chatModes,
  type chatStrictnessLevels,
  type chatRoles,
} from "../schema/index.js";

type ChatMode = (typeof chatModes)[number];
type ChatStrictness = (typeof chatStrictnessLevels)[number];
type ChatRole = (typeof chatRoles)[number];

// ---------------------------------------------------------------------------
// Threads
// ---------------------------------------------------------------------------

export function createChatThread(params: {
  id: string;
  workspaceId: string;
  title?: string;
  mode?: ChatMode;
  strictness?: ChatStrictness;
}) {
  return db
    .insert(chatThreads)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      title: params.title ?? null,
      mode: params.mode ?? "recall",
      strictness: params.strictness ?? "only_my_memories",
    })
    .returning()
    .get();
}

export function getChatThreadById(id: string) {
  return db
    .select()
    .from(chatThreads)
    .where(eq(chatThreads.id, id))
    .get();
}

export function getChatThreadsByWorkspace(workspaceId: string, limit = 20) {
  return db
    .select()
    .from(chatThreads)
    .where(eq(chatThreads.workspaceId, workspaceId))
    .orderBy(desc(chatThreads.updatedAt))
    .limit(limit)
    .all();
}

export function updateChatThread(
  id: string,
  data: Partial<{
    title: string;
    mode: ChatMode;
    strictness: ChatStrictness;
  }>,
) {
  return db
    .update(chatThreads)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(chatThreads.id, id))
    .returning()
    .get();
}

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

export function createChatMessage(params: {
  id: string;
  threadId: string;
  role: ChatRole;
  content: string;
  sources?: Array<{ sourceId: string; excerpt: string }>;
}) {
  return db
    .insert(chatMessages)
    .values({
      id: params.id,
      threadId: params.threadId,
      role: params.role,
      content: params.content,
      sources: params.sources ?? null,
    })
    .returning()
    .get();
}

export function getMessagesByThread(threadId: string) {
  return db
    .select()
    .from(chatMessages)
    .where(eq(chatMessages.threadId, threadId))
    .orderBy(chatMessages.createdAt)
    .all();
}

// ---------------------------------------------------------------------------
// Citations
// ---------------------------------------------------------------------------

export function createAnswerCitation(params: {
  id: string;
  messageId: string;
  sourceId: string;
  chunkId?: string;
  excerpt: string;
  confidence?: string;
  startIndex?: number;
  endIndex?: number;
}) {
  return db
    .insert(answerCitations)
    .values({
      id: params.id,
      messageId: params.messageId,
      sourceId: params.sourceId,
      chunkId: params.chunkId ?? null,
      excerpt: params.excerpt,
      confidence: params.confidence ?? null,
      startIndex: params.startIndex ?? null,
      endIndex: params.endIndex ?? null,
    })
    .returning()
    .get();
}

export function getCitationsByMessage(messageId: string) {
  return db
    .select()
    .from(answerCitations)
    .where(eq(answerCitations.messageId, messageId))
    .all();
}
