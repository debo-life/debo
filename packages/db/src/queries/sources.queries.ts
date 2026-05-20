import { eq, and, desc } from "drizzle-orm";
import { db } from "../client.js";
import { sources, type sourceTypes, type sourceStatuses } from "../schema/index.js";

type SourceType = (typeof sourceTypes)[number];
type SourceStatus = (typeof sourceStatuses)[number];

export function createSource(params: {
  id: string;
  workspaceId: string;
  type: SourceType;
  title: string;
  content?: string;
  summary?: string;
  status?: SourceStatus;
  metadata?: Record<string, unknown>;
}) {
  return db
    .insert(sources)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      type: params.type,
      title: params.title,
      content: params.content ?? null,
      summary: params.summary ?? null,
      status: params.status ?? "draft",
      metadata: params.metadata ?? null,
    })
    .returning()
    .get();
}

export function getSourceById(id: string) {
  return db.select().from(sources).where(eq(sources.id, id)).get();
}

export function getSourcesByWorkspace(
  workspaceId: string,
  opts?: { type?: SourceType; status?: SourceStatus; limit?: number },
) {
  const conditions = [eq(sources.workspaceId, workspaceId)];
  if (opts?.type) conditions.push(eq(sources.type, opts.type));
  if (opts?.status) conditions.push(eq(sources.status, opts.status));

  const query = db
    .select()
    .from(sources)
    .where(and(...conditions))
    .orderBy(desc(sources.createdAt));

  if (opts?.limit) return query.limit(opts.limit).all();
  return query.all();
}

export function updateSource(
  id: string,
  data: Partial<{
    title: string;
    content: string;
    summary: string;
    status: SourceStatus;
    metadata: Record<string, unknown>;
  }>,
) {
  return db
    .update(sources)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(sources.id, id))
    .returning()
    .get();
}

export function deleteSource(id: string) {
  return db
    .update(sources)
    .set({ status: "deleted", updatedAt: new Date().toISOString() })
    .where(eq(sources.id, id))
    .returning()
    .get();
}
