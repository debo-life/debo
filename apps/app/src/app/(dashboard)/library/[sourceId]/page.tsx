"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import clsx from "clsx";
import {
  ArrowLeft,
  BookOpen,
  CheckSquare,
  Clock,
  Download,
  FileText,
  Globe,
  MessageSquare,
  Mic,
  MoreHorizontal,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";

interface SourceDetail {
  id: string;
  type: "journal" | "voice" | "file" | "link" | "mail";
  title: string;
  content: string;
  summary: string;
  date: string;
  status: "processing" | "ready" | "needs-review";
  wordCount: number;
  people: { name: string; mentions: number }[];
  tasks: { title: string; status: string }[];
  decisions: { title: string; status: string }[];
  chunks: { id: string; content: string; relevance: number }[];
}

const sourceTypeIcons: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  journal: BookOpen,
  voice: Mic,
  file: FileText,
  link: Globe,
  mail: MessageSquare,
};

// Mock source data
const mockSource: SourceDetail = {
  id: "1",
  type: "journal",
  title: "Team standup notes - May 20",
  content: `## Team Standup - May 20, 2026

**Attendees:** Shaswat, Sarah, Mike, Lisa

### Updates

**Shaswat:**
- Finished the API endpoint for user preferences
- Working on the dashboard redesign mockups
- Need to review Sarah's auth PR by Thursday

**Sarah:**
- Completed the authentication module refactor
- Will submit PR today for review
- Flagged a potential issue with token refresh

**Mike:**
- Deployed the new caching layer to staging
- Performance improved by 40% on read-heavy endpoints
- Will monitor for the next 24 hours

**Lisa:**
- User research interviews scheduled for next week
- Created interview script for onboarding flow
- Shared the competitive analysis doc

### Decisions
- Agreed to use Redis for session management
- Approved the new color palette for the dashboard

### Action Items
- [ ] Shaswat: Review auth PR by Thursday
- [ ] Sarah: Fix token refresh issue
- [ ] Mike: Share caching performance metrics
- [ ] Lisa: Finalize interview questions`,
  summary:
    "Team standup covering API progress, authentication refactor, caching deployment, and upcoming user research. Key decisions on Redis for sessions and dashboard colors.",
  date: "May 20, 2026 - 10:30 AM",
  status: "ready",
  wordCount: 342,
  people: [
    { name: "Sarah", mentions: 3 },
    { name: "Mike", mentions: 2 },
    { name: "Lisa", mentions: 2 },
  ],
  tasks: [
    { title: "Review auth PR by Thursday", status: "pending" },
    { title: "Fix token refresh issue", status: "pending" },
    { title: "Share caching performance metrics", status: "pending" },
    { title: "Finalize interview questions", status: "pending" },
  ],
  decisions: [
    { title: "Use Redis for session management", status: "approved" },
    { title: "New color palette for dashboard", status: "approved" },
  ],
  chunks: [
    {
      id: "c1",
      content:
        "Need to review Sarah's auth PR by Thursday. That's my top priority this week.",
      relevance: 0.95,
    },
    {
      id: "c2",
      content:
        "Agreed to use Redis for session management after discussing alternatives.",
      relevance: 0.88,
    },
    {
      id: "c3",
      content:
        "Mike deployed the new caching layer. Performance improved by 40% on read-heavy endpoints.",
      relevance: 0.75,
    },
  ],
};

