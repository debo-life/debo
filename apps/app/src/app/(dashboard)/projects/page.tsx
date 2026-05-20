"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import {
  CheckSquare,
  FolderKanban,
  GitBranch,
  MessageSquare,
  Search,
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  summary: string;
  taskCount: number;
  decisionCount: number;
  lastUpdated: string;
  color: string;
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Dashboard Redesign",
    summary:
      "Complete overhaul of the analytics dashboard with new visualization components and improved data density.",
    taskCount: 8,
    decisionCount: 3,
    lastUpdated: "Today",
    color: "bg-blue-500",
  },
  {
    id: "2",
    name: "API v2 Migration",
    summary:
      "Migrate all endpoints to the new v2 API specification with batch operations and improved error handling.",
    taskCount: 12,
    decisionCount: 5,
    lastUpdated: "Yesterday",
    color: "bg-purple-500",
  },
  {
    id: "3",
    name: "User Onboarding Flow",
    summary:
      "Redesign the onboarding experience to reduce time-to-value and improve activation metrics.",
    taskCount: 6,
    decisionCount: 2,
    lastUpdated: "3 days ago",
    color: "bg-green-500",
  },
  {
    id: "4",
    name: "Design System v2",
    summary:
      "Update the component library with new spacing, typography, and color tokens for the refreshed brand.",
    taskCount: 15,
    decisionCount: 4,
    lastUpdated: "4 days ago",
    color: "bg-orange-500",
  },
  {
    id: "5",
    name: "Performance Optimization",
    summary:
      "Improve application performance through caching, lazy loading, and database query optimization.",
    taskCount: 9,
    decisionCount: 2,
    lastUpdated: "1 week ago",
    color: "bg-cyan-500",
  },
];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = mockProjects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-text">Projects</h1>
          <span className="text-sm text-text-muted">
            {filteredProjects.length} projects
          </span>
        </div>

        {/* Search */}
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-surface-hover px-3 py-1.5">
          <Search size={16} className="text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <FolderKanban size={32} className="mb-4 text-text-muted" />
            <p className="text-sm text-text-secondary">No projects found</p>
            <p className="mt-1 text-xs text-text-muted">
              Projects are automatically identified from your memories
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-light"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={clsx(
                        "h-3 w-3 rounded-full",
                        project.color
                      )}
                    />
                    <h3 className="text-sm font-medium text-text">
                      {project.name}
                    </h3>
                  </div>
                  <span className="text-xs text-text-muted">
                    {project.lastUpdated}
                  </span>
                </div>

                <p className="text-xs text-text-muted mb-4 line-clamp-2">
                  {project.summary}
                </p>

                <div className="flex items-center gap-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <CheckSquare size={12} />
                    {project.taskCount} tasks
                  </span>
                  <span className="flex items-center gap-1">
                    <GitBranch size={12} />
                    {project.decisionCount} decisions
                  </span>
                </div>

                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/ask?project=${project.id}`}
                    className="flex items-center gap-1.5 rounded-md border border-border bg-surface-hover px-2.5 py-1.5 text-xs text-text-secondary transition-colors hover:bg-surface hover:text-text"
                  >
                    <MessageSquare size={12} />
                    Ask within project
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
