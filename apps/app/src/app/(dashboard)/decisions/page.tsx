"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  BookOpen,
  CheckCircle,
  Clock,
  FileText,
  GitBranch,
  MessageSquare,
  Mic,
  XCircle,
} from "lucide-react";

type DecisionStatus = "approved" | "pending" | "rejected";

interface Decision {
  id: string;
  title: string;
  source: {
    type: "journal" | "voice" | "mail";
    title: string;
  };
  status: DecisionStatus;
  date: string;
  rationale?: string;
}

const statusConfig: Record<
  DecisionStatus,
  { color: string; bg: string; icon: React.ComponentType<{ size?: number; className?: string }>; label: string }
> = {
  approved: {
    color: "text-accent",
    bg: "bg-accent/10",
    icon: CheckCircle,
    label: "Approved",
  },
  pending: {
    color: "text-warning",
    bg: "bg-warning/10",
    icon: Clock,
    label: "Pending",
  },
  rejected: {
    color: "text-danger",
    bg: "bg-danger/10",
    icon: XCircle,
    label: "Rejected",
  },
};

const sourceTypeIcons: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  journal: BookOpen,
  voice: Mic,
  mail: MessageSquare,
};

const mockDecisions: Decision[] = [
  {
    id: "1",
    title: "Use Redis for session management",
    source: { type: "journal", title: "Team standup - May 20" },
    status: "approved",
    date: "Today",
    rationale:
      "Redis provides sub-millisecond latency for session lookups and has proven reliability at scale.",
  },
  {
    id: "2",
    title: "New color palette for dashboard",
    source: { type: "journal", title: "Team standup - May 20" },
    status: "approved",
    date: "Today",
    rationale:
      "Updated palette improves contrast ratios and aligns with the refreshed brand identity.",
  },
  {
    id: "3",
    title: "Auth provider migration to Clerk",
    source: { type: "journal", title: "Decision: Auth provider migration" },
    status: "pending",
    date: "3 days ago",
    rationale:
      "Evaluating Clerk vs Auth0 vs Lucia. Clerk offers better DX but higher cost at scale.",
  },
  {
    id: "4",
    title: "API rate limiting strategy",
    source: { type: "voice", title: "API design discussion" },
    status: "pending",
    date: "4 days ago",
    rationale:
      "Considering token bucket vs sliding window. Need to benchmark both approaches.",
  },
  {
    id: "5",
    title: "Monorepo migration to Turborepo",
    source: { type: "mail", title: "Re: Build system improvements" },
    status: "approved",
    date: "1 week ago",
    rationale:
      "Turborepo provides better caching and parallelization for our multi-package setup.",
  },
  {
    id: "6",
    title: "Switch from REST to GraphQL for internal APIs",
    source: { type: "journal", title: "Architecture review" },
    status: "rejected",
    date: "2 weeks ago",
    rationale:
      "Team decided the complexity of GraphQL outweighs benefits for our current scale.",
  },
];

const statusFilters: { value: DecisionStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

export default function DecisionsPage() {
  const [statusFilter, setStatusFilter] = useState<DecisionStatus | "all">(
    "all"
  );

  const filteredDecisions = mockDecisions.filter(
    (decision) =>
      statusFilter === "all" || decision.status === statusFilter
  );

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-text">Decisions</h1>
          <span className="text-sm text-text-muted">
            {filteredDecisions.length} decisions
          </span>
        </div>

        {/* Status Filters */}
        <div className="mt-3 flex gap-1">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setStatusFilter(filter.value)}
              className={clsx(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === filter.value
                  ? "bg-accent/10 text-accent"
                  : "text-text-muted hover:text-text-secondary"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Decisions List */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredDecisions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <GitBranch size={32} className="mb-4 text-text-muted" />
            <p className="text-sm text-text-secondary">No decisions found</p>
            <p className="mt-1 text-xs text-text-muted">
              Debo will extract decisions from your journal entries and
              conversations
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredDecisions.map((decision) => {
              const status = statusConfig[decision.status];
              const StatusIcon = status.icon;
              const SourceIcon = sourceTypeIcons[decision.source.type];

              return (
                <div
                  key={decision.id}
                  className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-light"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-text">
                        {decision.title}
                      </h3>
                      <div className="mt-1.5 flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-text-muted">
                          <SourceIcon size={12} />
                          {decision.source.title}
                        </span>
                        <span className="text-xs text-text-muted">
                          {decision.date}
                        </span>
                      </div>
                    </div>
                    <span
                      className={clsx(
                        "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
                        status.bg,
                        status.color
                      )}
                    >
                      <StatusIcon size={12} />
                      {status.label}
                    </span>
                  </div>

                  {decision.rationale && (
                    <p className="mt-3 text-xs text-text-muted leading-relaxed">
                      {decision.rationale}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
