import { eq, and, desc } from "drizzle-orm";
import { db } from "../client.js";
import { decisions, type decisionStatuses } from "../schema/index.js";

type DecisionStatus = (typeof decisionStatuses)[number];

export function createDecision(params: {
  id: string;
  workspaceId: string;
  sourceId: string;
  title: string;
  description?: string;
  status?: DecisionStatus;
  decidedAt?: string;
}) {
  return db
    .insert(decisions)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      sourceId: params.sourceId,
      title: params.title,
      description: params.description ?? null,
      status: params.status ?? "active",
      decidedAt: params.decidedAt ?? null,
    })
    .returning()
    .get();
}

export function getDecisionById(id: string) {
  return db.select().from(decisions).where(eq(decisions.id, id)).get();
}

export function getDecisionsByWorkspace(
  workspaceId: string,
  opts?: { status?: DecisionStatus; limit?: number },
) {
  const conditions = [eq(decisions.workspaceId, workspaceId)];
  if (opts?.status) conditions.push(eq(decisions.status, opts.status));

  const query = db
    .select()
    .from(decisions)
    .where(and(...conditions))
    .orderBy(desc(decisions.createdAt));

  if (opts?.limit) return query.limit(opts.limit).all();
  return query.all();
}

export function updateDecision(
  id: string,
  data: Partial<{
    title: string;
    description: string;
    status: DecisionStatus;
    decidedAt: string;
  }>,
) {
  return db
    .update(decisions)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(decisions.id, id))
    .returning()
    .get();
}
