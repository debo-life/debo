import { eq, and, desc } from "drizzle-orm";
import { db } from "../client.js";
import { auditLogs } from "../schema/index.js";

export function createAuditLog(params: {
  id: string;
  workspaceId: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}) {
  return db
    .insert(auditLogs)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      metadata: params.metadata ?? null,
    })
    .returning()
    .get();
}

export function getAuditLogsByWorkspace(workspaceId: string, limit = 50) {
  return db
    .select()
    .from(auditLogs)
    .where(eq(auditLogs.workspaceId, workspaceId))
    .orderBy(desc(auditLogs.createdAt))
    .limit(limit)
    .all();
}

export function getAuditLogsByEntity(entityType: string, entityId: string) {
  return db
    .select()
    .from(auditLogs)
    .where(
      and(
        eq(auditLogs.entityType, entityType),
        eq(auditLogs.entityId, entityId),
      ),
    )
    .orderBy(desc(auditLogs.createdAt))
    .all();
}
