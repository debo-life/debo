import { eq, desc } from "drizzle-orm";
import { db } from "../client.js";
import { people, personMentions } from "../schema/index.js";

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------

export function createPerson(params: {
  id: string;
  workspaceId: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  company?: string;
  role?: string;
  notes?: string;
}) {
  return db
    .insert(people)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      name: params.name,
      email: params.email ?? null,
      avatarUrl: params.avatarUrl ?? null,
      company: params.company ?? null,
      role: params.role ?? null,
      notes: params.notes ?? null,
    })
    .returning()
    .get();
}

export function getPersonById(id: string) {
  return db.select().from(people).where(eq(people.id, id)).get();
}

export function getPeopleByWorkspace(workspaceId: string, limit = 50) {
  return db
    .select()
    .from(people)
    .where(eq(people.workspaceId, workspaceId))
    .orderBy(desc(people.createdAt))
    .limit(limit)
    .all();
}

export function updatePerson(
  id: string,
  data: Partial<{
    name: string;
    email: string;
    avatarUrl: string;
    company: string;
    role: string;
    notes: string;
    lastMentionedAt: string;
  }>,
) {
  return db
    .update(people)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(people.id, id))
    .returning()
    .get();
}

// ---------------------------------------------------------------------------
// Person Mentions
// ---------------------------------------------------------------------------

export function createPersonMention(params: {
  id: string;
  personId: string;
  sourceId: string;
  workspaceId: string;
  context?: string;
  timestamp?: string;
}) {
  return db
    .insert(personMentions)
    .values({
      id: params.id,
      personId: params.personId,
      sourceId: params.sourceId,
      workspaceId: params.workspaceId,
      context: params.context ?? null,
      timestamp: params.timestamp ?? null,
    })
    .returning()
    .get();
}

export function getMentionsByPerson(personId: string) {
  return db
    .select()
    .from(personMentions)
    .where(eq(personMentions.personId, personId))
    .orderBy(desc(personMentions.createdAt))
    .all();
}

export function getMentionsBySource(sourceId: string) {
  return db
    .select()
    .from(personMentions)
    .where(eq(personMentions.sourceId, sourceId))
    .all();
}
