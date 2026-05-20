"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  BookOpen,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  Edit,
  Inbox,
  Mic,
  Star,
  X,
} from "lucide-react";

type TaskTab = "inbox" | "today" | "upcoming" | "extracted" | "completed";
type Priority = "high" | "medium" | "low";

interface Task {
  id: string;
  title: string;
  source?: {
    type: "journal" | "voice" | "mail";
    title: string;
  };
  priority: Priority;
  status: "pending" | "completed" | "extracted";
  dueDate?: string;
  confidence?: number;
}

const sourceTypeIcons: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  journal: BookOpen,
  voice: Mic,
  mail: Inbox,
};

const priorityConfig: Record<Priority, { color: string; label: string }> = {
  high: { color: "text-danger", label: "High" },
  medium: { color: "text-warning", label: "Medium" },
  low: { color: "text-text-muted", label: "Low" },
};

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Review auth PR by Thursday",
    source: { type: "journal", title: "Team standup - May 20" },
    priority: "high",
    status: "pending",
    dueDate: "May 22",
  },
  {
    id: "2",
    title: "Fix token refresh issue",
    source: { type: "journal", title: "Team standup - May 20" },
    priority: "high",
    status: "pending",
    dueDate: "May 23",
  },
  {
    id: "3",
    title: "Share caching performance metrics",
    source: { type: "journal", title: "Team standup - May 20" },
    priority: "medium",
    status: "pending",
    dueDate: "May 21",
  },
  {
    id: "4",
    title: "Finalize interview questions",
    source: { type: "journal", title: "Team standup - May 20" },
    priority: "low",
    status: "pending",
    dueDate: "May 24",
  },
  {
    id: "5",
    title: "Update component library spacing",
    source: { type: "mail", title: "Re: Design review feedback" },
    priority: "medium",
    status: "pending",
    dueDate: "May 22",
  },
  {
    id: "6",
    title: "Review API v2 specification",
    source: { type: "mail", title: "API v2 specification review" },
    priority: "medium",
    status: "pending",
    dueDate: "May 25",
  },
  {
    id: "7",
    title: "Prepare dashboard redesign mockups",
    source: { type: "voice", title: "Quick thought on onboarding" },
    priority: "high",
    status: "pending",
    confidence: 0.85,
  },
  {
    id: "8",
    title: "Schedule client demo for redesign",
    priority: "medium",
    status: "pending",
    confidence: 0.72,
  },
  {
    id: "9",
    title: "Write blog post about caching improvements",
    priority: "low",
    status: "completed",
  },
  {
    id: "10",
    title: "Set up Redis monitoring alerts",
    priority: "medium",
    status: "completed",
  },
];

const tabs: { id: TaskTab; label: string }[] = [
  { id: "inbox", label: "Inbox" },
  { id: "today", label: "Today" },
  { id: "upcoming", label: "Upcoming" },
  { id: "extracted", label: "Extracted" },
  { id: "completed", label: "Completed" },
];

export default function TasksPage() {
  const [activeTab, setActiveTab] = useState<TaskTab>("inbox");
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const getFilteredTasks = () => {
    switch (activeTab) {
      case "inbox":
        return tasks.filter((t) => t.status === "pending" && !t.dueDate);
      case "today":
        return tasks.filter(
          (t) => t.status === "pending" && t.dueDate === "May 20"
        );
      case "upcoming":
        return tasks.filter(
          (t) => t.status === "pending" && t.dueDate && t.dueDate !== "May 20"
        );
      case "extracted":
        return tasks.filter(
          (t) => t.status === "pending" && t.confidence !== undefined
        );
      case "completed":
        return tasks.filter((t) => t.status === "completed");
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  const completeTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: "completed" as const } : t
      )
    );
  };

  const approveTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, confidence: undefined, status: "pending" as const } : t
      )
    );
  };

  const dismissTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-text">Tasks</h1>
          <span className="text-sm text-text-muted">
            {tasks.filter((t) => t.status === "pending").length} active
          </span>
        </div>

        {/* Tabs */}
        <div className="mt-3 flex gap-1">
          {tabs.map((tab) => (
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
              {tab.id === "extracted" && (
                <span className="ml-1.5 rounded-full bg-accent/20 px-1.5 py-0.5 text-[10px] text-accent">
                  {tasks.filter((t) => t.confidence !== undefined && t.status === "pending").length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <CheckSquare size={32} className="mb-4 text-text-muted" />
            <p className="text-sm text-text-secondary">No tasks here</p>
            <p className="mt-1 text-xs text-text-muted">
              {activeTab === "extracted"
                ? "Debo will extract tasks from your memories automatically"
                : "Tasks will appear as Debo captures them from your sources"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredTasks.map((task) => {
              const priority = priorityConfig[task.priority];
              const SourceIcon = task.source
                ? sourceTypeIcons[task.source.type]
                : null;

              return (
                <div
                  key={task.id}
                  className={clsx(
                    "flex items-start gap-3 rounded-xl border p-4 transition-colors",
                    task.status === "completed"
                      ? "border-border bg-bg opacity-60"
                      : "border-border bg-surface hover:border-border-light"
                  )}
                >
                  {/* Checkbox */}
                  <button
                    onClick={() => completeTask(task.id)}
                    className={clsx(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
                      task.status === "completed"
                        ? "border-accent bg-accent"
                        : "border-border hover:border-accent"
                    )}
                  >
                    {task.status === "completed" && (
                      <Check size={12} className="text-bg" />
                    )}
                  </button>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p
                      className={clsx(
                        "text-sm",
                        task.status === "completed"
                          ? "text-text-muted line-through"
                          : "text-text"
                      )}
                    >
                      {task.title}
                    </p>

                    <div className="mt-1.5 flex items-center gap-3">
                      {/* Source Chip */}
                      {task.source && SourceIcon && (
                        <span className="flex items-center gap-1 rounded-md bg-surface-hover px-2 py-0.5 text-[10px] text-text-muted">
                          <SourceIcon size={10} />
                          {task.source.title}
                        </span>
                      )}

                      {/* Priority */}
                      <span
                        className={clsx(
                          "text-[10px] font-medium",
                          priority.color
                        )}
                      >
                        {priority.label}
                      </span>

                      {/* Due Date */}
                      {task.dueDate && (
                        <span className="flex items-center gap-1 text-[10px] text-text-muted">
                          <Calendar size={10} />
                          {task.dueDate}
                        </span>
                      )}

                      {/* Confidence */}
                      {task.confidence !== undefined && (
                        <span className="rounded bg-warning/10 px-1.5 py-0.5 text-[10px] font-medium text-warning">
                          {Math.round(task.confidence * 100)}% confident
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  {task.confidence !== undefined && task.status !== "completed" && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => approveTask(task.id)}
                        className="rounded-md px-2 py-1 text-xs text-accent transition-colors hover:bg-accent/10"
                      >
                        <Check size={14} />
                      </button>
                      <button className="rounded-md px-2 py-1 text-xs text-text-muted transition-colors hover:bg-surface-hover hover:text-text">
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => dismissTask(task.id)}
                        className="rounded-md px-2 py-1 text-xs text-danger transition-colors hover:bg-danger/10"
                      >
                        <X size={14} />
                      </button>
                    </div>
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
