/**
 * Server actions and query helpers for the app.
 * These wrap @debo/db queries with app-specific logic.
 */

import {
  getSourcesByWorkspace,
  getSourceById,
} from "@debo/db/queries";
import {
  getPeopleByWorkspace,
  getPersonById,
} from "@debo/db/queries";
import {
  getTasksByWorkspace,
  getTaskById,
} from "@debo/db/queries";
import {
  getDecisionsByWorkspace,
} from "@debo/db/queries";
import {
  getMailThreadsByWorkspace,
  getMailThreadById,
} from "@debo/db/queries";

// ─── Sources ────────────────────────────────────────────────

export async function getRecentSources(workspaceId: string, limit = 10) {
  return getSourcesByWorkspace(workspaceId, { limit });
}

export async function getSourceDetail(id: string) {
  return getSourceById(id);
}

export async function searchSources(workspaceId: string, query: string) {
  return getSourcesByWorkspace(workspaceId);
}

// ─── People ─────────────────────────────────────────────────

export async function getAllPeople(workspaceId: string) {
  return getPeopleByWorkspace(workspaceId);
}

export async function getPersonDetail(id: string) {
  return getPersonById(id);
}

// ─── Tasks ──────────────────────────────────────────────────

export async function getTasksByStatus(workspaceId: string, status: string) {
  return getTasksByWorkspace(workspaceId, { status: status as "inbox" | "todo" | "in_progress" | "done" | "dismissed" });
}

export async function getTaskDetail(id: string) {
  return getTaskById(id);
}

// ─── Decisions ──────────────────────────────────────────────

export async function getAllDecisions(workspaceId: string) {
  return getDecisionsByWorkspace(workspaceId);
}

// ─── Mail ───────────────────────────────────────────────────

export async function getMailThreads(workspaceId: string) {
  return getMailThreadsByWorkspace(workspaceId);
}

export async function getMailThreadDetail(id: string) {
  return getMailThreadById(id);
}

// ─── Stats ──────────────────────────────────────────────────

export async function getMemoryStats(workspaceId: string) {
  const sourceList = await getSourcesByWorkspace(workspaceId);
  const peopleList = await getPeopleByWorkspace(workspaceId);
  const taskList = await getTasksByWorkspace(workspaceId);
  const decisionList = await getDecisionsByWorkspace(workspaceId);

  return {
    sources: sourceList.length,
    people: peopleList.length,
    tasks: taskList.length,
    decisions: decisionList.length,
  };
}