export default function SourceDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<
    "content" | "extracted" | "chunks"
  >("content");
  const [showActions, setShowActions] = useState(false);

  // In a real app, fetch by params.sourceId
  const source = mockSource;
  const Icon = sourceTypeIcons[source.type];

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center gap-3 mb-3">
            <Link
              href="/library"
              className="rounded-md p-1 text-text-muted transition-colors hover:bg-surface-hover hover:text-text"
            >
              <ArrowLeft size={18} />
            </Link>
            <div className="flex items-center gap-2">
              <Icon size={16} className="text-text-muted" />
              <span className="text-xs text-text-muted capitalize">
                {source.type}
              </span>
            </div>
            {source.status === "processing" && (
              <span className="flex items-center gap-1 rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-medium text-warning">
                <Clock size={10} />
                Processing
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-text">{source.title}</h1>
            <div className="relative">
              <button
                onClick={() => setShowActions(!showActions)}
                className="rounded-md p-1.5 text-text-muted transition-colors hover:bg-surface-hover hover:text-text"
              >
                <MoreHorizontal size={18} />
              </button>
              {showActions && (
                <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-border bg-surface p-1 shadow-lg">
                  <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-text-secondary hover:bg-surface-hover hover:text-text">
                    <Download size={14} />
                    Export
                  </button>
                  <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-danger hover:bg-surface-hover">
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="mt-1 text-xs text-text-muted">{source.date}</p>

          {/* Tabs */}
          <div className="mt-4 flex gap-1">
            {(
              [
                { id: "content", label: "Content" },
                { id: "extracted", label: "Extracted" },
                { id: "chunks", label: "Memory Chunks" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  activeTab === tab.id
                    ? "bg-accent/10 text-accent"
                    : "text-text-muted hover:text-text-secondary"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {activeTab === "content" && (
            <div>
              {/* Summary */}
              <div className="mb-6 rounded-lg border border-border bg-surface p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={14} className="text-accent" />
                  <span className="text-xs font-medium text-accent">
                    AI Summary
                  </span>
                </div>
                <p className="text-sm text-text-secondary">{source.summary}</p>
              </div>

              {/* Full Content */}
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-text">
                  {source.content}
                </pre>
              </div>
            </div>
          )}

          {activeTab === "extracted" && (
            <div className="space-y-6">
              {/* People */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-medium text-text mb-3">
                  <Users size={14} className="text-text-muted" />
                  People
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {source.people.map((person) => (
                    <div
                      key={person.name}
                      className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-xs font-medium text-accent">
                        {person.name[0]}
                      </div>
                      <div>
                        <p className="text-sm text-text">{person.name}</p>
                        <p className="text-xs text-text-muted">
                          {person.mentions} mentions
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-medium text-text mb-3">
                  <CheckSquare size={14} className="text-text-muted" />
                  Tasks
                </h3>
                <div className="space-y-2">
                  {source.tasks.map((task) => (
                    <div
                      key={task.title}
                      className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
                    >
                      <div className="h-4 w-4 rounded border border-border" />
                      <span className="flex-1 text-sm text-text-secondary">
                        {task.title}
                      </span>
                      <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent capitalize">
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decisions */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-medium text-text mb-3">
                  <FileText size={14} className="text-text-muted" />
                  Decisions
                </h3>
                <div className="space-y-2">
                  {source.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
                    >
                      <span className="flex-1 text-sm text-text-secondary">
                        {decision.title}
                      </span>
                      <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent capitalize">
                        {decision.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "chunks" && (
            <div className="space-y-3">
              {source.chunks.map((chunk) => (
                <div
                  key={chunk.id}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-text-muted">
                      Chunk {chunk.id}
                    </span>
                    <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                      {Math.round(chunk.relevance * 100)}% relevant
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">{chunk.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Context Rail */}
      <div className="w-80 border-l border-border bg-surface p-4">
        <h3 className="text-sm font-medium text-text mb-4">
          Source Information
        </h3>

        <div className="space-y-4">
          {/* Stats */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Type</span>
              <span className="text-text-secondary capitalize">
                {source.type}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Words</span>
              <span className="text-text-secondary">{source.wordCount}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Status</span>
              <span className="text-text-secondary capitalize">
                {source.status}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Date</span>
              <span className="text-text-secondary">{source.date}</span>
            </div>
          </div>

          <div className="h-px bg-border" />

          {/* Ask about this source */}
          <Link
            href={`/ask?source=${source.id}`}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-dim"
          >
            <MessageSquare size={14} />
            Ask about this source
          </Link>

          <div className="h-px bg-border" />

          {/* Extracted Summary */}
          <div>
            <h4 className="text-xs font-medium text-text-muted mb-2">
              Extracted
            </h4>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <Users size={12} />
                {source.people.length} people
              </div>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <CheckSquare size={12} />
                {source.tasks.length} tasks
              </div>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <FileText size={12} />
                {source.decisions.length} decisions
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
