import { eq, and, desc } from "drizzle-orm";
import { db } from "../client.js";
import {
  memoryChunks,
  memoryItems,
  type memoryItemTypes,
  type confidenceLevels,
} from "../schema/index.js";

type MemoryItemType = (typeof memoryItemTypes)[number];
type ConfidenceLevel = (typeof confidenceLevels)[number];

// ---------------------------------------------------------------------------
// Memory Chunks
// ---------------------------------------------------------------------------

export function createMemoryChunk(params: {
  id: string;
  sourceId: string;
  workspaceId: string;
  content: string;
  embedding?: Buffer;
  chunkIndex: number;
  startOffset?: number;
  endOffset?: number;
}) {
  return db
    .insert(memoryChunks)
    .values({
      id: params.id,
      sourceId: params.sourceId,
      workspaceId: params.workspaceId,
      content: params.content,
      embedding: params.embedding ?? null,
      chunkIndex: params.chunkIndex,
      startOffset: params.startOffset ?? null,
      endOffset: params.endOffset ?? null,
    })
    .returning()
    .get();
}

export function getChunksBySource(sourceId: string) {
  return db
    .select()
    .from(memoryChunks)
    .where(eq(memoryChunks.sourceId, sourceId))
    .orderBy(memoryChunks.chunkIndex)
    .all();
}

export function getChunksByWorkspace(workspaceId: string, limit = 50) {
  return db
    .select()
    .from(memoryChunks)
    .where(eq(memoryChunks.workspaceId, workspaceId))
    .orderBy(desc(memoryChunks.createdAt))
    .limit(limit)
    .all();
}

export function getChunkById(id: string) {
  return db
    .select()
    .from(memoryChunks)
    .where(eq(memoryChunks.id, id))
    .get();
}

// ---------------------------------------------------------------------------
// Memory Items
// ---------------------------------------------------------------------------

export function createMemoryItem(params: {
  id: string;
  sourceId: string;
  workspaceId: string;
  type: MemoryItemType;
  content: string;
  confidence: ConfidenceLevel;
  reviewed?: boolean;
}) {
  return db
    .insert(memoryItems)
    .values({
      id: params.id,
      sourceId: params.sourceId,
      workspaceId: params.workspaceId,
      type: params.type,
      content: params.content,
      confidence: params.confidence,
      reviewed: params.reviewed ?? false,
    })
    .returning()
    .get();
}

export function getMemoryItemsByWorkspace(
  workspaceId: string,
  opts?: { type?: MemoryItemType; reviewed?: boolean; limit?: number },
) {
  const conditions = [eq(memoryItems.workspaceId, workspaceId)];
  if (opts?.type) conditions.push(eq(memoryItems.type, opts.type));
  if (opts?.reviewed !== undefined)
    conditions.push(eq(memoryItems.reviewed, opts.reviewed));

  const query = db
    .select()
    .from(memoryItems)
    .where(and(...conditions))
    .orderBy(desc(memoryItems.createdAt));

  if (opts?.limit) return query.limit(opts.limit).all();
  return query.all();
}

export function getMemoryItemById(id: string) {
  return db
    .select()
    .from(memoryItems)
    .where(eq(memoryItems.id, id))
    .get();
}

export function updateMemoryItem(
  id: string,
  data: Partial<{
    type: MemoryItemType;
    content: string;
    confidence: ConfidenceLevel;
    reviewed: boolean;
  }>,
) {
  return db
    .update(memoryItems)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(memoryItems.id, id))
    .returning()
    .get();
}
