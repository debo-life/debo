import { eq, and, desc } from "drizzle-orm";
import { db } from "../client.js";
import { tasks, type taskStatuses, type taskPriorities } from "../schema/index.js";

type TaskStatus = (typeof taskStatuses)[number];
type TaskPriority = (typeof taskPriorities)[number];

export function createTask(params: {
  id: string;
  workspaceId: string;
  sourceId: string;
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  confidence?: string;
  reviewed?: boolean;
}) {
  return db
    .insert(tasks)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      sourceId: params.sourceId,
      title: params.title,
      description: params.description ?? null,
      status: params.status ?? "inbox",
      priority: params.priority ?? "medium",
      dueDate: params.dueDate ?? null,
      confidence: params.confidence ?? null,
      reviewed: params.reviewed ?? false,
    })
    .returning()
    .get();
}

export function getTaskById(id: string) {
  return db.select().from(tasks).where(eq(tasks.id, id)).get();
}

export function getTasksByWorkspace(
  workspaceId: string,
  opts?: { status?: TaskStatus; priority?: TaskPriority; limit?: number },
) {
  const conditions = [eq(tasks.workspaceId, workspaceId)];
  if (opts?.status) conditions.push(eq(tasks.status, opts.status));
  if (opts?.priority) conditions.push(eq(tasks.priority, opts.priority));

  const query = db
    .select()
    .from(tasks)
    .where(and(...conditions))
    .orderBy(desc(tasks.createdAt));

  if (opts?.limit) return query.limit(opts.limit).all();
  return query.all();
}

export function updateTask(
  id: string,
  data: Partial<{
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string;
    confidence: string;
    reviewed: boolean;
  }>,
) {
  return db
    .update(tasks)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(tasks.id, id))
    .returning()
    .get();
}

export function deleteTask(id: string) {
  return db
    .update(tasks)
    .set({ status: "dismissed", updatedAt: new Date().toISOString() })
    .where(eq(tasks.id, id))
    .returning()
    .get();
}
