"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  BookOpen,
  CheckSquare,
  ChevronRight,
  Clock,
  FileText,
  Mic,
  Search,
  Users,
} from "lucide-react";

interface Person {
  id: string;
  name: string;
  role: string;
  lastMentioned: string;
  openTasks: number;
  avatar?: string;
  promises: Promise[];
  sources: RelatedSource[];
  followUp?: string;
}

interface Promise {
  id: string;
  title: string;
  source: string;
  date: string;
}

interface RelatedSource {
  id: string;
  title: string;
  type: "journal" | "voice" | "mail" | "file";
  date: string;
}

const sourceTypeIcons: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  journal: BookOpen,
  voice: Mic,
  mail: FileText,
  file: FileText,
};

const mockPeople: Person[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Design Lead",
    lastMentioned: "Today",
    openTasks: 2,
    promises: [
      {
        id: "p1",
        title: "Review auth PR by Thursday",
        source: "Team standup - May 20",
        date: "May 20",
      },
    ],
    sources: [
      {
        id: "s1",
        title: "Team standup - May 20",
        type: "journal",
        date: "Today",
      },
      {
        id: "s2",
        title: "Design review discussion",
        type: "mail",
        date: "Yesterday",
      },
    ],
    followUp: "Check on auth PR progress tomorrow",
  },
  {
    id: "2",
    name: "Mike Johnson",
    role: "Backend Engineer",
    lastMentioned: "Yesterday",
    openTasks: 1,
    promises: [
      {
        id: "p2",
        title: "Share caching performance metrics",
        source: "Team standup - May 20",
        date: "May 20",
      },
    ],
    sources: [
      {
        id: "s3",
        title: "Caching performance metrics",
        type: "mail",
        date: "Yesterday",
      },
      {
        id: "s4",
        title: "Team standup - May 20",
        type: "journal",
        date: "Today",
      },
    ],
    followUp: "Review caching metrics and provide feedback",
  },
  {
    id: "3",
    name: "Lisa Park",
    role: "UX Researcher",
    lastMentioned: "2 days ago",
    openTasks: 1,
    promises: [],
    sources: [
      {
        id: "s5",
        title: "User research interview questions",
        type: "mail",
        date: "2 days ago",
      },
      {
        id: "s6",
        title: "Team standup - May 20",
        type: "journal",
        date: "Today",
      },
    ],
    followUp: "Review interview script before Friday",
  },
  {
    id: "4",
    name: "Alex Rivera",
    role: "API Engineer",
    lastMentioned: "3 days ago",
    openTasks: 1,
    promises: [],
    sources: [
      {
        id: "s7",
        title: "API v2 specification review",
        type: "mail",
        date: "3 days ago",
      },
    ],
    followUp: "Provide feedback on API v2 spec",
  },
  {
    id: "5",
    name: "Jordan Lee",
    role: "Product Manager",
    lastMentioned: "1 week ago",
    openTasks: 0,
    promises: [],
    sources: [
      {
        id: "s8",
        title: "Q2 planning discussion",
        type: "voice",
        date: "1 week ago",
      },
    ],
  },
];

export default function PeoplePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  const filteredPeople = mockPeople.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full">
      {/* People List */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-text">People</h1>
            <span className="text-sm text-text-muted">
              {filteredPeople.length} people
            </span>
          </div>

          {/* Search */}
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-surface-hover px-3 py-1.5">
            <Search size={16} className="text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search people..."
              className="flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
            />
          </div>
        </div>

        {/* People Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredPeople.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Users size={32} className="mb-4 text-text-muted" />
              <p className="text-sm text-text-secondary">No people found</p>
              <p className="mt-1 text-xs text-text-muted">
                Debo will identify people as you add memories
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredPeople.map((person) => (
                <button
                  key={person.id}
                  onClick={() => setSelectedPerson(person)}
                  className={clsx(
                    "flex items-start gap-4 rounded-xl border p-4 text-left transition-colors",
                    selectedPerson?.id === person.id
                      ? "border-accent/50 bg-surface"
                      : "border-border bg-surface hover:border-border-light hover:bg-surface-hover"
                  )}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/20 text-sm font-medium text-accent">
                    {person.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text">
                      {person.name}
                    </p>
                    <p className="text-xs text-text-muted">{person.role}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {person.lastMentioned}
                      </span>
                      {person.openTasks > 0 && (
                        <span className="flex items-center gap-1">
                          <CheckSquare size={10} />
                          {person.openTasks} tasks
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight size={16} className="mt-3 text-text-muted" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Person Detail */}
      {selectedPerson && (
        <div className="w-80 border-l border-border bg-surface p-4 overflow-y-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-lg font-medium text-accent">
              {selectedPerson.name[0]}
            </div>
            <div>
              <p className="text-sm font-medium text-text">
                {selectedPerson.name}
              </p>
              <p className="text-xs text-text-muted">{selectedPerson.role}</p>
            </div>
          </div>

          {/* Promises */}
          {selectedPerson.promises.length > 0 && (
            <div className="mb-4">
              <h3 className="text-xs font-medium text-text-muted mb-2">
                Open Promises
              </h3>
              <div className="space-y-2">
                {selectedPerson.promises.map((promise) => (
                  <div
                    key={promise.id}
                    className="rounded-lg border border-border bg-bg p-3"
                  >
                    <p className="text-sm text-text">{promise.title}</p>
                    <p className="mt-1 text-xs text-text-muted">
                      {promise.source}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Sources */}
          <div className="mb-4">
            <h3 className="text-xs font-medium text-text-muted mb-2">
              Related Sources
            </h3>
            <div className="space-y-1">
              {selectedPerson.sources.map((source) => {
                const Icon = sourceTypeIcons[source.type] || FileText;
                return (
                  <button
                    key={source.id}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs text-text-secondary transition-colors hover:bg-surface-hover"
                  >
                    <Icon size={12} className="text-text-muted" />
                    <span className="flex-1 truncate">{source.title}</span>
                    <span className="text-text-muted">{source.date}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Suggested Follow-up */}
          {selectedPerson.followUp && (
            <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
              <h3 className="text-xs font-medium text-accent mb-1">
                Suggested Follow-up
              </h3>
              <p className="text-sm text-text-secondary">
                {selectedPerson.followUp}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
