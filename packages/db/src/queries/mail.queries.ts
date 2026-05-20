import { eq, and, desc } from "drizzle-orm";
import { db } from "../client.js";
import {
  deboMailAddresses,
  deboMailThreads,
  deboMailMessages,
  deboMailParticipants,
  type mailParticipantRoles,
} from "../schema/index.js";

type MailParticipantRole = (typeof mailParticipantRoles)[number];

// ---------------------------------------------------------------------------
// Addresses
// ---------------------------------------------------------------------------

export function createMailAddress(params: {
  id: string;
  workspaceId: string;
  username: string;
  displayName?: string;
}) {
  return db
    .insert(deboMailAddresses)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      username: params.username,
      displayName: params.displayName ?? null,
    })
    .returning()
    .get();
}

export function getAddressById(id: string) {
  return db
    .select()
    .from(deboMailAddresses)
    .where(eq(deboMailAddresses.id, id))
    .get();
}

export function getAddressesByWorkspace(workspaceId: string) {
  return db
    .select()
    .from(deboMailAddresses)
    .where(eq(deboMailAddresses.workspaceId, workspaceId))
    .all();
}

// ---------------------------------------------------------------------------
// Threads
// ---------------------------------------------------------------------------

export function createMailThread(params: {
  id: string;
  workspaceId: string;
  subject: string;
}) {
  return db
    .insert(deboMailThreads)
    .values({
      id: params.id,
      workspaceId: params.workspaceId,
      subject: params.subject,
    })
    .returning()
    .get();
}

export function getMailThreadById(id: string) {
  return db
    .select()
    .from(deboMailThreads)
    .where(eq(deboMailThreads.id, id))
    .get();
}

export function getMailThreadsByWorkspace(
  workspaceId: string,
  opts?: { isRead?: boolean; isArchived?: boolean; limit?: number },
) {
  const conditions = [eq(deboMailThreads.workspaceId, workspaceId)];
  if (opts?.isRead !== undefined)
    conditions.push(eq(deboMailThreads.isRead, opts.isRead));
  if (opts?.isArchived !== undefined)
    conditions.push(eq(deboMailThreads.isArchived, opts.isArchived));

  const query = db
    .select()
    .from(deboMailThreads)
    .where(and(...conditions))
    .orderBy(desc(deboMailThreads.lastMessageAt));

  if (opts?.limit) return query.limit(opts.limit).all();
  return query.all();
}

export function updateMailThread(
  id: string,
  data: Partial<{
    subject: string;
    lastMessageAt: string;
    isRead: boolean;
    isArchived: boolean;
  }>,
) {
  return db
    .update(deboMailThreads)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(deboMailThreads.id, id))
    .returning()
    .get();
}

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

export function createMailMessage(params: {
  id: string;
  threadId: string;
  fromAddressId: string;
  toAddressId: string;
  content: string;
}) {
  return db
    .insert(deboMailMessages)
    .values({
      id: params.id,
      threadId: params.threadId,
      fromAddressId: params.fromAddressId,
      toAddressId: params.toAddressId,
      content: params.content,
    })
    .returning()
    .get();
}

export function getMailMessagesByThread(threadId: string) {
  return db
    .select()
    .from(deboMailMessages)
    .where(eq(deboMailMessages.threadId, threadId))
    .orderBy(deboMailMessages.createdAt)
    .all();
}

export function markMessageRead(id: string) {
  return db
    .update(deboMailMessages)
    .set({ isRead: true })
    .where(eq(deboMailMessages.id, id))
    .returning()
    .get();
}

// ---------------------------------------------------------------------------
// Participants
// ---------------------------------------------------------------------------

export function addMailParticipant(params: {
  id: string;
  threadId: string;
  addressId: string;
  role: MailParticipantRole;
}) {
  return db
    .insert(deboMailParticipants)
    .values({
      id: params.id,
      threadId: params.threadId,
      addressId: params.addressId,
      role: params.role,
    })
    .returning()
    .get();
}

export function getParticipantsByThread(threadId: string) {
  return db
    .select()
    .from(deboMailParticipants)
    .where(eq(deboMailParticipants.threadId, threadId))
    .all();
}
