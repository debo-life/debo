"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import {
  BookOpen,
  Clock,
  FileText,
  Globe,
  Image,
  Mail,
  Mic,
  Search,
  SlidersHorizontal,
} from "lucide-react";

type SourceType = "all" | "journal" | "voice" | "files" | "links" | "mail";
type SourceStatus = "all" | "processing" | "ready" | "needs-review";

interface Source {
  id: string;
  type: Exclude<SourceType, "all">;
  title: string;
  snippet: string;
  status: Exclude<SourceStatus, "all">;
  date: string;
  wordCount?: number;
}

const sourceTypeConfig: Record<
  string,
  {
    icon: React.ComponentType<{ size?: number; className?: string }>;
    color: string;
    label: string;
  }
> = {
  journal: { icon: BookOpen, color: "text-blue-400", label: "Journal" },
  voice: { icon: Mic, color: "text-purple-400", label: "Voice" },
  files: { icon: FileText, color: "text-orange-400", label: "File" },
  links: { icon: Globe, color: "text-cyan-400", label: "Link" },
  mail: { icon: Mail, color: "text-pink-400", label: "Mail" },
  image: { icon: Image, color: "text-yellow-400", label: "Media" },
};

const mockSources: Source[] = [
  {
    id: "1",
    type: "journal",
    title: "Team standup notes - May 20",
    snippet:
      "Discussed the API migration timeline. Sarah will handle the auth module...",
    status: "ready",
    date: "2 hours ago",
    wordCount: 342,
  },
  {
    id: "2",
    type: "voice",
    title: "Quick thought on user onboarding",
    snippet:
      "I think we should simplify the onboarding flow to three steps max...",
    status: "processing",
    date: "5 hours ago",
    wordCount: 156,
  },
  {
    id: "3",
    type: "mail",
    title: "Re: Design review feedback",
    snippet: "Thanks for the detailed review. I agree with the spacing changes...",
    status: "ready",
    date: "Yesterday",
  },
  {
    id: "4",
    type: "links",
    title: "Drizzle ORM migration guide",
    snippet:
      "Complete guide to migrating from Prisma to Drizzle ORM with SQLite...",
    status: "ready",
    date: "Yesterday",
  },
  {
    id: "5",
    type: "files",
    title: "Q2 planning document.pdf",
    snippet:
      "Quarterly planning document covering product roadmap and resource allocation...",
    status: "needs-review",
    date: "2 days ago",
  },
  {
    id: "6",
    type: "journal",
    title: "Decision: Auth provider migration",
    snippet:
      "After evaluating Auth0, Clerk, and Lucia, we decided to go with...",
    status: "ready",
    date: "3 days ago",
    wordCount: 567,
  },
  {
    id: "7",
    type: "voice",
    title: "Meeting notes - Client call",
    snippet:
      "Client wants to see the dashboard redesign by end of month. They mentioned...",
    status: "ready",
    date: "3 days ago",
    wordCount: 289,
  },
  {
    id: "8",
    type: "links",
    title: "React Server Components deep dive",
    snippet:
      "Understanding the new RSC model in Next.js 15 and how it affects...",
    status: "ready",
    date: "4 days ago",
  },
  {
    id: "9",
    type: "files",
    title: "API specification v2.yaml",
    snippet:
      "OpenAPI specification for the v2 API endpoints including new batch operations...",
    status: "processing",
    date: "5 days ago",
  },
];

const typeFilters: { value: SourceType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "journal", label: "Journal" },
  { value: "voice", label: "Voice" },
  { value: "files", label: "Files" },
  { value: "links", label: "Links" },
  { value: "mail", label: "Mail" },
];

const statusFilters: { value: SourceStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "processing", label: "Processing" },
  { value: "ready", label: "Ready" },
  { value: "needs-review", label: "Needs Review" },
];

