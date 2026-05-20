"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Cloud,
  Database,
  Download,
  Eye,
  FileText,
  HardDrive,
  Lock,
  Shield,
  Trash2,
} from "lucide-react";

interface AuditLogEntry {
  id: string;
  action: string;
  target: string;
  timestamp: string;
}

const mockAuditLog: AuditLogEntry[] = [
  {
    id: "1",
    action: "Source created",
    target: "Voice memo: Quick thought",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    action: "Task extracted",
    target: "Review auth PR",
    timestamp: "2 hours ago",
  },
  {
    id: "3",
    action: "Memory accessed",
    target: "Team standup - May 20",
    timestamp: "3 hours ago",
  },
  {
    id: "4",
    action: "Source deleted",
    target: "Old meeting notes",
    timestamp: "Yesterday",
  },
  {
    id: "5",
    action: "Data exported",
    target: "All sources (JSON)",
    timestamp: "3 days ago",
  },
];

export default function VaultPage() {
  const [privateSession, setPrivateSession] = useState(false);
  const [exportFormat, setExportFormat] = useState<"json" | "markdown" | "csv">(
    "json"
  );

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield size={24} className="text-accent" />
          <h1 className="text-2xl font-semibold text-text">Vault</h1>
        </div>
        <p className="text-sm text-text-muted">
          Your privacy center. Control how your memories are stored, accessed,
          and shared.
        </p>
      </div>

      <div className="space-y-6">
        {/* Private Session */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock size={18} className="text-accent" />
              <div>
                <h2 className="text-sm font-medium text-text">
                  Private Session
                </h2>
                <p className="text-xs text-text-muted">
                  When enabled, Debo won't save new memories during this session
                </p>
              </div>
            </div>
            <button
              onClick={() => setPrivateSession(!privateSession)}
              className={clsx(
                "relative h-6 w-11 rounded-full transition-colors",
                privateSession ? "bg-accent" : "bg-border"
              )}
            >
              <span
                className={clsx(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                  privateSession ? "left-[22px]" : "left-0.5"
                )}
              />
            </button>
          </div>
          {privateSession && (
            <div className="mt-3 rounded-lg bg-accent/5 p-3">
              <p className="text-xs text-accent">
                Private mode is active. New memories will not be saved until you
                disable this setting.
              </p>
            </div>
          )}
        </div>

        {/* Memory Review */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center gap-3 mb-4">
            <Eye size={18} className="text-text-muted" />
            <div>
              <h2 className="text-sm font-medium text-text">Memory Review</h2>
              <p className="text-xs text-text-muted">
                Review and approve memories before they're permanently stored
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border bg-bg p-3">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-warning" />
              <span className="text-sm text-text-secondary">
                3 memories pending review
              </span>
            </div>
            <button className="rounded-md px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/10">
              Review
            </button>
          </div>
        </div>

        {/* Export Data */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center gap-3 mb-4">
            <Download size={18} className="text-text-muted" />
            <div>
              <h2 className="text-sm font-medium text-text">Export Data</h2>
              <p className="text-xs text-text-muted">
                Download all your memories in your preferred format
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {(["json", "markdown", "csv"] as const).map((format) => (
              <button
                key={format}
                onClick={() => setExportFormat(format)}
                className={clsx(
                  "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                  exportFormat === format
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-surface-hover text-text-secondary hover:text-text"
                )}
              >
                {format.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="mt-3 w-full rounded-lg border border-border bg-surface-hover px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text">
            Export All Data
          </button>
        </div>

        {/* Delete Source */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center gap-3 mb-4">
            <Trash2 size={18} className="text-danger" />
            <div>
              <h2 className="text-sm font-medium text-text">Delete Source</h2>
              <p className="text-xs text-text-muted">
                Permanently remove a specific source and all associated memories
              </p>
            </div>
          </div>
          <button className="w-full rounded-lg border border-danger/30 bg-danger/5 px-4 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/10">
            Delete a Source
          </button>
        </div>

        {/* Clear Assistant Memory */}
        <div className="rounded-xl border border-danger/20 bg-surface p-5">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle size={18} className="text-danger" />
            <div>
              <h2 className="text-sm font-medium text-text">
                Clear Assistant Memory
              </h2>
              <p className="text-xs text-text-muted">
                Reset all AI-extracted insights, tasks, and decisions. Your
                original sources will be preserved.
              </p>
            </div>
          </div>
          <button className="w-full rounded-lg border border-danger/30 bg-danger/5 px-4 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/10">
            Clear All Extracted Data
          </button>
        </div>

        {/* Cloud Sync */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Cloud size={18} className="text-text-muted" />
              <div>
                <h2 className="text-sm font-medium text-text">Cloud Sync</h2>
                <p className="text-xs text-text-muted">
                  Sync your memories across devices
                </p>
              </div>
            </div>
            <span className="rounded-full bg-surface-hover px-3 py-1 text-xs text-text-muted">
              Off - Coming later
            </span>
          </div>
        </div>

        {/* Local Data Location */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center gap-3 mb-4">
            <HardDrive size={18} className="text-text-muted" />
            <div>
              <h2 className="text-sm font-medium text-text">
                Local Data Location
              </h2>
              <p className="text-xs text-text-muted">
                Where your memories are stored on this device
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-bg p-3">
            <Database size={14} className="text-text-muted" />
            <code className="flex-1 text-xs text-text-secondary">
              ~/.debo/data/debo.db
            </code>
            <button className="rounded-md px-2 py-1 text-xs text-text-muted transition-colors hover:bg-surface-hover hover:text-text">
              Copy
            </button>
          </div>
        </div>

        {/* Audit Log */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center gap-3 mb-4">
            <FileText size={18} className="text-text-muted" />
            <div>
              <h2 className="text-sm font-medium text-text">Audit Log</h2>
              <p className="text-xs text-text-muted">
                Track all actions performed on your memories
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {mockAuditLog.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between rounded-lg border border-border bg-bg px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-secondary">
                    {entry.action}
                  </span>
                  <span className="text-xs text-text-muted">
                    {entry.target}
                  </span>
                </div>
                <span className="text-[10px] text-text-muted">
                  {entry.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