export default function LibraryPage() {
  const [typeFilter, setTypeFilter] = useState<SourceType>("all");
  const [statusFilter, setStatusFilter] = useState<SourceStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);

  const filteredSources = mockSources.filter((source) => {
    if (typeFilter !== "all" && source.type !== typeFilter) return false;
    if (statusFilter !== "all" && source.status !== statusFilter) return false;
    if (
      searchQuery &&
      !source.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !source.snippet.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-text">Library</h1>
            <span className="text-sm text-text-muted">
              {filteredSources.length} sources
            </span>
          </div>

          {/* Search */}
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-surface-hover px-3 py-1.5">
            <Search size={16} className="text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sources..."
              className="flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
            />
            <button className="rounded-md p-1 text-text-muted hover:text-text">
              <SlidersHorizontal size={14} />
            </button>
          </div>

          {/* Filters */}
          <div className="mt-3 flex items-center gap-4">
            {/* Type Filters */}
            <div className="flex items-center gap-1">
              {typeFilters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setTypeFilter(filter.value)}
                  className={clsx(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    typeFilter === filter.value
                      ? "bg-accent/10 text-accent"
                      : "text-text-muted hover:text-text-secondary"
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-border" />

            {/* Status Filters */}
            <div className="flex items-center gap-1">
              {statusFilters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={clsx(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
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
        </div>

        {/* Sources Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredSources.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Search size={32} className="mb-4 text-text-muted" />
              <p className="text-sm text-text-secondary">No sources found</p>
              <p className="mt-1 text-xs text-text-muted">
                Try adjusting your filters or search query
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredSources.map((source) => {
                const config = sourceTypeConfig[source.type];
                const Icon = config.icon;
                return (
                  <Link
                    key={source.id}
                    href={`/library/${source.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedSource(source);
                    }}
                    className={clsx(
                      "rounded-xl border p-4 transition-colors",
                      selectedSource?.id === source.id
                        ? "border-accent/50 bg-surface"
                        : "border-border bg-surface hover:border-border-light hover:bg-surface-hover"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Icon size={14} className={config.color} />
                        <span className="text-xs text-text-muted">
                          {config.label}
                        </span>
                      </div>
                      {source.status === "processing" && (
                        <span className="flex items-center gap-1 rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-medium text-warning">
                          <Clock size={10} />
                          Processing
                        </span>
                      )}
                      {source.status === "needs-review" && (
                        <span className="rounded-full bg-danger/10 px-2 py-0.5 text-[10px] font-medium text-danger">
                          Needs Review
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-sm font-medium text-text">
                      {source.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-text-muted">
                      {source.snippet}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-text-muted">
                      <span>{source.date}</span>
                      {source.wordCount && (
                        <>
                          <span className="text-border">|</span>
                          <span>{source.wordCount} words</span>
                        </>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Source Detail Panel */}
      {selectedSource && (
        <div className="w-80 border-l border-border bg-surface p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text">Source Details</h3>
            <button
              onClick={() => setSelectedSource(null)}
              className="rounded-md p-1 text-text-muted hover:bg-surface-hover hover:text-text"
            >
              <span className="sr-only">Close</span>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          {(() => {
            const config = sourceTypeConfig[selectedSource.type];
            const Icon = config.icon;
            return (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={16} className={config.color} />
                  <span className="text-xs text-text-muted">
                    {config.label}
                  </span>
                </div>
                <h4 className="text-sm font-medium text-text mb-2">
                  {selectedSource.title}
                </h4>
                <p className="text-xs text-text-muted mb-4">
                  {selectedSource.snippet}
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Date</span>
                    <span className="text-text-secondary">
                      {selectedSource.date}
                    </span>
                  </div>
                  {selectedSource.wordCount && (
                    <div className="flex justify-between">
                      <span className="text-text-muted">Word Count</span>
                      <span className="text-text-secondary">
                        {selectedSource.wordCount}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-text-muted">Status</span>
                    <span className="text-text-secondary capitalize">
                      {selectedSource.status}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/library/${selectedSource.id}`}
                  className="mt-4 flex w-full items-center justify-center rounded-lg border border-border bg-surface-hover px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text"
                >
                  Open Full View
                </Link>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
